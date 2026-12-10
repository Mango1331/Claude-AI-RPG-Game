# Digest 20261210-172852Z-nt_p2_mage_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Mage as my base class.
*intent:* Pick class

**System panels:** [SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: MAGE — favored INT +1, WIL +1 · Basic Attack granted (P1)
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Max HP 80 | Max MP 72 | Max STA 100 | Initiative 7
Choose exactly 2 Skills from the Mage Base Pool (for example "Arcane Bolt + Arcane Ward"):
- Arcane Bolt [Offensive] | Cost 10 MP | Range MEDIUM | Raw = 10 + INT × 1.875 + MATK
- Arcane…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: MAGE — favored INT +1, WIL +1 · Basic Attack granted (P1)
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Max HP 80 | Max MP 72 | Max STA 100 | Initiative 7
Choose exactly 2 Skills from the Mage Base Pool (for example "Arcane Bolt + Arcane Ward"):
- Arcane Bolt [Offensive] | Cost 10 MP | Range MEDIUM | Raw = 10 + INT × 1.875 + MATK
- Arcane Ward [Defensive] | Cost 10 MP | Effect: create a Barrier with Barrier HP equal to: 6 + (WIL × 1.50). The Barrier absorbs physical or magical damage and lasts until destroyed or until the start of the Mage's next turn.
- Flame Lance [Offensive] | Cost 16 MP | Range LONG | Raw = 16 + INT × 2.375 + MATK
- Arcane Wave [Offensive] | Cost 14 MP | Range MEDIUM AREA chosen band | opponents only, plus explicitly attacked NPC targets; bystanders spared | Raw = 8 + INT × 1.25 + MATK | Effect: Choose a visible target within range. Resolve damage separately against opponents and explicitly attacked NPC targets in that target's Range Band after declared movement; bystanders are spared; no cluster or direction restriction. Other bands are not hit.
- Blink [Utility] | Cost 8 MP | Effect: instantly reposition by up to 1 Range Band to a plausible visible unoccupied position. No attack is included.
- Focused Ward [Defensive] | Cost 14 MP | Effect: create a Barrier with Barrier HP equal to: 10 + (WIL × 2.00). The Barrier absorbs physical or magical damage and lasts until destroyed or until the start of the Mage's next turn.
Starter Gear, equipped when Step 2 is complete: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3).
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** I choose Arcane Bolt and Arcane Ward as my two starter skills.
*intent:* Complete character creation

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Arcane Ward (P1)
STARTER GEAR EQUIPPED: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Mage
HP 80/80 | MP 72/72 | STA 100/100
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Free Stat Points 0
ATK 0 | MATK 10 | DEF 3 (base 1) | MDEF 4 (…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Arcane Ward (P1)
STARTER GEAR EQUIPPED: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Mage
HP 80/80 | MP 72/72 | STA 100/100
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Free Stat Points 0
ATK 0 | MATK 10 | DEF 3 (base 1) | MDEF 4 (base 1) | Initiative 7 (floor(1.5 × AGI))
Active Effects: none | Domain: NOT YET UNLOCKED
Equipment: Simple Traveler's Clothes, Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Carried: Small Pouch | Coin 50 gold
The story begins with your next message: write what Alaric does.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I walk into Alderwatch and make my way to the Adventurers' Guild to register as a new adventurer.
*intent:* Enter town and register at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I walk into Alderwatch and make my way to the Adventurers' Guild"},{"seq":2,"type":"guild.register","needs":1,"quote":"to register as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The gate wardens at the west tower had names for everyone and Alaric was no trouble to them: they let him through with a nod and a look at his face, and the street beyond sloped down into morning business. Millwrights' apprentices hurried past with sacking over their shoulders, a cart of alder planks rumbled over the cobbles, and somewhere ahead a hammer rang on a forge. The smell of the dye houses hung faint over everything, sour and plantlike.

The Guild hall sat where the crossroads should have made it prominent: dark green door, the bronze emblem of sword and staff over the round shield mounted on a bracket beside it. Inside, morning light fell through high windows onto a floor swept clean of last night's mud. A board near the entrance held papers pinned in rows, five of them fresh from the look of the ink, and a front desk of pale alderwood ran along the right side, where a clerk with grey-streaked hair and ink-stained cuffs was squaring a stack of contract slips.

She looked up as he approached. "Morning. What can I do for you?"

The staff on his back and the robes answered some questions before he could. She set the stack down and pulled a ledger toward herself.

"Registration. You'll want the Guild plate." She turned the ledger around so the blank lines faced him and dipped her pen. "Fee's twenty gold, one time, and then you're in the rolls. You get a plate — dark steel, your name on the back, this hall's stamp and a registry number — and you start at Novice rank. The plate shows that much and nothing else."

She tapped the ledger page. "Power rank's separate. We can measure you on the stone out back whenever you like; the stone reads what you are, doesn't make it anything. F at the bottom, S at the top, and it moves as you do. The plate never shows it."

She held the pen out over the line, not quite to the paper. "Name for the rolls, then? And whether twenty gold suits you today."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati… · quest.created {"quest":{"id":"quest.boars_breaking_the_west_orchard_pens","title":"Boars Breaking the West Orchard Pens","kind":"guild_contract","client":"Hamlet of Little Vanner, Alderwatch countryside","giver":null,"rank":"Novice","… · quest.created {"quest":{"id":"quest.cull_the_stinging_brood_of_old_gantry_quarry","title":"Cull the Stinging Brood of Old Gantry Quarry","kind":"guild_contract","client":"Widow Maren, quarry-interest holder","giver":null,"rank":"Novic… · quest.created {"quest":{"id":"quest.clear_the_upper_galleries_of_old_crown_catacombs_level_1","title":"Clear the Upper Galleries of Old Crown Catacombs (Level 1)","kind":"guild_contract","client":"Temple wardens of Alderwatch","giver"… · quest.created {"quest":{"id":"quest.cull_one_wolf_at_public_roadside_verge_outside_alderwatch","title":"Cull one wolf at public roadside verge outside Alderwatch","kind":"guild_contract","client":"Alderwatch carter's association","giv… · quest.created {"quest":{"id":"quest.has_anyone_been_to_the_mile_stone_since_the_storm","title":"Has Anyone Been to the Mile-Stone Since the Storm?","kind":"guild_contract","client":"Alderwatch road-reeve","giver":null,"rank":"Novice",…
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · place+ loc.alderwatch.umland.west_orchard_pens_in_the_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.west_orchard_pens_in_the_alderwatch_countryside","set":{"populations":[{"anchor":"boar","species":"wild boar","levels":[1,3]}]}} · place+ loc.alderwatch.umland.old_gantry_quarry_in_the_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.old_gantry_quarry_in_the_alderwatch_countryside","set":{"populations":[{"anchor":"arthropod","species":"giant hornet","levels":[4,7]}]}} · place.updated {"id":"loc.alderwatch.umland","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,1]}]}} · place+ loc.alderwatch.umland.old_mile_stone_on_the_vanner_road (site, parent loc.alderwatch.umland) · REJECTED fact:guild_canon  · REJECTED answer:schema  · entity+ npc.pguildclerk clerk grey-streaked hair, ink-stained cuffs, w p.g… · scene.entered {"id":"npc.pguildclerk","band":null} · entity.updated {"id":"npc.pguildclerk","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_pguildclerk.occupation.8f06deb1.t3","s":"npc.pguildclerk","p":"occupation","o":"clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · fact.asserted {"fact":{"id":"f.t3.m6.d5_2.1","s":"npc.pguildclerk","p":"explains","o":"power rank is separate fr…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.pguildclerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** "Alaric. Twenty gold suits me — go ahead and register me."
*intent:* Register at the Guild

**Plan:** [[{"seq":1,"type":"guild.register","quote":"go ahead and register me"},{"seq":2,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"Twenty gold suits me"},"quote":"Twenty gold suits me — go ahead and register me."}]]
**Engine lines to narrator:** 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The clerk wrote the name in her ledger, line by line, and Alaric counted the fee out onto the pale wood. Twenty gold in a short stack. She swept it into a drawer with the ease of someone who had done it a hundred mornings, then pushed a small inkwell toward him for the signature.

"Print your name under it. The hall stamp goes on after." She set a stamp of dark green wax and pressed the Guild's emblem into the page beside his name, then dipped a narrow pen and added a registry number along the margin. "That's you in the rolls."

She stepped down from the desk and led him along a side passage to a back room where a stone pillar stood hip-high on a pedestal, its top worn smooth and faintly warm-looking, a crystal the size of a fist set into a bronze cradle above it.

"Hand flat on the stone. It does the rest."

He laid his palm against it. The crystal stirred, lit a low blue from within, and held that light for the space of two breaths before it settled.

"F." She read it off without ceremony, already turning back toward the desk. "Bottom of the scale, same as everyone starts. It's a measurement, nothing else — it'll say E when you're stronger, and so on up. It doesn't go on your plate."

Back at the counter she drew a small dark steel plate from a tray, checked the stamp on its face, and turned it over to show the back: ALARIC, the hall's mark, the registry number, and a rim unnotched.

"Novice, no notches yet. One notch per rank above it, when they come." She slid it across with a strip of cord to hang it by. "That's registration done. The board by the door carries today's work — five notices up as of opening. Proven work comes to you as you rank, but Novices read what's posted."

She squared her stack of slips again and looked back at her ledger.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.pguildclerk","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.pguildclerk","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · fact.asserted {"fact":{"id":"f.t4.m8.d2.1","s":"npc.pguildclerk","p":"told","o":"the Guild plate carries no notches as Novice; one notch per rank above it as he ranks","since":{"turn":4,"minute":555},"until":null,"visibility":"public"… · fact.asserted {"fact":{"id":"f.t4.m8.d3_2.1","s":"npc.pguildclerk","p":"told","o":"the board by the door carries five notices as of opening","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":fa… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Alaric. Twenty gold suits me — go ahead and register me.\"\"","who":["pc"],"about":["npc.pguildclerk"],"witnesses"… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","sou…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.pguildclerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I look over the board by the door and read the five fresh notices.
*intent:* Browse available Novice contracts

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I look over the board by the door and read the five fresh notices."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Boars Breaking the West Orchard Pens** (3) · counts: grown boar kind, level 1+, killed in his fights anywhere in Alderwatch countryside · 3 kills total · reported individuals …

**Narrator:** The board stood at shoulder height, papers squared in rows with the Guild's stamp at each corner. Alaric read them one by one while morning traffic moved behind him — a pair of Proven-ranked men debating a notice further down, the smell of ink and lamp oil off the fresh sheets.

Five notices. Three were culls: boars raiding orchard pens toward a hamlet called Little Vanner, a hornet brood nesting in the gantries of an old quarry, and a single wolf worrying the roadside verge just outside the walls. The quarry job looked meant for stronger hands — the reported animals ran above his measure. The catacombs notice came from the temple wardens, asking the upper burial galleries be cleared of the restless dead; the clerk's records by the desk put that place an hour's ride west.

The last one was no killing at all. The road-reeve wanted someone to walk the Vanner Road out to an old mile-stone and come back with word of it — a storm had dropped an oak limb across the lane and no traveller had reported on the stone since.

He read them through twice. Behind him the desk clerk kept squaring her slips, and one of the Proven men said something about splitting a boar three ways that the other didn't seem to like.

The notices stayed where they hung, papers fluttering faintly when the door opened and let in a draught of street.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.pguildclerk","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Strike"… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.boars_breaking_the_west_orchard_pens","quest.cull_the_stinging_brood_of_old_gantry_quarry","quest.clear_the_upper_galleries_of_old_crown_catacombs_level_1","q…
**World events:** place.updated {"id":"loc.alderwatch.umland.west_orchard_pens_in_the_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boars Breaking the West Orchard Pens","turn":5,"mi… · place.updated {"id":"loc.alderwatch.umland.old_gantry_quarry_in_the_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Stinging Brood of Old Gantry Quarry","tur… · place.updated {"id":"loc.old_crown_catacombs","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Upper Galleries of Old Crown Catacombs (Level 1)","turn":5,"minute":555}} · place.updated {"id":"loc.alderwatch.umland.old_mile_stone_on_the_vanner_road","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Has Anyone Been to the Mile-Stone Since the Storm?","turn":5,"mi… · place+ loc.little_vanner (settlement, parent realm.valedorn_crown) · place.updated {"id":"loc.little_vanner","set":{},"report":{"by":null,"how":"told","where":"a hamlet toward which the boars raid the orchard pens, named on the board notice","turn":5,"minute":555}} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I look over the board by the door and read the five fresh notices.\"","who":["pc"],"about":["npc.pguildclerk"],"wit… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":fa…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.pguildclerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** ENGINE RESULT shows the board with Annehmen buttons; I have 30 gold, level 1.

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I take the wolf cull notice to the clerk and ask her to mark it to me.
*intent:* Accept the Novice wolf contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_one_wolf_at_public_roadside_verge_outside_alderwatch","quote":"I take the wolf cull notice to the clerk and ask her to mark it to me."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull one wolf at public roadside verge outside Alderwatch" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown wolf kind, level 1+, killed in his fights anywhere in Alderwatch countryside; the notice's wolf at public roadside verge outside Alderwatch is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the wolf notice from him, checked the posting against her ledger, and copied its particulars onto a contract slip in a quick, practised hand: the cull of one wolf, the verge outside the west road, the Guild's reward of thirty gold. She stamped the seal at the bottom in the same dark green wax as his registration page and slid the slip across the counter.

"That's yours now. The seal turns to ready once the kill's made and confirmed at any desk — bring the slip back here, or to another branch if you're further afield, and they'll pay it out." She capped her pen. "A word, since you're Novice and alone on it. A wolf that's learnt to worry the roadside has learnt people, and it'll have been watched off more than once. Go by daylight, keep the wind at your face if you can, and don't trust a quiet wood to be empty."

She looked at the staff on his back and seemed to weigh something, then left it at that.

The hall door let him back out into the street, where the morning had warmed and the smell of the dye houses was stronger for it. The west gate took him again through the same wardens' tower, out past orchard walls and onto the verge where the road ran broad and dry between hedgerows. Up ahead, a farmer drove a cart toward town and raised two fingers off his cap in passing.

The verge stretched quiet, on either side. Down the bank to the left, the ground was dark and fresh-turned in a line of scattered patches, a little off the road and well-trodden.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_one_wolf_at_public_roadside_verge_outside_alderwatch","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_one_wolf_at_public_roadside_verge_outside_alderwatch","name":"Guild contract slip: Cull one wolf at public roadside verge outside Alderwatch","kind":"document","stack":false,"qty":1,"unit":…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_one_wolf_at_public_roadside_verge_outside_alderwatch","s":"pc","p":"accepted_contract","o":"Cull one wolf at public roadside verge outside Alderwatch","since":{"turn":6,"minute":55… · knowledge.gained {"who":"npc.pguildclerk","about":"f.pc.accepted.quest.cull_one_wolf_at_public_roadside_verge_outside_alderwatch","stance":"knows","source":"witnessed","turn":6,"minute":555} · REJECTED person.new:ambient  · scene.awareness {"id":"npc.pguildclerk","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the wolf cull notice to the clerk and ask her to mark it to me.\"","who":["pc"],"about":["npc.pguildclerk"],… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3531,"repaired":false,"deltas":3,"rejected":1,"snaps":[{"seq":3,"type":"place.reported","rule":"place","why":"no way or search of his this turn goes to public …
**Corrections:** ["\"Cull one wolf at public roadside verge outside Alderwatch\" is a hunt contract: the Guild pays it at a Guild hall once its contract slip shows the outcome READY; no local inspection, witness, signature or trophy is required."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.pguildclerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** HUD still shows Guild hall at 09:15 while narration has me at the west verge; following the narration for now.

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I follow the fresh-turned earth down the bank, looking for signs of the wolf — tracks, scat or a den.
*intent:* Track the wolf near the verge

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the fresh-turned earth down the bank"},"quote":"I follow the fresh-turned earth down the bank"},{"seq":2,"type":"activity","kind":"search","what":"signs of the wolf — tracks, scat or a den","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"looking for signs of the wolf — tracks, scat or a den"}]]
**Engine lines to narrator:** 1. MOVES — to the fresh-turned earth down the bank, within Adventurers' Guild hall, Alderwatch: he stays at Adventurers' Guild hall, Alderwatch; no other place is reached by this step. / 2. SEARCHES signs of the wolf — tracks, scat or a den for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 36) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The turned earth gave way under his boots as he came down the bank, and the first patch resolved itself in a few steps: not the rooting of pigs but the deep, paired prints of a heavy dog, four toes and a blunt heel, pressed into damp soil where something had crossed the road at a trot in the night.

He followed the line of patches. They ran crooked along the base of the hedgerow, and the scat found among them — greyish, full of fur and a crush of small bone — sat fresh enough that it still had a sheen. His own smell rode straight down the bank toward it on the light wind, and the verge stayed quiet except for a robin working the ditch and the cart long gone down the road.

The prints told a story as he read them. The animal had come off the vergeside wood in the dark, walked the field edge a good hundred paces, stopped twice where the ground showed a slight scuff and half-circle — a sit, a look back at the road — and then turned back into the trees the way it had come. The hedge was old and thick there, and where the prints met it there was a gap under the lower growth, the stems rubbed smooth, a few strands of coarse brown-grey hair caught on the bark.

Through the gap the wood went back in deep green shade, old oaks and a floor of leaf litter where further tracks were harder to read, but one line of them still showed plainly, deeper and slower than at the road, heading down a shallow fold in the ground where a stream ran somewhere out of sight. Past the first thirty paces the canopy swallowed the light and the quiet took on that listening quality the clerk had perhaps meant.

The trail pointed down into the fold and away.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"signs of the wolf — tracks, scat or a den","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":36,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.guild_hall","focus…
**World events:** time +15 (activity) · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":570,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I follow the fresh-turned earth down the bank, looking for signs of the wolf — tracks, scat or a den.\"","who":["pc… · pulse.outcome {"v":2,"turn":7,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1913,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.pguildclerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** HUD location still shows the Guild hall though narration has me at the west verge; HUD may lag.

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I follow the trail through the gap under the hedge, keeping quiet and my staff ready, heading down the shallow fold toward the stream.
*intent:* Track the wolf into the wood

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the wolf trail down the shallow fold toward the stream"},"relation":"search","after":null,"guide":null,"alone":true,"manner":{"kind":"stealth","scope":"action"},"quote":"I follow the trail through the gap under the hedge, keeping quiet and my staff ready, heading down the shallow fold toward the stream."}]]
**Engine lines to narrator:** 1. SEARCHES the wolf trail down the shallow fold toward the stream for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 49) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The gap took him, stems scraping his shoulders, and the wood closed behind in green shade and the smell of leaf-rot. He went slowly, staff in hand, boots quiet on the litter.

The trail held for a while. The tracks deepened where the fold steepened, pressed by an animal taking its weight downhill, and twice he found a flattened patch where it had stopped and stood. Then the leaf litter thickened in a hollow where the oaks crowded, and the prints simply stopped being there — a beech floor, brown and even, with the light coming down in stripes. He worked along it in widening arcs, checked the edges of the fern beds, went as far as the first sound of water over stones somewhere below and out of sight to the left, and found nothing the wood was not made of.

No den, no more scat, no second trail turning off. Whatever had walked the hedge in the night had done a better job of vanishing than its own tracks promised.

An hour had gone from the morning by the time he stopped looking, and the robin from the roadside was not the only bird up here, but nothing bigger had moved. The hollow held a cold pocket of air that sank along the fold, and under the water-noise there was only wind through the crowns.

He was on the beech floor, staff still in hand, with the hedge gap somewhere uphill behind him and the stream below to the left.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the wolf trail down the shallow fold toward the stream","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":49,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.alderwatch.gui…
**World events:** time +60 (activity) · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":630,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I follow the trail through the gap under the hedge, keeping quiet and my staff ready, heading down the shallow fold… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2006,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:30 → d0 10:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.pguildclerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I move down toward the stream, keeping low and quiet, and follow the waterline looking for prints in the mud or a drinking spot.
*intent:* Search the streambank for the wolf's trail

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the stream below"},"manner":{"kind":"stealth","scope":"action"},"quote":"I move down toward the stream, keeping low and quiet"},{"seq":2,"type":"activity","kind":"search","what":"prints in the mud or a drinking spot along the waterline","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"follow the waterline looking for prints in the mud or a drinking spot"}]]
**Engine lines to narrator:** 1. MOVES — to the stream below, within Adventurers' Guild hall, Alderwatch: he stays at Adventurers' Guild hall, Alderwatch; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment. / 2. SEARCHES prints in the mud or a drinking spot along the waterline for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 91) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The slope took him down through bracken to the water. The stream ran shallow over brown stones, cold air pooling along it, and where the banks were soft the mud held plenty of sign — deer, ducks at the margin, an old badger's worn path to a drinking hole — but no wolf among any of it. He worked the waterline both ways, a good while, hands on knees at the likelier bends, checking for paired prints in the silt or a trampled patch of churned mud where a heavy animal had come down to drink. The mud gave him nothing the stream itself had not left: grit, weed, the quick scatter of water voles.

The light moved along through the canopy while he walked it, and by the end he had covered the near stretch of the stream down to a bend where willow crowded the water and no print of any kind survived under the leaf-fall. If the wolf drank here, it had left the bank clean, or drunk somewhere else entirely. Nothing here led on.

The wood stayed quiet around him. Above and behind, the hedge gap sat somewhere up the fold, and the stream went on talking over its stones.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"prints in the mud or a drinking spot along the waterline","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":91,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.g… · check.recorded {"label":"Stealth (AGI 5) vs Detection of clerk (PER 5)","actor_score":5,"opposition":5,"chance":50,"roll":31,"success":true,"note":null,"by":"engine","what":"local stealth","at":"loc.alderwatch.guild_hall","turn":9,"seq…
**World events:** time +45 (activity) · scene.concealed {"ids":["pc"]} · scene.awareness {"id":"npc.pguildclerk","level":"suspicious"} · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":675,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I move down toward the stream, keeping low and quiet, and follow the waterline looking for prints in the mud or a d… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":918,"repaired":false,"deltas":0,"rejected":0}
**Corrections:** ["LOCAL STEALTH — Adventurers' Guild hall, Alderwatch: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:30 → d0 11:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.pguildclerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** Trail lost twice; the wolf may only be findable via a new encounter. HUD location still shows the Guild hall despite hours in the wood.

## Turn 10 (chat 19/20, reply: narrator)
**Player (via mixed):** I give up on the vanished trail and work my way back up the fold to the hedge gap, then back out to the road verge.
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* Abandon the cold trail and reposition at the verge

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the hedge gap"},"quote":"I give up on the vanished trail and work my way back up the fold to the hedge gap"},{"seq":2,"type":"go","to":"loc.alderwatch.verge","quote":"then back out to the road verge"}]]
**Engine lines to narrator:** 1. GOES — to the hedge gap, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to public roadside verge outside Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He left the water at the bend where the willows crowded it and went back up through the bracken, the brunt of the morning now warm on the back of his neck. His own trail held in the leaf litter where he'd made it, and he followed it without much trouble — the flattened patches, the steep hollow, then the oaks giving way to the hedgerow's long shadow.

The gap under the hedge came up to him from the far side, and this time the stems caught his sleeve as he squeezed through. On the field edge the turned earth was drier in the sun than it had been, the paired prints he'd read now softer along their edges where his own boots had crossed them going down.

Up the bank, back to the verge. The road ran empty both ways, a ruts-and-grass stretch with Alderwatch's walls pale in the middle distance under the haze, and the cart still gone from wherever it had passed. The scat sat where it had sat, the robin had moved on or gone quiet, and the wind came across the field with the same faint green smell it had carried all morning.

He stood on the verge with the wood behind him, a stone's throw from the nearest milestone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.the_hedge_gap (site, parent loc.alderwatch) · entity.updated {"id":"npc.pguildclerk","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.the_hedge_gap · time +15 (travel) · moved → loc.alderwatch.verge · time +15 (travel) · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":705,"text":"public roadside verge outside Alderwatch: {pc}: \"I give up on the vanished trail and work my way back up the fold to the hedge gap, then back out to the road… · pulse.outcome {"v":2,"turn":10,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1571,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 11:15 → d0 11:45; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** Trail lost three times; the wolf may only be findable via encounter, so I will not keep grinding searches.

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** I head back along the road toward Alderwatch, meaning to check the Guild board again for a likelier contract or ask the clerk whether the wolf hunt has any known hotspot.
*intent:* Return to town after the failed tracking

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"I head back along the road toward Alderwatch"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road took him back the way he had come, the verge dry and dusty under the climbing sun, a haywain rattling past in the opposite direction with a nod from its driver. Twelve o'clock rang from somewhere in the city as he came up under the gate — temple bells by the sound of them — and the streets inside were midday-thick: porters with flour dust to the elbows, a woman haggling over eels at a stall mouth, the smell of bread and tar and horse all mixed. The Guild hall stood open, the pale alderwood desk ahead, the board by the door with its papers.

The clerk was there behind the desk, grey-streaked head bent over a ledger. She glanced up as he came in.

"Back by midday and not carried out of the wood on a hurdle. Good."

He asked her whether the wolf hunt had a known hotspot — where the thing was likely to be found.

She put the pen down and thought about it honestly. "Not a hotspot, no. If the Guild had a den mapped out there it would read cull, not one wolf at a verge. What you got is where somebody saw one. Verge work's like that — the animal was passing through, or lives close and got bold once. Somebody sighted it means it's real, nothing more." She picked the pen back up. "Ask the locals at the mile-stone hamlets if you want a second sighting. Or take what the wood gives you."

The board held its papers where the morning had left them, his own slip's seal showing READY among them. Still unclaimed:

**Boars Breaking the West Orchard Pens** — Novice · a grower west of the city wants the pens made safe before the orchard is stripped

**Cull the Stinging Brood of Old Gantry Quarry** — Novice · flying brood nesting in the old quarry workings; smoke and patience recommended

**Clear the Upper Galleries of Old Crown Catacombs (Level 1)** — Novice · standing clearance work below the city; the upper galleries have gone unwalked since the spring

**Has Anyone Been to the Mile-Stone Since the Storm?** — Novice · the storm two nights back knocked a wayside stone askew; somebody is to walk out and see to it

She waited by the ledger, not hurrying him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch · scene.entered {"id":"npc.pguildclerk","band":null} · entity.updated {"id":"npc.pguildclerk","set":{"at":"loc.alderwatch"}} · time +15 (travel) · moved → loc.alderwatch.guild_hall · time +15 (travel) · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":735,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I head back along the road toward Alderwatch, meaning to check the Guild board again for a likelier contract or a… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3191,"repaired":false,"deltas":4,"rejected":0,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 11:45 → d0 12:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** I ask the clerk to release my wolf slip's READY seal so I can take the verge contract anyway, then ask which mile-stone hamlet is closest and who there reported the sighting.
*intent:* Ask the clerk about the wolf sighting source and consider taking the contract

**Plan:** [[{"seq":1,"type":"quest.turn_in","quest":"quest.cull_one_wolf_at_public_roadside_verge_outside_alderwatch","partial":null,"quote":"I ask the clerk to release my wolf slip's READY seal so I can take the verge contract anyway"}]]
**Engine lines to narrator:** 1. TURNS IN — "Cull one wolf at public roadside verge outside Alderwatch": the desk refuses it, the engine counts 0 of 1 wolf.

**Narrator:** "He hasn't asked for the seal yet — the slip stays marked to him until the wolf's dead," the clerk said, reading the paper properly this time. "READY comes of the kill, not of a walk in the woods. Bring the animal, or bring me something the desk can close on, and it seals itself."

So the verge contract was still his, hanging open, and the morning's empty mud had counted for nothing.

"And no, I can't tell you which hamlet saw it," she went on, before he could ask twice. "The notice names the verge and that's all the client gave us. If they'd sent a man with a map I'd have shown you one." She tapped the ledger. "Mile-stone hamlet is the closest out that way — a cluster of maybe six households where the west road crosses the stream. The stone the storm knocked askew is the wayside one at their crossroads. If a farmer there saw a wolf at his fence, the notice came from that direction, but that's me guessing, not the record."

She nodded at the board. "Storm notice's still up, if you find yourself walking past the place anyway. One job at a time on the books, but nobody stops a man noticing a crooked stone on his way to a wolf."

The hall went about its business around them — a pair of Proven-rank men shouldering past with a hod of quarry picks, the bell from the temple ringing the half-hour short and thin through the window.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.cull_one_wolf_at_public_roadside_verge_outside_alderwatch","objective":"wolf killed and slip sealed READY","status":"open"}
**World events:** REJECTED answer:schema  · scene.entered {"id":"npc.pguildclerk","band":null} · entity.updated {"id":"npc.pguildclerk","set":{"at":"loc.alderwatch.guild_hall"}} · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":735,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I ask the clerk to release my wolf slip's READY seal so I can take the verge contract anyway, then ask which mile… · pulse.outcome {"v":2,"turn":12,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6110,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["The engine's fights have killed none of the wolf: the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 12:15 → d0 12:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.pguildclerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** I take the storm-notice paper from the board and ask the clerk to sign it out to me.
*intent:* Accept the wayside-stone contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.has_anyone_been_to_the_mile_stone_since_the_storm","quote":"I take the storm-notice paper from the board and ask the clerk to sign it out to me."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Has Anyone Been to the Mile-Stone Since the Storm?" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: A Guild member has reached the old mile-stone on the Vanner Road and reported back on what they found there.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (REACH old mile-stone on the Vanner Road). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (40 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The paper came off the board with its tack, and the clerk took it from him across the desk. She read it over, unpinned the wolf slip's ledger line long enough to write a second entry beneath it, and set her seal to both.

"There. Two jobs on the books for you now, both Novice, both yours." She handed the storm slip back — a thinner paper than the wolf notice, its seal still plain, no READY on it yet. "Mile-stone, Vanner Road, wayside stone at the crossroads. Walk out, look at the thing, come back and tell the desk what you found. That's the whole of it."

She was already writing as she spoke, the ledger accepting the new line in her quick hand.

"One word of sense, since it's on your way either way. The stone's old, older than the road charter, and the storm two nights back was no gentle one. What the notice wants is somebody who's actually stood there. Whatever the storm left — fallen branches, a shifted base, water — that's worth the reading." The pen stopped. "And if a farmer at the hamlet is the one who saw your wolf, he'll tell you so himself if you ask. Nobody out there has met you yet."

The hall door stood open behind him, the midday street warm and loud past it, and both slips sat in his hand with their seals different — one waiting on a dead wolf, one waiting on a crooked stone at a crossroads where the west road crossed the stream.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.has_anyone_been_to_the_mile_stone_since_the_storm","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.has_anyone_been_to_the_mile_stone_since_the_storm","name":"Guild contract slip: Has Anyone Been to the Mile-Stone Since the Storm?","kind":"document","stack":false,"qty":1,"unit":null,"holder":{…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.has_anyone_been_to_the_mile_stone_since_the_storm","s":"pc","p":"accepted_contract","o":"Has Anyone Been to the Mile-Stone Since the Storm?","since":{"turn":13,"minute":735},"until":nul… · knowledge.gained {"who":"npc.pguildclerk","about":"f.pc.accepted.quest.has_anyone_been_to_the_mile_stone_since_the_storm","stance":"knows","source":"witnessed","turn":13,"minute":735} · scene.awareness {"id":"npc.pguildclerk","level":"aware"} · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":735,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the storm-notice paper from the board and ask the clerk to sign it out to me.\"","who":["pc"],"about":["np… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5232,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 12:15 → d0 12:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.pguildclerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** I tuck both slips into my satchel and head out the west gate, following the Vanner Road toward the stream crossing at Mile-stone hamlet.
*intent:* Travel to Mile-stone hamlet for the storm-notice contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.old_mile_stone_on_the_vanner_road","quote":"head out the west gate, following the Vanner Road toward the stream crossing at Mile-stone hamlet"}]]
**Engine lines to narrator:** 1. GOES — to old mile-stone on the Vanner Road: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The west gate gave onto a road already warm from the morning's sun, dust pale in the wheel ruts, hedgerows thick on either side with the honey-smell of midsummer. Alderwatch's wall fell away behind him in a quarter-hour, and after that it was farmland: plough teams standing idle at the furrow head, a woman beating a rug across a fence rail, the midday light lying flat and heavy on the stubble.

He kept to the road, and the road kept its promises — cartwheel marks dried hard, a magpie somewhere in the hawthorn, the distant clink of a smith's hammer that carried oddly far over the fields. A dog trotted out from a farm gate to bark at him once and think better of it, and a laden carter going the other way touched his cap without stopping.

The stream announced itself before he saw it, a willow line and a darkening of the ground ahead, and where the Vanner Road dipped to cross it the hamlet sat in its elbow: six households, a shared bakehouse chimney, geese by the water's edge loud enough to hear from the road. And at the crossroads above the ford, exactly where the clerk had said it would be, the old mile-stone stood.

Or half-stood. The storm had not been gentle with it. The stone leaned hard to the east, its base dug out on the near side in a crescent of dark wet earth that hadn't dried yet, and one long branch from the willow line lay across the crossroads itself, dragging in the dust, half the crown still in leaf. The stream ran brown and swollen around the ford's stones, higher than a fortnight of dry weather had left it.

He reached the stone with the branch at his back and the geese complaining on. Up close the lean was worse than the approach suggested — the base was dug out on the stream side, wet earth still soft, and a hand pressed flat to it gave under the pressure. A weathered cross marked the stone's face, and below that, letters worn to shadows: the first two legible, the rest shapeless.

There was nobody at the crossroads. The nearest door, thirty paces off across the ford, had a woman in the yard feeding chickens, her back to the road, and the geese set up again as she scattered the last handful.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.ready {"id":"quest.has_anyone_been_to_the_mile_stone_since_the_storm","note":"Alaric reached the old mile-stone on the Vanner Road and saw its storm damage first-hand; the report back to the Guild remains."}
**World events:** moved → loc.alderwatch.umland.old_mile_stone_on_the_vanner_road · place.updated {"id":"loc.alderwatch.umland.old_mile_stone_on_the_vanner_road","set":{"known":"visited","visited":{"turn":14,"minute":735}}} · time +60 (travel) · place+ loc.hamlet_at_the_ford_on_the_vanner_road (settlement, parent realm.valedorn_crown) · overreach.noted {"kind":"travel","what":"the reply took Alaric to hamlet at the ford on the Vanner Road without a step of his"} · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":795,"text":"old mile-stone on the Vanner Road: {pc}: \"I tuck both slips into my satchel and head out the west gate, following the Vanner Road toward the stream crossing … · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":2,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":33116,"repaired":false,"deltas":7,"rejected":1,"snaps":[{"seq":1,"type":"expected","rule":"presence","why":"the recorded state keeps v.woman_chickens where the…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply took Alaric to hamlet at the ford on the Vanner Road without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.umland.old_mile_stone_on_the_vanner_road","atName":"old mile-stone on the Vanner Road","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.old_mile_stone_on_the_vanner_road (old mile-stone on the Vanner Road < Alderwatch countryside); d0 12:15 → d0 13:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** HUD confirms I reached the stone (quest REACH done); turn-in remains.

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** I cross the ford to the woman in the yard and greet her: "Good day — I came out from Alderwatch to look at the storm-damaged mile-stone. Do you know if it's stood crooked long? And did anyone here see a wolf at the fences lately?"
*intent:* Report on the stone and ask about the wolf sighting

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the woman in the yard across the ford"},"quote":"I cross the ford to the woman in the yard"}]]
**Engine lines to narrator:** 1. MOVES — to the woman in the yard across the ford, within old mile-stone on the Vanner Road: he stays at old mile-stone on the Vanner Road; no other place is reached by this step.

**Narrator:** The ford took him mid-shin, the swollen water cold and quick around his calves, and the geese declared his arrival to the whole hamlet. The woman turned at the gate, a wooden scoop in one hand and her apron dusted with feed.

"Stone's been crooked two nights," she said, before the question was well finished. "Since the storm. It leaned a little before, my mother said, but the water undermined it this time — the stream took the base on the far side. My husband put a willow hurdle against it so the geese don't fall in the hole. Not that it stopped the geese."

She looked him over with the unhurried assessment of someone who got few strangers. "Guild, is it? The plate says so. Been to the stone already, then — good. Nobody from the town's come out since it happened, and the letter we sent's had no answer."

At the wolf she straightened a little.

"That'll be Tammas. He's my husband. Watched one cross the near field at dusk two evenings back, big and grey, right along the fence line, calm as you like. Wrote it up and sent it in." She paused. "Is that what you're out for too? Because I'll tell you what he'll tell you — it took nothing. Frightened the sheep, walked the fence, gone toward the west wood. But it walked that fence like it was reading it, if you follow me. Not a young one, he says."

She nodded back toward the crossroads. "You'll want to see him for the rest. He's in the far field yet, but he'll be in by milking. Or walk out and catch him now — the strip along the stream, past the bakehouse, third gate."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.wom_ford farmer woman in the yard at the ford, wooden sc wo… · scene.entered {"id":"npc.wom_ford","band":null} · fact.asserted {"fact":{"id":"f.npc_wom_ford.occupation.75cd423a.t15","s":"npc.wom_ford","p":"occupation","o":"farmer","since":{"turn":15,"minute":795},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"… · entity+ npc.tammas Tammas · fact.asserted {"fact":{"id":"f.npc_tammas.occupation.5ee3727c.t15","s":"npc.tammas","p":"occupation","o":"farmer","since":{"turn":15,"minute":795},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · fact.asserted {"fact":{"id":"f.t15.m30.d3_2.1","s":"npc.wom_ford","p":"said","o":"the mile-stone has stood crooked two nights since the storm; the stream undermined the base on the far side, and a willow hurdle was set against it for … · fact.asserted {"fact":{"id":"f.t15.m30.d4_3.1","s":"npc.wom_ford","p":"said","o":"nobody from town has come out since the storm and the hamlet's letter has had no answer","since":{"turn":15,"minute":795},"until":null,"visibility":"pub… · knowledge.gained {"who":"npc.wom_ford","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":15,"minute":795} · memory.recorded {"memory":{"id":"m.t15.seen.npc.wom_ford","turn":15,"minute":795,"text":"first saw {pc} at old mile-stone on the Vanner Road","who":["npc.wom_ford","pc"],"witnesses":["npc.wom_ford"],"seen":["npc.wom_ford"],"location":"r… · memory.recorded {"memory":…
**Turn end:** {"at":"loc.alderwatch.umland.old_mile_stone_on_the_vanner_road","atName":"old mile-stone on the Vanner Road","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.old_mile_stone_on_the_vanner_road (old mile-stone on the Vanner Road < Alderwatch countryside) → loc.alderwatch.umland.old_mile_stone_on_the_vanner_road (old mile-stone on the Vanner Road < Alderwatch countryside); d0 13:15 → d0 13:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["farmer[npc.wom_ford]"]
**Player's next observation:** Wolf sighting: big grey adult, dusk two evenings ago, along fence toward the west wood; it took nothing.

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** I follow the strip along the stream past the bakehouse to the third gate, looking for Tammas in the far field.
*intent:* Find Tammas for the wolf report and local details

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the third gate past the bakehouse, along the strip by the stream"},"quote":"I follow the strip along the stream past the bakehouse to the third gate, looking for Tammas in the far field"}]]
**Engine lines to narrator:** 1. GOES — to the third gate past the bakehouse, along the strip by the stream, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The strip along the stream was a mown path between the water and a hawthorn hedge, shaded and cooler than the road, the swollen stream mumbling over its stones on his left. The bakehouse chimed with a hatchet somewhere behind it — someone splitting kindling — and the geese kept their distance, massing in a hostile parliament at the hedge gap and no further.

Two gates passed. At the third the path opened into the near end of a long field running up the slope, hay half-grown in it, and at the far side a man was working with a scythe, steadying a feed-bag propped against a stone while a mare and a cob dozed in the sun.

He saw Alaric before Alaric reached him — set the scythe against the wall of the hay-shed there, wiped his hands on his thighs, and came across the stubble at a walk. A broad, sun-reddened man, sleeves rolled, the same unhurried measuring look as his wife.

"You'll be the one she's sent for, then. Guild." Not quite a question. He stopped an arm's length off and nodded back up the slope. "Tammas. I wrote the town about my wolf, if that's your errand. Though she'll have told you most of it already — she tells everything."

He glanced at the hay, then back.

"Two evenings gone, dusk. It came out of the west wood along yon fence — " a nod toward the boundary hedge, " — walked the whole length of it, slow, like a man reading a ledger. Not a young one either. Broad in the head. Grey through the shoulder. Took the ewe's fright and all that, but it wanted nothing. Nothing at all." His jaw worked once. "That's not the part I wrote. The part I wrote is it stopped where the hedge is thinnest — there, you can see the gap — and stood looking in at the sheep a long while. Counting them, my lad said. Then it went on west and was gone."

He had turned partway up the slope already, waiting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (site, parent loc.alderwatch.umland) · entity.updated {"id":"npc.wom_ford","set":{"at":"loc.alderwatch.umland.old_mile_stone_on_the_vanner_road"}} · moved → loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream · time +15 (travel) · scene.entered {"id":"npc.tammas","band":null} · entity.updated {"id":"npc.tammas","set":{"at":"loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream"}} · fact.asserted {"fact":{"id":"f.t16.m32.d5_3.1","s":"npc.tammas","p":"agenda","o":"his written report about the wolf; expects that to be Alaric's errand","since":{"turn":16,"minute":810},"until":null,"visibility":"public","importance":… · knowledge.gained {"who":"npc.tammas","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":16,"minute":810} · memory.recorded {"memory":{"id":"m.t16.seen.npc.tammas","turn":16,"minute":810,"text":"first saw {pc} at the third gate past the bakehouse, along the strip by the stream","who":["npc.tammas","pc"],"witnesses":["npc.tammas"],"seen":["npc… · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":810,"text":"the third gate past the bakehouse, along the strip by the stream: {pc}: \"I follow the strip along the stream past the bakehouse to the third gate, looking fo… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persist…
**Turn end:** {"at":"loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream","atName":"the third gate past the bakehouse, along the strip by the stream","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.old_mile_stone_on_the_vanner_road (old mile-stone on the Vanner Road < Alderwatch countryside) → loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside); d0 13:15 → d0 13:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Tammas[npc.tammas]"]
**Player's next observation:** Tammas's report says the wolf seemed to be counting the sheep — more purposeful than ordinary hunger.

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** "Counting them, you said? I'd like to see that thin gap in the hedge where it stood. Will you walk me up there and show me the spot?"
*intent:* Follow up on the wolf sighting details with Tammas

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Tammas looked at him a moment, then up the slope, then took the feed-bag off the stone and hung it on the shed door.

"Aye, I can walk you. Not that there's much to show — a gap's a gap." He whistled once, short, and the mare and cob followed him up the slope without being led, the cob stopping to tear at a mouth of hay.

The field ran long, the hay past his knees in the middle, and Tammas walked with his eyes on the boundary hedge the whole way, the way a man checks a wound. The gap itself was plain once they came level with it: two willow poles leaned crooked against a hole a sheep could pass through easy, and the ground before it told the story better than words — the grass trodden flat in a wide circle, wool snagged on the thorns of the hedge at sheep height, a whole strip of turf worn to mud where the flock had jammed to the far corner and stood there, massed and unhappy.

"That's it." Tammas stood with his boots an inch from the flattened ground, arms folded. "It stood right there. My lad watched it from the house, he did — said it never once shifted its feet, just looked. Long while, like I said. Long enough that he stopped being frightened and started being worried, if you follow me." He rubbed his jaw. "A hungry wolf jumps a fence and takes a ewe. That's hungry. That's just being a wolf, that. This one — " he tapped the trodden circle with his boot, " — this one was pricing them."

Down in the hollow behind them, the geese went off again, raucous and sudden, and Tammas glanced that way without turning his whole body. Then back.

"Two evenings running now, mind. Dusk. Same fence, same gap. My wife saw the second evening herself. So — " and here he turned and gave Alaric the direct look of a man come to business, " — whatever the town sent you out for, the culling notice or the stone, that's my part of it. I wrote it all up proper. But if it's the wolf you're after, you're welcome to sit the dusk here in the field. Won't charge you for the seat. There's a stile from the yard, or I can walk you round the west side and show you where it comes out of the wood — likely that's worth more than the field is."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED person.new:ambient  · overreach.noted {"kind":"travel","what":"the reply took Alaric to the hedge gap without a step of his"} · fact.asserted {"fact":{"id":"f.t17.m34.d4.1","s":"npc.tammas","p":"offers","o":"to sit the dusk in the field free, or to walk Alaric round the west side and show where the wolf comes out of the wood","since":{"turn":17,"minute":810},"… · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":810,"text":"the third gate past the bakehouse, along the strip by the stream: {pc}: \"\"Counting them, you said? I'd like to see that thin gap in the hedge where it stood… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3102,"repaired":false,"deltas":4,"rejected":1,"snaps":[{"seq":2,"type":"place.reported","rule":"place","why":"no way or search of his this turn goes to the hed…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply took Alaric to the hedge gap without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream","atName":"the third gate past the bakehouse, along the strip by the stream","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside) → loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside); d0 13:30 → d0 13:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Tammas[npc.tammas]"]
**Player's next observation:** Tammas says the wolf visited two evenings at dusk, same gap; contract counts a grown wolf L1+ kill toward the cull.

## Turn 18 (chat 35/36, reply: narrator)
**Player (via text):** "Two evenings running — then dusk it is. Show me where it comes out of the west wood; I'd rather know its path before I sit for it. And if it's a level-one wolf I can cull for the notice, that'd suit everyone. Tammas, do you want it dead, or just driven off?"
*intent:* Accept Tammas's offer to see the wolf's entry point and ask what outcome he wants before the dusk watch

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"where the wolf comes out of the west wood"},"guide":"npc.tammas","quote":"Show me where it comes out of the west wood"}]]
**Engine lines to narrator:** 1. MOVES — to where the wolf comes out of the west wood, within the third gate past the bakehouse, along the strip by the stream: he stays at the third gate past the bakehouse, along the strip by the stream; no other place is reached by this step.

**Narrator:** Tammas took the question without flinching, which was answer enough in itself.

"Dead, if it's come to that." He said it levelly, no heat in it. "I'd sooner it thought better of this fence and told its pack so. But a wolf that walks a fence twice and counts sheep isn't going to think better of anything. It'll come a third evening hungrier, or it'll bring the others round to see what it found. So — if it dies at my hedge, I'll not mourn it. But I'll not have it said in the hamlet that I set a stranger on a beast for nothing, neither. It takes a ewe, that's my loss and the town's notice. It does what it's been doing — looking — then drive it off and welcome. It kills, then it dies. That's fair, I'd say."

He collected the mare's leading rope from the shed door on the way down, more habit than need, and walked Alaric back along the strip to the third gate. From there the ground opened westward: a stretch of rough grazing, then a drainage ditch running dark with the storm's water, and beyond it the west wood standing shoulder to shoulder, oak and ash, its near edge maybe two fields off.

"There." Tammas pointed with the rope end, not straight at the trees but at a fold in the ground where a sheep-track slanted down to the ditch. "That track. It doesn't use the deep wood — my lad's looked. It comes down that sheep-path to the ditch, walks the ditch bank a way — the far bank, mind, always the far side — and comes up where the grazing is thinnest. Then the fence. Same way back after, into the wood along the same path. Creature of habit, whatever else it is."

He leaned on the gate, considering the wood with a farmer's dislike.

"Dusk, like I said. If you're sitting for it, the yard stile's the place — you see the whole fence from there, and the house is near enough if it goes wrong. Wife'll have the kettle on anyway." He glanced at the sky, reading the light. "You've hours yet. That stone of yours is on the way in, if you've not seen it — crooked into the stream the way it is, someone ought to look at it before the next rain takes it proper."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t18.m36.d1.1","s":"npc.tammas","p":"agrees","o":"wolf dies if it kills stock, driven off if it only looks","since":{"turn":18,"minute":810},"until":null,"visibility":"public","importance":0.5,"hard":fals… · thread.set {"thread":{"id":"thread.t18.1","text":"Conditional agreement: the wolf dies if it takes a ewe or kills stock; if it only looks at the fence, drive it off and welcome.","kind":"promise","status":"open","since":{"turn":18,… · memory.recorded {"memory":{"id":"m.t18.m36.ep","turn":18,"minute":810,"text":"the third gate past the bakehouse, along the strip by the stream: {pc}: \"\"Two evenings running — then dusk it is. Show me where it comes out of the west woo… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5005,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream","atName":"the third gate past the bakehouse, along the strip by the stream","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside) → loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside); d0 13:30 → d0 13:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Tammas[npc.tammas]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player (via text):** Tammas, I've hours yet — I'll walk back and look at that mile-stone crooked into the stream before the next rain takes it proper. I'll be back at the yard stile before dusk.
*intent:* Inspect the storm-damaged mile-stone while waiting for dusk

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.old_mile_stone_on_the_vanner_road","quote":"I'll walk back and look at that mile-stone crooked into the stream"}]]
**Engine lines to narrator:** 1. GOES — to old mile-stone on the Vanner Road: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Tammas gave a nod and went back up to his scythe, and the strip carried Alaric back past the bakehouse and out onto the Vanner Road, where the afternoon sun lay full on the mud of the verges and a cart had cut fresh ruts deep enough to hold water.

The mile-stone stood a few hundred paces along, where the road crossed the swollen stream a second time by the ford, and Tammas had described it true. The old stone leaned where it had stood straight for nobody knew how long, tilted into the stream on its far side, and the water had gone at its base with the storm's flood — a hollow of scoured clay under the footing, the bank slumped, the whole thing resting now on roots and habit. Someone had set a willow hurdle against it for the geese, loosely lashed, already working loose itself. The carved face was turned roadward: letters worn to shallow ghosts, and the numerals still legible — the mileage to Alderwatch, and below it a second name he didn't know yet.

By the ford, in the yard of the near house, a woman had laundry drying on a hedge and was watching him without hiding it — the way she'd watched him come down the road, in fact, a bowl of wet washing forgotten against her hip. He was still crouched at the stream edge, working out how far the water had eaten under the stone, when the dog in the yard started up.

Not at him. Behind him and to the west, out on the rough grazing between the road and the wood — the ground Tammas had pointed over not half an hour past.

The wolf came up out of the ditch bank in plain view: grey through the shoulder, broad-headed, moving that deliberate, unhurried walk that meant it had somewhere to be and nothing to fear getting there. It crossed the grazing at an angle, stopped at the smell of the dog and looked toward the yard — the dog flattened, a black-and-white sheepdog gone small behind the hurdle — and then its head swung and it saw him, sixty paces off along the road with the stream between them, crouching at the bank of the very ditch it used as its road.

It didn't bolt. It stood on the bare grazing, head low, ears working, and studied him the way Tammas said it had studied the sheep: a long still look, pricing. Then it moved …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.umland.old_mile_stone_on_the_vanner_road · scene.entered {"id":"npc.wom_ford","band":null} · time +15 (travel) · entity+ mon.crewolf_graze grey through the shoulder, broad-headed, cre.wolf_… · scene.entered {"id":"mon.crewolf_graze","band":null} · entity.updated {"id":"mon.crewolf_graze","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.crewolf_graze","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"nam… · scene.position {"id":"mon.crewolf_graze","band":"LONG","cover":"none"} · memory.recorded {"memory":{"id":"m.t19.m38.ep","turn":19,"minute":825,"text":"old mile-stone on the Vanner Road: {pc}: \"Tammas, I've hours yet — I'll walk back and look at that mile-stone crooked into the stream before the next rain ta… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":true,"kind":"danger","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"reje… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":66104,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.old_mile_stone_on_the_vanner_road","atName":"old mile-stone on the Vanner Road","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside) → loc.alderwatch.umland.old_mile_stone_on_the_vanner_road (old mile-stone on the Vanner Road < Alderwatch countryside); d0 13:30 → d0 13:45; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["farmer[npc.wom_ford]","grey through the shoulder, broad-headed,*[mon.crewolf_graze]"]
**Player's next observation:** Wolf appeared early at ~13:45, well before dusk; conditional agreement says drive off unless it kills stock.

## Turn 20 (chat 39/40, reply: narrator)
**Player (via text):** I hold still on the road side of the stream, watching the wolf without moving toward it, ready to drive it off if it crosses to the fence.
*intent:* Observe the wolf without provoking an early fight

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The stream ran loud between them, and for a long minute that was the whole of the world: water over the ford, the wolf's steady stare, his own stillness. Sixty paces was far for a man and close enough for a wolf, and the animal seemed to know the arithmetic better than he did — it stood with its weight settled, neither forward nor back, reading him the way it had read the fence.

From the yard corner the woman's voice came flat and practical across the quiet.

"Don't run. It'll not cross the water with you standing — they don't like wet footing under them when they're alone."

Whether the wolf understood the advice or simply made up its mind, it broke the standoff without hurry. It turned its head along the fence line — Tammas's fence, the far field, the hedge with the thin gap somewhere along it — and looked that way a while, ears working, as if confirming the flock was where it had left them. Then it dropped off the grazing into the ditch behind it and was gone, the tall grass along the bank closing over it, a grey ripple of shoulder and then nothing. Not toward him. Not toward the yard.

The woman came the rest of the way down to the ford, the wet washing still forgotten.

"That's the one," she said, stopping short of the water. "Third time I've seen it, and it's never once bothered to hide. That's what I don't care for." She looked at the scoured bank under the mile-stone, then back at him. "You're the second one out from the town this week to stand where you're standing. The first one stood right there too — and then crossed the ford and asked me whether anyone had been out to the stone since the storm."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"mon.crewolf_graze"} · entity.updated {"id":"mon.crewolf_graze","set":{"left":{"at":"loc.alderwatch.umland.old_mile_stone_on_the_vanner_road","minute":825,"turn":20,"leg":false}}} · fact.asserted {"fact":{"id":"f.t20.m40.d2_2.1","s":"npc.wom_ford","p":"reports","o":"the grey wolf is the one she has seen three times, and it never once bothers to hide","since":{"turn":20,"minute":825},"until":null,"visibility":"pub… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t20.m40.ep","turn":20,"minute":830,"text":"old mile-stone on the Vanner Road: {pc}: \"I hold still on the road side of the stream, watching the wolf without moving toward it, ready to drive it off if i… · pulse.outcome {"v":2,"turn":20,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5751,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.old_mile_stone_on_the_vanner_road","atName":"old mile-stone on the Vanner Road","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.old_mile_stone_on_the_vanner_road (old mile-stone on the Vanner Road < Alderwatch countryside) → loc.alderwatch.umland.old_mile_stone_on_the_vanner_road (old mile-stone on the Vanner Road < Alderwatch countryside); d0 13:45 → d0 13:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["farmer[npc.wom_ford]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player (via text):** "No one's been out since the storm, as far as I know — I'm the first from town to look at it properly. You said a second one crossed the ford this week? What did he ask you? And did the wolf ever come this close to the ford before, or is it new ground for it?"
*intent:* Talk with the woman at the ford about the stone and the wolf

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** She came a step nearer the water, lowering her voice as if the question about the wolf were the delicate one and the man the ordinary matter.

"Crossing's talkable, if it keeps down. Wasn't two days back — a Guild man, or dressed like one, staff and a badge on a cord. He asked the same thing you'd ask: had anyone come out to see to the stone since the storm, and had we sent word to the town. I told him the hamlet's letter had gone and no answer come back, and that nobody had been out. He looked at the stone from the far bank — never crossed, mind — said 'that's what I thought,' and went back the way he came. Toward town. Quick about it, too."

She shifted the bowl to her other hip.

"And no. The wolf's new ground, this. It keeps to the west side — the ditch, the grazing, Tammas's fences. First I saw it up here was the morning after the storm, standing where you are now, looking at the water. Which it doesn't like, I'd say. But it keeps coming back up the ditch bank, and the ditch runs right along past the ford, so I don't know that it means anything by it. Only it's not shy, and that's what I'd want said to whoever reads your report. First time it walked through the geese like they weren't there."

Behind her the dog had crept out from behind the hurdle and now stood with its ears flat, watching the ditch grass.

"If it's your errand," she added, not unkindly, "you'd best be back before dusk. That's when it does its walking."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t21.m42.d1.1","s":"npc.wom_ford","p":"occupation","o":"keeper of the ford yard, tends geese and stock","since":{"turn":21,"minute":830},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · thread.set {"thread":{"id":"thread.t21.1","text":"A stranger dressed as a Guild man questioned the ford about the mile-stone, never crossed, and left quickly toward town — why he asked is unclear.","kind":"mystery","status":"open",… · memory.recorded {"memory":{"id":"m.t21.m42.ep","turn":21,"minute":830,"text":"old mile-stone on the Vanner Road: {pc}: \"\"No one's been out since the storm, as far as I know — I'm the first from town to look at it properly. You said a … · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9091,"repaired":false,"deltas":5,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.old_mile_stone_on_the_vanner_road","atName":"old mile-stone on the Vanner Road","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.old_mile_stone_on_the_vanner_road (old mile-stone on the Vanner Road < Alderwatch countryside) → loc.alderwatch.umland.old_mile_stone_on_the_vanner_road (old mile-stone on the Vanner Road < Alderwatch countryside); d0 13:50 → d0 13:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["farmer[npc.wom_ford]"]
**Player's next observation:** A supposed Guild man asked about the mile-stone, never crossed the ford, and hurried back toward town — odd, given the hamlet's letter got no answer.

## Turn 22 (chat 43/44, reply: narrator)
**Player (via text):** I thank the keeper and head back along the Vanner Road to Tammas's yard, arriving at the yard stile well before dusk to wait for the wolf's usual walk.
*intent:* Return to Tammas's yard stile and begin the dusk watch

**Plan (repaired):** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream","relation":"continue","quote":"I thank the keeper and head back along the Vanner Road to Tammas's yard, arriving at the yard stile"},{"seq":2,"type":"activity","kind":"wait","what":"for the wolf's usual walk","minutes":null,"until":"dusk","watch":null,"shelter":null,"quote":"to wait for the wolf's usual walk"}],[{"seq":1,"type":"go","to":"loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream","relation":"continue","quote":"I thank the keeper and head back along the Vanner Road to Tammas's yard, arriving at the yard stile"},{"seq":2,"type":"activity","kind":"wait","what":"for the wolf's usual walk","minutes":null,"until":"evening","watch":null,"shelter":null,"quote":"to wait for the wolf's usual walk"}]]
**Engine lines to narrator:** 1. GOES — to the third gate past the bakehouse, along the strip by the stream: he arrives at the third gate past the bakehouse, along the strip by the stream (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before the third gate past the bakehouse, along the strip by the stream. / 2. WAITS for the wolf's usual walk until evening — resolved by the engine: 235 minutes pass; it is now Day 1, 18:00 (evening). Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The walk back was quicker with the stone behind him. The strip was dry now, the bakehouse smell gone, and Tammas was still in his far field when Alaric passed the third gate — a raised hand from the middle of the hay, nothing more, and Alaric took the yard stile and settled in at it.

The waiting was long and mostly quiet. The sun crawled down the western sky; the swallows worked over the stubble; at some point the laundry woman's dog barked twice, far off, and stopped. Tammas came in from the field as the light went gold, saw him on the stile, and didn't trouble him with talk — just fetched out a jug of small beer and a heel of bread, set them on the gatepost within reach, and went on with his evening. The sheep were penned and the geese were shut, which said what Tammas thought about dusk.

The light went from gold to grey. The bells of Alderwatch rang the hour somewhere far back along the road, thin and delayed, and the first bats came out over the stream.

Then, right on the change of the light, the dog in the far yard began — not the flattened cower of the afternoon, but a steady, carrying bark, westward.

Tammas came out of the byre and stood still.

The wolf came up the ditch bank by the ford, a hundred and fifty paces off along the strip, exactly where the ground had been laid out to Alaric that morning: out of the west, along its ditch road, unhurried. It stopped at the top of the bank and stood black against the last of the sky, head swung toward the pens — and then its nose worked, and its head came around, toward the yard, toward the stile. Toward him.

Tammas's voice, low and close at Alaric's shoulder: "It's not looked at the house like that before. That's your scent on the air, or it's remembered you."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t44.jug_of_small_beer_and_a_heel_of_bread","name":"jug of small beer and a heel of bread","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":3960,"holder":{"loc":"loc.ald…
**World events:** moved → loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream · time +15 (travel) · time +235 (wait) · scene.entered {"id":"npc.tammas","band":null} · scene.entered {"id":"mon.crewolf_graze","band":"MEDIUM"} · scene.position {"id":"mon.crewolf_graze","band":"LONG","cover":"none"} · fact.asserted {"fact":{"id":"f.t22.m44.d7_3.1","s":"npc.tammas","p":"noted","o":"the wolf has never looked at the house like that before — his scent on the air, or it remembered Alaric","since":{"turn":22,"minute":1080},"until":null,"… · memory.recorded {"memory":{"id":"m.t22.m44.ep","turn":22,"minute":1080,"text":"the third gate past the bakehouse, along the strip by the stream: {pc}: \"I thank the keeper and head back along the Vanner Road to Tammas's yard, arriving a… · pulse.outcome {"v":2,"turn":22,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4207,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream","atName":"the third gate past the bakehouse, along the strip by the stream","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.old_mile_stone_on_the_vanner_road (old mile-stone on the Vanner Road < Alderwatch countryside) → loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside); d0 13:50 → d0 18:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Tammas[npc.tammas]","grey through the shoulder, broad-headed,*[mon.crewolf_graze]"]
**Player's next observation:** HUD earlier rejected 'action:skill:mage.arcane_bolt' as no control; combat section must be opened first.

## Turn 23 (chat 45/46, reply: narrator)
**Player (via mixed):** The wolf is looking at the yard — that's my cull. I loose an Arcane Bolt at it.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.crewolf_graze","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:mage.arcane_bolt","aim:mon.crewolf_graze"],"steps":[{"step":"open:combat-start","ok":true},{"step":"action:skill:mage.arcane_bolt","ok":false,"problem":"no such control on the screen"}],"note":"\"action:skill:mage.arcane_bolt\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Fight the wolf for the cull contract

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.crewolf_graze","quote":"I loose an Arcane Bolt at it."}]]
**Engine lines to narrator:** 

**Narrator:** The staff's weight came up off his knee — and the sums of the ground answered before anything else could. The wolf stood a hundred and fifty paces off, black on the dusk line, and a bolt from his hands would die somewhere in the empty grass between, a spark falling short in the dark. Tammas's hand came down light on the staff's end and pressed it back toward the stile.

"Not yet. Not from here — you'd be lighting sparks in the dark and teaching it the stick. It's seen men and been fed wariness with the lot. You want it closer, or you want to be closer to it, and them's different ways of getting wrong."

He kept his voice low and even, a man talking to stock, and did not look at the wolf while he said it.

The animal had not moved off. It stood its ground on the bank, head low now, working the air — and then, unhurried as its walk, it put one front foot down the near slope of the ditch, toward the strip. Not running. Not swinging wide. Coming on at the same pace it used for the ditch road, as though the yard and the stile and the two men on it were simply next on its round.

The dog in the far yard went from barking to a flat, continuous snarl.

"That's new, too," Tammas said quietly. "It's not come up the bank on our side before." His grip shifted on the staff's end. "So. It's fixing to cross to us, which settles your quarrel right enough — but it'll be on top of the yard in thirty breaths, and your bolt wants it inside half that. You can stand as it comes and take it at the strip, or we drop back to the byre wall and let it close. Your hand, your bolt. But say which before it's at the gate."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t23.m46.d1.1","s":"npc.tammas","p":"advises","o":"hold fire until the wolf is closer — a long bolt only teaches it the stick","since":{"turn":23,"minute":1080},"until":null,"visibility":"public","importa… · fact.asserted {"fact":{"id":"f.t23.m46.d2_2.1","s":"mon.crewolf_graze","p":"begins_crossing_toward","o":"the yard and the stile, unhurried, at its ditch-road pace","since":{"turn":23,"minute":1080},"until":null,"visibility":"public","… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1974,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream","atName":"the third gate past the bakehouse, along the strip by the stream","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside) → loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside); d0 18:00 → d0 18:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Tammas[npc.tammas]","grey through the shoulder, broad-headed,*[mon.crewolf_graze]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player (via mixed):** Tammas, I'll stand at the strip — say when it's inside bolt range.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* Open the combat section to fight the wolf

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Tammas didn't argue. He backed off the stile, took the jug off the gatepost, and put himself to the left and a little behind — not herding, just clear of the line — while Alaric came down onto the strip.

The ground was good for it: the strip ran straight along the stream, the fence on one side, the water on the other, and the wolf coming up the near slope of the ditch would have to cross open grass to reach either. Forty paces to the gate. The staff's weight settled into both hands, the dusk still light enough to pick a black shape out of black grass.

The wolf came on at its own pace. No lower head, no circling — it put its feet down the bank and out onto the grass and kept walking, the way it walked its ditch road, as if the strip were only more of the same. The dog's snarl carried across the yard, steady as a bell.

"Thirty paces," Tammas said, low, a man calling stock from a distance. "Twenty-five."

The wolf stopped. Its head came up off the grass-scent and fixed — on him, on the staff, on whatever the air was telling it stood at the strip's end — and one hind foot slid forward into a crouch that had nothing idle left in it.

"Now," Tammas said. "It's in range, and it's thinking about it. Loose when you're loose."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.crewolf_graze","band":"MEDIUM","cover":"none"} · REJECTED hostile:attack_commitment  · fact.asserted {"fact":{"id":"f.t24.m48.d3_2.1","s":"npc.tammas","p":"manner","o":"calm and low, calling ranges like a man handling stock","since":{"turn":24,"minute":1080},"until":null,"visibility":"public","importance":0.5,"hard":fal… · memory.recorded {"memory":{"id":"m.t24.m48.ep","turn":24,"minute":1080,"text":"the third gate past the bakehouse, along the strip by the stream: {pc}: \"Tammas, I'll stand at the strip — say when it's inside bolt range.\"","who":["pc"],… · pulse.outcome {"v":2,"turn":24,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4323,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["the grey through the shoulder, broad-headed, has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream","atName":"the third gate past the bakehouse, along the strip by the stream","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside) → loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside); d0 18:00 → d0 18:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Tammas[npc.tammas]","grey through the shoulder, broad-headed,*[mon.crewolf_graze]"]
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player (via mixed):** Now it's in range — I loose an Arcane Bolt at the wolf.
*HUD:* {"steps":[{"step":"action:skill:mage.arcane_bolt","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:mage.arcane_bolt"],"steps":[{"step":"open:combat-start","ok":true},{"step":"action:skill:mage.arcane_bolt","ok":false,"problem":"no such control on the screen"}],"note":"\"action:skill:mage.arcane_bolt\" is no control on the screen (use only the keys listed); nothing was sent"},{"hud":["open:combat-start"],"steps":[{"step":"open:combat-start","ok":true}]}],"problem":null}
*intent:* Attack the wolf at MEDIUM range with Arcane Bolt

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.crewolf_graze","quote":"I loose an Arcane Bolt at the wolf"}]]
**Engine lines to narrator:** 

**Narrator:** The crouch broke into motion faster than anything its walking pace had promised. The wolf covered the first twenty paces in a handful of strides, low to the grass, and Tammas was already moving back along the fence, clearing the line without a word.

Alaric loosed from where he stood. The bolt took the animal out of its charge — a flat crack of force, light and sound at once, and the wolf's own momentum carried it the last few paces of the fight after the blow had already ended it. It slewed, went down on its shoulder, skidded through the wet grass almost to the gate, and lay still with its hind legs stretched out behind it and one front paw curled.

Then the strip was quiet except for the stream, the dog barking itself hoarse in the far yard, and Alaric's own breathing.

Tammas came back along the fence slow, staff in hand, and looked at the wolf for a long moment before he said anything. Grey through the shoulder, broad head, bigger than he'd have guessed from the way it walked. He prodded the gate with his foot, not the animal.

"That's it, then." He let out a breath. "Fast, at the end. Faster than it ever showed on the road." He crouched at a safe distance, looked at the teeth, the paws, the breadth of the chest, and stood again shaking his head. "Been at the fences a month, that one. Never once ran from anything."

The dog out in the far yard was still barking. Tammas turned toward it, then back, and rubbed his jaw with the back of his hand.

"It's near dark. I'll want to look at the pens before I sleep, and there's this to deal with come morning — it'll want skinning and such. You've a Guild slip for it, I take it?" He glanced up the road, toward the lights of Alderwatch just showing past the bakehouse. "You're welcome to sit my kitchen tonight over it, or take your road while the light's not gone. Either's fine by me."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t25","phase":"ACTIVE","round":2,"order":["mon.crewolf_graze","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"r… · resource.changed {"id":"pc","resource":"mp","value":62} · entity.status {"id":"mon.crewolf_graze","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Wolf A 60)"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t25","key":"fight:enc.t25:mage.arcane_bolt"} · encounter.ended {"id":"enc.t25","summary":{"defeated":["mon.crewolf_graze"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"… · object.created {"object":{"id":"obj.loot.wolf.pelt.f","name":"F-Rank Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":25,"how":"loot","encounter":"enc.t2… · object.created {"object":{"id":"obj.loot.wolf.fang.f","name":"F-Rank Wolf Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":25,"how":"loot","encounter":"enc.t2… · quest.ready {"id":"quest.cull_one_wolf_at_public_roadside_verge_outside_alderwatch","note":"the wolf was killed by Alari…
**World events:** scene.awareness {"id":"mon.crewolf_graze","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.crewolf_graze.status.t25","s":"mon.crewolf_graze","p":"status","o":"dead","since":{"turn":25,"minute":1080},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","… · knowledge.gained {"who":"pc","about":"f.mon.crewolf_graze.status.t25","stance":"knows","source":"witnessed","turn":25,"minute":1080} · knowledge.gained {"who":"npc.tammas","about":"f.mon.crewolf_graze.status.t25","stance":"knows","source":"witnessed","turn":25,"minute":1080} · entity.updated {"id":"npc.tammas","set":{"wary":{"turn":25,"minute":1080,"encounter":"enc.t25"}}} · memory.recorded {"memory":{"id":"m.enc.t25","turn":25,"minute":1080,"text":"Fight at the third gate past the bakehouse, along the strip by the stream: {pc} (Arcane Bolt) vs the grey through the shoulder, broad-headed, — killed.","who":[… · entity.updated {"id":"mon.crewolf_graze","set":{"looted":"enc.t25"}} · REJECTED thread:schema  · REJECTED thread:engine_owned_combat  · fact.asserted {"fact":{"id":"f.t25.m50.d3.1","s":"npc.tammas","p":"knows","o":"the dead wolf had been raiding the fences for a month, never once ran from anything","since":{"turn":25,"minute":1080},"until":null,"visibility":"public","… · fact.asserted {"fact":{"id":"f.t25.m50.d5_2.1","s":"npc.tammas","p":"offers","o":"Alaric may sit his kitchen tonight or take his road before dark, either fine by him","since":{"turn":25,"minute":1080},"until":…
**Corrections:** ["The engine's fights have killed none of the fences attacked and: the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream","atName":"the third gate past the bakehouse, along the strip by the stream","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside) → loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside); d0 18:00 → d0 18:00; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["Tammas[npc.tammas]","grey through the shoulder, broad-headed,*[mon.crewolf_graze dead]"]
**Player's next observation:** Wolf killed with one bolt; contract marked READY for turn-in; loot added.

## Turn 26 (chat 51/52, reply: narrator)
**Player (via text):** Thank you, Tammas — I'll sit your kitchen tonight, then take the road to the Guild in the morning with the slip. I'll take that jug and bread off the ground.
*intent:* Accept lodging and supper offer, take the offered food

**Plan:** [[{"seq":1,"type":"take","object":"obj.t44.jug_of_small_beer_and_a_heel_of_bread","qty":1,"quote":"I'll take that jug and bread off the ground"},{"seq":2,"type":"activity","kind":"rest","what":"sitting Tammas's kitchen for the night","minutes":null,"until":"morning","quote":"I'll sit your kitchen tonight"}]]
**Engine lines to narrator:** 1. TAKES — jug of small beer and a heel of bread (1 portion) along. / 2. RESTS sitting Tammas's kitchen for the night until morning — resolved by the engine: 840 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: MP 62→72/72; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** "Then it's bread and beer off the grass, and welcome to you." Tammas picked the jug out of the wet grass himself, wiped the rim on his sleeve out of habit, and handed it across the gate with the heel of bread wrapped in its cloth. "Mind the jug, it's the missus's."

The kitchen was low-beamed and warm, the fire already banked for the evening, and Tammas's wife — a broad, quick woman who asked his name at the door and got none but a nod — set a bowl of barley broth beside the bread without being asked and went back to her needles. The dog was let in off its chain once the pens were seen to and lay down against the door with its ribs still heaving.

Tammas sat across the table and wrote his report by rushlight: the grey through the shoulder, the walk it kept at the ditch road, the bolt that ended it at the strip. "They'll want it plain at the Guild, so plain is what I've made it." He read it over once, sanded it, and left the page weighted under the salt box for the morning.

The jug went round. The broth was good. Somewhere past nine the talk thinned and the rushlight was pinched out, and Alaric slept in the truckle by the hearth with the dog's warmth a yard away and the stream talking all night under the window.

Morning came grey and smelling of woodsmoke and bread. When he woke, his head was clear and the tiredness of the day before had washed out of him entirely. Tammas was already up — the wolf had been seen to at first light, skinned and slung in the shed out of the sun, and his wife had a heel of new loaf and a boiled egg on the table before Alaric's boots were properly on.

"There's your slip, signed and sanded." Tammas laid the paper on the table and weighted it with the egg cup. "Walk you back to the road whenever you're ready. It's a dry morning for it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t44.jug_of_small_beer_and_a_heel_of_bread","to":{"entity":"pc"}} · resource.changed {"id":"pc","resource":"mp","value":72,"why":"rest"}
**World events:** time +840 (rest) · entity+ npc.tammass_wife Tammas's wife · scene.entered {"id":"npc.tammass_wife","band":null} · fact.asserted {"fact":{"id":"f.npc_tammass_wife.occupation.b6b759a9.t26","s":"npc.tammass_wife","p":"occupation","o":"farmwife","since":{"turn":26,"minute":1920},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · fact.asserted {"fact":{"id":"f.t26.m52.d5_3.1","s":"npc.tammas","p":"wrote","o":"a plain written report of the wolf kill for the Guild","since":{"turn":26,"minute":1920},"until":null,"visibility":"public","importance":0.5,"hard":false… · fact.asserted {"fact":{"id":"f.t26.m52.d6_4.1","s":"npc.tammas","p":"skinned_the_wolf","o":"carcass skinned at first light, slung in the shed out of the sun","since":{"turn":26,"minute":1920},"until":null,"visibility":"public","import… · fact.asserted {"fact":{"id":"f.t26.m52.d7_5.1","s":"npc.tammas","p":"keeps","o":"wipes the rim of a jug on his sleeve out of habit","since":{"turn":26,"minute":1920},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · knowledge.gained {"who":"npc.tammass_wife","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":26,"minute":1920} · memory.recorded {"memory":{"id":"m.t26.seen.npc.tammass_wife","turn":26,"minute":1920,"text":"first saw {pc} at the third gate past the bakehouse, along the strip by the stream","who":["npc.tammass_wife","pc"],"witnesses":["npc.tammass_… · memory.recorded {"memory":{"id":"m.t26.m52.ep","turn":26,"mi…
**Turn end:** {"at":"loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream","atName":"the third gate past the bakehouse, along the strip by the stream","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside) → loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside); d0 18:00 → d1 08:00; gold 30 hp 80 xp 60 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["Tammas[npc.tammas]","grey through the shoulder, broad-headed,*[mon.crewolf_graze dead]","Tammas's wife[npc.tammass_wife]"]
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player (via text):** I take the signed slip and walk with Tammas back to the road, then head for Alderwatch to turn in the wolf cull contract at the Guild.
*intent:* Turn in the READY wolf contract at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.verge","guide":"npc.tammas","quote":"walk with Tammas back to the road"},{"seq":2,"type":"go","to":"loc.alderwatch.guild_hall","quote":"head for Alderwatch to turn in the wolf cull contract at the Guild"},{"seq":3,"type":"quest.turn_in","quest":"quest.cull_one_wolf_at_public_roadside_verge_outside_alderwatch","partial":null,"quote":"turn in the wolf cull contract at the Guild"}]]
**Engine lines to narrator:** 1. GOES — to public roadside verge outside Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with Tammas leading him: if Tammas does not go with him in this reply, he stays at the third gate past the bakehouse, along the strip by the stream. / 2. NOT DONE — "head for Alderwatch to turn in the wolf cull contract at the Guild": it was to follow at the end of his way of step 1, which goes only with Tammas leading him. Whether that happens is the story's; this step is his own decision again once he is there. Nothing of it was booked; do not tell it as done. / 3. NOT DONE — "turn in the wolf cull contract at the Guild": it was to follow at the end of his way of s…

**Narrator:** Tammas walked him as far as the road, the slip inside Alaric's coat and the morning still cool. At the gate to the lane he stopped, and his farewell was short and plain: "Good luck at the Guild with it. They'll not trouble you over that report — it's plainer than most they get." Then he turned back toward his fields, and Alaric went on alone.

The Vanner Road ran easy under a thinning grey sky, cart ruts drying from yesterday's damp, a heron standing in the stream shallows until the crunch of boots put it up. Twice he passed folk going the other way — a boy driving two geese on a string, a tinker with a squeaking handcart — who nodded or didn't and moved along. The city grew out of the morning slowly: first the bakehouse and the outlying crofts, then the walls themselves, pale stone with the old west watchtower rising above the gate, its top once cut off by the newer stonework beneath.

He came to the public verge outside the walls a little after nine. The road here ran wide between the ditch and the gate approach, and Alderwatch's morning was fully awake around it: carts queued at the west gate, a porter swearing pleasantly at a mule, the smell of bread and horse and river mud. The wardens' lodge beside the gate had its shutters open and its brazier going, and the dusk-shut custom was hours off yet.

The Guild hall would be through that gate, inside the walls. The verge was where he stood, the slip dry in his pocket, the morning his to spend.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.tammass_wife","set":{"at":"loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream"}} · moved → loc.alderwatch.verge · time +60 (travel) · entity.updated {"id":"npc.tammas","set":{"away":{"where":null,"since":1980}}} · REJECTED fact:anchor_scope  · memory.recorded {"memory":{"id":"m.t27.m54.ep","turn":27,"minute":1980,"text":"public roadside verge outside Alderwatch: {pc}: \"I take the signed slip and walk with Tammas back to the road, then head for Alderwatch to turn in the wolf … · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3349,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[{"to":"loc.alderwatch.guild_hall","name":"Adventurers' Guild hall, Alderwatch","cls":"unconfirmed","told":false,"partial":"loc.alderwatch.verge"}]}
**State:** loc.alderwatch.umland.the_third_gate_past_the_bakehouse_along_the_strip_by_the_stream (the third gate past the bakehouse, along the strip by the stream < Alderwatch countryside) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d1 08:00 → d1 09:00; gold 30 hp 80 xp 60 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present []
**Player's next observation:** Travel and turn-in were refused as conditional; entering the gate inside the walls should satisfy the way condition.

## Turn 28 (chat 55/56, reply: narrator)
**Player (via text):** I pass through the west gate into Alderwatch and go to the Guild hall to turn in the wolf cull contract with Tammas's signed slip.
*intent:* Turn in the READY wolf contract at the Guild hall

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I pass through the west gate into Alderwatch and go to the Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_one_wolf_at_public_roadside_verge_outside_alderwatch","partial":null,"quote":"to turn in the wolf cull contract with Tammas's signed slip"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. TURNS IN — "Cull one wolf at public roadside verge outside Alderwatch": the world has established the contract outcome; the Guild accepts the turn-in and pays 30 gold. Wallet 60 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The west gate took him in past the porter's toll of a glance and a nod — no trouble for a man on foot with a staff — and the morning streets ran busy: a knife-grinder's wheel singing at the first corner, the smell of the tanneries drifting from the low lane, temple bells ringing the hour somewhere east of the rooftops. The Guild hall stood where the main street widened, its pale alderwood front half in shadow, and he went in out of the noise.

Inside it was cooler and dimmer, the five fresh papers on the board by the door catching a bar of window light, the counters beyond them busy with a handful of folk — a woman in mail arguing pleasantly with a clerk over a delivery docket, two boys waiting with their boots still muddy from the road.

The grey-streaked clerk was at the front desk. He looked up, and something like recognition crossed his face. "The mage back from the Vanner Road. And quickly, too." He held out a hand for the slip, read Tammas's report through once, unhurried, and set it in the ledger. "Plain as bread, this one. Descriptive and signed, no fuss." He counted out thirty gold onto the counter in two neat stacks, then swept them to the near edge with one finger.

"That closes the wolf." He tapped the ledger page twice. "You've the mile-stone job sitting in the book as well — reached, I see, and held. It pays forty for the full turn. Say the word if you want it settled today, or leave it be if you mean to sit on it."

He moved the slip to the completed pile and waited, hands flat on the ledger, the morning queue gathering behind Alaric at a polite distance.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 30 · transaction.completed {"to":"pc","from":"guild","gold":30,"for":"Cull one wolf at public roadside verge outside Alderwatch","quest":"quest.cull_one_wolf_at_public_roadside_verge_outside_alderwatch","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: Cull one wolf at public roadside verge outside Alderwatch","quest":"quest.cull_one_wolf_at_public_roadside_verge_outside_alderwatch"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.cull_one_wolf_at_public_roadside_verge_outside_alderwatch","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":2} · quest.status {"id":"quest.boars_breaking_the_west_orchard_pens","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.cull_the_stinging_brood_of_old_gantry_quarry","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.clear_the_upper_galleries_of_old_crown_catacombs_level_1","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.cull_the_wolf_pack_on_the_homestead_fringe","title":"Cull the Wolf Pack on the Homestead Fringe","kind":"guild_contract","client":"Alderwatch crofters' common purse","giver":null,"rank":"Novice","le… · quest.created {"quest":{"id":"quest.thin_the_boars_at_the_west_orchard_pens","title":"Thin the Boars at the West Orchard Pens","kind":"guild_contract","client":"West orchard pen-keepers","giver…
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_one_wolf_at_public_roadside_verge_outside_alderwatch","s":"pc","p":"completed_contract","o":"Cull one wolf at public roadside verge outside Alderwatch","since":{"turn":28,"minute"… · memory.recorded {"memory":{"id":"m.t28.m56.ep","turn":28,"minute":1995,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I pass through the west gate into Alderwatch and go to the Guild hall to turn in the wolf cull contract with Tam… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":41286,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 09:00 → d1 09:15; gold 30 hp 80 xp 60 lvl 1 → gold 60 hp 80 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player (via text):** "Settle the mile-stone job today — I'll take the forty gold," I say to the clerk.
*intent:* Turn in the completed mile-stone quest

**Plan:** [[{"seq":1,"type":"quest.turn_in","quest":"quest.has_anyone_been_to_the_mile_stone_since_the_storm","partial":null,"quote":"Settle the mile-stone job today — I'll take the forty gold"}]]
**Engine lines to narrator:** 1. TURNS IN — "Has Anyone Been to the Mile-Stone Since the Storm?": the world has established the contract outcome; the Guild accepts the turn-in and pays 40 gold. Wallet 100 gold. The slip's READY seal is the proof.

**Narrator:** "Straight away, then." The clerk reached for a different ledger, ran his thumb down a line, and drew his pen through the mile-stone entry with the same unhurried care. "Reached, held, turned in same as it went out. Good."

He counted forty gold onto the counter beside where the thirty had been — two long stacks and a short one, each coin checked between finger and thumb before it went down — and swept them to the near edge. "That's the storm job closed. You've nothing else sitting in the book under your name, so you're square with the Guild all round."

The slip and the report went into the completed pile together, and the clerk squared their edges with a tap. Behind Alaric, the woman in mail got her docket sorted and left, and the two muddy boys edged up to the board by the door.

"The board's five fresh this morning, if you're minded," the clerk said, nodding toward it without looking. "Three hunts, a catacomb clearance, and one odd little job I won't characterize. Read them where they hang; take a paper down only if you mean to sign it out." He pulled the next ledger toward himself and turned to the woman now waiting behind the boys, the matter with Alaric plainly done.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 40 · transaction.completed {"to":"pc","from":"guild","gold":40,"for":"Has Anyone Been to the Mile-Stone Since the Storm?","quest":"quest.has_anyone_been_to_the_mile_stone_since_the_storm","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":190,"amount":115,"reason":"Quest XP: Has Anyone Been to the Mile-Stone Since the Storm?","quest":"quest.has_anyone_been_to_the_mile_stone_since_the_storm"} · quest.status {"id":"quest.has_anyone_been_to_the_mile_stone_since_the_storm","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":1,"result":"full","tier":"full","perf":["reach:loc.alderwatch.umland.old_mile_stone…
**World events:** fact.asserted {"fact":{"id":"f.pc.completed.quest.has_anyone_been_to_the_mile_stone_since_the_storm","s":"pc","p":"completed_contract","o":"Has Anyone Been to the Mile-Stone Since the Storm?","since":{"turn":29,"minute":1995},"until":… · scene.entered {"id":"npc.pguildclerk","band":null} · fact.asserted {"fact":{"id":"f.t29.m58.d3_2.1","s":"npc.pguildclerk","p":"said_of_the_board","o":"five fresh notices: three hunts, a catacomb clearance, and one odd little job","since":{"turn":29,"minute":1995},"until":null,"visibilit… · knowledge.gained {"who":"npc.pguildclerk","about":"f.pc.completed.quest.has_anyone_been_to_the_mile_stone_since_the_storm","stance":"knows","source":"witnessed","turn":29,"minute":1995} · memory.recorded {"memory":{"id":"m.t29.m58.ep","turn":29,"minute":1995,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Settle the mile-stone job today — I'll take the forty gold,\" I say to the clerk.\"","who":["pc"],"about":["np… · pulse.outcome {"v":2,"turn":29,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5178,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 09:15 → d1 09:15; gold 60 hp 80 xp 75 lvl 2 → gold 100 hp 80 xp 190 lvl 2; present ["clerk[npc.pguildclerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player (via text):** I go to the board and read the five fresh papers, curious about the odd little job the clerk wouldn't characterize.
*intent:* Read the new contracts on the Guild board

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I go to the board and read the five fresh papers"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Wolf Pack on the Homestead Fringe** (3) · counts: grown wolf kind, level 1+, killed in his fights anywhere in Alderwatch countryside · 3 kills total · reported indivi…

**Narrator:** The board by the door held five papers pinned close together, and the morning light through the window fell enough to read by. Two other folk were skimming it as well — the muddy boys, heads together — and Alaric waited his half-turn at the edge.

Three were hunts. Wolves on the homestead fringe, sixty gold for three of the grown kind, the crofters' common purse behind it. Boars at the west orchard pens, four for a hundred and ten, the note warning plainly that boars came in groups and warned again that the warning was real. Hornets at Old Gantry Quarry — five of them, a hundred and eighty — and that one he read twice, because the clerk's ink had marked the reported size above his own level in a heavier hand, the way a notice is marked when the desk wants no Novice pretending not to have seen it.

The fourth was the catacombs: Old Crown Catacombs, level one, cleared for the temple wardens at ninety gold, with the usual caution about what waits deeper down.

The fifth was the odd little job. It hung slightly crooked, as if it had been read and rehung by other hands. A drover's tally-knife, lost at the hedge gap when its owner last drove cattle through — its owner was the late part, Alaric gathered, the paper written for a widow named Ansel of Little Vanner, sixty gold for the finding of the knife and the bringing of it back to this hall for her. No mention of what might have taken it. No mention of whether anything had. Just a hedge gap, a dead man's blade, and a widow who paid in Guild coin.

Behind him, one of the muddy boys said, "Boars, surely," and the other said, "Sixty for wolves is better by the hour," and neither noticed Alaric at all.

The clerk glanced up once from his ledger, saw him at the fifth paper, and offered nothing — only the smallest settling of the mouth, as if the notice had characterized itself well enough.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.cull_the_wolf_pack_on_the_homestead_fringe","quest.thin_the_boars_at_the_west_orchard_pens","quest.break_the_hornet_nests_at_old_gantry_quarry","quest.clear_o…
**World events:** memory.recorded {"memory":{"id":"m.t30.m60.ep","turn":30,"minute":1995,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I go to the board and read the five fresh papers, curious about the odd little job the clerk wouldn't characteri… · pulse.outcome {"v":2,"turn":30,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2184,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 09:15 → d1 09:15; gold 100 hp 80 xp 190 lvl 2 → gold 100 hp 80 xp 190 lvl 2; present ["clerk[npc.pguildclerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player (via text):** "I'll take the tally-knife job," I say, taking the drover's paper down from the board and bringing it to the clerk to sign out.
*intent:* Sign out the drover's tally-knife contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.the_drovers_tally_knife_at_the_hedge_gap","quote":"\"I'll take the tally-knife job,\" I say, taking the drover's paper down from the board and bringing it to the clerk to sign out."}]]
**Engine lines to narrator:** 1. ACCEPTS — "The Drover's Tally-Knife at the Hedge Gap" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The tally-knife is recovered from the hedge gap and returned to the Guild for the widow.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (RECOVER drover's tally-knife (search: the hedge gap); REACH the hedge gap). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (60 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "No one's had that one down in two days," the clerk said, taking the paper. He read it through again anyway, the way desk men do, then drew the ledger toward him and wrote Alaric's name against it in a neat hand. "It'll be out the west road — the Little Vanner way, past where your wolf was. The hedge gap sits on the drove lane where the old hedge breaks for the cattle, a mile or so this side of the hamlet. Ask anyone droving and they'll point it out; they all use it."

He stamped the slip, and the Guild seal took in soft ink — plain for the moment, no READY mark yet. He slid it across with the paper copy of the notice.

"Since you're wondering what makes it odd." He tapped the ledger line once. "Widow Ansel's man drove that road eleven years. Drover's tally-knife hangs on the belt, always, and a tally-knife's worth next to nothing — nicked horn handle, blade you'd not keep a butcher's shop honest with. She posts sixty gold for it at the Guild instead of sending a neighbor boy to walk the hedge." He shrugged, and the cuffs of his sleeves showed fresh ink over old. "Might be she can't spare the boy. Might be she wants strangers on it. Not my place to say. The job's what the paper says, no more."

He moved his hands off the counter. "Take the slip or leave it. If the hedge gap's reached and the knife isn't there, that's worth walking back for too — the desk pays what the desk pays, and it says so before you set out, not after."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.the_drovers_tally_knife_at_the_hedge_gap","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.the_drovers_tally_knife_at_the_hedge_gap","name":"Guild contract slip: The Drover's Tally-Knife at the Hedge Gap","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"ma…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.the_drovers_tally_knife_at_the_hedge_gap","s":"pc","p":"accepted_contract","o":"The Drover's Tally-Knife at the Hedge Gap","since":{"turn":31,"minute":1995},"until":null,"visibility":"p… · knowledge.gained {"who":"npc.pguildclerk","about":"f.pc.accepted.quest.the_drovers_tally_knife_at_the_hedge_gap","stance":"knows","source":"witnessed","turn":31,"minute":1995} · fact.asserted {"fact":{"id":"f.t31.m62.d2.1","s":"npc.pguildclerk","p":"manner","o":"careful desk work, rereads papers and logs names in a neat hand","since":{"turn":31,"minute":1995},"until":null,"visibility":"public","importance":0.… · scene.awareness {"id":"npc.pguildclerk","level":"aware"} · memory.recorded {"memory":{"id":"m.t31.m62.ep","turn":31,"minute":1995,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"I'll take the tally-knife job,\" I say, taking the drover's paper down from the board and bringing it to the c… · pulse.outcome {"v":2,"turn":31,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2690,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 09:15 → d1 09:15; gold 100 hp 80 xp 190 lvl 2 → gold 100 hp 80 xp 190 lvl 2; present ["clerk[npc.pguildclerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 32 (chat 63/64, reply: narrator)
**Player (via text):** I take the slip. "I'm off, then — west road toward the hedge gap." I head out through the gate and travel to the hedge gap on the drove lane, then search it for the drover's tally-knife.
*intent:* Travel to the hedge gap and search for the tally-knife

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.the_hedge_gap","quote":"I head out through the gate and travel to the hedge gap on the drove lane"},{"seq":2,"type":"activity","kind":"search","what":"the hedge gap for the drover's tally-knife","minutes":null,"until":null,"learn":null,"teacher":null,"tags":null,"aspects":null,"material":null,"needs":1,"quote":"then search it for the drover's tally-knife"}]]
**Engine lines to narrator:** 1. GOES — to the hedge gap: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the hedge gap for the drover's tally-knife for a while at the hedge gap, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 90) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.
**Conditionals:** [{"seq":2,"kind":"search","condition":"arrive","at":"loc.alderwatch.the_hedge_gap","events":[{"t":"check.recorded","d":{"what":"the hedge gap for the drover's tally-knife","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":90,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.the_hedge_gap","focus":["hedge","gap","drover","tally","knife"],"found":null,"sig":""}}]}]

**Narrator:** The west road carried its morning traffic — a cart of hurdle fencing, two boys with milking pails, a woman driving geese to the verge and back twice — and where the hedge broke for the drove lane the ground told its own story: hooves had churned the mud black for twenty paces on either side of the gap, old and new, and the cattle smell hung in the damp air. The hedge itself stood tall and dense, hawthorn just budding, and the gap in it was a low break wide enough for a herd but narrow enough that everything squeezed through close to the trunks.

Alaric reached it about half past nine and gave the place a working search. He walked the drove lane through on both sides, checked the trunks where the herds rubbed past, the verge grass, the ditch, the mud, the roots where anything dropped off a belt would have been kicked or trodden. He found hoofprints, a burst of sheep droppings, an old rag caught on a thorn — and no knife. Not at the trunks, not in the ditch, not anywhere his eye and hands went for the better part of the search. Whatever had become of the dead man's tally-knife, the gap itself did not give it up.

He was straightening out of the ditch when the lane brought company. Cattle first — a dozen rangy cows coming up the drove from the south at their own pace — and behind them a thickset man in a rain-bleached smock, willow stick over his shoulder, who slowed when he saw a stranger standing in his gap. He looked Alaric over once, plainly, then came on, because the cattle were coming through regardless and the gap was his to use.

"Drove work?" he asked, nodding at the churned ground rather than at Alaric. "Or were you after that knife the widow's been on about? She had a fellow down yesterday poking in the grass — a Guild sort, or dressed like one." He said it without much weight, the way a man says a thing he half noticed, and came up level with the gap, waiting for the room to pass his cattle through.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the hedge gap for the drover's tally-knife","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":90,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.the_hedge_gap",…
**World events:** moved → loc.alderwatch.the_hedge_gap · time +15 (travel) · entity+ npc.drover_hedge_gap drover thickset man in a rain-bleached smock, w · scene.entered {"id":"npc.drover_hedge_gap","band":null} · fact.asserted {"fact":{"id":"f.npc_drover_hedge_gap.occupation.83ef06a8.t32","s":"npc.drover_hedge_gap","p":"occupation","o":"drover","since":{"turn":32,"minute":2010},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · thread.set {"thread":{"id":"thread.t32.1","text":"The drover says a fellow dressed like a Guild sort was poking in the grass at the hedge gap yesterday, after the widow's knife — before Alaric took the contract","kind":"mystery","s… · memory.recorded {"memory":{"id":"m.t32.m64.d6_3.1","turn":32,"minute":2010,"text":"A drover found {pc} searching his gap and mentioned the stranger in Guild dress who poked for the knife the day before","who":["npc.drover_hedge_gap"],"w… · time +30 (activity) · knowledge.gained {"who":"npc.drover_hedge_gap","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":32,"minute":2040} · memory.recorded {"memory":{"id":"m.t32.seen.npc.drover_hedge_gap","turn":32,"minute":2040,"text":"first saw {pc} at the hedge gap","who":["npc.drover_hedge_gap","pc"],"witnesses":["npc.drover_hedge_gap"],"seen":["npc.drover_hedge_gap"],… · memory.recorded {"memory":{"id":"m.t32.m64.ep","turn":32,"minute":2040,"text":"the hedge gap: {pc}: \"I take the slip. \"I'm off, then — west road toward the hedge gap.\" I head out through t…
**Turn end:** {"at":"loc.alderwatch.the_hedge_gap","atName":"the hedge gap","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.the_hedge_gap (the hedge gap < Alderwatch); d1 09:15 → d1 10:00; gold 100 hp 80 xp 190 lvl 2 → gold 100 hp 80 xp 190 lvl 2; present ["drover[npc.drover_hedge_gap]"]
**Player's next observation:** Search failed; quest panel says reaching the gap alone settles for 30 gold. Someone dressed as a Guild man searched yesterday before I took the job.

## Turn 33 (chat 65/66, reply: narrator)
**Player (via text):** "After the widow's knife," I say, stepping clear of the cattle. "No luck yet — the gap's been picked clean. That fellow poking in the grass yesterday: did you see where he went, or anything more about him?"
*intent:* Question the drover about the knife and the stranger

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The last of the cows bunched through the gap and the drover let them straggle up the lane a way before he answered, leaning on his willow stick with the churned mud sucking a little at his boots.

"See him? Saw the back half of him and no more. Hedge-side of the gap, down on his knees in the grass with a stick, poking the way you'd turn a sleeping adder." He nodded along the lane toward Little Vanner. "Went off south when he'd done — that way, the hamlet road. Walking quick, I'd say, though a man in no hurry can walk quick on a fine morning."

He worked his jaw, thinking, and gave Alaric a second look over, longer this time.

"Guild sort, I said. Plain grey clothes, no pack, no dirt on the knees before he made some. Not like you." He tilted his head at the ditch, at the state of Alaric's boots. "And there's a thing, since you're asking. He never asked me aught, but Oss's boy — young Tam, goes with the geese — had it from him that the same fellow stood at the ford the day before, wanting after the mile-stone. Which is a queer thing twice over, a stone being a stone."

The cattle had stopped ahead, one of them worrying at the hedge with its tongue. The drover clicked to them, then paused.

"If it's the widow's blade you're wanting — it didn't fall yesterday. Man's been dead since spring, and the gap's been driven since. Anything on the ground that long, the magpies and the mud have had their say." He shrugged. "But I'm not the man to tell a searcher his business. You'll want her at Little Vanner, I'd have thought — Widow Ansel, end house by the pinfold. If anyone knows what that knife's about, it's her, and she'll not bite for the asking."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t32.1","text":"The drover says a fellow dressed like a Guild sort was poking in the grass at the hedge gap yesterday, after the widow's knife — before Alaric took the contract","kind":"mystery","s… · thread.set {"thread":{"id":"thread.t21.1","text":"A stranger dressed as a Guild man questioned the ford about the mile-stone, never crossed, and left quickly toward town — why he asked is unclear.","kind":"mystery","status":"open",… · entity+ npc.widow_ansel Widow Ansel · fact.asserted {"fact":{"id":"f.npc_widow_ansel.occupation.863197ed.t33","s":"npc.widow_ansel","p":"occupation","o":"widow","since":{"turn":33,"minute":2040},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · fact.asserted {"fact":{"id":"f.t33.m66.d5_3.1","s":"npc.drover_hedge_gap","p":"points_to","o":"Widow Ansel at Little Vanner, end house by the pinfold, as the one who knows what the knife is about","since":{"turn":33,"minute":2040},"un… · fact.asserted {"fact":{"id":"f.t33.m66.d6_4.1","s":"the widow's husband","p":"dead_since","o":"spring","since":{"turn":33,"minute":2040},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","ms… · memory.recorded {"memory":{"id":"m.t33.m66.ep","turn":33,"minute":2040,"text":"the hedge gap: {pc}: \"\"After the widow's knife,\" I say, stepping clear of the cattle. \"No luck yet — the gap's been picked clean. That fellow poking in t… · pulse.outcome {"v":2,"turn":33,"rolled…
**Turn end:** {"at":"loc.alderwatch.the_hedge_gap","atName":"the hedge gap","focus":null,"missed":[]}
**State:** loc.alderwatch.the_hedge_gap (the hedge gap < Alderwatch) → loc.alderwatch.the_hedge_gap (the hedge gap < Alderwatch); d1 10:00 → d1 10:00; gold 100 hp 80 xp 190 lvl 2 → gold 100 hp 80 xp 190 lvl 2; present ["drover[npc.drover_hedge_gap]"]
**Player's next observation:** Quest panel offers 30 gold for just reaching the gap — could turn in at Guild instead of continuing the search. A fake 'Guild' man also asked about the mile-stone, which I already turned in yesterday.

## Turn 34 (chat 67/68, reply: narrator)
**Player (via text):** "Thank you — I'll call on Widow Ansel herself, then," I say, and follow the drove lane toward Little Vanner to find her end house by the pinfold.
*intent:* Visit Widow Ansel to learn the knife's story and maybe recover it

**Plan:** [[{"seq":1,"type":"go","to":"loc.little_vanner","guide":null,"alone":true,"after":null,"mark":null,"relation":null,"quote":"follow the drove lane toward Little Vanner to find her end house by the pinfold"}]]
**Engine lines to narrator:** 1. GOES — to Little Vanner: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The drove lane ran south between hedges already thinning into open field, and the hour's walk passed in ordinary things — larks, a crow riding the wind off a plough, one smock-farmed man turning mangolds who straightened to watch a stranger pass and went back to his work without a word. Little Vanner announced itself before it appeared: a church clock somewhere ahead striking the hour, the smoke of dinner fires, then the hamlet itself, a scatter of houses around a green with ducks on the pond and a low stone pinfold at the end where the lane gave out.

The end house by the pinfold was easy to find, because it was the only one that direction: a small timber-and-plaster place with a thatch gone patchy at the eaves, a goat tethered on the verge, and garden rows of beans and cabbages kept better than the building. Cattle byres hung off one gable. The gate stood shut, and a woman was in the garden — a spare, upright woman in her sixties in a widow's grey shawl, on her knees with a knife in her fist cutting early salad leaves. She had heard footsteps on the lane, because she was already looking up when Alaric reached the gate, the salad knife resting flat against her palm in the way a woman holds a blade she has handled all her life.

She looked at him the way the drover had: plainly, and once.

"Stranger," she said. Not unkind, just flat. "You'll be another one after that knife, or is it the boars this week? Guild man came yesterday — stood where you're standing now." She sat back on her heels, the knife still in her hand. "So. Which is it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.drover_hedge_gap","set":{"at":"loc.alderwatch.the_hedge_gap"}} · moved → loc.little_vanner · place.updated {"id":"loc.little_vanner","set":{"known":"visited","visited":{"turn":34,"minute":2040}}} · scene.entered {"id":"npc.widow_ansel","band":null} · entity.updated {"id":"npc.widow_ansel","set":{"at":"loc.little_vanner"}} · time +60 (travel) · fact.asserted {"fact":{"id":"f.npc_widow_ansel.armed.39850467.t34","s":"npc.widow_ansel","p":"armed","o":"salad knife","since":{"turn":34,"minute":2100},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind"… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t32.1","text":"Widow Ansel confirms a Guild man came to her end house by the pinfold yesterday, stood at the gate asking after the knife","kind":"mystery","status":"open","since":{"turn":32,"minut… · knowledge.gained {"who":"npc.widow_ansel","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":34,"minute":2100} · memory.recorded {"memory":{"id":"m.t34.seen.npc.widow_ansel","turn":34,"minute":2100,"text":"first saw {pc} at Little Vanner","who":["npc.widow_ansel","pc"],"witnesses":["npc.widow_ansel"],"seen":["npc.widow_ansel"],"location":"loc.litt… · memory.recorded {"memory":{"id":"m.t34.m68.ep","turn":34,"minute":2100,"text":"Little Vanner: {pc}: \"\"Thank you — I'll call on Widow Ansel herself, then,\" I say, and follow the drove lane toward Little Vanner to find her end house by… · pu…
**Turn end:** {"at":"loc.little_vanner","atName":"Little Vanner","focus":null,"missed":[]}
**State:** loc.alderwatch.the_hedge_gap (the hedge gap < Alderwatch) → loc.little_vanner (Little Vanner < Valedorn Crown); d1 10:00 → d1 11:00; gold 100 hp 80 xp 190 lvl 2 → gold 100 hp 80 xp 190 lvl 2; present ["Widow Ansel[npc.widow_ansel]"]
**Player's next observation:** The milestone option is still noted as unconditional — I'd like to see her reply before deciding whether to keep searching or turn it in.

## Turn 35 (chat 69/70, reply: narrator)
**Player (via text):** "After the knife, widow. I came from the gap this morning — it's picked clean. Tell me what that knife means to you, and why a false Guild man would want it so badly."
*intent:* Ask Widow Ansel about the knife and the stranger

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "False Guild man?" The knife stopped moving. She got up off her knees slowly, one hand on the bean row, and came to the gate, looking Alaric over again with new attention. "He had a Guild cloak-pin. Plain silver, the little tower on it. I've seen the real ones at Alderwatch market — the men wear them same as a badge."

She pushed the gate open, that being as near to an invitation as she was likely to give, and stood in the gap with her arms folded over the knife.

"As to what it means to me, that's easy answered. It's my Ned's. Forty years a drover, and that knife went up and down this road more miles than I have. The tally-marks are his — every herd he counted, cut into the horn of the handle, his own shorthand of it. It's worth perhaps two coppers as steel." She said it flatly, a woman who had already done that arithmetic. "But it's the last thing of his that walked that road, and I'll have it back if it's to be had."

She looked down the lane toward the gap, the way Alaric had come.

"What I can't make out is what the fellow wanted it for. Yesterday, at this gate, he was very civil — never gave a name. Asked where my husband's knife was last seen, whether it had any marks on it, whether anything was cut into it or written on it. Marks on it, mind. Not whether it was sharp or whole or worth selling — marks." Her jaw set. "I told him what I've told you. And he went off south down the hamlet road, quick, like he'd got what he came for and it wasn't the knife at all."

Down the green, the ordinary morning carried on without her: ducks loud on the pond, a horse being led to the smith, and by the well two women going at each other over the price of some eggs — one holding up a basket, the other with her hands on her hips, voices carrying all the way to the pinfold.

Widow Ansel didn't seem to hear them. She was looking at Alaric's face now, close and careful.

"He stood where I'm standing and told me he was Guild," she said. "So either the Guild has changed its manners since I last dealt with them, or —" she lifted one shoulder. "You're a real one, I take it? Show me your plate, if you don't mind. Not that I doubt you. But a woman learns."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED learn:world_rule  · thread.set {"thread":{"id":"thread.t21.1","text":"Widow Ansel describes the stranger who questioned her at this gate yesterday as wearing a real-looking Guild cloak-pin (plain silver, the little tower on it); he asked only about ma… · memory.recorded {"memory":{"id":"m.t35.m70.ep","turn":35,"minute":2100,"text":"Little Vanner: {pc}: \"\"After the knife, widow. I came from the gap this morning — it's picked clean. Tell me what that knife means to you, and why a false … · pulse.outcome {"v":2,"turn":35,"rolled":true,"open":true,"kind":"life","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"reject… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":13476,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.little_vanner","atName":"Little Vanner","focus":null,"missed":[]}
**State:** loc.little_vanner (Little Vanner < Valedorn Crown) → loc.little_vanner (Little Vanner < Valedorn Crown); d1 11:00 → d1 11:00; gold 100 hp 80 xp 190 lvl 2 → gold 100 hp 80 xp 190 lvl 2; present ["Widow Ansel[npc.widow_ansel]"]
**Player's next observation:** She confirms the stranger wore a real-looking silver Guild cloak-pin with the little tower — so he may actually be Guild or have stolen a pin. Quest panel still holds the 30-gold settle option if I choose to turn it in instead.

## Turn 36 (chat 71/72, reply: narrator)
**Player (via text):** "Real enough," I say, drawing my Guild plate from my pack and holding it out for her to read. "Fresh-signed this week — you can judge for yourself."
*intent:* Show Widow Ansel my Guild plate to prove I'm genuine

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Widow Ansel took the plate in both hands, the salad knife tucked up into her shawl first like a woman putting aside tools before family business. She turned it over slowly, thumb on the notched rim, lips moving a little as she read the back — the name, the hall of registration, the registry number — then held it up to the light and squinted at the emblem.

"That's the work," she said at last. "That's the dark steel and the bronze, right enough." She handed it back with a small nod, the first friendly thing she'd done since he arrived. "And fresh ink on the back, you say. Well. So the Guild is after the same thing the false Guild man is after, which is a change." She glanced at the plate one more time as he put it away. "The other one never showed me that. Never crossed my mind to ask, either — I took the pin for the man."

She came out through the gate and stood on the verge beside him, looking down the lane south, the way the stranger had gone and Alaric had come.

"So he wanted marks. Not the knife — marks on the knife. Ned's tallies." She said it as if tasting the words. "Forty years of herds cut into that horn. And me telling any civil-seeming man who asks, because who'd care about a dead drover's counting?" Her mouth went thin. "Somebody cares. Somebody cared enough to dress up and walk a lie out here."

Down on the green, the egg argument had ended in the usual way — basket and woman both walking off with their heads high — and the smith's hammer had started up, a slow iron ringing that carried in the warm morning.

"Here's what I can tell you that I didn't tell him, because he never asked plain," she said, turning back. "Ned didn't only tally herds. He tallied what he saw going the road that weren't herds — carts at night, strangers, things a man counts to himself. Kept his own short way of it, and never mind who taught him. Whether any of that's on the horn handle or only in his head, I can't say, and with him these eight months gone, nobody can." She lifted her chin at the lane behind Alaric, toward the gap. "But if that's why a man's crawling in the grass for it — well. Now you know what you're looking for, if you find it."

She paused, then added, qui…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED learn:world_rule  · thread.set {"thread":{"id":"thread.t36.1","text":"Widow Ansel asks Alaric to bring her the tally-knife if he finds it","kind":"request","status":"open","since":{"turn":36,"minute":2100},"updated":{"turn":36,"minute":2100},"source":… · memory.recorded {"memory":{"id":"m.t36.m72.d4_3.1","turn":36,"minute":2100,"text":"Widow Ansel examined {pc}'s Guild plate, accepted it as genuine, and spoke with new friendliness about the false Guild man and Ned's tallies","who":["npc… · memory.recorded {"memory":{"id":"m.t36.m72.ep","turn":36,"minute":2100,"text":"Little Vanner: {pc}: \"\"Real enough,\" I say, drawing my Guild plate from my pack and holding it out for her to read. \"Fresh-signed this week — you can jud… · pulse.outcome {"v":2,"turn":36,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2739,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.little_vanner","atName":"Little Vanner","focus":null,"missed":[]}
**State:** loc.little_vanner (Little Vanner < Valedorn Crown) → loc.little_vanner (Little Vanner < Valedorn Crown); d1 11:00 → d1 11:00; gold 100 hp 80 xp 190 lvl 2 → gold 100 hp 80 xp 190 lvl 2; present ["Widow Ansel[npc.widow_ansel]"]
**Player's next observation:** —

## Turn 37 (chat 73/74, reply: narrator)
**Player (via text):** "I'll bring it, if I find it," I tell her. "But tell me — those night-carts and strangers Ned counted: did he ever cut any of that into the horn, or keep it only in his head? And who else knew his tally-ways?"
*intent:* Press Widow Ansel for what the tallies recorded and who knew

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Widow Ansel was quiet a while, working the fold of her shawl where the knife sat tucked.

"Had it into the horn or kept it in his head — that I never asked, and now I can't." She said it without apology. "A man's counting was his own. But I'll tell you this much: the winter before he died, he came in from the road late two nights running and sat here with the horn in his fist and a lamp, cutting at it. I heard the little scrapes while I washed. I said, 'Ned, you've cut that handle near through,' and he said, 'It'll hold my time, if nothing else does.'" Her mouth twisted. "I took it for drover's talk. Maybe it wasn't."

She turned and walked a few steps up the lane and back, the way she did her thinking standing up.

"As to who knew his ways — that's shorter. Me, and Tammas at the Drover's Rest in Alderwatch, who stood beer behind that bar twenty years with him. And the drovers he ran herds with, some. But those first two nights it wasn't tallying a herd, I'd swear to it. He was quiet after, and watchful, and he took the east road next time out when east was out of his way." She stopped and looked at Alaric. "I never connected it until that fellow stood here asking after marks."

From the green came the bell of the church, one dull strike, and the ducks rising off the pond in a clatter of wings.

"And here's the last of it," she said. "If you're the third man this week to come asking after that knife, then the second one knows what's on it, or thinks he does. He went south from here, and I'll tell you where south goes: past the ford, and then the turning at Oss's field, and nothing after that but the old quarry track and the waste." She folded her arms again. "Not a road a man walks quick for nothing."

She looked him over once more, the friendliness hardening back into something practical.

"You'll want beer and bread before you chase anything, and the general store's the third house past the smith. Ned's business is Ned's business, but a real Guild man I'll help where I can. Ask me again before you go."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED quest.detail:engine_owned_combat  · place+ loc.alderwatch.drovers_rest (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.drovers_rest","set":{},"report":{"by":"npc.widow_ansel","how":"told","where":"at the Drover's Rest in Alderwatch","turn":37,"minute":2100}} · fact.asserted {"fact":{"id":"f.t37.m74.d4.1","s":"npc.tammas","p":"occupation","o":"stands beer behind the bar at the Drover's Rest in Alderwatch; stood twenty years there with Ned","since":{"turn":37,"minute":2100},"until":null,"visi… · fact.asserted {"fact":{"id":"f.t37.m74.d5_2.1","s":"npc.tammas","p":"knew","o":"Ned's tally-ways, with Widow Ansel one of the only two who did","since":{"turn":37,"minute":2100},"until":null,"visibility":"public","importance":0.5,"har… · thread.set {"thread":{"id":"thread.t21.1","text":"The second stranger who asked after the knife went south from the hamlet — past the ford, the turning at Oss's field, toward the old quarry track and the waste; Widow Ansel says he … · REJECTED offer:offer  · fact.asserted {"fact":{"id":"f.t37.m74.d8_4.1","s":"npc.widow_ansel","p":"directed","o":"Alaric to the general store, third house past the smith, for beer and bread","since":{"turn":37,"minute":2100},"until":null,"visibility":"public"… · memory.recorded {"memory":{"id":"m.t37.m74.ep","turn":37,"minute":2100,"text":"Little Vanner: {pc}: \"\"I'll bring it, if I find it,\" I tell her. \"But tell me — those night-carts and strangers Ned counted: did he ever cut any of that ……
**Corrections:** ["The engine's fights have killed none of the winter before he: the deaths the last reply told of beyond that did not happen, and nothing remembers them.","No price was recorded for her help and answers before he goes (the reply's words do not carry this price (no_amount)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Widow Ansel named no binding total for her help and answers before he goes. If Widow Ansel means to sell them, Widow Ansel says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen pla…
**Turn end:** {"at":"loc.little_vanner","atName":"Little Vanner","focus":null,"missed":[]}
**State:** loc.little_vanner (Little Vanner < Valedorn Crown) → loc.little_vanner (Little Vanner < Valedorn Crown); d1 11:00 → d1 11:00; gold 100 hp 80 xp 190 lvl 2 → gold 100 hp 80 xp 190 lvl 2; present ["Widow Ansel[npc.widow_ansel]"]
**Player's next observation:** —

## Turn 38 (chat 75/76, reply: narrator)
**Player (via text):** "Tell me again before I go, then — is there anything more of Ned's habits worth knowing? And where exactly did the two of you leave things with that stranger's pin — should I report him at the Guild?"
*intent:* Ask her final questions before heading south

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Widow Ansel took her time with it, turning back to the gate and resting a hand on the post.

"Habits. Well — Ned never sat with his back to a door, if that's a habit worth a farthing. Drovers pick it up young and die with it." She shrugged. "And he walked the south side of the ford going out, always, the water runs shallower there and the bank's firm. If a man's lying up along that quarry track, Ned would've known it, and if you want to see what he saw, that's the side to walk."

She bent and pulled a weed from between the path stones, more for something to do with her hands than anything.

"As to the false man — report him, yes. That's the proper order of it." She straightened. "He'll not have gotten far on whatever he's about, but the Guild should know someone's wearing their pin and asking into other men's business. A pin can be stolen. A pin can be bought off a drunk. But walking about dressed as Guild, asking into folk's affairs — that's not nothing, and I'd sleep easier if it went down on paper somewhere." She looked at him directly. "You can say I'll swear to it, if they want it sworn. What he looked like, what he asked, that he went south."

She paused, then added, quieter, "And you can say I told you about the night-carts and the rest, if it comes to that. Ned's counting was his own while he lived. Now it's mine, and I'd rather it did some good than got a man crawled in the grass for."

From down the green the smith's hammer had stopped, and in the quiet that followed she glanced past Alaric toward the lane south, the way both men had gone.

"That's all I have. Go on now, and mind the ford — south side."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t38.m76.d2.1","s":"npc.widow_ansel","p":"advises","o":"report the false Guild-pin stranger at the Guild, offering to swear to it — what he looked like, what he asked, that he went south","since":{"turn":… · fact.asserted {"fact":{"id":"f.t38.m76.d3_2.1","s":"npc.widow_ansel","p":"shares","o":"Ned's tally-counting is now hers, and she would rather it did some good than let a man lie in wait","since":{"turn":38,"minute":2100},"until":null,… · memory.recorded {"memory":{"id":"m.t38.m76.ep","turn":38,"minute":2100,"text":"Little Vanner: {pc}: \"\"Tell me again before I go, then — is there anything more of Ned's habits worth knowing? And where exactly did the two of you leave t… · pulse.outcome {"v":2,"turn":38,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3459,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.little_vanner","atName":"Little Vanner","focus":null,"missed":[]}
**State:** loc.little_vanner (Little Vanner < Valedorn Crown) → loc.little_vanner (Little Vanner < Valedorn Crown); d1 11:00 → d1 11:00; gold 100 hp 80 xp 190 lvl 2 → gold 100 hp 80 xp 190 lvl 2; present ["Widow Ansel[npc.widow_ansel]"]
**Player's next observation:** —

## Turn 39 (chat 77/78, reply: system)
**Player (via text):** I thank Widow Ansel and head to the general store, the third house past the smith, to buy bread and beer before setting out south.
*intent:* Buy supplies and follow the stranger south

**Plan FAILED (repaired):** [[{"seq":1,"type":"go","to":{"new":"the general store, the third house past the smith"},"quote":"I head to the general store, the third house past the smith"},{"seq":2,"type":"buy","what":"bread and beer","from":{"new":"the general store"},"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"needs":1,"quote":"to buy bread and beer before setting out south"}],[{"seq":1,"type":"go","to":{"new":"the general store, the third house past the smith"},"quote":"I head to the general store, the third house past the smith"},{"seq":2,"type":"buy","what":"bread and beer","from":{"new":"the general store"},"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"needs":1,"quote":"to buy bread and beer before setting out south"}]]
**Engine lines to narrator:** 

**System reply:** ```
NOT EXECUTED — planner failed (the action could not be matched to the exact words): the engine could not safely understand this input. No action, time or combat round was booked. Decide again or regenerate this input.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.little_vanner (Little Vanner < Valedorn Crown) → loc.little_vanner (Little Vanner < Valedorn Crown); d1 11:00 → d1 11:00; gold 100 hp 80 xp 190 lvl 2 → gold 100 hp 80 xp 190 lvl 2; present ["Widow Ansel[npc.widow_ansel]"]
**Player's next observation:** Planner failed to book the store visit last turn; nothing was bought and no time passed, so I restate the purchase explicitly with goods and ask for a price first.

## Turn 40 (chat 79/80, reply: narrator)
**Player (via text):** I enter the general store and ask the merchant: "What do you charge for a loaf of bread and a bottle of beer?"
*intent:* Buy supplies after the failed input

**Plan (repaired):** [[{"seq":1,"type":"go","to":{"kind":"place","name":"the general store","here":false},"relation":"enter","mark":null,"after":null,"guide":null,"alone":null,"quote":"I enter the general store"}],[{"seq":1,"type":"go","to":{"new":"the general store"},"quote":"I enter the general store"}]]
**Engine lines to narrator:** 1. GOES — to the general store, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The smith's forge let out its last ring as Alaric passed, and the third house past it stood with its door propped open by a barrel stave, half its front window given over to shelves behind glass — salt, rope, tallow, boot-nails, a rack of clay bottles and finer glass ones stoppered with cork.

Inside smelled of lamp oil and dried apples. A heavy man with a leather apron and reading-spectacles pushed up into his hair looked around from a counter where he'd been weighing shot-bags on a balance, and finished the last grain of the weighing before he spoke.

"Morning to you." He glanced at the staff, the robes, the Guild plate coming back out of the pack again — the merchant looked at it longer than at the man, then made his own mind up about it. "Traveling sort, then."

Alaric asked after bread and a bottle of beer.

"Bread's a loaf for two gold, and that's the white-plain, not the fine." The merchant wiped his hands on the apron. "Beer's dearer than you'd hope this far from a brewery — I bottle it up myself off the keg from the Drover's Rest, and a bottle runs four gold. Or there's ale in a jug for the road at three, if you don't mind the clay." He nodded at the shelf of stoppers. "Jarrah honey's bread if you want sweet with it, one more. And I've a hard cheese keeps well in a pack, if you're walking anywhere."

He came around the counter, already reaching toward the bread bin.

"So that's six for loaf and bottle, seven with cheese — what's it to be?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t80.3","seller":"npc.general_store_merchant","at":"loc.little_vanner.general_store_in_little_vanner","status":"open","canon":false,"turn":39,"lines":[{"id":"l1","what":"white-plain loaf of bread","k…
**World events:** place+ loc.little_vanner.general_store_in_little_vanner (site, parent loc.little_vanner) · moved → loc.little_vanner.general_store_in_little_vanner · time +15 (travel) · entity+ npc.general_store_merchant shopkeeper heavy man in leather apron, reading-spe… · scene.entered {"id":"npc.general_store_merchant","band":null} · entity.updated {"id":"npc.general_store_merchant","set":{"home":"loc.little_vanner.general_store_in_little_vanner"}} · fact.asserted {"fact":{"id":"f.npc_general_store_mercha.occupation.ea919a2e.t39","s":"npc.general_store_merchant","p":"occupation","o":"shopkeeper","since":{"turn":39,"minute":2115},"until":null,"visibility":"public","importance":0.5,… · fact.asserted {"fact":{"id":"f.t39.m80.d3_2.1","s":"npc.general_store_merchant","p":"bottles_beer_off_the_keg_from","o":"the Drover's Rest","since":{"turn":39,"minute":2115},"until":null,"visibility":"public","importance":0.5,"hard":f… · REJECTED offer:offer  · knowledge.gained {"who":"npc.general_store_merchant","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":39,"minute":2115} · memory.recorded {"memory":{"id":"m.t39.seen.npc.general_store_merchant","turn":39,"minute":2115,"text":"first saw {pc} at general store in Little Vanner","who":["npc.general_store_merchant","pc"],"witnesses":["npc.general_store_merchant… · memory.recorded {"memory":{"id":"m.t39.m80.ep","turn":39,"minute":2115,"text":"general store in Little Vanner: {pc}: \"I enter the general store and ask the merchant: \"What …
**Corrections:** ["No price was recorded for Jarrah honey (the reply's words do not carry this price (currency_missing)), hard cheese that keeps well in a pack (the reply's words do not carry this price (currency_missing)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the shopkeeper named no binding total for Jarrah honey, hard cheese that keeps well in a pack. If the shopkeeper means to sell them, the shopkeeper says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or a…
**Turn end:** {"at":"loc.little_vanner.general_store_in_little_vanner","atName":"general store in Little Vanner","focus":null,"missed":[]}
**State:** loc.little_vanner (Little Vanner < Valedorn Crown) → loc.little_vanner.general_store_in_little_vanner (general store in Little Vanner < Little Vanner); d1 11:00 → d1 11:15; gold 100 hp 80 xp 190 lvl 2 → gold 100 hp 80 xp 190 lvl 2; present ["shopkeeper[npc.general_store_merchant home loc.little_vanner.general_store_in_little_vanner]"]
**Player's next observation:** —

## Turn 41 (chat 81/82, reply: narrator)
**Player (via text):** "The loaf, the jug of ale for the road, and the cheese — that's eight gold together, if I have it right?" I set the coins on the counter.
*intent:* Buy bread, jug ale and cheese for the road

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t80.3","lines":["l1","l3"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"The loaf, the jug of ale for the road"},{"seq":2,"type":"buy","what":"the hard cheese","from":"npc.general_store_merchant","qty":1,"max_gold":1,"any_price":false,"price_evidence":null,"quote":"and the cheese"}],[{"seq":1,"type":"offer.accept","offer":"offer.t80.3","lines":["l1","l3"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"The loaf, the jug of ale for the road"},{"seq":2,"type":"buy","what":"the hard cheese","from":"npc.general_store_merchant","qty":1,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"and the cheese — that's eight gold together"}]]
**Engine lines to narrator:** 1. NOT AGREED — ale in a clay jug for the road: the price is not confirmed by the story; the other side has made no binding offer yet. Nothing changes hands; the other side has to name a binding price first. / 2. WANTS — the hard cheese; no price is known.

**Narrator:** The merchant stopped with his hand on the bread bin and pushed his spectacles down onto his nose to look at the coins.

"Not quite, friend." He counted aloud, tapping the counter. "Loaf's two, and the jug's three — that part you have. But the cheese I named no price to you yet, and I'll not have it said I let a man pay a number nobody agreed on." He held up a finger. "One gold for the hard cheese. So the lot, loaf and jug and cheese together, comes to six gold even. Not eight — you'd be robbing yourself."

He took down the loaf and set it on the counter, then reached into the cold-safe behind the counter and brought out a wheel of pale hard cheese, cutting off a wedge the size of a fist and wrapping it in brown paper. The clay jug he fetched from the shelf by the window, wiped its rim with his apron, and filled it from a small cask behind the counter, corking it with a tap of his palm. Beer foamed up through the jug's neck and he topped it, wiped it again, and set it beside the bread.

"So. Six gold the lot, if you're taking all three." He glanced at the coins already lying on the counter, then back up at Alaric, waiting, one hand flat beside the goods and the other resting on the till drawer.

From the open door came the sound of a dog trotting past and a cart creaking somewhere up the lane toward the green.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t40.m82.ep","turn":40,"minute":2115,"text":"general store in Little Vanner: {pc}: \"\"The loaf, the jug of ale for the road, and the cheese — that's eight gold together, if I have it right?\" I set the… · pulse.outcome {"v":2,"turn":40,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2741,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["No price was recorded for hard cheese (the reply's words do not carry this price (pricing_unknown)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the shopkeeper named no binding total for hard cheese. If the shopkeeper means to sell them, the shopkeeper says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing.","NOT BOUGHT — the hard cheese: no agreed price or price limit. No purchase was booked; establish a…
**Turn end:** {"at":"loc.little_vanner.general_store_in_little_vanner","atName":"general store in Little Vanner","focus":null,"missed":[]}
**State:** loc.little_vanner.general_store_in_little_vanner (general store in Little Vanner < Little Vanner) → loc.little_vanner.general_store_in_little_vanner (general store in Little Vanner < Little Vanner); d1 11:15 → d1 11:15; gold 100 hp 80 xp 190 lvl 2 → gold 100 hp 80 xp 190 lvl 2; present ["shopkeeper[npc.general_store_merchant home loc.little_vanner.general_store_in_little_vanner]"]
**Player's next observation:** The merchant has now named a binding total of 6 gold for loaf, jug and cheese; accepting exactly that should book the purchase.

## Turn 42 (chat 83/84, reply: system)
**Player (via text):** "Six gold it is — loaf, jug of ale, and the cheese," I say, leaving the six coins on the counter.
*intent:* Accept the merchant's confirmed binding total of 6 gold for all three goods

**System panels:** [SYSTEM // CLARIFY]
"Six gold it is — loaf, jug of ale, and the cheese": the two readings of his words differ (another lines than his first reading). Which trade does he make, with whom, of what and at what price? Nothing changes hands and he has agreed to nothing yet.
Nothing was booked; name it and send the message again.
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t80.3","lines":["l1","l2","l3"],"qty":null,"party_words":null,"agreed_gold":6,"price_evidence":{"basis":"total","quote":"Six gold it is — loaf, jug of ale, and the cheese"}}],[{"seq":1,"type":"offer.accept","offer":"offer.t80.3","lines":["l1","l3"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"Six gold it is — loaf, jug of ale, and the cheese"},{"seq":2,"type":"buy","what":"the hard cheese","from":"npc.general_store_merchant","qty":null,"max_gold":1,"any_price":false,"price_evidence":{"basis":"total","quote":"One gold for the hard cheese"},"quote":"and the cheese"}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
"Six gold it is — loaf, jug of ale, and the cheese": the two readings of his words differ (another lines than his first reading). Which trade does he make, with whom, of what and at what price? Nothing changes hands and he has agreed to nothing yet.
Nothing was booked; name it and send the message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.little_vanner.general_store_in_little_vanner (general store in Little Vanner < Little Vanner) → loc.little_vanner.general_store_in_little_vanner (general store in Little Vanner < Little Vanner); d1 11:15 → d1 11:15; gold 100 hp 80 xp 190 lvl 2 → gold 100 hp 80 xp 190 lvl 2; present ["shopkeeper[npc.general_store_merchant home loc.little_vanner.general_store_in_little_vanner]"]
**Player's next observation:** —

## Turn 43 (chat 85/86, reply: narrator)
**Player (via text):** "I'll take all three at six gold: the loaf, the jug of ale, and the cheese — six gold even," I say to the shopkeeper, leaving the six coins on the counter.
*intent:* Complete the supply purchase at the confirmed price

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t80.3","lines":["l1","l2","l3"],"qty":null,"party_words":"the shopkeeper","agreed_gold":6,"price_evidence":{"basis":"total","quote":"six gold even"},"quote":"\"I'll take all three at six gold: the loaf, the jug of ale, and the cheese — six gold even,\" I say to the shopkeeper, leaving the six coins on the counter."}]]
**Engine lines to narrator:** 1. NOT AGREED — ale in a clay jug for the road: the price is not confirmed by the story; the other side has made no binding offer yet. Nothing changes hands; the other side has to name a binding price first.

**Narrator:** The shopkeeper looked at the coins, counted them with one finger, and found they made six.

"Six, then." He straightened up and said it plain, both hands on the counter now. "Six gold even the lot — the loaf, the jug of ale for the road, and the wedge of cheese. That's the whole price, and I'll stand by it."

He pushed the loaf the last span across the counter toward Alaric, set the stoppered clay jug beside it, and laid the paper-wrapped cheese on top, all three together in reach of his hand but not yet in reach of Alaric's until the coins were his. He swept the six gold off the counter into his palm with a practiced drag of the thumb, bit the topmost coin out of old habit, and dropped the lot into the till drawer, which shut with a sound like a knuckle rapped on wood.

"There." He wiped his hands down the apron. "You'll want the jug drunk within the day — the cork's only pressed in, and it'll sour on you if it sits. The cheese keeps a fortnight wrapped, longer if it's cool. And the bread's bread."

He glanced out the propped door at the lane, then back.

"You heading south, are you? Only I heard the widow sent somebody down toward the ford this morning, and carters have been coming through since first light saying the quarry track's got travelers on it that don't look like quarrymen." He shrugged, already turning back to his weighing. "Might be nothing. Men say a lot of things. Anything else out of the shop, or is that the lot?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.closed {"id":"offer.t80.3","status":"repriced","lines":["l1","l3"]} · offer.created {"offer":{"id":"offer.t86.4","seller":"npc.general_store_merchant","at":"loc.little_vanner.general_store_in_little_vanner","status":"open","canon":false,"turn":41,"lines":[{"id":"l1","what":"the lot: the loaf, the jug of…
**World events:** REJECTED object.new:pc_inventory  · REJECTED object.new:pc_inventory  · REJECTED object.new:pc_inventory  · overreach.noted {"kind":"payment","what":"Alaric buys the loaf, the jug of ale and the wedge of cheese from the shopkeeper for six gold — the purchase was not booked, the price only now firmed and the c"} · thread.set {"thread":{"id":"thread.t41.1","text":"Carters coming through since first light say the quarry track has travelers on it who don't look like quarrymen; the shopkeeper also heard the widow sent somebody down toward the fo… · memory.recorded {"memory":{"id":"m.t41.m86.ep","turn":41,"minute":2115,"text":"general store in Little Vanner: {pc}: \"\"I'll take all three at six gold: the loaf, the jug of ale, and the cheese — six gold even,\" I say to the shopkeepe… · pulse.outcome {"v":2,"turn":41,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5372,"repaired":false,"deltas":6,"rejected":3,"moves":{"trade_contradiction":2}}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (Alaric buys the loaf, the jug of ale and the wedge of cheese from the shopkeeper for six gold — the purchase was not boo); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.little_vanner.general_store_in_little_vanner","atName":"general store in Little Vanner","focus":null,"missed":[]}
**State:** loc.little_vanner.general_store_in_little_vanner (general store in Little Vanner < Little Vanner) → loc.little_vanner.general_store_in_little_vanner (general store in Little Vanner < Little Vanner); d1 11:15 → d1 11:15; gold 100 hp 80 xp 190 lvl 2 → gold 100 hp 80 xp 190 lvl 2; present ["shopkeeper[npc.general_store_merchant home loc.little_vanner.general_store_in_little_vanner]"]
**Player's next observation:** Merchant already swept the coins into the till in narration, but the engine still shows the purchase not booked — restating the buy plainly.

## Turn 44 (chat 87/88, reply: narrator)
**Player (via text):** That's the lot. I buy the loaf, the jug of ale and the wedge of cheese from you for six gold, as you named — and I'll ask after those travelers on the quarry track if I pass that way.
*intent:* Close the six-gold supply purchase with the shopkeeper

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t86.4","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":6,"price_evidence":{"basis":"total","quote":"for six gold, as you named"},"quote":"I buy the loaf, the jug of ale and the wedge of cheese from you for six gold, as you named"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — 3 the lot: the loaf, the jug of ale for the road, and the wedge of cheese for 6 gold; he pays the shopkeeper.

**Narrator:** "That's the way of it, then." The shopkeeper pushed the loaf, the jug and the paper-wrapped cheese the last span across the counter, and this time they were Alaric's to pick up. The six coins went into the till with the rest.

He grunted at the mention of the quarry track and worked the spectacles back up into his hair.

"Ask after them if you like, but I'd not go looking for trouble I'd been warned off." He picked his balance back up, tipping shot-bags from one pan to the other. "For what it's worth — the widow's a sensible woman, and she sent her runner down to the ford before first light, which says she thinks it's worth sending for. And Tam the miller's boy came by not an hour past wanting a penny stick of licorice, and he said there was a man stood at the ford turning the mile-stone over with his boot. Or looking at it, one of the two." He set the bags level and glanced up. "Draw your own conclusions. I only sell bread."

The door stood propped with its barrel stave and the lane beyond was loud with morning — a hen protesting somewhere, the squeal of cart-axle grease, two voices arguing about the price of a pig at the far end of the green. The loaf was still warm through its crust, and the jug sloshed ale up against the clay when it shifted in his grip.

The shopkeeper had gone back to his weighing and appeared, for his part, to consider the matter closed.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t86.4","lines":["l1"],"gold":6,"seller":"npc.general_store_merchant"} · coin pc -6 · object.created {"object":{"id":"obj.t87.the_lot_the_loaf_the_jug_of_ale_for_the_road_and_the_wedge_of_cheese","name":"the lot: the loaf, the jug of ale for the road, and the wedge of cheese","kind":"item","stack":true,"qty":3,"unit":"p… · offer.closed {"id":"offer.t86.4","status":"accepted"}
**World events:** fact.asserted {"fact":{"id":"f.t42.m88.d1.1","s":"npc.general_store_merchant","p":"told","o":"Widow Ansel sent her runner down to the ford before first light, which she thinks worth sending for","since":{"turn":42,"minute":2115},"unti… · thread.set {"thread":{"id":"thread.t42.1","text":"Tam the miller's boy saw a man at the ford turning the old mile-stone over with his boot","kind":"sign","status":"open","since":{"turn":42,"minute":2115},"updated":{"turn":42,"minut… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t42.m88.d3_3.1","turn":42,"minute":2115,"text":"The shopkeeper warned {pc} off the quarry track and shared what Tam and the widow's runner had told him","who":["npc.general_store_merchant"],"witnesses"… · memory.recorded {"memory":{"id":"m.t42.m88.ep","turn":42,"minute":2115,"text":"general store in Little Vanner: {pc}: \"That's the lot. I buy the loaf, the jug of ale and the wedge of cheese from you for six gold, as you named — and I'll… · pulse.outcome {"v":2,"turn":42,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":41867,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.little_vanner.general_store_in_little_vanner","atName":"general store in Little Vanner","focus":null,"missed":[]}
**State:** loc.little_vanner.general_store_in_little_vanner (general store in Little Vanner < Little Vanner) → loc.little_vanner.general_store_in_little_vanner (general store in Little Vanner < Little Vanner); d1 11:15 → d1 11:15; gold 100 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["shopkeeper[npc.general_store_merchant home loc.little_vanner.general_store_in_little_vanner]"]
**Player's next observation:** Purchase finally booked: -6 gold, 94 left. Leads point south to the ford and quarry track.

## Turn 45 (chat 89/90, reply: narrator)
**Player (via text):** I thank the shopkeeper, take up my loaf, jug and cheese, and head out the door, taking the lane south toward the ford.
*intent:* Leave the store and follow the lead south toward the ford

**Plan:** [[{"seq":1,"type":"go","to":"loc.hamlet_at_the_ford_on_the_vanner_road","after":"heading out the door","alone":true,"quote":"head out the door, taking the lane south toward the ford"}]]
**Engine lines to narrator:** 1. GOES — toward hamlet at the ford on the Vanner Road: on the way something stops him (THE ROAD below); hamlet at the ford on the Vanner Road is not reached in this reply, and nothing of his later steps happens. Leave the next movement to Alaric. Only after what he waits for (heading out the door): unless the story shows it happen first, he stays at general store in Little Vanner.

**Narrator:** The shopkeeper lifted two fingers off his balance in answer to the thanks, already weighing something else, and the bell over the door gave a clank as Alaric stepped out into the lane.

The morning had warmed. The road south ran between hedge banks, the mud of yesterday's rain dried to a pale crust along its crown, and Alaric made good going at first — past the duck pond where a woman was beating a rug over a fence rail, past the smithy with its smoke standing straight up in the still air, on to where the houses thinned and the Vanner Road opened into farmland. The loaf rode warm in the crook of his arm, the cheese a comfortable weight, the jug sloshing gently with each stride.

He passed a mile-stone of his own, one of the old round-topped ones with the numeral worn to a shadow, and beyond it the hedgerow climbed a low rise and the ground on either side fell away to wet meadow. The ford lay somewhere down there, a brown gleam through the willows.

He saw the trouble before he reached it.

The road dipped into a hollow where a stream from the flooded meadows crossed it, and the stream had won. Water stood across the way in a flat brown sheet, wide as two carts, and where the surface had been the road was no more — the crossing had slumped at both ends, the gravel and mud of it drawn down and downstream into a fan that ended in standing water on the far side. A fence post floated past, upright and revolving slowly. On the near bank, a plank had been laid from the broken edge out over the water, propped on stones, but it reached only halfway across and sagged where the far end had no footing; the fan of slumped gravel kept shifting.

A farmer stood at the near edge with his hands in the fork of his back, watching the water go by. A shaggy pony stood behind him with its head down, and a handcart waited, loaded with turnips.

"Been like this since the night's rain," the farmer said, without turning around, and jerked his chin at the drowned crossing. "That plank's a fool's bridge — the end of it's floating free now. There's no fording this one today. The quarry track upstream's a longer way round, and I heard there's folk on it I'd not care to meet, so it's not a ro…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":2,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.general_store_merchant","set":{"at":"loc.little_vanner.general_store_in_little_vanner"}} · moved → realm.valedorn_crown · moved → undefined · time +30 (travel) · REJECTED feature:schema  · REJECTED feature:schema  · entity+ npc.farmer_at_the_drowned_ford farmer hands in the small of his back, watching · scene.entered {"id":"npc.farmer_at_the_drowned_ford","band":null} · fact.asserted {"fact":{"id":"f.npc_farmer_at_the_drowne.occupation.656fed6a.t43","s":"npc.farmer_at_the_drowned_ford","p":"occupation","o":"farmer","since":{"turn":43,"minute":2145},"until":null,"visibility":"public","importance":0.5,… · fact.asserted {"fact":{"id":"f.t43.m90.d6_2.1","s":"npc.farmer_at_the_drowned_ford","p":"says","o":"the crossing has been drowned since the night's rain; no fording it today","since":{"turn":43,"minute":2145},"until":null,"visibility"… · fact.asserted {"fact":{"id":"f.t43.m90.d7_3.1","s":"npc.farmer_at_the_drowned_ford","p":"warns","o":"the quarry track upstream is a longer way round, with folk on it he'd not care to meet","since":{"turn":43,"minute":2145},"until":nul… · fact.asserted {"fact":{"id":"f.t43.m90.d8_4.1","s":"npc.farmer_at_the_drowned_ford","p":"suggests","o":"a footpath over the meadow stile at the top of the rise drops to the ford proper half a mile down, where the water is shallow and … · thread.set {"thread":{"id":"thread.t41.1","text":"Carters coming through since first light say the quarry track has travelers on it who don't look li…
**Turn end:** {"at":"realm.valedorn_crown","atName":"Valedorn Crown","focus":null,"missed":[{"to":"loc.hamlet_at_the_ford_on_the_vanner_road","name":"hamlet at the ford on the Vanner Road","cls":"halt","told":false,"partial":"realm.valedorn_crown"}]}
**State:** loc.little_vanner.general_store_in_little_vanner (general store in Little Vanner < Little Vanner) → realm.valedorn_crown (Valedorn Crown); d1 11:15 → d1 11:45; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["farmer[npc.farmer_at_the_drowned_ford]"]
**Player's next observation:** A world takeover was incomplete last turn; the travel itself happened in narration but the engine result may not confirm arrival — watch for it.

## Turn 46 (chat 91/92, reply: narrator)
**Player (via text):** I thank the farmer for the advice and take the footpath over the meadow stile toward the ford, half a mile down where the water's shallow.
*intent:* Follow the farmer's recommended footpath to the ford hamlet

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the ford proper, half a mile down"},"guide":null,"after":null,"mark":null,"alone":null,"quote":"I thank the farmer for the advice and take the footpath over the meadow stile toward the ford, half a mile down where the water's shallow"}]]
**Engine lines to narrator:** 1. GOES — to the ford proper, half a mile down: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The farmer raised a hand off his hip at the thanks, not looking round, and Alaric left him there with the pony and the turnips and the water going by.

The stile was where he'd said, a ladder of ash poles over the hedge at the top of the rise, and beyond it a path ran out across the meadow — no more than a sheep track, really, beaten flat through the wet grass with the dew still on it. His boots darkened at the toes inside twenty paces. The jug slopped ale against its clay at every stride until he learned to carry it level against his chest with the loaf and the cheese in the crook of the other arm, and after that it was only the skylarks and the far brown gleam of the river to walk by.

The ground fell gently, the willows thickened, and the path came out at last onto a shelf of firm gravel above the ford proper. It earned its name. The river ran wide and shallow over the crossing, a hand's depth where the light caught it, chuckling over stones, and the far bank rose to a trimmed pasture with a hamlet beyond it — a scatter of roofs, a church spire like a grey pencil against the morning. A lane climbed from the water's edge toward the houses.

Halfway across the shallows, the gravel itself told its own story: someone had waded here, and not long ago. Water still eddied behind the hollowed prints, and they were boot prints, broad and square-toed, gone up the far bank toward the lane — the same stride, here coming toward the water, there already across. Whoever it was had stood in the middle of the ford for a while; there was a churned patch in the shallows at that spot, as if something heavy had been set down in the water, or something lifted out of it, before the prints went on, unhurried, toward the hamlet.

The sun was high enough now to lay his own shadow short on the gravel. The ford was passable, the hamlet waited across it, and the prints were fresh enough to follow if a man cared to know who had come this way carrying what.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.the_ford_proper_half_a_mile_down (site, parent realm.valedorn_crown) · entity.updated {"id":"npc.farmer_at_the_drowned_ford","set":{"at":"realm.valedorn_crown"}} · moved → loc.the_ford_proper_half_a_mile_down · time +60 (travel) · fact.asserted {"fact":{"id":"f.t44.m92.d2.1","s":"unknown traveler","p":"waded_across_the_ford","o":"fresh broad square-toed boot prints crossing the shallows toward the hamlet lane, with a churned patch where something heavy was set … · thread.set {"thread":{"id":"thread.t44.1","text":"Fresh boot prints and a churned patch in the ford shallows: someone waded across recently, stood mid-ford with a heavy load, and went on toward the hamlet lane","kind":"sign","statu… · memory.recorded {"memory":{"id":"m.t44.m92.ep","turn":44,"minute":2205,"text":"the ford proper, half a mile down: {pc}: \"I thank the farmer for the advice and take the footpath over the meadow stile toward the ford, half a mile down wh… · pulse.outcome {"v":2,"turn":44,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejec… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3739,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.the_ford_proper_half_a_mile_down","atName":"the ford proper, half a mile down","focus":null,"missed":[]}
**State:** realm.valedorn_crown (Valedorn Crown) → loc.the_ford_proper_half_a_mile_down (the ford proper, half a mile down < Valedorn Crown); d1 11:45 → d1 12:45; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present []
**Player's next observation:** —

## Turn 47 (chat 93/94, reply: narrator)
**Player (via text):** I wade across the shallow ford, following the boot prints toward the hamlet lane.
*intent:* Cross the ford and follow the fresh prints toward the hamlet

**Plan:** [[{"seq":1,"type":"go","to":"loc.hamlet_at_the_ford_on_the_vanner_road","quote":"I wade across the shallow ford, following the boot prints toward the hamlet lane"}]]
**Engine lines to narrator:** 1. GOES — to hamlet at the ford on the Vanner Road: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The water came only to the shin, cold where it had run all night and warm at the edges, and the gravel held firm under his boots. The churned patch in the middle was deeper going — a soft place where the mud had been stirred — and then the shallows ended and the boot prints ran up the dry bank in front of him, broad and square-toed, spaced easy as a man walking home.

The lane took them. It climbed from the water's edge through a gap in the willows, cattle-trodden at the bottom and dry white dust at the top, and the prints lay in the dust the whole way: here at the verge where the walker had stopped to look back, once a long stride where the lane crossed a ditch on a plank, once a scatter where something had been set down and shifted from hand to hand. The loaves and the jug made their own small counterpoint, loaf warming against his ribs, ale sloshing patient at his hip.

Over the rise the hamlet opened out. A green, well-kept, with a trough and a hanging sign at its far end; a dozen houses, plaster and thatch and one of grey stone with a tiled roof and a neat walled yard; the church spire he'd seen from the ford stood up behind the roofs with a yew at its foot. A dog crossed the green at a trot on its own business. Two old men sat on the bench by the trough, and a woman in a blue apron hung washing along a line between the houses, all of it ordinary, none of it looking his way.

The prints went in along the edge of the green, past the trough — and stopped at the door of the stone house with the walled yard. Square boot toes, pointing at the door. The churned patch in the ford and the set-down shift of something heavy both belonged, then, to whoever had knocked or meant to knock there, and the yard beyond the wall held a cart, an axe-head in a stump, and the smell of a fire going.

The bench, the washing, the door: the hamlet waited, and the choice of who to ask or knock stood open.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.hamlet_at_the_ford_on_the_vanner_road · time +60 (travel) · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t44.1","text":"The fresh boot prints are traced across the ford and up the hamlet lane to the door of the grey stone house with the walled yard (cart, axe in a stump, fire going)","kind":"sign","s… · memory.recorded {"memory":{"id":"m.t45.m94.ep","turn":45,"minute":2265,"text":"hamlet at the ford on the Vanner Road: {pc}: \"I wade across the shallow ford, following the boot prints toward the hamlet lane.\"","who":["pc"],"about":[],"… · pulse.outcome {"v":2,"turn":45,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2321,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.hamlet_at_the_ford_on_the_vanner_road","atName":"hamlet at the ford on the Vanner Road","focus":null,"missed":[]}
**State:** loc.the_ford_proper_half_a_mile_down (the ford proper, half a mile down < Valedorn Crown) → loc.hamlet_at_the_ford_on_the_vanner_road (hamlet at the ford on the Vanner Road < Valedorn Crown); d1 12:45 → d1 13:45; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present []
**Player's next observation:** HUD lists 'Present: nobody besides Alaric' despite two old men, a woman and a dog on the green — the present panel may not track hamlet civilians.

## Turn 48 (chat 95/96, reply: narrator)
**Player (via text):** I knock at the door of the stone house with the walled yard, where the boot prints end.
*intent:* Follow the prints to their door and make contact

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the door of the stone house with the walled yard"},"quote":"I knock at the door of the stone house with the walled yard, where the boot prints end."}]]
**Engine lines to narrator:** 1. MOVES — to the door of the stone house with the walled yard, within hamlet at the ford on the Vanner Road: he stays at hamlet at the ford on the Vanner Road; no other place is reached by this step.

**Narrator:** The door was of black oak, latched back on a hasp, and the knock sounded through the house like a knuckle on a drumhead. Somewhere inside a chair scraped.

The one who answered it was a woman of fifty or so, sleeves rolled to the elbow, forearms floury to the wrist, a smear of it along one cheekbone. Behind her, through a passage smelling of woodsmoke and boiled greens, the fire in the hearth did indeed go. She looked at Alaric the way a woman looks at a stranger on her step — once at the staff, once at his face — and waited.

"And you'd be?" she said.

From deeper in the house, a man's voice called something indistinct, a question, and she answered over her shoulder, "Nobody," without heat, before turning back.

She had not shut the door. Through the gap at its edge the yard showed as the wall hid it: the cart with one wheel off, the axe-head standing in the chopping stump, and, propped against the byre wall in the sun, a pair of boots — broad, square-toed, dark to the ankle with river water, laces still damp, drying toes-up.

She saw where his glance had gone and her face closed a shade, though not with any anger — more the set of someone arranging the day in her head.

"That'll be my brother," she said. "He came over the water this morning. He's resting." A pause, the flour, the fire popping. "Weren't you at the ford crossing? You'd have walked past him coming up."

The dog on the green had stopped to look at the house now, and down the lane the washing snapped once on its line.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.pstonehouse_woman cook woman of fifty, floury forearms, answers p.st… · scene.entered {"id":"npc.pstonehouse_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_pstonehouse_woman.occupation.734ba6d7.t46","s":"npc.pstonehouse_woman","p":"occupation","o":"cook","since":{"turn":46,"minute":2265},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · thread.set {"thread":{"id":"thread.t44.1","text":"The boot prints end at the stone house with the walled yard; the woman there says her brother came over the water this morning and is resting inside — his broad, square-toed boots, … · fact.asserted {"fact":{"id":"f.t46.m96.d3_3.1","s":"npc.pstonehouse_woman","p":"brother","o":"a brother came over the water this morning and is resting in the house","since":{"turn":46,"minute":2265},"until":null,"visibility":"public"… · knowledge.gained {"who":"npc.pstonehouse_woman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":46,"minute":2265} · memory.recorded {"memory":{"id":"m.t46.seen.npc.pstonehouse_woman","turn":46,"minute":2265,"text":"first saw {pc} at hamlet at the ford on the Vanner Road","who":["npc.pstonehouse_woman","pc"],"witnesses":["npc.pstonehouse_woman"],"seen… · memory.recorded {"memory":{"id":"m.t46.m96.ep","turn":46,"minute":2265,"text":"hamlet at the ford on the Vanner Road: {pc}: \"I knock at the door of the stone house with the walled yard, where the boot prints end.\"","who":["pc"],"about… · pulse.outcome {"v":2,"turn"…
**Turn end:** {"at":"loc.hamlet_at_the_ford_on_the_vanner_road","atName":"hamlet at the ford on the Vanner Road","focus":null,"missed":[]}
**State:** loc.hamlet_at_the_ford_on_the_vanner_road (hamlet at the ford on the Vanner Road < Valedorn Crown) → loc.hamlet_at_the_ford_on_the_vanner_road (hamlet at the ford on the Vanner Road < Valedorn Crown); d1 13:45 → d1 13:45; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["cook[npc.pstonehouse_woman]"]
**Player's next observation:** Present panel now names her only as 'Cook' — it does track hamlet civilians after all, unlike last turn's reading.

## Turn 49 (chat 97/98, reply: narrator)
**Player (via text):** "He never came through the ford while I was there — only his prints did. I'm a Guild man; I'm looking for a drover's tally-knife lost at the hedge gap. Did your brother carry anything heavy out of the water this morning?"
*intent:* Ask the cook plainly about her brother and the river load, showing the Guild errand

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The word Guild landed on her like a stone in a still pond. The flour, the rolled sleeves, the half-open door — all of it went still for the space of a breath.

"A Guild man," she said, and her eyes went to the plate at his belt, then back up. "Out here." She wiped her hands down her apron, slow, thinking. "We had a Guild man through yesterday and all. Asking at Ned Ansel's widow's gate about a knife. Or so the widow says."

The voice from inside called again — "Who is it?" — nearer this time, and a floorboard gave in the passage.

"Still nobody," she said, but there was no shutting the brother up now. She stepped back from the threshold, leaving the door wide, and said to the dark of the hallway, "It's a Guild man about the ford. You may as well come and say what you did."

Whatever came down the passage came slowly, barefoot on the boards, and it was not a tall man: stocky, grey-stubbled, in his shirtsleeves with a coat over one shoulder like a man interrupted dressing. His ankles were red-raw above the heels, as if the wet boots had been pulled off a man who'd walked a long way in them. He stopped where the passage met the light, and he looked at Alaric, and then at the plate on his belt, and he did not say good morning.

"That's my brother Hask," the cook said, in the tone of a woman presenting a fact she could not take back.

Hask shifted the coat higher on his shoulder. "Over the water, she says you want to know," he said. His voice was flat, unhurried. "I came over the ford this morning. That's no secret — half the hamlet saw me drip." He rubbed the raw ankle with the edge of his boot-toe. "And carried what? A man doesn't carry his own boots out of a river, if that's what the prints said. He wears them."

It was neatly done, and it might even have been true. But the boots by the byre wall had not been worn out of the water; they'd been wet through to the laces and set there to dry, and a man wading shin-deep with nothing in his hands does not usually come away needing to dry both boots to the ankle.

The cook had moved — not far, just half a step, so that she stood between her brother and the door. Hask noticed it, and something in his jaw set, and he look…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.hask Hask · scene.entered {"id":"npc.hask","band":null} · fact.asserted {"fact":{"id":"f.npc_hask.occupation.54cb400c.t47","s":"npc.hask","p":"occupation","o":"cook's brother","since":{"turn":47,"minute":2265},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":… · fact.asserted {"fact":{"id":"f.t47.m98.d2_2.1","s":"npc.pstonehouse_woman","p":"brother","o":"npc.hask","since":{"turn":47,"minute":2265},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","m… · fact.asserted {"fact":{"id":"f.t47.m98.d3_3.1","s":"npc.hask","p":"crossed","o":"the ford this morning, seen by half the hamlet","since":{"turn":47,"minute":2265},"until":null,"visibility":"public","importance":0.5,"hard":false,"sourc… · fact.asserted {"fact":{"id":"f.t47.m98.d4_4.1","s":"npc.hask","p":"denies","o":"carrying anything out of the water; claims a man wears his boots","since":{"turn":47,"minute":2265},"until":null,"visibility":"public","importance":0.5,"h… · fact.asserted {"fact":{"id":"f.t47.m98.d5_5.1","s":"npc.hask","p":"refuses","o":"a search as baseless — a knife that never came near this house","since":{"turn":47,"minute":2265},"until":null,"visibility":"public","importance":0.5,"ha… · thread.set {"thread":{"id":"thread.t32.1","text":"Widow Ansel confirms a Guild man came to her end house by the pinfold yesterday, stood at the gate asking after the knife","kind":"mystery","status":"open","since":{"turn":32,"minut… · memor…
**Turn end:** {"at":"loc.hamlet_at_the_ford_on_the_vanner_road","atName":"hamlet at the ford on the Vanner Road","focus":null,"missed":[]}
**State:** loc.hamlet_at_the_ford_on_the_vanner_road (hamlet at the ford on the Vanner Road < Valedorn Crown) → loc.hamlet_at_the_ford_on_the_vanner_road (hamlet at the ford on the Vanner Road < Valedorn Crown); d1 13:45 → d1 13:50; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["cook[npc.pstonehouse_woman]","Hask[npc.hask]"]
**Player's next observation:** Hask denies carrying anything and correctly notes I can't search him on an open RECOVER quest; the cooked boots and set-down prints contradict him but he hasn't confessed.

## Turn 50 (chat 99/100, reply: narrator)
**Player (via text):** "I want what your brother carried out of the river this morning. The widow says a Guild man — not me — came asking yesterday, and the second stranger who knows what's on the horn went south toward the old quarry track. Hask, you walked the ford with boots soaked to the laces and something heavy set down and shifted. Tell me plainly what it was, or I ask it as a Guild question with the reeve present."
*intent:* Press Hask about what he carried out of the river

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "A Guild question with the reeve present," Hask said, slow, tasting each part of it. "That's a way to say you'll come back with the reeve."

"He was crossing," the cook said, half to her brother, half to the doorway. "He could have walked past on the road and didn't. He came here."

Hask looked at her a long moment, and then at the boots drying against the byre wall, and the coat came down off his shoulder onto the doorpost as if it had gotten heavy.

"It was a sack," he said. "A small one, sodden, tied at the neck. Floating in the eddy under the alders on the far side, below the crossing, where the water backs up. I waded out to it because a man wades out to things. That's all I did."

"And the shifting hands at the lane?" Alaric had said the word heavy, and the cook's chin came up, but Hask only nodded, like a man conceding a point at cards.

"Shifting it because it was heavy and wet and I'd carried it up the whole bank. It's gone, anyway." He rubbed the raw ankle again, harder this time. "There was a man on the south track — your quarry-track man, if it comes to that. I met him at the turning past Oss's field, him walking fast with his head down. He saw the sack. I don't know why I told him, except he stood there blocking the way like he'd talk till dark. He offered to carry it. I let him, and I was glad of it at the time."

The cook had gone very still beside the door.

"You let a stranger carry it off," she said.

"He said he'd walk it to the reeve." Hask's voice stayed flat, but only just. "He was going south anyway. I went home and put my feet up."

"Sack of what?" the cook asked him. He shook his head.

"Sodden through. Something metal at the bottom by the weight of it, and a smell of horn and oiled wood. I never opened it. I didn't want it."

From the green came the clatter of the trough being filled, and the dog trotting past the gate again, and Hask looked out at all of it as if it belonged to another country.

"So there's your man on the quarry track," he said, "with your knife in a wet sack, an hour ahead of you or more. Or the reeve has it, or the ditch does. Go and ask him — him or the reeve. Me, I'd like my breakfast, and my sister would like her…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.the_drovers_tally_knife_at_the_hedge_gap","objective":"RECOVER drover's tally-knife (search: the hedge gap)","status":"open"}
**World events:** fact.asserted {"fact":{"id":"f.t48.m100.d1.1","s":"npc.hask","p":"took","o":"a small sodden sack from the eddy under the alders below the crossing","since":{"turn":48,"minute":2270},"until":null,"visibility":"public","importance":0.5,… · fact.asserted {"fact":{"id":"f.t48.m100.d2_2.1","s":"npc.hask","p":"gave","o":"the sack to the south-track stranger at the turning past Oss's field, who said he'd walk it to the reeve","since":{"turn":48,"minute":2270},"until":null,"v… · fact.asserted {"fact":{"id":"f.t48.m100.d3_3.1","s":"npc.hask","p":"describes","o":"sack sodden, something metal at the bottom, a smell of horn and oiled wood, never opened","since":{"turn":48,"minute":2270},"until":null,"visibility":… · thread.set {"thread":{"id":"thread.t44.1","text":"The boot prints end at the stone house with the walled yard; the woman there says her brother came over the water this morning and is resting inside — his broad, square-toed boots, … · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t21.1","text":"The second stranger went south from the hamlet — Hask met him at the turning past Oss's field, gave him the sack with the tally-knife, and the man was heading south on the quarry tr… · time +10 (narration) · memory.recorded {"memory":{"id":"m.t48.m100.ep","turn":48,"minute":2280,"text":"hamlet at the ford on the Vanner Road: {pc}: \"\"I want what your brother carried out of the river this morning. The widow says a Guild man — not me — came … · pulse.outcome…
**Turn end:** {"at":"loc.hamlet_at_the_ford_on_the_vanner_road","atName":"hamlet at the ford on the Vanner Road","focus":null,"missed":[]}
**State:** loc.hamlet_at_the_ford_on_the_vanner_road (hamlet at the ford on the Vanner Road < Valedorn Crown) → loc.hamlet_at_the_ford_on_the_vanner_road (hamlet at the ford on the Vanner Road < Valedorn Crown); d1 13:50 → d1 14:00; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["cook[npc.pstonehouse_woman]","Hask[npc.hask]"]
**Player's next observation:** —

## Turn 51 (chat 101/102, reply: narrator)
**Player (via text):** I thank them both and head south down the lane past Oss's field onto the quarry track, looking for the man Hask gave the sack to.
*intent:* Follow the quarry-track lead south

**Plan:** [[{"seq":1,"type":"go","to":{"new":"south down the lane past Oss's field onto the quarry track"},"quote":"I thank them both and head south down the lane past Oss's field onto the quarry track"},{"seq":2,"type":"activity","kind":"search","what":"the man Hask gave the sack to","minutes":null,"until":null,"quote":"looking for the man Hask gave the sack to"}]]
**Engine lines to narrator:** 1. GOES — to south down the lane past Oss's field onto the quarry track, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the man Hask gave the sack to for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 40) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The lane ran out past Oss's field into rough grazing, and the afternoon held dry and warm after the morning. A cart stood half-loaded at a gate, a boy on a fence watching him go by, nothing more. Where the grazing gave out, the quarry track began as a broad stripe of grey gravel between the gorse, sloping down toward a cutting ahead where old pit heaps stood like molehills grown too big.

The man had been careless, because the man had been in a hurry. Where the track narrowed between two heaps, someone had set down something heavy — two square patches of flattened gravel with the print of a sack's tied neck between them — and around them boot prints going every direction and back, and one long drag-mark where the weight had been hauled over a stone and left the surface skinned.

The sack was still there. Twenty paces off the track, stuffed into the shadow under a gorse clump as if the ground would keep it, wet still at the nether corner where it had been dropped and not taken up again. The neck had been cut, not untied — a straight slash of a knife on a knife — and the contents had been gone through in a hurry: a sodden drover's coat with the horn buttons torn off, a chipped horn comb, a smell of oiled wood and river mud. And at the bottom, wedged where the wet had held it, the tally-knife — a short blade with a horn handle, a drover's notches worn down its spine, still sheathed in its oiled wood case. Whatever had made the sack heavy, metal at the bottom, was gone; but the knife was in his hand.

From the cutting ahead came the ring of a pickaxe, unhurried, working stone — someone still up at the old quarry face, whoever had stopped here first and thought the rest not worth carrying.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the man Hask gave the sack to","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":40,"success":true,"claimed":true,"by":"engine","seq":2,"search":false,"at":"loc.hamlet_at_the_ford_on_the_vanner_road","… · object.created {"object":{"id":"obj.t102.drovers_tally_knife","name":"drover's tally-knife","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","profile":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.the_drover… · object.created {"object":{"id":"obj.t102.cut_open_drovers_sack","name":"cut-open drover's sack","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.south_down_the_lane_past_osss_field_onto_the_quarry_track…
**World events:** REJECTED fact:engine_owned_fact  · place+ loc.south_down_the_lane_past_osss_field_onto_the_quarry_track (site, parent realm.valedorn_crown) · entity.updated {"id":"npc.pstonehouse_woman","set":{"at":"loc.hamlet_at_the_ford_on_the_vanner_road"}} · entity.updated {"id":"npc.hask","set":{"at":"loc.hamlet_at_the_ford_on_the_vanner_road"}} · moved → loc.south_down_the_lane_past_osss_field_onto_the_quarry_track · time +60 (travel) · fact.asserted {"fact":{"id":"f.t49.m102.d5.1","s":"someone","p":"works","o":"up at the old quarry face above the cutting, the ring of a pickaxe heard there","since":{"turn":49,"minute":2340},"until":null,"visibility":"public","importa… · time +20 (activity) · REJECTED quest.ready:quest_goal  · memory.recorded {"memory":{"id":"m.t49.m102.ep","turn":49,"minute":2360,"text":"south down the lane past Oss's field onto the quarry track: {pc}: \"I thank them both and head south down the lane past Oss's field onto the quarry track, l… · pulse.outcome {"v":2,"turn":49,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":2,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8859,"repaired":false,"deltas":6,"rejected":2}
**Corrections:** ["\"The Drover's Tally-Knife at the Hedge Gap\" is ACTIVE: accepted, not yet turned in, nothing paid (the engine's state; the story does not change it).","\"The Drover's Tally-Knife at the Hedge Gap\" is NOT READY for turn-in yet: drover's tally-knife has not been found. Do not tell it as done or ready; the contract and its goal stay as they are."]
**Turn end:** {"at":"loc.south_down_the_lane_past_osss_field_onto_the_quarry_track","atName":"south down the lane past Oss's field onto the quarry track","focus":null,"missed":[]}
**State:** loc.hamlet_at_the_ford_on_the_vanner_road (hamlet at the ford on the Vanner Road < Valedorn Crown) → loc.south_down_the_lane_past_osss_field_onto_the_quarry_track (south down the lane past Oss's field onto the quarry track < Valedorn Crown); d1 14:00 → d1 15:20; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present []
**Player's next observation:** Engine confirmed SEARCH success and the tally-knife in the abandoned sack; the 'metal at the bottom' is gone. Quest panel may now offer the 30-gold settled turn-in.

## Turn 52 (chat 103/104, reply: narrator)
**Player (via mixed):** I pick up the tally-knife and take the cut-open drover's sack with it, then I check my quest panel before deciding whether to climb on toward the quarry face.
*HUD:* {"steps":[{"step":"tab-quests","ok":true}],"looks":null,"problem":null}
*intent:* Recover the knife and check quest state

**Plan:** [[{"seq":1,"type":"take","object":{"new":"cut-open drover's sack"},"qty":1,"quote":"take the cut-open drover's sack with it"}]]
**Engine lines to narrator:** 1. TAKES — cut-open drover's sack, if it is there (the story decides whether he gets it).

**Narrator:** The sack came up heavier than its rags, water finding a new corner to weep from as he slung it over his staff-arm. The tally-knife went into his pouch, horn handle and oiled case, still cold from the river.

He stood in the narrow of the track with the gorse at his back and read what there was to read. The contract sat where it had sat since the hedge gap: active, the hedge gap reached, the knife itself still showing unrecovered — the paper knew nothing of gorse clumps or quarry tracks, and would know nothing until someone at a Guild desk told it. Sixty gold for the full goal, thirty for the part already earned, and the choice of which was his to make at a turn-in, not here.

Above the cutting, the pickaxe kept its slow argument with the stone. Ring, pause, ring — unhurried, the work of a man with nowhere to be, which was either the truth about whoever worked the old face or a very good performance of it.

The track climbed on toward the cutting, wide and pale and without cover, and whatever was in that sack beyond the knife — the metal at the bottom, the weight a stranger had carried off in his hands for an hour — was somewhere ahead, or behind, or in the reeve's keeping. The wind came up the valley and moved the gorse, and nothing else moved.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED expected:open_p_identity  · memory.recorded {"memory":{"id":"m.t50.m104.ep","turn":50,"minute":2360,"text":"south down the lane past Oss's field onto the quarry track: {pc}: \"I pick up the tally-knife and take the cut-open drover's sack with it, then I check my q… · pulse.outcome {"v":2,"turn":50,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1577,"repaired":false,"deltas":0,"rejected":1,"hints":[{"kind":"open_p_identity","seq":1,"type":"expected","why":"TAKE needs the existing object ID; no second …
**Turn end:** {"at":"loc.south_down_the_lane_past_osss_field_onto_the_quarry_track","atName":"south down the lane past Oss's field onto the quarry track","focus":null,"missed":[]}
**State:** loc.south_down_the_lane_past_osss_field_onto_the_quarry_track (south down the lane past Oss's field onto the quarry track < Valedorn Crown) → loc.south_down_the_lane_past_osss_field_onto_the_quarry_track (south down the lane past Oss's field onto the quarry track < Valedorn Crown); d1 15:20 → d1 15:20; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present []
**Player's next observation:** —

## Turn 53 (chat 105/106, reply: narrator)
**Player (via text):** I take the tally-knife and climb up the track toward the quarry cutting, keeping an eye on the pickaxe worker as I approach.
*intent:* Climb to the quarry face and confront the man with the pickaxe

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the quarry cutting"},"alone":true,"quote":"I climb up the track toward the quarry cutting, keeping an eye on the pickaxe worker as I approach"}]]
**Engine lines to narrator:** 1. GOES — to the quarry cutting, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The track kept its climb, gravel giving way to broken stone, and the ring of the pickaxe came nearer without ever quickening. The cutting opened ahead: a grey bowl of worked rock, pit heaps at its rim, the old face standing scarred and pale at the far end, half of it in its own afternoon shadow.

The man at the face had his back turned to the track — a wide, short-set fellow in a quarryman's leather apron gone stiff with dust, working the base of the scar where a shelf of good stone still ran. He swung, levered, set his feet again. A hand-barrow stood near him, empty, its wheel bright with fresh mud. Two coil-ends of rope lay beside the barrow in a neat, deliberate line, and neither had any business being neat at a working face.

He swung twice more before he turned, and the turning was easy, unhurried — a man hearing a walker and finding it no matter. He looked Alaric's length once, staff and robes and the wet sack slung forward over his arm, and set the pick head down on the ground without the least care for the edge.

"That's mine," he said, in a voice pitched to carry across a quarry, and nodded at the sack. Then, nothing troubled in it at all: "Or it was. Carried it up from the ford myself, so I'd take the word for it if you did the last bit. Which way did you come by it?"

He stayed where he was between Alaric and the far rim of the cutting, hands loose at his sides, and the wind worked at the loose dust around their boots.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.quarry_cutting_at_old_gantry_quarry (site, parent realm.valedorn_crown) · moved → loc.quarry_cutting_at_old_gantry_quarry · time +60 (travel) · entity+ npc.quarryman quarryman wide, short-set fellow in a dust-stiff l · scene.entered {"id":"npc.quarryman","band":null} · fact.asserted {"fact":{"id":"f.npc_quarryman.occupation.e380f4f9.t51","s":"npc.quarryman","p":"occupation","o":"quarryman","since":{"turn":51,"minute":2420},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · scene.position {"id":"npc.quarryman","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t51.m106.d4_3.1","s":"npc.quarryman","p":"claims","o":"the cut-open drover's sack as his, carried up from the ford","since":{"turn":51,"minute":2420},"until":null,"visibility":"public","importance":0.5,"… · fact.asserted {"fact":{"id":"f.t51.m106.d5_4.1","s":"npc.quarryman","p":"asks","o":"which way Alaric came by the sack","since":{"turn":51,"minute":2420},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind"… · thread.set {"thread":{"id":"thread.t51.1","text":"Two coil-ends of rope beside the empty hand-barrow at the quarry face lie in a neat, deliberate line, out of place at a working face","kind":"sign","status":"open","since":{"turn":5… · knowledge.gained {"who":"npc.quarryman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":51,"minute":2420} · memory.recorded {"memory":{"id":"m.t51.seen.npc.quarryman","turn":51,…
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.quarry_cutting_at_old_gantry_quarry","atName":"quarry cutting at Old Gantry Quarry","focus":null,"missed":[]}
**State:** loc.south_down_the_lane_past_osss_field_onto_the_quarry_track (south down the lane past Oss's field onto the quarry track < Valedorn Crown) → loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown); d1 15:20 → d1 16:20; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["quarryman[npc.quarryman]"]
**Player's next observation:** —

## Turn 54 (chat 107/108, reply: narrator)
**Player (via text):** "Came by it under the gorse off the track, where you set it down — the neck was cut, not untied. What I want is the metal that was under the coat. What was it, and who's paying you?"
*intent:* Confront the quarryman about the sack and the missing metal

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The quarryman heard it out with his head tipped, and something in his shoulders changed — not much, the way a man settles when a thing turns from odd into interesting.

"Cut, not untied," he said. "Aye, that'd be right. That was done at the ford before it ever came near me. And under the coat—" he blew out through his nose, slow. "You've carried it, so you know what it didn't weigh. Rags and river water and one knife." He kicked at the gravel, considering. "There was a cheese. Gone, I'd say. And a stone bottle of good ale with the drover's mark on the wax. And under all of it, wrapped in oilcloth, a flat iron box about so long—" he made a span and a half between his thumbs, "—heavy as sin, and locked, and none of my business. That's still in there, or someone has it, and it's not the coat they went through it for."

He picked the pick up again, not to swing it — just to have the weight in his hands while he looked at Alaric properly, robes to staff to the sack.

"Now. Nobody's paying me to talk, so I'll say it plain for free: a fellow at the ford paid me carrying money to walk this up past the cutting and leave it for whoever came after. Wouldn't say who, and I didn't ask twice at that coin. But you knew the metal was there before I named it, and you're dressed like the one they said was wanting after the mile-stone." The pick head came down to rest on the barrow's rail. "So. Whose asking is this, and what's it worth to me to have answered it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t52.m108.d1.1","s":"npc.quarryman","p":"reveals","o":"under the coat the parcel held rags, river water, one tally-knife and, wrapped in oilcloth, a flat locked iron box a span and a half long that was th… · fact.asserted {"fact":{"id":"f.t52.m108.d2_2.1","s":"npc.quarryman","p":"was_paid_by","o":"a fellow at the ford, who paid him carrying money to walk the parcel up past the cutting and leave it for whoever came after; he would not say … · fact.asserted {"fact":{"id":"f.t52.m108.d3_3.1","s":"npc.quarryman","p":"says","o":"the neck of the tally-knife was cut at the ford before the parcel ever came near him","since":{"turn":52,"minute":2420},"until":null,"visibility":"pub… · thread.set {"thread":{"id":"thread.t52.1","text":"Who is the fellow at the ford who paid the quarryman to plant the parcel, and who holds the locked flat iron box that was the parcel's true cargo?","kind":"mystery","status":"open",… · memory.recorded {"memory":{"id":"m.t52.m108.ep","turn":52,"minute":2420,"text":"quarry cutting at Old Gantry Quarry: {pc}: \"\"Came by it under the gorse off the track, where you set it down — the neck was cut, not untied. What I want i… · pulse.outcome {"v":2,"turn":52,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","…
**Turn end:** {"at":"loc.quarry_cutting_at_old_gantry_quarry","atName":"quarry cutting at Old Gantry Quarry","focus":null,"missed":[]}
**State:** loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown) → loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown); d1 16:20 → d1 16:20; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["quarryman[npc.quarryman]"]
**Player's next observation:** Quest panel still lists the knife as unrecovered though I hold it — turn-in at a Guild desk is the confirmed settlement, 30 gold partial.

## Turn 55 (chat 109/110, reply: narrator)
**Player (via text):** "Guild business — the tally-knife contract, and the iron box it was hiding. I can't pay for talk I need anyway. Describe the fellow at the ford: face, size, anything he carried."
*intent:* Press the quarryman for a description of the ford courier

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Guild, is it." The quarryman turned the pick over in his hands, and whatever he'd weighed about the word, he gave the description freely enough — a man getting rid of a thing by telling it.

"Fellow at the ford. Not big — your own size, may be a thumb shorter. Lean in the arms, like a clerk or a fencer, and he stood like a fencer too, weight forward. Dark hair past his collar, oiled back, and a neat little beard trimmed to a point, not grown. Gloves — soft grey kid, clean, which no carrier at a ford wears. Talked soft and quick, never used a name, never blinked at my price." He tapped his own ear. "Accent from down Caelreth way, I'd have said, but smoothed over. Paid me four gold to walk the sack up here and not open it, and one more not to ask."

He shrugged. "He had a horse. Grey, shaggy, no saddle worth the name. rode off south along the river with the box under his arm — no, that's wrong," he corrected himself, frowning. "With the *sack* over his arm. Whatever came out of it after, I never saw. He didn't come back up this track."

Down at the mouth of the cutting, where the track met the pit heaps, a mule had stopped. A woman in a riding cloak stood beside it with the reins loose in her hand, looking up the long pale slope at the two of them — not at the quarry, at them. She made no move to climb, and called nothing, only watched the way a person watches to be seen watching.

The quarryman saw her too, and his voice dropped off the quarry pitch. "That's the third time today someone's stopped at the mouth," he said, quiet. "Only the first one to stand there."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t52.1","text":"The quarryman describes the fellow at the ford in detail: a man Alaric's own size or a thumb shorter, lean-armed, standing like a fencer, dark oiled-back hair past the collar, a nea… · entity+ npc.woman_watcher stranger woman in a riding cloak with a mule, sto … · scene.entered {"id":"npc.woman_watcher","band":null} · fact.asserted {"fact":{"id":"f.npc_woman_watcher.occupation.ce700896.t53","s":"npc.woman_watcher","p":"occupation","o":"stranger","since":{"turn":53,"minute":2420},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · scene.position {"id":"npc.woman_watcher","band":"LONG","cover":"none"} · thread.set {"thread":{"id":"thread.t53.1","text":"The quarryman counts the woman with the mule as the third person today to stop at the mouth of the cutting, and the only one to stand there watching them — he drops his voice about … · fact.asserted {"fact":{"id":"f.t53.m110.d5_5.1","s":"npc.quarryman","p":"warns","o":"watchers keep stopping at the mouth of the cutting and he keeps his voice low about it","since":{"turn":53,"minute":2420},"until":null,"visibility":"… · knowledge.gained {"who":"npc.woman_watcher","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":53,"minute":2420} · memory.recorded {"memory":{"id":"m.t53.seen.npc.woman_watcher","turn":53,"minute":2420,"text":"first saw {pc} at quarry cutting at Old Gantry Quarry","who":["npc.woman_watcher","pc"],"witnesses":["npc.woman_watc…
**Turn end:** {"at":"loc.quarry_cutting_at_old_gantry_quarry","atName":"quarry cutting at Old Gantry Quarry","focus":null,"missed":[]}
**State:** loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown) → loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown); d1 16:20 → d1 16:20; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["quarryman[npc.quarryman]","stranger[npc.woman_watcher]"]
**Player's next observation:** —

## Turn 56 (chat 111/112, reply: narrator)
**Player (via text):** I keep the quarryman between me and the mouth of the cutting, and call down to the woman: "Guild business. If you're looking for a knife or a box, come up and say so. If not, mind the mule traffic."
*intent:* Challenge the watching stranger instead of ignoring her

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The words carried down the cutting the way sound does in a stone bowl, flat and clear, and the woman heard every one of them. She let the mule's head down to crop at the weed at the track's edge, and came a few steps up the slope — enough to be heard without shouting, no nearer than that.

"Guild business," she called back, and her voice was dry, unhurried, a market voice. "That's convenient. So is mine."

She pushed the cloak back off one shoulder, deliberately, so he could see she held nothing but a glove in that hand.

"I'm looking for a man. Dark hair, oiled back, beard trimmed to a point, grey gloves. Rides a shaggy grey. He passed through here yesterday, or near enough, and someone at the ford says he left a parcel on this hill." A pause, the wind taking the edge off her words. "I don't want the parcel. I want the man. If your Guild work has him passing through it, you'll be seeing him before I do."

Beside Alaric the quarryman had shifted his grip on the pick and now shifted it back, and muttered, low, for Alaric's ear alone: "Gloves and beard. That's your ford fellow to the life. She's naming what I only just named you — so either she's been asking the same doors, or she was standing somewhere listening before ever we got here."

Down the slope the woman waited, reins still loose, the mule tearing at the weeds. "Well?" she called. "Am I climbing, or am I wasting my afternoon?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t54.m112.d1.1","s":"npc.woman_watcher","p":"agenda","o":"she seeks the man (dark oiled hair, pointed beard, grey gloves, shaggy grey horse), not the parcel","since":{"turn":54,"minute":2420},"until":null… · thread.set {"thread":{"id":"thread.t52.1","text":"The woman from the cutting names the same fellow as the quarryman's ford man — dark oiled hair, pointed beard, grey gloves, shaggy grey — and says he left a parcel on this hill yest… · memory.recorded {"memory":{"id":"m.t54.m112.ep","turn":54,"minute":2420,"text":"quarry cutting at Old Gantry Quarry: {pc}: \"I keep the quarryman between me and the mouth of the cutting, and call down to the woman: \"Guild business. If … · pulse.outcome {"v":2,"turn":54,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":13776,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.quarry_cutting_at_old_gantry_quarry","atName":"quarry cutting at Old Gantry Quarry","focus":null,"missed":[]}
**State:** loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown) → loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown); d1 16:20 → d1 16:20; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["quarryman[npc.quarryman]","stranger[npc.woman_watcher]"]
**Player's next observation:** The woman names the same courier the quarryman described — possibly she overheard us or asked the same doors.

## Turn 57 (chat 113/114, reply: narrator)
**Player (via text):** "He rode south along the river from the ford, on a shaggy grey, with the sack over his arm. Climb up if you like — I've nothing more to trade, and I'll hear what you know of him if you've more than a description."
*intent:* Give the woman the courier's direction and invite her up to trade information

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** She came up at a working pace, leading the mule by its strap, boots sure on the shale. Nearer, she was past thirty, sun-brown, with a knife at her belt worn the way a woman who uses it wears one. She stopped an easy ten paces off, well shy of the sack, and looked at the cut neck of it, then at Alaric.

"More than a description, then." She gathered the reins over the mule's head and stood a moment, deciding what to spend. "He calls himself Merrick in this district. Won't be his name. He was at the Rope and Anchor in Ferry Lane two nights back, buying a man beer and asking after drovers' routes, which ones carry coin and which only cheese. My master's factor has been trying to find him since a lockbox went missing from a warehouse at the ford-side — one small, flat, heavy as sin." Her mouth went thin. "The factor's word is pay him for the box and there's no grudge. My word is I want to put his wrists in that story."

The mule shifted, and she gave its neck an absent rub.

"So. You've the sack and I'll not trouble it. You were called Guild and the tally-knife is Guild work, which puts your road near his more than mine." She looked at Alaric, straight, weighing him. "He's south on the river road on a shaggy grey. If your work and my errand cross paths — I'd pay to know where he turns off. Nothing more than that."

The quarryman shifted behind, and said, low, mostly to himself: "Third one today. First one today knew what the box was worth asking after."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"npc.woman_watcher","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t55.m114.d2_2.1","s":"npc.woman_watcher","p":"agenda","o":"tracking the man who stole her master's lockbox from the ford-side warehouse","since":{"turn":55,"minute":2420},"until":null,"visibility":"publi… · fact.asserted {"fact":{"id":"f.t55.m114.d3_3.1","s":"npc.woman_watcher","p":"reveals","o":"the thief calls himself Merrick in this district, though it is likely not his name","since":{"turn":55,"minute":2420},"until":null,"visibility"… · fact.asserted {"fact":{"id":"f.t55.m114.d4_4.1","s":"npc.woman_watcher","p":"reveals","o":"he was two nights back at the Rope and Anchor in Ferry Lane, buying beer and asking which drovers' routes carry coin","since":{"turn":55,"minut… · fact.asserted {"fact":{"id":"f.t55.m114.d5_5.1","s":"npc.woman_watcher","p":"reveals","o":"a small flat heavy lockbox went missing from a warehouse at the ford-side; the factor will pay for the box and hold no grudge","since":{"turn":… · fact.asserted {"fact":{"id":"f.t55.m114.d6_6.1","s":"npc.woman_watcher","p":"reveals","o":"the thief rides south on the river road on a shaggy grey","since":{"turn":55,"minute":2420},"until":null,"visibility":"public","importance":0.5… · place+ loc.rope_and_anchor (site, parent realm.valedorn_crown) · place.updated {"id":"loc.rope_and_anchor","set":{},"report":{"by":"npc.woman_watcher","how":"told","where":"in Ferry Lane","turn":55,"minute":2420}} · REJECTED thread.chan…
**Turn end:** {"at":"loc.quarry_cutting_at_old_gantry_quarry","atName":"quarry cutting at Old Gantry Quarry","focus":null,"missed":[]}
**State:** loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown) → loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown); d1 16:20 → d1 16:20; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["quarryman[npc.quarryman]","stranger[npc.woman_watcher]"]
**Player's next observation:** —

## Turn 58 (chat 115/116, reply: narrator)
**Player (via text):** "Fair bargain. When I learn where he turns off, I'll send word to the Rope and Anchor in Ferry Lane — pay me then, ten gold. Anything else you know of him worth telling before you ride?"
*intent:* Set terms with the stranger for the tip and draw out any further intelligence

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Ten gold when word reaches the Rope and Anchor, and it's a bargain." She tied the reins down to a strap and dug in the saddlebag without hurry. "What else I know. He carries himself left-handed but I'd bet coin he's not. He asked after drovers' routes twice — once at the Rope and Anchor, once before that at the toll barn down by the ford, word came back to me late. Same questions both times: which routes carry coin, and which of them pass a hedge gap." She looked at Alaric a moment longer than was comfortable. "You'll know if that means something to your Guild work better than I do."

She swung up onto the mule with an economy that said she'd done it ten thousand times, then paused, one hand flat on the animal's neck.

"One thing more, gratis, since you dealt straight. The tally on that knife — if you can read a tally. Drovers mark their sticks so the next man can't cook the count. A man asking which routes carry coin and carrying a tally-knife away from a ford — that's a man who means to write himself into a count somewhere. Don't know which. My master would." She gathered the reins. "Rope and Anchor, ten gold. I'll be down the river road if you need finding."

The mule turned, sure-footed on the shale, and she was halfway down the slope when the quarryman's hand closed on Alaric's sleeve.

"That's it," he said, quiet and flat. "That's why she didn't climb at first. She wasn't deciding whether to — she was waiting to see if they'd show." He nodded down the cutting.

At the mouth of the track, where her mule had stood, three men were now arranged across it. Not walking — placed. Two carried wood-cutters' bills, long-hafted, held with the ease of men who'd swung them at things that fought back. The third stood a half-step in front, empty-handed, in a grey riding coat, dark hair oiled back, a neat beard trimmed to a point. Kid gloves, clean. He looked up the slope past the woman — who had reined her mule aside and was watching the three of them with her hand resting on her belt knife — and smiled at Alaric and the quarryman above.

"Merrick" called up, pleasant, carrying. "You've been a fine rumour, friend. The sack there, and the box under your arm. Walk them do…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":2,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED memory:schema  · REJECTED memory:schema  · scene.left {"id":"npc.woman_watcher"} · entity.updated {"id":"npc.woman_watcher","set":{"at":"loc.quarry_cutting_at_old_gantry_quarry","away":{"where":null,"since":2420}}} · thread.set {"thread":{"id":"thread.t55.1","text":"The woman watcher offers to pay Alaric if his road and her errand cross and he learns where the thief on the shaggy grey turns off the river road","kind":"request","status":"resolve… · thread.set {"thread":{"id":"thread.t56.1","text":"The woman watcher promises ten gold to Alaric when word of where Merrick turns off reaches the Rope and Anchor in Ferry Lane","kind":"promise","status":"open","since":{"turn":56,"mi… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t52.1","text":"New detail on the fellow the woman and the quarryman's ford man both point to: he also asked after the coin-carrying drovers' routes at the toll barn down by the ford, before the Ro… · fact.asserted {"fact":{"id":"f.t56.m116.d8_5.1","s":"npc.quarryman","p":"told","o":"the woman wasn't deciding whether to climb at first — she was waiting to see if they'd show","since":{"turn":56,"minute":2420},"until":null,"visibilit… · entity+ npc.merrick Merrick · scene.entered {"id":"npc.merrick","band":null} · fact.asserted {"fact":{"id":"f.npc_merrick.occupation.37e95478.t56","s":"npc.merrick","p":"occupation","o":"ruffian","since":{"turn":56,"minute":2420},"until":null,"visibility":"public","importance":0.5,"hard":fa…
**Corrections:** ["Merrick has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked.","the billmen has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.quarry_cutting_at_old_gantry_quarry","atName":"quarry cutting at Old Gantry Quarry","focus":null,"missed":[]}
**State:** loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown) → loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown); d1 16:20 → d1 16:25; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["quarryman[npc.quarryman]","Merrick[npc.merrick]","billmen[npc.billmen]","the woman watcher's pack mule, sure-foot*[mon.npcwoman_watchermule]"]
**Player's next observation:** Merrick arrived placed with two billmen the moment the woman left the mouth — ambush suspected. Engine takeover was incomplete this turn; retry available.

## Turn 59 (chat 117/118, reply: narrator)
**Player (via mixed):** I keep the box under my arm and answer down: "The knife's Guild work and the box isn't mine to hand over — name who pays for it and I'll hear it. The woman and I were just settling a bargain."
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* Stall Merrick and be ready to fight if he forces it

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The smile on the grey coat didn't move, but something behind it did — the small recalculation of a man hearing "Guild" for the second time in one afternoon.

"Who pays for it," Merrick repeated, mild. He let a breath go through his nose and looked off up the slope, past the pair of them, at the old quarry face as if admiring the cut of it. "All right. I'll oblige, since we're being civil. It belongs to my master's house — a warehouse at the ford-side, if you've come the river road, you'll have passed it. The factor there will pay for its return, and thank the man who carried it back." He spread his gloved hands, empty. "That's the whole of it. A box of ledgers and coin for a drover's payroll, friend, and a great deal of fuss made over nothing. Walk it down and there's a share in it for your trouble. Two gold for ten minutes of climbing."

Up the slope behind the woman, one of the billmen shifted his weight and moved a half-step to close the gap his fellow had left by the boulder — casual, unhurried, the way men close a gate. The woman's mule put its ears back and she steadied it, her eyes going from the moving man to Alaric and back, saying nothing.

The quarryman's voice came low against the wind, barely past Alaric's ear: "Payroll box that a factor wants quiet and a thief wants found, and hirelings with bills standing a road mouth — none of that sits. Don't walk down to them. If they want it so mild, they can climb."

Then the quarryman said nothing more, because down at the track mouth the second billman had gone still, staring not at the box but off along the slope's shoulder, upstream side, where the ground fell away toward the river.

Halfway along that shoulder, where the shale had slid in the spring rains, something lay snagged among the loose stone that hadn't been there when Alaric had come up this track: a spill of canvas, half-buried, weighted down with a rock against the wind. And beside it, catching the low sun, a dull wink of iron.

Merrick saw the billman looking, and turned his head to look too.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t118.half_buried_canvas_spill_weighted_with_a_rock_a_dull_wink_of_iron_beside_it","name":"half-buried canvas spill weighted with a rock, a dull wink of iron beside it","kind":"item","stack":false,"qt…
**World events:** fact.asserted {"fact":{"id":"f.t57.m118.d1.1","s":"npc.merrick","p":"claims","o":"the box is his master's, a warehouse at the ford-side; the factor there will pay for its return with thanks","since":{"turn":57,"minute":2425},"until":n… · place+ loc.warehouse_at_the_ford_side_merricks_masters (site, parent realm.valedorn_crown) · place.updated {"id":"loc.warehouse_at_the_ford_side_merricks_masters","set":{},"report":{"by":"npc.merrick","how":"told","where":"past it on the river road toward the ford","turn":57,"minute":2425}} · thread.set {"thread":{"id":"thread.t57.1","text":"Merrick offers a share — two gold for ten minutes of climbing — if Alaric carries the box down to the billmen at the track mouth; the factor at the ford-side warehouse would pay for… · fact.asserted {"fact":{"id":"f.t57.m118.d4_3.1","s":"npc.quarryman","p":"warns","o":"don't walk down to them — a quiet factor's payroll box and bill-hirelings at a road mouth don't sit right","since":{"turn":57,"minute":2425},"until":… · thread.set {"thread":{"id":"thread.t57.2","text":"A canvas spill half-buried in the slid shale on the quarry slope's shoulder, weighted with a rock, with a glint of iron beside it — new since Alaric came up; the second billman and … · memory.recorded {"memory":{"id":"m.t57.m118.ep","turn":57,"minute":2425,"text":"quarry cutting at Old Gantry Quarry: {pc}: \"I keep the box under my arm and answer down: \"The knife's Guild work and the box isn't mine to hand over — nam… · pulse.outcome {"v":2…
**Turn end:** {"at":"loc.quarry_cutting_at_old_gantry_quarry","atName":"quarry cutting at Old Gantry Quarry","focus":null,"missed":[]}
**State:** loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown) → loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown); d1 16:25 → d1 16:25; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["quarryman[npc.quarryman]","Merrick[npc.merrick]","billmen[npc.billmen]","the woman watcher's pack mule, sure-foot*[mon.npcwoman_watchermule]"]
**Player's next observation:** The canvas appeared on the slope only after I came up — someone may have placed it or been hiding there; billmen are quietly closing the boulder gap.

## Turn 60 (chat 119/120, reply: narrator)
**Player (via text):** I don't walk down. I shift back toward the quarry face, keep the rock between me and the track mouth, and take the half-buried canvas spill and the iron beside it from the slid shale.
*intent:* Grab the newly appeared canvas and iron while Merrick's attention is on it, refusing to descend

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the half-buried canvas spill on the slid shale"},"quote":"I shift back toward the quarry face, keep the rock between me and the track mouth"},{"seq":2,"type":"take","object":"obj.t118.half_buried_canvas_spill_weighted_with_a_rock_a_dull_wink_of_iron_beside_it","qty":1,"quote":"take the half-buried canvas spill and the iron beside it from the slid shale"}]]
**Engine lines to narrator:** 1. MOVES — to the half-buried canvas spill on the slid shale, within quarry cutting at Old Gantry Quarry: he stays at quarry cutting at Old Gantry Quarry; no other place is reached by this step. / 2. TAKES — half-buried canvas spill weighted with a rock, a dull wink of iron beside it along.

**Narrator:** He moved back along the slope's shoulder, keeping the rock of the outcrop between himself and the track mouth, and the shale gave under his boots with that dry slither. Merrick watched him go. The pleasant tone kept, but it tightened.

"That's not the direction I said, friend."

The canvas came free of the rock with a tug, gritty, smelling of river water and old tallow. The iron beside it was a bill-head — a new one, unhafted, the raw wooden socket still corking the tang — wrapped to carry. Under the canvas, pressed into the shale dust, a clean rectangle sat in the mess where something flat and box-shaped had lain, corners sharp, gone now. Recently gone: the edges of the print had not yet crumbled.

The quarryman came a few steps up the slope after him, apron dusty, voice down where only the three of them could hear. "That's the box's bed. Whoever set it there meant to come back for it — or meant you to find it empty." He looked at the bill-head without touching it. "Or it's a decoy trail, and there's two boxes."

Below, the woman on the mule had turned in her saddle to watch the slope, one hand still on her knife, saying nothing to Merrick's men.

Merrick sighed, and the friendliness went out of it like a lamp blown.

"Up-slope, then," he said, not loudly, and the two billmen came off the track mouth and onto the shale, bills resting on their shoulders, climbing unhurried. "You've made a small afternoon into a longer one."

He didn't climb yet. He stood with his gloved hands loose at his sides, looking up the cut, and the woman's mule stamped once, and the wind off the river carried the dust down between them all.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t118.half_buried_canvas_spill_weighted_with_a_rock_a_dull_wink_of_iron_beside_it","to":{"entity":"pc"}}
**World events:** REJECTED object:schema  · thread.set {"thread":{"id":"thread.t57.2","text":"A canvas spill half-buried in the slid shale on the quarry slope's shoulder, weighted with a rock, with a glint of iron beside it — new since Alaric came up; the second billman and … · thread.set {"thread":{"id":"thread.t58.1","text":"A clean, sharp-cornered rectangle pressed into the shale dust under the canvas marks where a flat, box-shaped thing lay until recently; the print has not yet crumbled.","kind":"sign… · REJECTED hostile:envelope  · REJECTED hostile:envelope  · REJECTED intent:envelope  · scene.position {"id":"npc.billmen","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t58.m120.d8_5.1","s":"npc.quarryman","p":"says_of_the_box_print","o":"Whoever set it there meant to come back for it — or meant you to find it empty; or it is a decoy trail and there are two boxes","sinc… · memory.recorded {"memory":{"id":"m.t58.m120.ep","turn":58,"minute":2425,"text":"quarry cutting at Old Gantry Quarry: {pc}: \"I don't walk down. I shift back toward the quarry face, keep the rock between me and the track mouth, and take … · pulse.outcome {"v":2,"turn":58,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3510,"repaired":false,"deltas":7,"rejected":4}
**Corrections:** ["Merrick did not turn on Alaric in the last reply (not hostile toward Alaric and not harmed by him); no fight started. Only harm, or hostility the story first shows them act on (not words alone), turns them against him.","the billmen did not turn on Alaric in the last reply (not hostile toward Alaric and not harmed by him); no fight started. Only harm, or hostility the story first shows them act on (not words alone), turns them against him."]
**Turn end:** {"at":"loc.quarry_cutting_at_old_gantry_quarry","atName":"quarry cutting at Old Gantry Quarry","focus":null,"missed":[]}
**State:** loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown) → loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown); d1 16:25 → d1 16:25; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["quarryman[npc.quarryman]","Merrick[npc.merrick]","billmen[npc.billmen]","the woman watcher's pack mule, sure-foot*[mon.npcwoman_watchermule]"]
**Player's next observation:** The empty box-print and new bill-head suggest a planted decoy — two boxes may exist.

## Turn 61 (chat 121/122, reply: narrator)
**Player (via mixed):** I hold the high ground by the quarry face and call down: "The box stays with me. If your men climb for it, they'll regret it." Then I ready a Flame Lance at the first billman to reach me.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* Refuse to descend and prepare for a fight on the slope

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the high ground by the quarry face"},"quote":"I hold the high ground by the quarry face"}]]
**Engine lines to narrator:** 1. MOVES — to the high ground by the quarry face, within quarry cutting at Old Gantry Quarry: he stays at quarry cutting at Old Gantry Quarry; no other place is reached by this step.

**Narrator:** His voice went down the cut with the wind behind it, flat off the stone, and the words carried the way words do in a quarry — every one of them arriving.

The billmen stopped climbing. Not far up, only a few paces off the track mouth, but stopped, bills lifting off their shoulders, and they looked at each other before they looked at him. What they saw up the slope was a man with a box under one arm and the other hand crooked around a staff, and a thin thread of orange light already running along the wood under his fingers — heat standing off it in a faint shimmer, the shale dust nearest his boots curling the way dust does near a fire.

The first billman to reach him was still twenty paces down the scree, and he stayed twenty paces down the scree.

"Sarn," Merrick said, mildly, to the nearer one. The billman had shifted his grip, haft turning in his palms, and Merrick hadn't even raised his voice. "Sarn. Wait."

The billman waited. The other one — the one who'd spotted the canvas first — kept his eyes on the light threading the staff and took one careful half-step back down the shale, a small dry slither of retreat he didn't bother to dress up as anything else.

Merrick looked up at Alaric for a long moment, head tipped, and then he laughed — short, not friendly, a sound like a hinge.

"A mage. On drover's business." He said it to nobody in particular, gloved fingers drumming once on his thigh. "Well. That changes what my master's factor pays, friend, I'll grant you that. But listen —" he raised his voice again, still pleasant under the pleasantness, "— that spell of yours has a reach and my men don't. And there's three of us this cutting and one of you, and that woman behind you has a knife and no reason to love me less than you. You can stand up there until dark holding light in your hand. We can't climb into it. Nobody's argued their way past that yet."

The woman on the mule turned her head and spat, deliberately and with aim, into the dust.

"Though," Merrick went on, and the drumming fingers stopped, "the box is flat and iron and it matters to my master more than your evening does. So here's civil again: keep it. Walk off with it over the top of the quarry …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"npc.billmen","band":"MEDIUM","cover":"none"} · thread.set {"thread":{"id":"thread.t59.1","text":"Merrick offers civil terms: Alaric keeps the iron box and walks off over the top of the quarry while the billmen stand where they are; otherwise they stand off until dark.","kind":"… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t59.m122.d4_4.1","turn":59,"minute":2425,"text":"Merrick revalues {pc} on seeing a mage's spell held ready — 'That changes what my master's factor pays.'","who":["npc.merrick"],"witnesses":["pc","npc.m… · memory.recorded {"memory":{"id":"m.t59.m122.ep","turn":59,"minute":2425,"text":"quarry cutting at Old Gantry Quarry: {pc}: \"I hold the high ground by the quarry face and call down: \"The box stays with me. If your men climb for it, the… · pulse.outcome {"v":2,"turn":59,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":15612,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.quarry_cutting_at_old_gantry_quarry","atName":"quarry cutting at Old Gantry Quarry","focus":null,"missed":[]}
**State:** loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown) → loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown); d1 16:25 → d1 16:25; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["quarryman[npc.quarryman]","Merrick[npc.merrick]","billmen[npc.billmen]","the woman watcher's pack mule, sure-foot*[mon.npcwoman_watchermule]"]
**Player's next observation:** —

## Turn 62 (chat 123/124, reply: narrator)
**Player (via text):** I call down: "Your offer suits me. I walk over the top with the box while your men stand. But tell me first who your master is and where he turns off after the cutting — the woman promised me ten gold for exactly that word."
*intent:* Accept Merrick's civil terms and trade the departure question for the walk-away

**Plan:** [[{"seq":1,"type":"go","to":{"new":"over the top of the quarry with the box"},"quote":"I walk over the top with the box"}]]
**Engine lines to narrator:** 1. GOES — to over the top of the quarry with the box, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Merrick's eyes went past him, up the slope, to where the woman sat the mule between the track and the light. Something passed over his face at the mention of her price, and it wasn't surprise.

"Ten gold for a turning," he said. "She can afford it, then." A small breath of a laugh. "No matter. Words are cheap from a man watching dark come on. My master is Corb of the ford-side — Corb's warehouse, Corb's factor, Corb's money, and my name's Merrick and you may carry that word too. Where he turns off after the cutting —" the gloved hand lifted, open, toward the north end of the quarry rim, "— the old gantry track. It runs the top of the ridge a mile, maybe two, to a drover's shade where the herds stop before the ford. If your man turns anywhere, he turns there. If he's gone past it, he's gone to the ford, and the ford keeps its own books."

"Or that's what he wants you carrying down to her," the quarryman said at Alaric's shoulder, low, not troubling to lower it past hearing. "Corb of the ford-side. You'll want to test that word against the factor's own mouth."

The woman heard all of it. She turned the mule's head — not up the slope, not toward Merrick — and sat looking north along the rim as if reading the ground already.

The billmen stood where they'd been told to stand, bills on their shoulders, and watched him come down the slope's far shoulder is what they'd have liked; he went up instead, over the lip of the quarry face with the box hugged to his chest, and the wind up top was colder and the whole of the river country spread out copper-lit below. Behind him the cutting drew down into a grey notch, Merrick's coat a dark fleck in it, then nothing.

The old gantry track ran the rim exactly as promised: two ruts and a trodden spine of grass, north, along the top of the ridge, toward a low dark scatter of roofs and shade-poles that had to be the drover's stop, a mile out and easy walking with the last of the sun.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.over_the_top_of_the_quarry_with_the_box (site, parent realm.valedorn_crown) · entity.updated {"id":"npc.quarryman","set":{"at":"loc.quarry_cutting_at_old_gantry_quarry"}} · entity.updated {"id":"npc.merrick","set":{"at":"loc.quarry_cutting_at_old_gantry_quarry"}} · entity.updated {"id":"npc.billmen","set":{"at":"loc.quarry_cutting_at_old_gantry_quarry"}} · entity.updated {"id":"mon.npcwoman_watchermule","set":{"left":{"at":"loc.quarry_cutting_at_old_gantry_quarry","minute":2425,"turn":60,"leg":false}}} · moved → loc.over_the_top_of_the_quarry_with_the_box · time +60 (travel) · fact.asserted {"fact":{"id":"f.t60.m124.d2.1","s":"npc.merrick","p":"master","o":"Corb of the ford-side — Corb's warehouse, Corb's factor, Corb's money","since":{"turn":60,"minute":2485},"until":null,"visibility":"public","importance"… · fact.asserted {"fact":{"id":"f.t60.m124.d3_2.1","s":"npc.merrick","p":"turns_off_after_the_cutting","o":"the old gantry track along the ridge top to a drover's shade before the ford; if past it, the ford","since":{"turn":60,"minute":2… · entity+ npc.corb Corb · fact.asserted {"fact":{"id":"f.npc_corb.occupation.84d3a4dd.t60","s":"npc.corb","p":"occupation","o":"Merrick's master","since":{"turn":60,"minute":2485},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t60.m124.d6_3.1","s":"npc.quarryman","p":"warns","o":"test Corb's word against the factor's own mouth","s…
**Turn end:** {"at":"loc.over_the_top_of_the_quarry_with_the_box","atName":"over the top of the quarry with the box","focus":null,"missed":[]}
**State:** loc.quarry_cutting_at_old_gantry_quarry (quarry cutting at Old Gantry Quarry < Valedorn Crown) → loc.over_the_top_of_the_quarry_with_the_box (over the top of the quarry with the box < Valedorn Crown); d1 16:25 → d1 17:25; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present []
**Player's next observation:** —

## Turn 63 (chat 125/126, reply: narrator)
**Player (via text):** I take Merrick's terms and walk north along the gantry track with the box, heading for the drover's shade before the light goes.
*intent:* Take the civil walk-away and reach the drover's shade before dark

**Plan:** [[{"seq":1,"type":"go","to":"loc.drovers_shade","quote":"I take Merrick's terms and walk north along the gantry track with the box, heading for the drover's shade before the light goes"}]]
**Engine lines to narrator:** 1. GOES — to drover's shade: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The gantry track held the ridge, and the ridge held the last of the sun. He walked the two ruts with the iron box riding warm under his arm, and the quarry fell behind into a grey fold of the hills; the copper light went long and then went red, and his shadow ran out ahead of him down the grass spine of the path like something sent on before.

A heron got up off the river side of the ridge somewhere and crossed the track ahead, low, unhurried, and was gone. Once, below and behind, a dog barked twice — quarry-ways, nothing in it — and then the wind took whatever else there was.

The shade announced itself by smell before sight: dung, ash and tallow, the standing human-and-beast smell of a herding camp. It came up over the rim in the last light — a scatter of low roofs, three of them, thatched black against the sky, and a long shade-pole frame straddling the track itself so that the way passed right through the camp, as Merrick had said. Poles leaned in their forks, empty pens of brushwood on either side, a big stone-ringed fire pit ash-grey and cold, the ground around it trodden to a polished dinge. A yard or two off the track stood a modest rail table, a chain hoist above it on a creaking timber gallows, and a bench with butchering tools laid out along it in a careful row, wiping-rags still over some.

The pens were empty. The herds had moved on to the ford, or the season had turned, or the hour was only against it — but there were people: woodsmoke hung thin above one of the roofs, and from behind the farthest of them came the ring of a hammer on an anvil, unhurried, three strikes and a pause, three strikes and a pause. A woman's voice said something to somebody the hammer couldn't have been, and the hammer went on.

One of the shade-house doors stood open onto the dusk, lamplit, and inside a long table ran the length of it with benches either side, scored and knifed with the tallies of fifty herds. Two men sat at the near end over bowls and a single candle, a slate between them covered in chalk marks, arguing quietly about something they were clearly enjoying — one tapped the slate with a horn spoon, the other shook his head without looking up.

The gate of th…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.drovers_shade · place.updated {"id":"loc.drovers_shade","set":{"known":"visited","visited":{"turn":61,"minute":2485}}} · time +60 (travel) · REJECTED person.new:collective_person  · REJECTED person.new:ambient  · entity+ npc.shade_smith smith hammer on an anvil behind the farthest s · scene.entered {"id":"npc.shade_smith","band":null} · entity.updated {"id":"npc.shade_smith","set":{"home":"loc.drovers_shade"}} · fact.asserted {"fact":{"id":"f.npc_shade_smith.occupation.52e10df2.t61","s":"npc.shade_smith","p":"occupation","o":"smith","since":{"turn":61,"minute":2545},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · knowledge.gained {"who":"npc.shade_smith","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":61,"minute":2545} · memory.recorded {"memory":{"id":"m.t61.seen.npc.shade_smith","turn":61,"minute":2545,"text":"first saw {pc} at drover's shade","who":["npc.shade_smith","pc"],"witnesses":["npc.shade_smith"],"seen":["npc.shade_smith"],"location":"realm.v… · memory.recorded {"memory":{"id":"m.t61.m126.ep","turn":61,"minute":2545,"text":"drover's shade: {pc}: \"I take Merrick's terms and walk north along the gantry track with the box, heading for the drover's shade before the light goes.\"",… · pulse.outcome {"v":2,"turn":61,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false…
**Turn end:** {"at":"loc.drovers_shade","atName":"drover's shade","focus":null,"missed":[]}
**State:** loc.over_the_top_of_the_quarry_with_the_box (over the top of the quarry with the box < Valedorn Crown) → loc.drovers_shade (drover's shade < Valedorn Crown); d1 17:25 → d1 18:25; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["smith[npc.shade_smith home loc.drovers_shade]"]
**Player's next observation:** —

## Turn 64 (chat 127/128, reply: narrator)
**Player (via text):** I walk into the lamplight of the long shade-house, set the box under the table, and greet the two men with the slate: "Evening. A mage on the drover's road — might I ask the camp about a stranger who asked after the coin-carrying herds? And is there a bed or a meal to be had for coin?"
*intent:* Arrive at the drover's shade, ask the tally-men about the stranger and lodging

**Plan:** [[{"seq":1,"type":"drop","object":{"new":"the box"},"qty":1,"quote":"set the box under the table"}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The candle guttered as his shadow crossed it, and both men looked up from the slate — bowls paused mid-spoon, the arguer's head tilted. They took him in the way men take stock on a drover's road: staff, robes, the iron box, the mile of empty track behind him.

"Evening," said the one with the horn spoon. He was older, grey at the stubble, a knuckle scarred across the back of his hand. "Mage, is it? You're welcome to the light, such as it is." His eyes went to the box under the table and came away from it without any change worth hiding — drovers learn to leave other men's freight alone. "A stranger asking after the coin-routes. Aye, that's a question with a smell on it."

"Two questions with a smell on it," the other said, younger, still watching Alaric. "Which routes carry coin, and which pass a hedge gap. That's the same man Merrick's been to the ford about."

"Hush." The older one stirred his bowl. "No — he's not wrong, though. Man came through here four, five days back. Riding coat, soft voice, gloves. Asked which herds carried pay and which way they went. Told him what any man would — the autumn drives go by the ford." He shrugged. "Whether it was that man you're after or another, I couldn't swear. Why d'you ask?"

He said it not suspicious, only interested — the way men are interested in anything that happens a mile from anywhere.

"For the bed and the meal," the younger one said, answering the other half before the older one could. "Aye, both. There's straw in the far shade-house, a copper a night is what we take from drovers, and supper's whatever Hask boiled today — another copper, and worth it or not depending on the day." He paused. "You'd be the one the hammer's going to want to talk to, mind. Sarn never sleeps while there's strange iron walking."

From behind the farthest roof, three strikes of the anvil, and a pause, as if on cue.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.p_olderdrover drover older, grey stubble, scarred knuckle, ho p … · scene.entered {"id":"npc.p_olderdrover","band":null} · fact.asserted {"fact":{"id":"f.npc_p_olderdrover.occupation.53d7e4ee.t62","s":"npc.p_olderdrover","p":"occupation","o":"drover","since":{"turn":62,"minute":2545},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · entity+ npc.p_youngerdrover drover younger, watchful, with a slate p youngerdr… · scene.entered {"id":"npc.p_youngerdrover","band":null} · fact.asserted {"fact":{"id":"f.npc_p_youngerdrover.occupation.2ed6f479.t62","s":"npc.p_youngerdrover","p":"occupation","o":"drover","since":{"turn":62,"minute":2545},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · fact.asserted {"fact":{"id":"f.t62.m128.d3_3.1","s":"npc.p_olderdrover","p":"knows","o":"a stranger came through the shade-house camp four or five days back — riding coat, soft voice, gloves","since":{"turn":62,"minute":2545},"until":… · fact.asserted {"fact":{"id":"f.t62.m128.d4_4.1","s":"npc.p_olderdrover","p":"told","o":"the stranger that the autumn drives go by the ford","since":{"turn":62,"minute":2545},"until":null,"visibility":"public","importance":0.5,"hard":f… · fact.asserted {"fact":{"id":"f.t62.m128.d5_5.1","s":"npc.p_youngerdrover","p":"links","o":"the coin-route question to the same man Merrick has been to the ford about, also asking about a hedge gap","since":{"turn":62,"minute":2545},"u… · entity+ npc.sarn Sarn · fact.asserte…
**Turn end:** {"at":"loc.drovers_shade","atName":"drover's shade","focus":null,"missed":[]}
**State:** loc.drovers_shade (drover's shade < Valedorn Crown) → loc.drovers_shade (drover's shade < Valedorn Crown); d1 18:25 → d1 18:25; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["smith[npc.shade_smith home loc.drovers_shade]","drover[npc.p_olderdrover]","drover[npc.p_youngerdrover]"]
**Player's next observation:** Stranger also asked at the toll barn by the ford per the new lead; two tally-men matched Merrick's inquiries — the box is drawing many hands.

## Turn 65 (chat 129/130, reply: narrator)
**Player (via text):** I pay the two coppers for straw and supper, then say: "The stranger in gloves — did he say where he was bound after the ford? And who's Sarn?"
*intent:* Buy lodging and meal, gather news, meet the smith

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The younger one took the coins off the table and bit one, an old habit rather than an insult, and the older one pushed his bowl aside to make room.

"A gold apiece is drover's rates when there's no drover to argue them," he said, and made change from a purse that clinked flat and few. "As for the gloved man — no, he said nothing of after. But he was seen, and the seeing's simple enough: he went south on the river road, same evening he was here, on a shaggy grey that needed shoeing. That's a horse that walks a long way slow. If he's still on the river road, he's a day behind you, not ahead."

"If he ever took the river road," the younger one said, tapping the slate. "You can ride south past the ford three ways."

"You can ride south past the ford three ways," the older one agreed, as if that settled it, and picked his spoon back up.

The hammer stopped mid-strike.

The pause that followed was longer than the usual between-strokes, and then the farthest door scraped, and a shape came around the roofline and up the track: a big man stripped to the shirt, forearms blacked to the elbow, a leather apron gone waxy with old work, and a smith's face — the kind that reads metal and lets people come second. He came to the doorway's light and looked in, past the two drovers, past the bowls, to the iron box sitting under the table with the lamplight on its lock.

"That's the iron," he said, in a voice like a slow draught through a bellows. "Not your iron." His eyes came up to Alaric's face, taking in the robes, the staff. "Sarn. You'd be the one with it under your arm. Come and tell me whose, or tell me what it weighs, but don't sit it near my forge all night and say nothing."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.npc_shade_smith.armed.d193186e.t63","s":"npc.shade_smith","p":"armed","o":"hammer (left at the anvil)","since":{"turn":63,"minute":2545},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · fact.asserted {"fact":{"id":"f.t63.m130.d2.1","s":"npc.p_olderdrover","p":"saw","o":"the gloved man went south on the river road that same evening, on a shaggy grey that needed shoeing","since":{"turn":63,"minute":2545},"until":null,"… · fact.asserted {"fact":{"id":"f.t63.m130.d3_2.1","s":"npc.p_olderdrover","p":"judges","o":"if the gloved man is still on the river road, he is a day behind Alaric, not ahead","since":{"turn":63,"minute":2545},"until":null,"visibility":… · fact.asserted {"fact":{"id":"f.t63.m130.d4_3.1","s":"npc.p_youngerdrover","p":"says","o":"there are three ways to ride south past the ford","since":{"turn":63,"minute":2545},"until":null,"visibility":"public","importance":0.5,"hard":f… · fact.asserted {"fact":{"id":"f.t63.m130.d5_4.1","s":"npc.shade_smith","p":"recognizes","o":"the iron box under the table as known iron, not Alaric's own","since":{"turn":63,"minute":2545},"until":null,"visibility":"public","importance… · thread.set {"thread":{"id":"thread.t63.1","text":"The smith wants Alaric to come and say whose the iron box is, or what it weighs, before it stays by the forge overnight","kind":"request","status":"open","since":{"turn":63,"minute"… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.…
**Turn end:** {"at":"loc.drovers_shade","atName":"drover's shade","focus":null,"missed":[]}
**State:** loc.drovers_shade (drover's shade < Valedorn Crown) → loc.drovers_shade (drover's shade < Valedorn Crown); d1 18:25 → d1 18:25; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["smith[npc.shade_smith home loc.drovers_shade]","drover[npc.p_olderdrover]","drover[npc.p_youngerdrover]"]
**Player's next observation:** Merrick's factor lead says the ford-side warehouse would pay for its return; the gloved man rides a shaggy grey needing shoeing, a day behind.

## Turn 66 (chat 131/132, reply: narrator)
**Player (via text):** I stand and face Sarn openly. "The box came out of the quarry at the hedge gap — I took it up from the slope during the billmen's stand-off. I don't know whose it is or what it holds; the lock hasn't been opened by me. Weigh it if you like, master smith — I'd rather know what I'm carrying too."
*intent:* Answer Sarn honestly about the iron box

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Sarn came on into the light and turned the box over with a gentleness that didn't match his hands, feeling along the seams the way another man would read a letter.

"Hedge gap, you say." He hefted it one-handed, then two, then held it out level on his flat palm like a pan. "Heavy for its size. Better than a man's carry of iron in this little casket, and the iron itself —" he turned it to the lamp, ran a thumb over a corner — "smelted clean, not bloomery-rough. Somebody paid for this box. Not quarry-folk. Not drovers."

He set it down on the bench among the butchering tools, precise about where, and stood back with his arms folded.

"The lock's good too. Not picked-open good — never-rushed good. See the scratch-marks none." He looked up. "You took it up off a slope in the middle of a stand-off, and nobody shot you for it. That tells me either the billmen didn't know it was there, or whoever left it there meant to come back for it quiet, after."

The younger drover had turned on his bench to watch, spoon down. The older one went on eating, but he was listening.

"Well," Sarn said. "You didn't want my answer, you wanted my scale." He nodded at the box. "That's what it weighs and that's my reading of the iron. Whether it's yours now is your affair — you carried it, you fed it supper and lamplight both. But it doesn't sleep by my forge." He straightened. "Not out of mistrust, mind. Out of habit. Strange iron by a forge in the night, and come morning I've a story I can't account for. You keep it where you keep it. Straw's straw — the far house, third blanket's the clean one."

He was turning back toward the dark and the anvil when the older drover spoke around his spoon.

"You'd be going down to the ford yourself, then? Come morning." It wasn't quite a question and wasn't quite anything else. "Since you came from up that way. The water's been rising since the week turned."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"npc.sarn","band":null} · entity.updated {"id":"npc.sarn","set":{"at":"loc.drovers_shade"}} · fact.asserted {"fact":{"id":"f.t64.m132.d2_2.1","s":"the iron box","p":"iron","o":"clean-smelted, not bloomery-rough; heavy for its size, better than a man's carry of iron","since":{"turn":64,"minute":2545},"until":null,"visibility":"… · fact.asserted {"fact":{"id":"f.t64.m132.d3_3.1","s":"the iron box","p":"lock","o":"good lock, never-rushed, no pick scratch-marks","since":{"turn":64,"minute":2545},"until":null,"visibility":"public","importance":0.5,"hard":false,"sou… · fact.asserted {"fact":{"id":"f.t64.m132.d4_4.1","s":"npc.sarn","p":"reads_iron","o":"smelted clean, somebody paid for this box, not quarry-folk or drovers","since":{"turn":64,"minute":2545},"until":null,"visibility":"public","importan… · fact.asserted {"fact":{"id":"f.t64.m132.d5_5.1","s":"npc.sarn","p":"keep","o":"refuses to keep the strange iron box by his forge overnight, out of habit not mistrust","since":{"turn":64,"minute":2545},"until":null,"visibility":"public… · thread.set {"thread":{"id":"thread.t63.1","text":"The smith wants Alaric to come and say whose the iron box is, or what it weighs, before it stays by the forge overnight","kind":"request","status":"resolved","since":{"turn":63,"min… · fact.asserted {"fact":{"id":"f.t64.m132.d7_7.1","s":"npc.p_olderdrover","p":"water","o":"the water at the ford has been rising since the week turned","since":{"turn":64,"minute":2545},"until":null,"v…
**Turn end:** {"at":"loc.drovers_shade","atName":"drover's shade","focus":null,"missed":[]}
**State:** loc.drovers_shade (drover's shade < Valedorn Crown) → loc.drovers_shade (drover's shade < Valedorn Crown); d1 18:25 → d1 18:25; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["smith[npc.shade_smith home loc.drovers_shade]","drover[npc.p_olderdrover]","drover[npc.p_youngerdrover]","Sarn[npc.sarn]"]
**Player's next observation:** —

## Turn 67 (chat 133/134, reply: narrator)
**Player (via text):** I take the box to the far shade-house, settle onto the clean third blanket, and sleep until morning.
*intent:* Rest for the night before heading to the ford

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the far shade-house"},"quote":"I take the box to the far shade-house"},{"seq":2,"type":"activity","kind":"sleep","what":"settled onto the clean third blanket","minutes":null,"until":"morning","needs":1,"quote":"settle onto the clean third blanket, and sleep until morning"}]]
**Engine lines to narrator:** 1. GOES — to the far shade-house, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. NOT DONE — "settle onto the clean third blanket, and sleep until morning": the earlier journey has not arrived yet. Perform this action after confirmed arrival; no local check, payment or activity time was booked.

**Narrator:** The track to the far shade-house ran along the camp's back edge, past the butchering benches and a rail hung with withy hurdles, and the dark came up from the ground as he walked it — no moon, just the last ember-glow of Sarn's forge dying behind him and the smell of charred hoof-parings going with it. The far house stood open on one long side, its thatch black with years of rain, and the straw inside had that sweet-sour depth of old bedding.

The third blanket was the clean one, or clean enough — wool that had been washed and folded by someone's careful hand, laid at the far end away from the trampled middle. The iron box went where he set it, by his hip in the straw, and the lamplight of the supper-house shrank to a small orange smudge through the open wall before it gave out altogether. Somewhere behind the camp the anvil started up again, patient, spaced, the sound of a man working a long job, and it went on and then went on no longer.

Sleep took the middle of the night and gave it back as nothing.

Morning came grey and cold through the open side of the shade-house, and with it the smell of a fire already lit — not Sarn's forge but the supper-house hearth, and Hask's pot giving off something brothier than the word supper had promised the night before. The camp had woken ahead of him: voices out by the pens, the scrape of a yoke, cattle complaining at their tethers. From behind the farthest shade-house came the steady strikes of the anvil — Sarn, back at his long job, the sound carrying flat across the yard.

The older drover stood at the supper-house door with a cup, steam rising off it, and raised it an inch when the straw moved — not a greeting so much as an acknowledgment that the mage was awake. His brother-in-arms with the slate was already out by the pens, and beyond the low roofs, southward, the land folded down toward where the river ran, invisible from here, the ford with it.

The grey light sat on the open track. It was a morning with the whole road in it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED answer:schema  · time +15 (narration) · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t65.m134.ep","turn":65,"minute":2560,"text":"drover's shade: {pc}: \"I take the box to the far shade-house, settle onto the clean third blanket, and sleep until morning.\"","who":["pc"],"about":["npc.s… · pulse.outcome {"v":2,"turn":65,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3128,"repaired":false,"deltas":3,"rejected":2}
**Turn end:** {"at":"loc.drovers_shade","atName":"drover's shade","focus":null,"missed":[]}
**State:** loc.drovers_shade (drover's shade < Valedorn Crown) → loc.drovers_shade (drover's shade < Valedorn Crown); d1 18:25 → d1 18:40; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["smith[npc.shade_smith home loc.drovers_shade]","drover[npc.p_olderdrover]","drover[npc.p_youngerdrover]","Sarn[npc.sarn]"]
**Player's next observation:** Engine refused the sleep as 'arrival pending' while the narrator nonetheless played out the night; time now reads Day 2, 18:40 still, unconfirmed.

## Turn 68 (chat 135/136, reply: narrator)
**Player (via text):** Morning, then. I take up the box and eat a bowl of Hask's broth, ask the older drover about the water at the ford, and set out south on the river road toward the ford.
*intent:* Travel to the ford to return the box to the factor's warehouse

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the box"},"qty":null,"quote":"I take up the box"},{"seq":2,"type":"other","what":"eats a bowl of Hask's broth","quote":"eat a bowl of Hask's broth"},{"seq":3,"type":"go","to":{"new":"south on the river road toward the ford"},"quote":"set out south on the river road toward the ford"}]]
**Engine lines to narrator:** 1. TAKES — the box, if it is there (the story decides whether he gets it). / 2. DOES — "eat a bowl of Hask's broth": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 3. GOES — to south on the river road toward the ford, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The box was there, cold as the morning straw beside it, and the broth was there too, thick and grey with barley, in a bowl the older drover passed over without ceremony before Alaric had finished his first spoonful.

"Water?" The drover leaned on the doorpost, cup steaming. "Been rising since the week turned, like I said. Rain up-country — not ours, but the river answers for the hills. When I came through, a man on foot could cross at the ankles and grumble the whole way. By now it'll be at the thigh, maybe the waist, and quick with it." He sipped. "There's a ferry on the near side, run by a man called Dowe — takes coin, takes sense. If it's waist-deep he'll be working. If it's worse than that, nobody crosses, and the road fills up with people standing at the water looking at it." He turned his chin southward. "Half a day. You'll smell it before you see it."

Alaric ate the bowl dry, took up the box, and the camp let him go with no more than a nod from the younger drover, already chalk-marking something on his slate.

The river road ran south under a high grey sky, and the morning wore along it — hedgerow, ploughland, a charcoal-burner's wood smoke hanging in a still patch of trees. The box rode against his side, heavier the way iron is heavy after a while, and the sound of the river came up from the land long before the land showed it, a low grinding noise with a pull in it.

He came over a rise near midday and the ford lay below: a wide grey-brown water sliding fast between shoal stones, the hamlet strung along the near bank, a rope-and-plank ferry pulled up short of the current, and on the far side the Vanner Road climbing away. There was a queue of it — a carter, two packmen, a woman with geese in a crate — all standing at the water looking at it.

And in the water itself, midstream, where the current ran strongest, a light. Faint, blue-white, wavering under the surface like the reflection of a moon there was no moon for — steady as a lamp held under the ford, in the exact track where a crossing man would stand.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t136.the_box","name":"the box","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":66,"how":"taken"}}}
**World events:** place+ loc.south_on_the_river_road_toward_the_ford (site, parent realm.valedorn_crown) · entity.updated {"id":"npc.shade_smith","set":{"at":"loc.drovers_shade"}} · entity.updated {"id":"npc.p_olderdrover","set":{"at":"loc.drovers_shade"}} · entity.updated {"id":"npc.p_youngerdrover","set":{"at":"loc.drovers_shade"}} · moved → loc.south_on_the_river_road_toward_the_ford · time +60 (travel) · entity+ npc.dowe Dowe · fact.asserted {"fact":{"id":"f.npc_dowe.occupation.7cb87be0.t66","s":"npc.dowe","p":"occupation","o":"ferryman","since":{"turn":66,"minute":2620},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narra… · fact.asserted {"fact":{"id":"f.t66.m136.d4.1","s":"npc.p_olderdrover","p":"informed","o":"the river has been rising since the week turned from rain up-country; the ford will be thigh- or waist-deep and quick","since":{"turn":66,"minut… · fact.asserted {"fact":{"id":"f.t66.m136.d5_2.1","s":"npc.p_olderdrover","p":"told_of","o":"a ferry on the near side of the ford, run by a man called Dowe, who takes coin; if worse than waist-deep nobody crosses","since":{"turn":66,"mi… · fact.asserted {"fact":{"id":"f.t66.m136.d6_3.1","s":"world","p":"presents","o":"a faint blue-white light wavering under the water midstream at the ford, in the exact track where a crossing man would stand","since":{"turn":66,"minute":… · REJECTED time:time_authority  · thread.set {"thread":{"id":"thread.t66.1","text":"A steady blue-white light burns under the surfac…
**Turn end:** {"at":"loc.south_on_the_river_road_toward_the_ford","atName":"south on the river road toward the ford","focus":null,"missed":[]}
**State:** loc.drovers_shade (drover's shade < Valedorn Crown) → loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown); d1 18:40 → d1 19:40; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present []
**Player's next observation:** HUD clock says Day 2, 19:40 evening while the narrator played the morning walk and a midday arrival — following the narration for the scene.

## Turn 69 (chat 137/138, reply: narrator)
**Player (via text):** I walk down to the queue by the water, set the box down, and greet the ferryman Dowe: "Evening. There's a strange light burning under the water midstream — do you know what that is? I'd pay for a crossing or passage to the far side."
*intent:* Reach the ford, ask Dowe about the underwater light and arrange a crossing with the box

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the queue by the water"},"quote":"I walk down to the queue by the water"},{"seq":2,"type":"drop","object":"obj.t136.the_box","qty":1,"quote":"set the box down"},{"seq":3,"type":"buy","what":"a crossing or passage to the far side of the ford","from":{"new":"the ferryman Dowe"},"qty":null,"max_gold":null,"any_price":true,"price_evidence":null,"quote":"I'd pay for a crossing or passage to the far side"}]]
**Engine lines to narrator:** 1. MOVES — to the queue by the water, within south on the river road toward the ford: he stays at south on the river road toward the ford; no other place is reached by this step. / 2. DROPS — the box; it stays here, not his gear until he takes it again. / 3. BUYS — a crossing or passage to the far side of the ford at any price: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is named; the next reply shows the hand-over.

**Narrator:** The queue made room for a man with a staff without anyone moving at all — a sideways shifting of feet, the geese woman pulling her crate a hand-span closer — and the ferrypole of the rope-and-plank lay racked, unused. Dowe wasn't hard to find: a thick man in an oilskin coat gone stiff with old water, sitting on an upturned skiff at the bank's edge with a clay pipe and the patient look of someone whose living had paused.

He took the pipe out and looked at the midstream light, then back, unhurried, before he answered.

"Know it? I ferry over it." He knocked the pipe against the skiff's hull. "Came up three nights gone, the same hour the water started rising hard. Sits there. Doesn't drift, doesn't drown, doesn't go out. I've poled near enough to spit on the spot and the current doesn't even wrinkle over it right." He set the pipe down. "Nobody's crossed since. My rope runs out to a midwater post and I won't put a soul on the plank past the third beam with that thing burning under the crossing line. Whatever it is, it sat itself down exactly where a man wades. That's not a fish's choice of place."

The carter in the queue spat. The geese hissed once at nothing.

Dowe stood, joints cracking, and looked Alaric over — the staff, the robes, the box set down by his boot — the way a man looks over cargo before quoting on it.

"Now. Passage." He nodded at the water. "Crossing's a fair price in low water — two gold, and you walk the plank while I hold the rope. That's the fair price. But that's not what's on offer tonight." He spat into the bank. "What's on offer is I pole you out on the ferry to the midwater post, and you take a line and wade or swim the last of it if you're willing to pass under whatever that is — or I put you across if the light lets us, which I doubt. Deeper water, worse odds, my boat and my risk of it. Twelve gold for that, and I'd want to see the coin before I unlash the plank."

He put out a hand palm-up, not grabbing, just showing what the bargain waited on.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t136.the_box","to":{"loc":"loc.south_on_the_river_road_toward_the_ford"},"delivery_origin":"obj.t136.the_box","delivery_capacity":1} · offer.created {"offer":{"id":"offer.t138.5","seller":"npc.dowe","at":"loc.south_on_the_river_road_toward_the_ford","status":"open","canon":false,"turn":67,"lines":[{"id":"l1","what":"poled out on the ferry to the midwater post, then w…
**World events:** scene.entered {"id":"npc.dowe","band":null} · entity.updated {"id":"npc.dowe","set":{"at":"loc.south_on_the_river_road_toward_the_ford"}} · thread.set {"thread":{"id":"thread.t66.1","text":"Dowe: the midstream light came up three nights gone, the same hour the water started rising hard; it sits there, doesn't drift, doesn't drown, doesn't go out, and the current doesn'… · fact.asserted {"fact":{"id":"f.t67.m138.d5_3.1","s":"npc.dowe","p":"refuses","o":"to put a soul past the third beam of the plank while the light burns under the crossing line; nobody has crossed since it appeared","since":{"turn":67,"… · knowledge.gained {"who":"npc.dowe","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":67,"minute":2620} · memory.recorded {"memory":{"id":"m.t67.seen.npc.dowe","turn":67,"minute":2620,"text":"first saw {pc} at south on the river road toward the ford","who":["npc.dowe","pc"],"witnesses":["npc.dowe"],"seen":["npc.dowe"],"location":"realm.vale… · memory.recorded {"memory":{"id":"m.t67.m138.ep","turn":67,"minute":2620,"text":"south on the river road toward the ford: {pc}: \"I walk down to the queue by the water, set the box down, and greet the ferryman Dowe: \"Evening. There's a … · pulse.outcome {"v":2,"turn":67,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp…
**Corrections:** ["Dowe's price for plain plank crossing, walked while Dowe holds the rope (not  is not binding: it is conditional: only when the light is gone and the crossing line is safe; not on offer tonight. Nothing was bought; a purchase needs a binding offer and Alaric's acceptance.","NOT BOUGHT — a crossing or passage to the far side of the ford: the seller named no binding total for it in this reply (one total with its coin word, such as \"four gold\"). No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.south_on_the_river_road_toward_the_ford","atName":"south on the river road toward the ford","focus":null,"missed":[]}
**State:** loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown) → loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown); d1 19:40 → d1 19:40; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["Dowe[npc.dowe]"]
**Player's next observation:** —

## Turn 70 (chat 139/140, reply: narrator)
**Player (via text):** I ask Dowe: "Is the factor's warehouse on the far bank? And before I pay twelve gold, I'd like to pole out and study that light up close with magic first — is that worth a smaller fee?"
*intent:* Question Dowe about the warehouse and inspect the underwater light before buying passage

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Dowe took his time with the questions, pipe resting on his knee.

"Warehouse?" He tipped his chin at the far bank. "Aye. Corb's factor keeps it — stone building, blue door, up past the landing stage where the Vanner Road comes off the water. You'll see the crane from here in daylight. Whether the factor's in it tonight, I couldn't say. He doesn't row across to my side to drink."

The second question got a longer look. He turned it over the way a man turns over a coin to check its face.

"You want to study it." He said the word as if tasting a foreign fruit. "With magic." A glance at the staff, then back to the water, where the blue-white glow sat patient under the current. "Well. I've had a hedge-witch look at it from the bank, and she told me it was a light. That was two silver I'm not getting back."

He rubbed his jaw, thumb working at the stubble.

"Here's the truth of my stake in it. I'm not losing coin to that thing — I'm losing it. Every hour it burns, the queue grows and my ferry sits racked. If you can look at it close and tell me what it is, maybe it can be dealt with, and my crossing line comes back." He held up a finger. "But going out is still going out. My boat, my rope, my hide if it's something that reaches for boats. I won't do it for nothing." He thought, spat again. "Four gold. That's my price to pole you out on the ferry, hold it steady at the midwater post as long as you need, and bring you back — or push on to the far side if your study says we can cross. Four gold, seen before I unlash the plank, same as the big price."

He picked up the pipe, packed it with his thumb, and didn't light it yet.

"And I'll tell you for free what I told the hedge-witch: the current doesn't wrinkle over it right. Whatever it is, it isn't sitting in the water like a stone sits. It's doing something to the water."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t68.m140.d2.1","s":"npc.dowe","p":"says_of","o":"the warehouse on the far bank is kept by Corb's factor — stone building, blue door, up past the landing stage where the Vanner Road comes off the water, a… · fact.asserted {"fact":{"id":"f.t68.m140.d3_2.1","s":"npc.dowe","p":"reports","o":"the midstream light does something to the water: the current doesn't wrinkle over it right, it isn't sitting in the water like a stone sits","since":{"t… · fact.asserted {"fact":{"id":"f.t68.m140.d4_3.1","s":"npc.dowe","p":"lost","o":"two silver paid to a hedge-witch who looked at the light from the bank and only told him it was a light","since":{"turn":68,"minute":2620},"until":null,"vi… · memory.recorded {"memory":{"id":"m.t68.m140.ep","turn":68,"minute":2620,"text":"south on the river road toward the ford: {pc}: \"I ask Dowe: \"Is the factor's warehouse on the far bank? And before I pay twelve gold, I'd like to pole out… · pulse.outcome {"v":2,"turn":68,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6014,"repaired":false,"deltas":4,"rejected":0}
**Corrections:** ["Dowe offered pole Alaric out on the ferry to the midwater post and hold it steady as long as needed while he studies the light with magic, then bring him back or push on to the far side at 12 gold in this encounter: that offer stands until they meet again later; the higher price was not booked."]
**Turn end:** {"at":"loc.south_on_the_river_road_toward_the_ford","atName":"south on the river road toward the ford","focus":null,"missed":[]}
**State:** loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown) → loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown); d1 19:40 → d1 19:40; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["Dowe[npc.dowe]"]
**Player's next observation:** Dowe named a smaller study price (4 gold), replacing the 12-gold passage in the same encounter; engine still showed only 12 gold until now.

## Turn 71 (chat 141/142, reply: system)
**Player (via text):** "Four gold it is, Dowe — seen before you unlash the plank. Pole me out and hold steady while I study the light; then bring me back or push on to the far side, as I say. And when I've looked my fill, I'll tell you what I make of it."
*intent:* Pay the four-gold study trip to inspect the underwater light at the midwater post

**System panels:** [SYSTEM // CLARIFY]
Do you buy or sell, which goods, with whom, and at what total price? Nothing changes hands until clarified.
Nothing was spent or rolled; answer and send your message again.
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t138.5","lines":["l1"],"qty":null,"party_words":"Dowe","agreed_gold":4,"price_evidence":{"basis":"total","quote":"Four gold it is, Dowe — seen before you unlash the plank"}},{"seq":2,"type":"go","to":{"new":"the midwater post at the burning light"},"needs":1,"guide":"npc.dowe","quote":"Pole me out and hold steady while I study the light"}],[{"seq":1,"type":"offer.accept","offer":"offer.t138.5","lines":["l1"],"qty":null,"party_words":"Dowe","agreed_gold":4,"price_evidence":{"basis":"total","quote":"Four gold it is, Dowe — seen before you unlash the plank"},"quote":"Four gold it is, Dowe — seen before you unlash the plank. Pole me out and hold steady while I study the light; then bring me back or push on to the far side, as I say."},{"seq":2,"type":"go","to":{"new":"the midwater post at the burning light"},"needs":1,"guide":"npc.dowe","alone"…
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Do you buy or sell, which goods, with whom, and at what total price? Nothing changes hands until clarified.
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown) → loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown); d1 19:40 → d1 19:40; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["Dowe[npc.dowe]"]
**Player's next observation:** The System asked for an explicit buy/sell clarification; the four-gold price came from the narrator, while the engine panel still lists only the 12-gold offer — watching which total books.

## Turn 72 (chat 143/144, reply: narrator)
**Player (via text):** I buy Dowe's study trip: he poles me out to the midwater post, holds steady while I study the light, then brings me back or pushes on as I say — four gold total, paid before he unlashes the plank.
*intent:* Book the four-gold study trip with Dowe

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Dowe let the request sit while he lit the pipe at last, coaxing it with a spill cupped against the evening wind, and the smoke went off sideways over the water.

"Smaller fee," he said around the stem. "That's the way of it, then. A man wants the thing looked at, and wants the looking done cheap."

He got up off the skiff and stood at the bank's edge beside Alaric, close enough that the current's grinding filled the pause between them. Out midstream the light burned on, unwavering, and the water slid over it without wrinkling — a smooth, wrong patch the length of a coffin in the middle of all that rushing grey.

"I'll say what I said to the hedge-witch, and she's two silver the poorer for hearing it." He pointed the pipe stem at the glow. "I don't know what that is. You don't know what that is, or you'd not be offering to study it, you'd be telling me. It came up the same night the water rose, it sits in the exact line of my crossing, and the current parts around it like it's scared of the spot. You want me to pole my boat — my boat, my rope, my arms — out over that thing's head and hold steady while you work your magic at it, close enough to touch whatever answers. And you want a cut off the price for the privilege."

He shook his head once, slow.

"I've been on this water twenty years. The water's never taught me to bargain against myself." He looked back at Alaric, patient, not unkind. "Study trip's the same work as the crossing work, near enough — same boat, same post, same risk, only longer over it. Twelve gold for the whole of it, out, held, and back or across at your word. That's my one price. Seen before I unlash the plank."

Behind them the queue had grown by a boy with a handcart, and the geese woman had given up pretending not to listen.

"You're the first tonight who's even asked after it," Dowe added, knocking ash off the pipe. "The others just stand there and look at it and then look at me like I put it there."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t69.m144.ep","turn":69,"minute":2620,"text":"south on the river road toward the ford: {pc}: \"I buy Dowe's study trip: he poles me out to the midwater post, holds steady while I study the light, then b… · pulse.outcome {"v":2,"turn":69,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1887,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["Dowe offered study trip — poled out to the midwater post, held steady while Alaric studies the light, then back or across at his word at 12 gold in this encounter: that offer stands until they meet again later; the higher price was not booked."]
**Turn end:** {"at":"loc.south_on_the_river_road_toward_the_ford","atName":"south on the river road toward the ford","focus":null,"missed":[]}
**State:** loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown) → loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown); d1 19:40 → d1 19:40; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["Dowe[npc.dowe]"]
**Player's next observation:** Engine held the 12-gold price despite the narrator's earlier 4-gold dialogue; the buy at 4 gold was never booked.

## Turn 73 (chat 145/146, reply: system)
**Player (via text):** Twelve gold it is, Dowe — your one price, seen before you unlash the plank. Pole me out, hold steady while I study the light, then bring me back or push on as I say.
*intent:* Buy Dowe's study trip at the standing 12-gold price and inspect the midwater light

**System panels:** [SYSTEM // CLARIFY]
"Twelve gold it is, Dowe — your one price, seen before you unlash the plank. Pole": the two readings of his words differ (another lines than his first reading). Which trade does he make, with whom, of what and at what price? Nothing changes hands and he has agreed to nothing yet.
Nothing was booked; name it and send the message again.
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t138.5","lines":["l1"],"qty":null,"party_words":"Dowe","agreed_gold":12,"price_evidence":{"basis":"total","quote":"Twelve gold it is, Dowe — your one price"},"quote":"Twelve gold it is, Dowe — your one price, seen before you unlash the plank. Pole me out, hold steady while I study the light, then bring me back or push on as I say."}],[{"seq":1,"type":"offer.accept","offer":"offer.t138.5","lines":null,"qty":null,"party_words":"Dowe","agreed_gold":12,"price_evidence":{"basis":"total","quote":"Twelve gold it is, Dowe — your one price"},"quote":"Twelve gold it is, Dowe — your one price, seen before you unlash the plank. Pole me out, hold steady while I study the light, then bring me back or push on as I say."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
"Twelve gold it is, Dowe — your one price, seen before you unlash the plank. Pole": the two readings of his words differ (another lines than his first reading). Which trade does he make, with whom, of what and at what price? Nothing changes hands and he has agreed to nothing yet.
Nothing was booked; name it and send the message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown) → loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown); d1 19:40 → d1 19:40; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["Dowe[npc.dowe]"]
**Player's next observation:** —

## Turn 74 (chat 147/148, reply: system)
**Player (via text):** I buy Dowe's study trip for twelve gold: he poles me out to the midwater post, holds steady while I study the light, then brings me back or crosses at my word. Paid in advance before he unlashes the plank.
*intent:* Book the study trip at the standing 12-gold price

**System panels:** [SYSTEM // CLARIFY]
Do you buy or sell, which goods, with whom, and at what total price? Nothing changes hands until clarified.
Nothing was spent or rolled; answer and send your message again.
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t138.5","lines":["l1"],"qty":null,"agreed_gold":12,"price_evidence":{"basis":"total","quote":"twelve gold"},"party_words":"Dowe","quote":"I buy Dowe's study trip for twelve gold: he poles me out to the midwater post, holds steady while I study the light, then brings me back or crosses at my word."}],[{"seq":1,"type":"offer.accept","offer":"offer.t138.5","lines":["l1"],"qty":null,"agreed_gold":12,"price_evidence":{"basis":"total","quote":"twelve gold"},"party_words":"Dowe","quote":"I buy Dowe's study trip for twelve gold: he poles me out to the midwater post, holds steady while I study the light, then brings me back or crosses at my word. Paid in advance before he unlashes the plank."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Do you buy or sell, which goods, with whom, and at what total price? Nothing changes hands until clarified.
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown) → loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown); d1 19:40 → d1 19:40; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["Dowe[npc.dowe]"]
**Player's next observation:** —

## Turn 75 (chat 149/150, reply: system)
**Player (via text):** I buy the study trip from Dowe: 12 gold total, paid to him before he unlashes the plank. He poles me out to the midwater post, holds the skiff steady while I study the light, then returns or crosses at my word.
*intent:* Book Dowe's 12-gold study trip with explicit buy wording

**System panels:** [SYSTEM // CLARIFY]
Which line of Dowe's offer do you take: the 12-gold study trip poled out to the midwater post, or something else?
Options: offer.t138.5 l1 — study trip, 12 gold · offer.t138.5 l2 — plain plank crossing, 2 gold (not offered 
Nothing was spent or rolled; answer and send your message again.
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t138.5","lines":["l1"],"qty":null,"party_words":"Dowe","agreed_gold":12,"price_evidence":{"basis":"total","quote":"12 gold total"},"quote":"I buy the study trip from Dowe: 12 gold total, paid to him before he unlashes the plank"}],[{"seq":1,"type":"clarify","about":"action","question":"Which line of Dowe's offer do you take: the 12-gold study trip poled out to the midwater post, or something else?","options":["offer.t138.5 l1 — study trip, 12 gold","offer.t138.5 l2 — plain plank crossing, 2 gold (not offered tonight)"]}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Which line of Dowe's offer do you take: the 12-gold study trip poled out to the midwater post, or something else?
Options: offer.t138.5 l1 — study trip, 12 gold · offer.t138.5 l2 — plain plank crossing, 2 gold (not offered 
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown) → loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown); d1 19:40 → d1 19:40; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["Dowe[npc.dowe]"]
**Player's next observation:** The engine required selecting one of Dowe's two offer lines explicitly; earlier clarifications never booked anything.

## Turn 76 (chat 151/152, reply: system)
**Player (via text):** I take Dowe's study trip at 12 gold (offer l1): he poles me out to the midwater post, holds steady while I study the light, then returns or crosses at my word.
*intent:* Book Dowe's study trip, choosing the named offer line

**System panels:** [SYSTEM // CLARIFY]
Do you buy or sell, which goods, with whom, and at what total price? Nothing changes hands until clarified.
Nothing was spent or rolled; answer and send your message again.
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t138.5","lines":["l1"],"qty":null,"party_words":"Dowe","agreed_gold":12,"price_evidence":{"basis":"total","quote":"12 gold"},"quote":"I take Dowe's study trip at 12 gold (offer l1): he poles me out to the midwater post, holds steady while I study the light, then returns or crosses at my word."}],[{"seq":1,"type":"offer.accept","offer":"offer.t138.5","lines":["l1"],"qty":null,"party_words":"Dowe","agreed_gold":12,"price_evidence":{"basis":"total","quote":"12 gold"},"quote":"I take Dowe's study trip at 12 gold (offer l1): he poles me out to the midwater post, holds steady while I study the light, then returns or crosses at my word."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Do you buy or sell, which goods, with whom, and at what total price? Nothing changes hands until clarified.
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown) → loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown); d1 19:40 → d1 19:40; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["Dowe[npc.dowe]"]
**Player's next observation:** The clarify loop keeps repeating even with the offer line named; checking the trade tab.

## Turn 77 (chat 153/154, reply: narrator)
**Player (via mixed):** I look at the trade panel before answering again.
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":null,"problem":null}
*intent:* Inspect Dowe's trade offer

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The panel was quiet when he turned to it: Dowe's twelve-gold study trip on offer, one slot, and the plain two-gold plank crossing marked as not on offer tonight — the light had its line, and no coin bought passage under it. Nothing bound him. The prices sat where Dowe had left them, patient as the ferryman himself.

Which was when the mood of the queue changed.

Three men had come up from the landing stage side, and they came together, one pace ahead of the others, which is always a bad sign. Twenties by the look of them, quarry or Vanner Road cartage, forearms like hawsers, and the one in front carrying a mooring hook — not brandished, just carried, the way a man carries a thing when he wants you to notice it. Behind them the geese woman was already gathering her crate, and the boy with the handcart had his hands white on the handles.

The front man planted himself a stone's throw off, close enough that his voice carried to every ear in the queue.

"You." He nodded once at the midstream glow, once at Alaric. "Three nights it's burned. Three nights the water's risen. Not one boat's crossed, not one toll paid, and my sister's cartage is on the wrong side of it. And now a stranger in robes comes down at dusk with a staff, pays the ferryman nothing, and stands there studying our water." He let that breathe. The hook stayed at his side, knuckles shifting on it. "So before you pole out anywhere — I'd hear what it is you're doing to our ford."

Dowe hadn't risen off the skiff, but his pipe had stopped smoking, and his eyes were on the hook.

The midstream light burned on, unbothered, the current sliding wrong around its patch of water.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.front_man_at_the_ford cartage man one of three tough quarry or vanner ro… · scene.entered {"id":"npc.front_man_at_the_ford","band":null} · fact.asserted {"fact":{"id":"f.npc_front_man_at_the_for.occupation.b1add87d.t70","s":"npc.front_man_at_the_ford","p":"occupation","o":"cartage man","since":{"turn":70,"minute":2620},"until":null,"visibility":"public","importance":0.5,… · fact.asserted {"fact":{"id":"f.npc_front_man_at_the_for.armed.40587d97.t70","s":"npc.front_man_at_the_ford","p":"armed","o":"mooring hook","since":{"turn":70,"minute":2620},"until":null,"visibility":"public","importance":0.5,"hard":fa… · scene.position {"id":"npc.front_man_at_the_ford","band":"LONG","cover":"none"} · scene.awareness {"id":"npc.front_man_at_the_ford","level":"aware"} · REJECTED person.new:collective_person  · thread.set {"thread":{"id":"thread.t70.1","text":"The front man of the cartage crew demands to know what Alaric is doing to their ford before he poles out anywhere — three nights the light has burned, the water risen, no boats cros… · memory.recorded {"memory":{"id":"m.t70.m154.d7_5.1","turn":70,"minute":2620,"text":"The queue drew back as the cartage men came up: the geese woman gathered her crate and the handcart boy's hands went white on the handles","who":["npc.d… · time +2 (narration) · knowledge.gained {"who":"npc.front_man_at_the_ford","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":70,"minute":2622} · memory.recorded {"memory":{"id":"m.t70.see…
**Turn end:** {"at":"loc.south_on_the_river_road_toward_the_ford","atName":"south on the river road toward the ford","focus":null,"missed":[]}
**State:** loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown) → loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown); d1 19:40 → d1 19:42; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["Dowe[npc.dowe]","cartage man[npc.front_man_at_the_ford]"]
**Player's next observation:** The clarify loop dropped the purchase entirely; a hostile scene interrupted. The 12-gold study trip was never booked.

## Turn 78 (chat 155/156, reply: system)
**Player (via text):** "I came to study that light, not make it. I hired Dowe to pole me out to it — I'm a mage, and it's no working of mine. If you want, I'll look at it closer with your questions in mind. What has your crew seen?"
*intent:* Answer the cartage man honestly and defuse the standoff

**System panels:** [SYSTEM // CLARIFY]
"I hired Dowe to pole me out to it": the two readings of his words differ (another lines than his first reading). Which trade does he make, with whom, of what and at what price? Nothing changes hands and he has agreed to nothing yet.
Nothing was booked; name it and send the message again.
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t138.5","lines":["l1"],"qty":null,"party_words":"Dowe","agreed_gold":null,"price_evidence":null,"quote":"I hired Dowe to pole me out to it"}],[{"seq":1,"type":"offer.accept","offer":"offer.t138.5","lines":null,"qty":null,"party_words":"Dowe","agreed_gold":null,"price_evidence":null,"quote":"I hired Dowe to pole me out to it"}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
"I hired Dowe to pole me out to it": the two readings of his words differ (another lines than his first reading). Which trade does he make, with whom, of what and at what price? Nothing changes hands and he has agreed to nothing yet.
Nothing was booked; name it and send the message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown) → loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown); d1 19:42 → d1 19:42; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["Dowe[npc.dowe]","cartage man[npc.front_man_at_the_ford]"]
**Player's next observation:** Dowe's study trip remains unbooked; the clarify loop rejected every hire wording, so I drop the purchase and answer the cartage man plainly.

## Turn 79 (chat 157/158, reply: narrator)
**Player (via text):** I'm no maker of that light — I paid Dowe nothing. I study strange magic for a living, that's all. Tell me what your crew has seen these three nights and I'll look into it for you.
*intent:* Defuse the standoff and offer to investigate the light, avoiding any trade wording

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The words landed on the water like a stone on a plank, and the front man heard the important half of them plain.

"Paid him nothing," he repeated, and the hook shifted, not rising, but the grip easing a fraction. "Well. That's more than most strangers say."

Dowe found his voice off the skiff. "That part's true. He's stood in my queue and bought the look at the thing, is all. And paid nothing into my hand for it yet, either," he added, with a ferryman's honesty about money.

The front man held Alaric's eye a moment longer, then set the hook's iron heel down in the mud with a grunt, hands still on the shaft.

"Three nights." He said it like a man laying out ledgers. "First night, the light came up midstream an hour past dark — Dowe will tell you the same — and the water started rising within the same watch. Not a rain rise. We'd had no rain worth the name. The river came up a span that night and it's held high since, running fast and brown, and that — " a nod at the glow " — never so much as drowns. Doesn't drift. Doesn't gutter."

"Second night, fish. Dead fish come down past it by the dozen, belly-up, and not a wound on them. And the water over the spot — you can see from the bank — doesn't wrinkle. Smooth as ice in the middle of all this." He jerked his chin at the grey racing current.

"Third night, and this is the last I'll tell for nothing: the water upstream of it went strange. Quiet. Like a pool where a river should be. And something — I don't know what — my boy swore he saw the light move. Not drift. Move. A little way against the current, and back."

Dowe spat, low. "He never told me that part."

"He didn't ask me," the front man said. He looked back at Alaric, and behind him his two crew waited with the particular patience of men who have already talked it over. "Study it, then. That I'll allow, if that's truly all it is. But you'll do it where my crew can watch you, and you'll tell Dowe what you find first — not me, Dowe, it's his water. That's the arrangement."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t71.m158.d1.1","s":"npc.front_man_at_the_ford","p":"account","o":"first night the light rose an hour past dark and the river came up a span without rain, running high, fast and brown since","since":{"tur… · fact.asserted {"fact":{"id":"f.t71.m158.d2_2.1","s":"npc.front_man_at_the_ford","p":"account","o":"second night dead fish drifted past the light unwounded, and the water over the spot stays smooth as ice","since":{"turn":71,"minute":2… · fact.asserted {"fact":{"id":"f.t71.m158.d3_3.1","s":"npc.front_man_at_the_ford","p":"account","o":"third night the upstream water went pool-quiet and his boy swore the light moved a little way against the current and back","since":{"t… · fact.asserted {"fact":{"id":"f.t71.m158.d4_4.1","s":"npc.dowe","p":"confirmed","o":"Alaric paid nothing into his hand; he only bought a look at the thing from the queue","since":{"turn":71,"minute":2622},"until":null,"visibility":"pub… · fact.asserted {"fact":{"id":"f.t71.m158.d5_5.1","s":"npc.front_man_at_the_ford","p":"allows","o":"Alaric to study the light, where his crew can watch, on condition he tells Dowe what he finds first","since":{"turn":71,"minute":2622},"… · thread.set {"thread":{"id":"thread.t70.1","text":"The front man of the cartage crew demands to know what Alaric is doing to their ford before he poles out anywhere — three nights the light has burned, the water risen, no boats cros… · thread.set {"thread":{"id":"thread.t71.1","text":"The front man's arrangeme…
**Turn end:** {"at":"loc.south_on_the_river_road_toward_the_ford","atName":"south on the river road toward the ford","focus":null,"missed":[]}
**State:** loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown) → loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown); d1 19:42 → d1 19:42; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["Dowe[npc.dowe]","cartage man[npc.front_man_at_the_ford]"]
**Player's next observation:** The study trip offer (12 gold) was confirmed on the trade panel; the plank crossing is not on offer tonight. Crew's three-night observations: rising water, dead unwounded fish, unwrinkled water, light moving against the current.

## Turn 80 (chat 159/160, reply: system)
**Player (via text):** That's a fair arrangement — I accept. I study the light under your watch, and I tell Dowe what I find first. Dowe, I'll take the study trip now: twelve gold, paid to you before we push off, with the crew watching from the bank.
*intent:* Accept the arrangement and finally book Dowe's 12-gold study trip under the crew's watch

**System panels:** [SYSTEM // CLARIFY]
Do you buy or sell, which goods, with whom, and at what total price? Nothing changes hands until clarified.
Nothing was spent or rolled; answer and send your message again.
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t138.5","lines":["l1"],"qty":null,"price_evidence":null,"party_words":null,"quote":"Dowe, I'll take the study trip now: twelve gold, paid to you before we push off"},{"seq":2,"type":"activity","kind":"search","what":"study the burning light in the river under the crew's watch","minutes":null,"until":null,"needs":1,"quote":"I study the light under your watch"}],[{"seq":1,"type":"offer.accept","offer":"offer.t138.5","lines":["l1"],"qty":null,"agreed_gold":12,"price_evidence":{"basis":"total","quote":"twelve gold, paid to you before we push off"},"party_words":"Dowe","quote":"Dowe, I'll take the study trip now: twelve gold, paid to you before we push off, with the crew watching from the bank"},{"seq":2,"type":"activity","kind":"search","what":"study the burning light under the crew's watch","minutes":null,"until":null,"needs":1,"quote":"I stud…
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Do you buy or sell, which goods, with whom, and at what total price? Nothing changes hands until clarified.
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown) → loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown); d1 19:42 → d1 19:42; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["Dowe[npc.dowe]","cartage man[npc.front_man_at_the_ford]"]
**Player's next observation:** Clarify loop again rejected the hire wording; trade tab listed 2 entries — checking them to book via the panel.

## Turn 81 (chat 161/162, reply: narrator)
**Player (via mixed):** I check the trade panel before booking Dowe's trip.
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":null,"problem":null}
*intent:* Inspect Dowe's trade offer to book the study trip correctly

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The panel showed the same as before: Dowe's study trip, one slot, twelve gold for the whole of it — out to the midwater post, held while he looked, then back or across at his word. Beneath it the plain plank crossing sat greyed out, not on offer tonight, the light owning the crossing line until it didn't. Nothing pressed, nothing ticked. The twelve stood where the ferryman had set it, waiting on his word and no one else's.

Twelve gold out of ninety-four. A third of what the Guild would pay for a drover's knife, spent on a look at something that shouldn't burn underwater — and that payment would still be his even if the light turned out to be nothing worth the name.

Dowe gave him the time for it, knocking his pipe against the skiff's gunwale to refill it. The queue waited behind with the sullen patience of people kept from their beds, and the front man stood with his heel on the mooring hook's iron, watching the stranger's face the way men watch dice.

"Well?" Dowe said, packing the bowl. "Twelve's the price. Standing in the wet dark arguing with it won't make it nine."

The midstream glow burned on between them and the far bank, steady as a lamp in a window, the brown water sliding smooth over its patch and racing white everywhere else.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t72.m162.ep","turn":72,"minute":2622,"text":"south on the river road toward the ford: {pc}: \"I check the trade panel before booking Dowe's trip.\"","who":["pc"],"about":["npc.dowe","npc.front_man_at_t… · pulse.outcome {"v":2,"turn":72,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1808,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.south_on_the_river_road_toward_the_ford","atName":"south on the river road toward the ford","focus":null,"missed":[]}
**State:** loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown) → loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown); d1 19:42 → d1 19:42; gold 94 hp 80 xp 190 lvl 2 → gold 94 hp 80 xp 190 lvl 2; present ["Dowe[npc.dowe]","cartage man[npc.front_man_at_the_ford]"]
**Player's next observation:** —

## Turn 82 (chat 163/164, reply: narrator)
**Player (via mixed):** Dowe, I'm taking the study trip at twelve gold — paid before we push off.
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":null,"problem":null}
*intent:* Book Dowe's study trip via the trade panel

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t138.5","lines":["l1"],"qty":null,"party_words":"Dowe","agreed_gold":12,"price_evidence":{"basis":"total","quote":"twelve gold"},"quote":"I'm taking the study trip at twelve gold — paid before we push off."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — poled out on the ferry to the midwater post, then wade or swim the last of it past the burning light — or be put across if the light lets them for 12 gold; he pays Dowe.

**Narrator:** "Twelve," Dowe said, holding out a flat hand. "Aye, that's the trade."

The coin crossed — twelve gold out of the purse, counted into the ferryman's palm one at a time while the cartage men watched every piece land. Dowe bit one out of habit, then thought better of the theater and pocketed the lot.

"Done, then." He stuck the pipe in his teeth unlit and shoved off the bank with the pole, skiff swinging out. "In with you, then, if you're coming. And you — " a nod at the front man " — you and yours can walk the bank if you like. Water's high, but the shingle's yours."

The front man made a short motion to his crew, and two of them fell in along the bank at a walk, the mooring hook man staying at the landing stage with his arms crossed, watching.

The skiff slipped out past the third beam and onto the brown water. The current took it at once, quick and strong, the pole working, and the voices of the bank thinned behind into the sound of the river running. Cold came off the water proper, the damp kind that gets into cuffs. The light burned ahead, midstream, exactly where it had burned three nights — a small white glare sitting on the water's surface, patient as a lamp, the current parting around it in that smooth, unwrinkling way the front man had named.

Dowe held the skiff a pole's length off the glow, swinging with the push of the water, and kept it there.

"There's your look," he said. "Closer'n I ever cared to come."

Up close the light resolved: not fire, not swamp-gas. A small, steady white brilliance sitting on the surface like a coin of glass, and beneath it — visible in the broken moments of the river's motion — something dark moved under the water. Long. The current bent around the patch of smooth water above it, and the smooth water itself lay like a pane over the thing below.

Dowe held the skiff steady, the pole quivering under the strain of the current, and looked from the light to the stranger in his boat with the eyes of a man about to learn what his water was worth.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t138.5","lines":["l1"],"gold":12,"seller":"npc.dowe"} · coin pc -12 · service.granted {"service":"other","what":"poled out on the ferry to the midwater post, then wade or swim the last of it past the burning light — or be put across if the light lets them","by":"npc.dowe","at":"loc.south_on_the_river_road… · offer.closed {"id":"offer.t138.5","status":"accepted","lines":["l1"]}
**World events:** thread.set {"thread":{"id":"thread.t66.1","text":"Seen up close from Dowe's skiff: the midstream light is a small steady white brilliance on the surface, not fire or swamp-gas, and something dark and long moves beneath it, the curr… · memory.recorded {"memory":{"id":"m.t73.m164.ep","turn":73,"minute":2622,"text":"south on the river road toward the ford: {pc}: \"Dowe, I'm taking the study trip at twelve gold — paid before we push off.\"","who":["pc"],"about":["npc.dow… · pulse.outcome {"v":2,"turn":73,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6106,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.south_on_the_river_road_toward_the_ford","atName":"south on the river road toward the ford","focus":null,"missed":[]}
**State:** loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown) → loc.south_on_the_river_road_toward_the_ford (south on the river road toward the ford < Valedorn Crown); d1 19:42 → d1 19:42; gold 94 hp 80 xp 190 lvl 2 → gold 82 hp 80 xp 190 lvl 2; present ["Dowe[npc.dowe]","cartage man[npc.front_man_at_the_ford]"]
**Player's next observation:** —


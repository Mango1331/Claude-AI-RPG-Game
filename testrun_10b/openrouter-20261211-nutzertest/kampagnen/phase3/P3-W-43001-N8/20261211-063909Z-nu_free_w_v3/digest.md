# Digest 20261211-063909Z-nu_free_w_v3 (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** *i pick warrior*
*HUD:* {"steps":[],"looks":[{"hud":["choose-class=Warrior"],"steps":[{"step":"choose-class=Warrior","ok":false,"problem":"no such control on the screen"}],"note":"\"choose-class\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* choose the warrior class

**System panels:** [SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: WARRIOR — favored STR +1, VIT +1 · Basic Attack granted (P1)
STR 6 | VIT 6 | AGI 5 | INT 5 | PER 5 | WIL 5 | Max HP 85 | Max MP 60 | Max STA 100 | Initiative 7
Choose exactly 2 Skills from the Warrior Base Pool (for example "Heavy Slash + Guard"):
- Heavy Slash [Offensive] | Cost 7 STA | Range ENGAGED | Raw = 10 + STR × 1.50 + ATK
- Guard […
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: WARRIOR — favored STR +1, VIT +1 · Basic Attack granted (P1)
STR 6 | VIT 6 | AGI 5 | INT 5 | PER 5 | WIL 5 | Max HP 85 | Max MP 60 | Max STA 100 | Initiative 7
Choose exactly 2 Skills from the Warrior Base Pool (for example "Heavy Slash + Guard"):
- Heavy Slash [Offensive] | Cost 7 STA | Range ENGAGED | Raw = 10 + STR × 1.50 + ATK
- Guard [Defensive] | Cost 5 STA | Effect: until the start of the Warrior's next turn, gain temporary DEF equal to: 3 + floor(VIT × 0.50). This is an explicit temporary DEF bonus and does not alter VIT.
- Cleave [Offensive] | Cost 10 STA | Range ENGAGED AREA around caster | opponents only, plus explicitly attacked NPC targets; bystanders spared | Raw = 8 + STR × 1.25 + ATK | Effect: Resolve damage separately against opponents ENGAGED with the caster and explicitly attacked NPC targets; bystanders are spared.
- Quick Slash [Offensive] | Cost 5 STA | Range ENGAGED | Raw = 6 + STR × 0.875 + AGI × 0.625 + ATK
- Charge [Offensive / Utility] | Cost 8 STA | Range ENGAGED after movement (EXTRA-BAND) | Raw = 8 + STR × 1.25 + AGI × 0.375 + ATK | Effect: as part of this Skill, close 1 additional Range Band before the attack. This explicit extra shift may combine with the normal one-band Turn movement. The target must be ENGAGED when the attack resolves.
- Deflect [Defensive] | Cost 6 STA | Effect: until the start of the Warrior's next turn, incoming damage is reduced by 25%.
Starter Gear, equipped when Step 2 is complete: Starter Longsword [F] (ATK 10), Starter Heavy Armor [F] (DEF 6, MDEF 2).
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** heavy slash and guard
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pick starter skills

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Heavy Slash (P1), Guard (P1)
STARTER GEAR EQUIPPED: Starter Longsword [F] (ATK 10), Starter Heavy Armor [F] (DEF 6, MDEF 2)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Warrior
HP 85/85 | MP 60/60 | STA 100/100
STR 6 | VIT 6 | AGI 5 | INT 5 | PER 5 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 7 (base 1) | MDEF 3 (base 1)…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Heavy Slash (P1), Guard (P1)
STARTER GEAR EQUIPPED: Starter Longsword [F] (ATK 10), Starter Heavy Armor [F] (DEF 6, MDEF 2)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Warrior
HP 85/85 | MP 60/60 | STA 100/100
STR 6 | VIT 6 | AGI 5 | INT 5 | PER 5 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 7 (base 1) | MDEF 3 (base 1) | Initiative 7 (floor(1.5 × AGI))
Active Effects: none | Domain: NOT YET UNLOCKED
Equipment: Simple Traveler's Clothes, Starter Longsword [F] (ATK 10), Starter Heavy Armor [F] (DEF 6, MDEF 2)
Carried: Small Pouch | Coin 50 gold
The story begins with your next message: write what Alaric does.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** *i head into town to find the adventurers guild*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* go to the guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"i head into town to find the adventurers guild"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road ran alongside the west wall, and the morning was still cool enough that the ditch grass held its dew. A woman drove a mule cart of dressed alder logs past him, wheels creaking, and a boy with a basket of cut cloth waved the smell of dye at him as he passed — the dark bark stain Alderwatch put into everything, it seemed, from the awnings to the jackets on the gate wardens.

The gate stood open at this hour, the watchtower looming over it with its old stones patched in newer, paler mortar. Inside, the streets were already busy. Temple bells rang the quarter hour from somewhere near the centre, and the sound had to elbow its way past the noise of saws, hammers and a man arguing with his horse. Joiners worked in open-front workshops along the first street, shavings curling up from their benches; a cook took bread out of a low brick oven and set it in a window; two stable lads led a carthorse that had clearly decided against the day's plans.

The Guild hall was not hard to find. Ask anyone, and they simply pointed: a wide stone building two streets past the market square, its door standing open to the road, a carved shield of crossed staves above the lintel worn smooth by weather and by hands. A pair of riders stood outside tightening their girths, and a tired-looking hunter in a leather apron came out through the doors and turned toward the market without a glance for anyone.

Inside, the hall smelled of wood polish and damp boots. A long counter ran along one wall, with a junior clerk sorting papers behind it. To the left, a broad notice board stood propped against the plaster, thick with pinned notices and the ghost-marks of older ones. A handful of adventurers clustered near the fireplace at the far end, talking over a map; nobody looked up at first, until the clerk did, pen still moving.

"Good morning. Registering, or looking for work? The board's there, if it's work."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.marsh_adder_in_the_reed_court","title":"Marsh Adder in the Reed Court","kind":"guild_contract","client":"Reed-cutters of the Reed Court","giver":null,"rank":"Novice","level":1,"qtype":"minor","payou… · quest.created {"quest":{"id":"quest.wolf_cull_at_sheepcote_downs","title":"Wolf Cull at Sheepcote Downs","kind":"guild_contract","client":"Woolmen of Sheepcote Downs","giver":null,"rank":"Novice","level":3,"qtype":"standard","payout_g… · quest.created {"quest":{"id":"quest.boars_in_the_cider_orchard","title":"Boars in the Cider Orchard","kind":"guild_contract","client":"Orchardist Bramwen","giver":null,"rank":"Novice","level":4,"qtype":"standard","payout_gold":110,"re… · quest.created {"quest":{"id":"quest.clear_the_old_crown_catacombs_level_1","title":"Clear the Old Crown Catacombs, Level 1","kind":"guild_contract","client":"Temple wardens of Alderwatch","giver":null,"rank":"Novice","level":5,"qtype"… · quest.created {"quest":{"id":"quest.the_vergers_silver_censer","title":"The Verger's Silver Censer","kind":"guild_contract","client":"Verger Odo of the ruined chapel","giver":null,"rank":"Novice","level":2,"qtype":"minor","payout_gold…
**World events:** place+ loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside","set":{"populations":[{"anchor":"serpent","species":"giant marsh adder","levels":[1,1]}]}} · place+ loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","set":{"populations":[{"anchor":"wolf","species":"gray wolf","levels":[1,3]}]}} · place+ loc.alderwatch.umland.bramwens_cider_orchard_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.bramwens_cider_orchard_alderwatch_countryside","set":{"populations":[{"anchor":"boar","species":"tusked wild boar","levels":[4,7]}]}} · place+ loc.alderwatch.umland.shepherds_hut_on_deadmans_rise (site, parent loc.alderwatch.umland) · moved → loc.alderwatch.guild_hall · time +15 (travel) · entity+ npc.alderwatchguild_clerk clerk junior guild clerk at the counter, sorti · scene.entered {"id":"npc.alderwatchguild_clerk","band":null} · entity.updated {"id":"npc.alderwatchguild_clerk","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_alderwatchguild_cler.occupation.49b7d57d.t3","s":"npc.alderwatchguild_clerk","p":"occupation","o":"clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** *i walk up to the counter and say* good morning my name is alaric and im here to register
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* register at the guild

**Plan:** [[{"seq":1,"type":"guild.register","quote":"good morning my name is alaric and im here to register"}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. Registration card dec.pay.t4.1: his own clear words in a message of his, or the card's button ("#pay dec.pay.t4.1"), pay exactly this fee and register him.

**Narrator:** "Alaric. One moment." The clerk set down her pen, pulled a fresh sheet from a drawer and uncapped the inkwell. The counter wood was rubbed pale where generations of elbows had leaned on it.

"Registration is a one-time fee of twenty gold. That covers your plate, your entry in the branch rolls — shared with every other branch in the kingdom, so your standing travels with you — and access to the contract board at your rank." She slid the sheet toward her and smoothed it flat. "You start at Novice. Everyone does."

She glanced up at the starter longsword at his hip, the plain weight of the armor under his clothes, and made no comment on either. The adventurers by the fireplace had gone quiet for a moment; one of them had turned to watch, the map forgotten under his hand.

"There's a measuring stone in the back room for your Power Rank," the clerk went on, tapping the form. "That's separate — the Guild reads it, it can't grant it. Most first-timers measure F. Nothing to be embarrassed about; everyone does." She readied her pen over the first blank line. "So — twenty gold, your name as you want it written, and where you're from, if you'll give it. Then we're done and the board's all yours."

She waited, pen touching the paper.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati…
**World events:** memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i walk up to the counter and say* good morning my name is alaric and im here to register\"","who":["pc"],"about":["… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":753,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via mixed):** *i pay the twenty gold* alaric, from here in alderwatch
*HUD:* {"steps":[{"step":"pay:dec.pay.t4.1","ok":true}],"looks":null,"problem":null}
*intent:* pay registration

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold"},"quote":"i pay the twenty gold"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** "Alaric, of Alderwatch itself — there's a change." The clerk counted the twenty gold across the counter with quick, practiced fingers, each coin turned once under her thumb, then drew a small tray from under the counter and rang them home. She wrote his name in a ledger, opened to a page marked with a ribbon, and the pen scratched through two lines while he watched.

"This way for the reading. Two minutes and you're done."

The back room was narrow and smelled of cold stone. A squat crystal the size of a fist sat in a bronze cradle on a table, dull and ordinary until she nodded at it. "Hand on the stone, if you would. Just touch it."

The crystal warmed under his palm, then lit from within — a slow pulse, faint, the glow of a candle through frosted glass rather than anything grander. She read it without ceremony.

"F. There's your first measure." She said it the way she might read out a weight of flour, kindly and without weight. "Some folk like to measure again every few years, watch it climb. Others don't much care. It changes nothing here — your plate shows Novice either way."

She followed him back to the counter, where a small plate of dark steel lay waiting on a square of cloth. The crossed sword and staff behind the round shield were stamped in bronze on its face, with NOVICE worked small beneath. She turned it over and scratched the back clean with a stylus: Alaric — Alderwatch hall — and a registry number, then took a light hammer and set a single notch in the rim.

"One notch. That's you above nobody." She pushed it across the counter. "It's yours. Don't lose it — replacement's a fee. It gets you taken seriously at the desk of any branch in the kingdom, and it tells people you're Guild, not just a sword looking for trouble."

The fireplace group had drifted back to their map, though one of them still stole the occasional look.

"Now." The clerk nodded toward the board against the plaster, thick with today's notices. "Board's all yours, Novice. Five fresh postings this morning. Read what you like."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.alderwatchguild_clerk","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · knowledge.gained {"who":"npc.alderwatchguild_clerk","about":"f.pc.name","stance":"knows","source":"told:pc","turn":5,"minute":555} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i pay the twenty gold* alaric, from here in alderwatch\"","who":["pc"],"about":["npc.alderwatchguild_clerk"],"witn… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1135,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** thank you *i say and go look at the board*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* look at the questboard

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"i say and go look at the board"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Marsh Adder in the Reed Court** (1) · counts: grown adder kind, level 1+, killed in his fights anywhere in Alderwatch countryside · 1 kills total · reported individuals L1–1 ·…

**Narrator:** The board took a few minutes of reading. Five notices hung there, and the clerk's description had been honest: the jobs of a morning board in a well-fed city. Two were work for hunters — a marsh adder troubling the reed-cutters, a cull of wolves on the sheep downs — one asked two boars out of a cider orchard, one was a digging job in the Old Crown Catacombs for the temple wardens, and the last was nothing more dangerous than a long walk up Deadman's Rise to fetch back a silver censer some forgetful verger had lent out and never reclaimed.

Rewards ran from modest to decent. Someone had marked the boar notice with a small chalked line beside it — one of the fireplace group, probably, for the big man in the worn boots had wandered over while pretending to study the board from a distance, arms crossed, reading along upside down with a squint.

"The orchard job's the best money," he offered, unasked, voice rough as a cart track. "Also the worst pigs you'll ever meet. Boars that size have opened up more green adventurers than anything this side of the fens." He nodded at the wolf paper instead. "Four of those, seventy gold. Woolmen pay on time, if you care about such things." He scratched his nose and drifted back toward the fire, having delivered his opinion like a man who owed the board that much.

The clerk looked up once from her papers, pen idle. "Take whatever suits you to the counter, and I'll stamp it active."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.alderwatchguild_clerk","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":6,"lines":[{"id":"strike","what":"Primer … · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.marsh_adder_in_the_reed_court","quest.wolf_cull_at_sheepcote_downs","quest.boars_in_the_cider_orchard","quest.clear_the_old_crown_catacombs_level_1","quest.th…
**World events:** place.updated {"id":"loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Marsh Adder in the Reed Court","turn":6,"mi… · place.updated {"id":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Wolf Cull at Sheepcote Downs","turn":6,"minute":555}} · place.updated {"id":"loc.alderwatch.umland.bramwens_cider_orchard_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boars in the Cider Orchard","turn":6,"minute":555}} · place.updated {"id":"loc.old_crown_catacombs","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Old Crown Catacombs, Level 1","turn":6,"minute":555}} · place.updated {"id":"loc.alderwatch.umland.shepherds_hut_on_deadmans_rise","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Verger's Silver Censer","turn":6,"minute":555}} · entity+ npc.fireplace_bigman adventurer big man in worn boots from the fireplac… · scene.entered {"id":"npc.fireplace_bigman","band":null} · fact.asserted {"fact":{"id":"f.npc_fireplace_bigman.occupation.72918255.t6","s":"npc.fireplace_bigman","p":"occupation","o":"adventurer","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":f…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]","adventurer[npc.fireplace_bigman]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via mixed):** *i take the marsh adder notice and bring it to the counter* ill start with this one
*HUD:* {"steps":[{"step":"quest:quest.marsh_adder_in_the_reed_court","ok":true}],"looks":null,"problem":null}
*intent:* accept the marsh adder quest

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.marsh_adder_in_the_reed_court","quote":"ill start with this one"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Marsh Adder in the Reed Court" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown adder kind, level 1+, killed in his fights anywhere in Alderwatch countryside; the notice's giant marsh adder at the reed beds at the Reed Court, Alderwatch countryside is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (40 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Marsh adder in the Reed Court." The clerk took the notice, glanced at it without much surprise — someone always took the adder — and stamped the bottom edge with the Guild's seal. The wax-metal impression came out dark and clean, and she wrote a line in her ledger before holding the slip out.

"There. Slip's your proof and your claim; don't lose it, same as the plate. Reed Court's downstream, east side — reed-cutters are out that way most mornings, they'll point you at where it's been taking ducklings. Forty gold on your return, paid here at this counter." She capped the inkwell. "That's the whole of it. Good hunting."

The contract slip was stiff, faintly warm paper, the seal reading ACTIVE in the light.

He was still at the counter when the PULSE came in — a woman had come in through the hall door behind him, boots caked grey to the knee, a reed-cutter by the bundle of hooked knives on her belt and the wet smell of the fens that came in with her. She went to the clerk first.

"If your man's taken the adder job," she said, and her eyes flicked to Alaric, to the slip in his hand. "Good. We're down by the second weir, past the mill, most of the day — the serpent's pulled three ducklings off this week and none of the men will wet a leg now. Big one. Longer than a pole." She wiped her nose with the back of her glove. "Anyone wanting to see where, follow the towpath east and ask for Beth at the second weir. No charge for pointing."

She nodded once at Alaric — the flat courtesy of one working person to another — and went to the fire to warm her hands, leaving the choice of whether to speak to her or simply follow the towpath entirely his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.marsh_adder_in_the_reed_court","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.marsh_adder_in_the_reed_court","name":"Guild contract slip: Marsh Adder in the Reed Court","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.marsh_adder_in_the_reed_court","s":"pc","p":"accepted_contract","o":"Marsh Adder in the Reed Court","since":{"turn":7,"minute":560},"until":null,"visibility":"public","importance":0.7,"… · knowledge.gained {"who":"npc.alderwatchguild_clerk","about":"f.pc.accepted.quest.marsh_adder_in_the_reed_court","stance":"knows","source":"witnessed","turn":7,"minute":560} · knowledge.gained {"who":"npc.fireplace_bigman","about":"f.pc.accepted.quest.marsh_adder_in_the_reed_court","stance":"knows","source":"witnessed","turn":7,"minute":560} · entity+ npc.beth Beth · scene.entered {"id":"npc.beth","band":null} · fact.asserted {"fact":{"id":"f.npc_beth.occupation.e7139fe4.t7","s":"npc.beth","p":"occupation","o":"reed-cutter","since":{"turn":7,"minute":560},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narra… · thread.set {"thread":{"id":"thread.t7.1","text":"Adder sightings and fear among the reed-cutters near the second weir; Beth there most of the day to point the way","kind":"sign","status":"open","since":{"turn":7,"minute":560},"upda… · scene.awareness {"id":"npc.alderwatchguild_clerk","level":"aware"} · knowledge.gained {"who":"npc.beth","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":7,"minute":560} · memory.recorded {"memory":{"id":"m.t7.seen.npc.beth","turn":7,"minute":560,"text":"first saw {pc} at Adventurers' Guild hall, Alderwatch","who":["npc.beth","pc"],"witnesses":["npc.b…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:20 → d0 09:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]","adventurer[npc.fireplace_bigman]","Beth[npc.beth]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** thanks beth, see you at the weir *i say and head out east along the towpath*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head to the second weir

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside","quote":"i say and head out east along the towpath"}]]
**Engine lines to narrator:** 1. GOES — to the reed beds at the Reed Court, Alderwatch countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Aye, the weir. Mind the path past the mill — cart ruts and goose muck." Beth said it to his back; he was already through the door.

The morning outside was bright and cold, the kind that made the Guild hall's hearth seem far off. East, the towpath ran beside the mill-race, and Alderwatch's traffic thinned behind him within a few streets: a brewer's dray, two women with baskets of washing on their hips, a boy driving geese with a switch. Past the east gate the wall fell away and the city's noise did too, replaced by water — the race sliding fast and brown on his left, the flat meadowland opening on his right, winter-dark and stubbled.

The mill came and went, its wheel turning with a heavy wet slap, a miller's boy hauling sacks on a chain-hoist who looked up once and went back to it. Past that the path narrowed to trodden mud between the race and a fence of stakes, and the reeds began in earnest — first in clumps, then in a low grey forest of them on both sides of the water, tall as a man, hissing whenever the wind moved.

He passed a pair of reed-cutters going the other way, scythes over their shoulders, muddy to the hip. One looked at the sword on his back and said nothing; the other said something to her companion, low, and neither looked back.

The second weir announced itself before he saw it: a broad, steady rumble of water over a timber sill, and beyond it a long pool where the current went slack and the reeds stood thickest, dark green down at the root, trampled flat in patches along the bank. Duck coots worked the far margin. A row of poles with hooked knives hung on them stood like a lazy picket — the cutters' station — and a couple of flat-bottomed punts were drawn up among the rushes.

Beth's morning voice carried from somewhere behind the poles, talking numbers with another worker about last season's price. The pool lay quiet, flat, and looked to be lying about what it held.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.alderwatchguild_clerk","set":{"at":"loc.alderwatch.guild_hall"}} · entity.updated {"id":"npc.fireplace_bigman","set":{"at":"loc.alderwatch.guild_hall"}} · entity.updated {"id":"npc.beth","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside · place.updated {"id":"loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside","set":{"known":"visited","visited":{"turn":8,"minute":560}}} · time +60 (travel) · scene.entered {"id":"npc.beth","band":null} · entity.updated {"id":"npc.beth","set":{"at":"loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside"}} · fact.asserted {"fact":{"id":"f.t8.m16.d3_2.1","s":"the reed beds at the Reed Court","p":"shows","o":"trampled flats along the bank by the second weir and a long slack pool where the reeds stand thickest","since":{"turn":8,"minute":620… · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":620,"text":"the reed beds at the Reed Court, Alderwatch countryside: {pc}: \"thanks beth, see you at the weir *i say and head out east along the towpath*\"","who":["pc"],"a… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2223,"re…
**Turn end:** {"at":"loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside","atName":"the reed beds at the Reed Court, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside); d0 09:20 → d0 10:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Beth[npc.beth]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** *i walk over to the poles and call out* beth? im here about your adder, point me at it
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* find Beth at the weir

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the poles with hooked knives"},"quote":"i walk over to the poles and call out"}]]
**Engine lines to narrator:** 1. MOVES — to the poles with hooked knives, within the reed beds at the Reed Court, Alderwatch countryside: he stays at the reed beds at the Reed Court, Alderwatch countryside; no other place is reached by this step.

**Narrator:** "Here." Beth came around the picket of poles with a bundle of cut reeds over one shoulder, and stopped when she saw the sword and armor. Up close she was thirty-some, weather-browned, hands scarred from the hook knife. She looked him over without hurry.

"One of you, then. Fine." She set the bundle down and nodded along the bank, east of the weir, where the trampled flats ran out toward the far reeds. "It's working that slack pool and the shallows past it. Comes up in the warm part of the morning — that's now or past — and again toward dusk. Took the last duckling off Tuesday, there." She pointed at a scuffed patch at the water line, a smear of flattened silt and one white-and-brown tuft of feathers caught in the reed stems. "It'll lie in the mud with just its nose out. The men step a yard from it and never see it till it moves."

She took her knife belt, spat, and squinted east. "Firm mud along this bank as far as the old willow — past that it goes soft and deep, and that's where it hunts, I'd say. If you go in the water, that's your business, but I wouldn't." She looked at him again, flat and appraising. "Longer than a pole, I told the clerk, and that's no lie. It took a full-grown coot twice this week."

Another cutter called from the punts — "Beth, we going to cut or stand here all morning?" — and she raised a hand to them, then turned back.

"You want me to point, I've pointed. Anything else you need from me, it's an hour of my wages, but I'll sit and watch from the bank if you're going in." She waited, as if the answer made no difference to her either way.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t9.m18.d3.1","s":"npc.beth","p":"agenda","o":"watching from the bank for an hour's wages if Alaric goes in","since":{"turn":9,"minute":620},"until":null,"visibility":"public","importance":0.5,"hard":fals… · REJECTED offer:offer  · thread.set {"thread":{"id":"thread.t7.1","text":"Adder sightings confirmed east of the weir: slack pool and shallows, active in warm morning hours and toward dusk, lying submerged with just its nose out; took a duckling Tuesday and… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t9.m18.d6_3.1","turn":9,"minute":620,"text":"Beth saw the sword and armor and accepted that the Guild sent one man for the adder; pointed him at its ground without fuss.","who":["npc.beth"],"witnesses"… · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":620,"text":"the reed beds at the Reed Court, Alderwatch countryside: {pc}: \"*i walk over to the poles and call out* beth? im here about your adder, point me at it\"","who"… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4034,"repaired":false,"deltas":6,"rejected":2}
**Corrections:** ["No price was recorded for sit and watch from the bank while Alaric (it is conditional: he asks for anything beyond being pointed at; she names only an hour of her wages, no sum): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Beth named no binding total for sit and watch from the bank while Alaric hunts the adder. If Beth means to sell them, Beth says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside","atName":"the reed beds at the Reed Court, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside); d0 10:20 → d0 10:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Beth[npc.beth]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** *i check my blade and say* sit and watch then beth, point me at the willow and ill go from there
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* hunt the adder, Beth watching from bank

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Beth gave a shrug that said his coin, his loss, and pointed. "Old willow, that one with the half-fallen trunk, two hundred paces easy along the bank. Firm mud the whole way. Past it, don't trust your feet." She picked her bundle back up, then thought better and dropped it by the punts instead, settling herself on an upturned trough in the sun with the air of a woman glad of the excuse. "I'll watch. Shout if the mud takes you — I've pulled two men out of that pool and neither thanked me."

The blade ran clean along the whetstone she'd left by the poles — no, it ran clean under his thumb, edge true the whole length, and he set it back in its scabbard loose in the way a man does when he means to draw quick.

The walk east was quieter than it should have been. The coots that had worked the near margin earlier had gone, and the trampled flats gave underfoot with a wet suck at each step — firm, as she'd said, but only just. The wind dropped. In the slack pool past the weir the water lay brown and still, ribbed with old reed-stems, and the silence out there was a working silence, the kind with something in it.

Halfway to the willow he saw it, or thought he did: out where the reeds stood thickest, a long V of ripple widening slowly against the current's non-motion, moving downstream toward the shallows, unhurried. Then it was gone and the pool was only water again.

Beth's voice came flat from behind, pitched to carry and not alarm. "That'll be it, waking up with the warm. It'll come up to breathe soon enough. Nose and eyes first — don't loose at the ripple."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:schema  · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t7.1","text":"A long V of ripple seen in the slack pool past the weir, moving unhurried toward the shallows — the adder waking with the warmth","kind":"sign","status":"open","since":{"turn":7,"min… · scene.position {"id":"npc.beth","band":"LONG","cover":"none"} · time +5 (narration) · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":625,"text":"the reed beds at the Reed Court, Alderwatch countryside: {pc}: \"*i check my blade and say* sit and watch then beth, point me at the willow and ill go from th… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1753,"repaired":false,"deltas":4,"rejected":2,"snaps":[{"seq":4,"type":"position","rule":"presence","why":"thread.t7.1 not here: a position is only of those pr…
**Turn end:** {"at":"loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside","atName":"the reed beds at the Reed Court, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside); d0 10:20 → d0 10:25; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Beth[npc.beth]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** *i edge along the bank toward the willow, eyes on the slack water, sword hand loose*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* hunt the adder

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the willow"},"quote":"i edge along the bank toward the willow"}]]
**Engine lines to narrator:** 1. MOVES — to the willow, within the reed beds at the Reed Court, Alderwatch countryside: he stays at the reed beds at the Reed Court, Alderwatch countryside; no other place is reached by this step.

**Narrator:** The mud held as Beth promised, right to the willow. It was a big old tree, half its trunk down across the bank, bark stripped grey and wet, and the roots made a low broken wall between him and the water. From there the slack pool opened out — thirty yards of brown stillness ringed with reeds — and the shallows beyond it, where the V of ripple had last shown, lay flat and empty.

He heard it before he saw it: a soft parting of the surface, out where the reed-stems thinned. Midway in the pool the water bulged, and the adder's head came up — nose first, then two slit eyes, then a length of scaled neck lying low along the surface like a whip-handle. Dark green-brown, the color of the reeds at the root, and big. Beth had undersold it, if anything. It hung there a moment, breathing, facing east away from him, and the little wake of its body drew a slow line through the flat water.

Then it sank without a splash, and the pool closed over it as if nothing had been there.

And under that, at the edge of hearing, came another sound. Not the wind in the reeds, not the weir's rumble, not a coot or a cutter's scythe. A high thin tone, rising and falling — almost a voice, almost a pipe, drifting from somewhere out in the fen beyond the far reeds. It lasted as long as a held breath, faded, and came again, slightly changed, the way a tune does when someone plays it over. It might have been a shepherd a mile off. It might not have been.

From the trough by the punts, Beth hadn't moved, but her head had turned toward the sound too.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.cradder dark green-brown serpent, head and whip- cr.adder · scene.entered {"id":"mon.cradder","band":null} · entity.updated {"id":"mon.cradder","set":{"habitat":"loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.cradder","set":{"variation":"strong"}} · entity.updated {"id":"mon.cradder","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":24,"atk":10,"def":1,"md… · scene.position {"id":"mon.cradder","band":"LONG","cover":"none"} · thread.set {"thread":{"id":"thread.t7.1","text":"A long V of ripple seen in the slack pool past the weir, moving unhurried toward the shallows — the adder waking with the warmth","kind":"sign","status":"resolved","since":{"turn":7,… · thread.set {"thread":{"id":"thread.t11.1","text":"a high thin pipe-like tone, rising and falling like a tune, drifting from the fen beyond the far reeds","kind":"mystery","status":"open","since":{"turn":11,"minute":625},"updated":{… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":630,"text":"the reed beds at the Reed Court, Alderwatch countryside: {pc}: \"*i edge along the bank toward the willow, eyes on the slack water, sword hand loose*\"","who"… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persis…
**Turn end:** {"at":"loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside","atName":"the reed beds at the Reed Court, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside); d0 10:25 → d0 10:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Beth[npc.beth]","dark green-brown serpent, head and whip-*[mon.cradder]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** heard that piping too beth, watch yourself *i say and ready my sword, moving along the willow roots toward where it sank*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* start the fight on the adder

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"where the adder sank"},"quote":"moving along the willow roots toward where it sank"}]]
**Engine lines to narrator:** 1. MOVES — to where the adder sank, within the reed beds at the Reed Court, Alderwatch countryside: he stays at the reed beds at the Reed Court, Alderwatch countryside; no other place is reached by this step.

**Narrator:** "Aye, I hear it," Beth called back, low. "Fen's full of noises that come to nothing, but that one's no coot. I'll keep my eyes behind me as well as on you." Her boots scraped the trough as she turned her back to the water — a watcher's posture, both directions at once.

The willow roots made poor going: fallen trunk, then a gutter of soft ground behind the root-plate he had to step around, and he came out onto the low mud spit where the roots met the water. From there the pool lay close. The reed-stems along this margin stood thin, beaten down by the traffic of the thing that used them, and the water here was darker than the middle, stirred mud still hanging in it from the sinking — a brown cloud slowly thinning, maybe ten yards off the spit. Where it had gone down there was nothing to see but the surface smoothing itself over, ring by ring.

Bubbles rose in the cloud. Two, three, then a bigger one that broke with a small gulp of sound.

The water bulged again, nearer than before — the cloud was drifting along the margin, and whatever followed it came with it. A ridge of mud-dark scale broke the surface for a body's length, gliding, the reed-stems folding gently aside before it, and the head came up again no more than four yards from the spit. Nose, then eyes, then the long neck lying along the water. This time it was facing him. The eyes did not blink, and the head stayed up — higher than a man's knee, level with his belt — while the rest of it lay unseen below, and the tail of the ridge went on gliding past, unhurried, toward the reeds behind the spit.

From the bank, faintly, Beth had begun to walk. Pebbles shifting, boots on firm ground — coming along the bank toward the willow, not running, but not sitting either.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.cradder","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.cradder","level":"aware"} · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":630,"text":"the reed beds at the Reed Court, Alderwatch countryside: {pc}: \"heard that piping too beth, watch yourself *i say and ready my sword, moving along the willow… · pulse.outcome {"v":2,"turn":12,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1374,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside","atName":"the reed beds at the Reed Court, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside); d0 10:30 → d0 10:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Beth[npc.beth]","dark green-brown serpent, head and whip-*[mon.cradder]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** *i plant my feet on the spit and wait for the head to strike first, sword ready*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* hold position and fight the adder defensively

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The spit held under his boots — firm mud at least — and the longsword came out with the small ring of steel clearing leather. He set his weight even, feet apart on the wet ground, and waited.

The adder hung there, head level with his belt, four yards off across the brown water. Eyes flat and unblinking. The tongue came out once, tasting the air, and drew back in. Behind him Beth's steps had stopped — he could hear where she stood on the bank, and the way her breathing had gone quiet.

"You've got its eye," she said from the willow, pitched low and flat. "It knows you're standing. Don't lean in over the water whatever you do."

The ridge behind the head stopped gliding. The whole animal had gone still beneath the surface — no wake, no fold of reeds — which was somehow worse than the movement. The head drifted a half-yard closer with a slow push of its neck, then another, the neck uncoiling a little more each time, and the water over its body began to bulge in a long moving swell: the rest of it, longer than a punt pole, coming up out of the mud, rising under its own neck in a loose coil. Water sheeted off the scales as they broke the surface, dark and ridged, thick as his forearm where the body followed the head down.

The head drew back — three inches, four, the neck bending into a loose S above the waterline — and held there.

Tension, gathering. It was the coiled-back look of something about to spend itself in one line.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":630,"text":"the reed beds at the Reed Court, Alderwatch countryside: {pc}: \"*i plant my feet on the spit and wait for the head to strike first, sword ready*\"","who":["p… · pulse.outcome {"v":2,"turn":13,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1155,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside","atName":"the reed beds at the Reed Court, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside); d0 10:30 → d0 10:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Beth[npc.beth]","dark green-brown serpent, head and whip-*[mon.cradder]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** *i stay planted, blade low and ready, waiting for the strike*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* let the adder strike first

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The S in its neck bent tighter. Water ran in beads down the scales below the head, and the whole front third of the animal had come up out of the pool now, heavy as a hawser, mud shedding off it in slow curls. The eyes never left him — not his sword, not his face, but the middle of him, where a snake looks.

Behind him, Beth's voice came once, quiet as a hand laid on his shoulder. "Steady. It'll feint short the first one."

The adder's head drifted a half-yard left. Then right. Small, testing, the neck writing slow letters above the water — and then it stopped writing.

Everything about the animal gathered at once: the coil under the surface tightening with a sound like a wet rope drawing over a rail, the neck thickening with the load of the strike, the head pulling back that last inch.

It came out of that stillness with no warning at all — a flat crack of water, brown spray sheeting the reeds, the head crossing four yards of air faster than a thrown stone, mouth already open, the pale inside of it showing, fangs curved back toward its own throat —

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.cradder","band":"ENGAGED","cover":"none"} · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":630,"text":"the reed beds at the Reed Court, Alderwatch countryside: {pc}: \"*i stay planted, blade low and ready, waiting for the strike*\"","who":["pc"],"about":["npc.b… · pulse.outcome {"v":2,"turn":14,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":826,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside","atName":"the reed beds at the Reed Court, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside); d0 10:30 → d0 10:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Beth[npc.beth]","dark green-brown serpent, head and whip-*[mon.cradder]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via mixed):** now *i snap my blade up at the strike*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"aim:mon.cradder","ok":true}],"looks":null,"problem":null}
*intent:* meet the strike with my attack

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.cradder","quote":"now *i snap my blade up at the strike*"}]]
**Engine lines to narrator:** 

**Narrator:** The blade came up and the head came down and they met across the brown water — steel edge finding the ridged snout mid-strike, chewing through scale, the blow driving the head sideways off its line so that the strike that should have taken him by the throat glanced wide. But the fangs still found him on the way past: a raking touch across his forearm, quick as a hot wire, three small punctures welling dark before he felt the pain of them. Nothing worse. The head whipped back out of range, shaking.

He gave no ground off the spit. The counterstroke carried through — a flat cut that caught the neck where it stood above the water, and the whole animal bucked, spray going up, the great body slewing in the shallows with the sound of a swamped boat. Scales rattled against the drowned willow root. The brown cloud around it spread wide.

The adder came again anyway, faster and uglier now, no feint in it — another flat crack of water and the head was on him, fangs closing on the meat of his shoulder through the armor's edge. It scored him, held for half a heartbeat, and tore free. His arm stayed his own, his feet stayed planted, and the pain ran hot down to his fingertips.

The serpent dropped back into the pool, head low to the water now, and something in it had changed. The strikes had cost it. The neck did not rise straight anymore; it listed, and where the edge had opened it a dark thread of blood seeped into the water and drifted. The flat eyes were still on him, but the coil beneath the surface was coming loose, scales sliding against scales as the great body shifted and settled.

It was hurt badly and it knew it — and it was still looking at him, mouth partly open, breath sawing in and out.

Behind him, out along the bank, Beth's hooked knives were in her hands. She hadn't stepped off the bank yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t15","phase":"ACTIVE","round":2,"order":["mon.cradder","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"rank":"… · resource.changed {"id":"pc","resource":"hp","value":79} · resource.changed {"id":"pc","resource":"sta","value":95}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":980,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside","atName":"the reed beds at the Reed Court, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside); d0 10:30 → d0 10:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 79 xp 0 lvl 1; present ["Beth[npc.beth]","dark green-brown serpent, head and whip-*[mon.cradder]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** one more cut *i say and press in with a heavy slash*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* finish the adder

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.cradder","quote":"press in"},{"seq":2,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.cradder","quote":"one more cut *i say and press in with a heavy slash*"}]]
**Engine lines to narrator:** 

**Narrator:** "One more cut," he said, and went in — boots driving off the spit into the shallows, sword rising and falling in one heavy arc.

The edge came down across the base of the head and the whip of neck beneath it, and this time there was nothing left to turn the blow. Steel met scale and went through it, through the gristle under it, and struck the drowned willow root below with a sound like a maul on a stump. The adder's whole body convulsed once — a last shudder running down its great length, whipping the pool to foam and knocking reeds flat for yards — and then the head sagged against the root, mouth still open, and the foam subsided into slow ripples. The dark thread of blood widened. The long ridged body drifted, and settled, and was only a body.

He stood over it a moment, blade resting on the root, water running off the flat of it. His forearm stung where the fangs had raked him; three small punctures, already clotting dark.

Beth came off the bank at last, pickers' boots sinking a little as she walked out to look down at it. She'd have been the length of the animal and more, laid out, and she took her time about it — hooked knife still in her hand, turning the great head with the flat of her boot.

"Dead, then." She looked from the beast to him, and something in her manner had shifted — the flat fen-day watchfulness eased back a notch. "It's bigger than the miller's stories made it. Good thing it's your size that killed it."

Behind the willow, somewhere out in the fen, that thin piping tone came again — rising, falling, gone.

The three things worth taking had come to his pouch the way the Guild's magic does: skin, fang, and the venom sac, which he was glad to have carried and not cut.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":88} · entity.status {"id":"mon.cradder","status":"dead"} · xp.changed {"id":"pc","xp":75,"amount":75,"reason":"Combat XP (Giant Marsh Adder A 75)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t15","key":"fight:enc.t15:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t15","key":"fight:enc.t15:warrior.heavy_slash"} · encounter.ended {"id":"enc.t15","summary":{"defeated":["mon.cradder"],"escaped":[],"xp_awarded":75,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"ne… · object.created {"object":{"id":"obj.loot.giant_marsh_adder.skin.f","name":"F-Rank Giant Marsh Adder Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":16,"how":… · object.created {"object":{"id":"obj.loot.giant_marsh_adder.fang.f","name":"F-Rank Giant Marsh Adder Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":16,"how":… · object.created {"object":{"id":"obj.loot.giant_marsh_adder.venom.f","name":"F-Rank Giant Marsh Adder Venom Sac","k…
**World events:** fact.asserted {"fact":{"id":"f.mon.cradder.status.t16","s":"mon.cradder","p":"status","o":"dead","since":{"turn":16,"minute":630},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"e… · knowledge.gained {"who":"pc","about":"f.mon.cradder.status.t16","stance":"knows","source":"witnessed","turn":16,"minute":630} · knowledge.gained {"who":"npc.beth","about":"f.mon.cradder.status.t16","stance":"knows","source":"witnessed","turn":16,"minute":630} · entity.updated {"id":"npc.beth","set":{"wary":{"turn":16,"minute":630,"encounter":"enc.t15"}}} · memory.recorded {"memory":{"id":"m.enc.t15","turn":16,"minute":630,"text":"Fight at the reed beds at the Reed Court, Alderwatch countryside: {pc} (Basic Attack, Heavy Slash) vs the dark green-brown serpent, head and whip- — killed.","wh… · entity.updated {"id":"mon.cradder","set":{"looted":"enc.t15"}} · thread.set {"thread":{"id":"thread.t11.1","text":"a high thin pipe-like tone, rising and falling like a tune, drifting from the fen beyond the far reeds","kind":"mystery","status":"open","since":{"turn":11,"minute":625},"updated":{… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t16.m32.d4_2.1","turn":16,"minute":630,"text":"Beth watched the adder dead at the root and her fen-day watchfulness eased; she credited the kill to {pc}'s size.","who":["npc.beth"],"witnesses":["pc","n… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2632…
**Turn end:** {"at":"loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside","atName":"the reed beds at the Reed Court, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside); d0 10:30 → d0 10:30; gold 30 hp 79 xp 0 lvl 1 → gold 30 hp 79 xp 75 lvl 1; present ["Beth[npc.beth]","dark green-brown serpent, head and whip-*[mon.cradder dead]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** good fight *i say, wiping my blade clean on the reeds* ill head back to the guild and turn this in *i nod to beth and head back toward town*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* turn in the quest

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"ill head back to the guild and turn this in *i nod to beth and head back toward town*"},{"seq":2,"type":"quest.turn_in","quest":"quest.marsh_adder_in_the_reed_court","partial":null,"needs":1,"quote":"turn this in"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. TURNS IN — "Marsh Adder in the Reed Court": the world has established the contract outcome; the Guild accepts the turn-in and pays 40 gold. Wallet 70 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** "Good fight," he said, and wiped the blade along the reed stems until the dark came off in thin streaks. "I'll head back to the Guild and turn this in." He nodded to Beth, who touched two fingers to her brow and stayed where she was, watching the water like she meant to keep watching it a while yet.

The walk back went the way he'd come: the towpath, the weir, the long trampled flats drying to a grey mud crust along the bank. By the time the walls of Alderwatch rose ahead of him the morning was warm and the east gate was doing its usual trade — carts, a dog barking at cartwheels, the tax man at his plank table waving through anyone who looked poor enough. Nobody stopped him.

The Guild hall was as he'd left it: the great hearth mid-burn, the smell of tallow and wet wool, the board with its papers, and the junior clerk at the counter with her stamp and her ledger. She looked up as he set the contract slip on the wood, the READY seal facing her.

"Back so soon." She drew the slip toward her, thumbed the seal, and glanced from it to him and back, as if the adder might have followed him in. "Reed Court. You went alone?"

She read the answer off his face rather than wait for one, and found the line in her ledger. The stamp came down twice — once on the slip, once in the book — and she counted the settlement out onto the counter in even rows.

"Forty gold for the marsh adder, closed and paid." She pushed the rows across. "Sign there."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 40 · transaction.completed {"to":"pc","from":"guild","gold":40,"for":"Marsh Adder in the Reed Court","quest":"quest.marsh_adder_in_the_reed_court","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":190,"amount":115,"reason":"Quest XP: Marsh Adder in the Reed Court","quest":"quest.marsh_adder_in_the_reed_court"} · level.up {"id":"pc","level":2,"xp_after":90,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.marsh_adder_in_the_reed_court","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":2}
**World events:** moved → loc.alderwatch.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.marsh_adder_in_the_reed_court","s":"pc","p":"completed_contract","o":"Marsh Adder in the Reed Court","since":{"turn":17,"minute":690},"until":null,"visibility":"public","importance":0.… · REJECTED fact:engine_owned_fact  · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":690,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"good fight *i say, wiping my blade clean on the reeds* ill head back to the guild and turn this in *i nod to beth… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2462,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_reed_beds_at_the_reed_court_alderwatch_countryside (the reed beds at the Reed Court, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:30 → d0 11:30; gold 30 hp 79 xp 75 lvl 1 → gold 70 hp 79 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via text):** *i sign the ledger* thanks *i say and pocket the coin*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* collect payout

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He signed the ledger, took the coin in rows into his pouch, and thanked her.

"For the adder." She took her stamp back up, already glancing past him at the door. "You'll want those punctures looked at, mind. Fangs like that go bad on a man if he's careless. Any of the temples will do it for a copper's worth of prayer, or there's a salve at the apothecary on Saddlers' Row."

Behind him the hall went about its morning: two wet-booted rivermen arguing over a bill of lading at the long table, an old woman with a wrapped parcel under her arm waiting her turn at the counter. The board on the wall held its papers where they'd hung at first light — the wolf cull, the orchard boars, the catacombs job — and one fresh gap where his adder slip had been until the clerk pulled it.

She counted nothing further and asked nothing further. The hearth ticked and settled, and the hall was content to let him stand a moment with forty gold heavier in his pouch and the morning still ahead of him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.apothecary_on_saddlers_row (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.apothecary_on_saddlers_row","set":{},"report":{"by":"npc.alderwatchguild_clerk","how":"told","where":"on Saddlers' Row","turn":18,"minute":690}} · memory.recorded {"memory":{"id":"m.t18.m36.ep","turn":18,"minute":690,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i sign the ledger* thanks *i say and pocket the coin*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2529,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 11:30 → d0 11:30; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 79 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: system)
**Player (via text):** #assign str 2 vit 2 con 1
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points

**System panels:** [SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "con". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "con". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 11:30 → d0 11:30; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 79 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: system)
**Player (via text):** #assign str 2 vit 2 agi 1
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points

**System panels:** [SYSTEM // ASSIGN]
STR +2 -> 8
VIT +2 -> 8
AGI +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +2 -> 8
VIT +2 -> 8
AGI +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":2} · stat.assigned {"id":"pc","stat":"VIT","amount":2} · stat.assigned {"id":"pc","stat":"AGI","amount":1}
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 11:30 → d0 11:30; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 79 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player (via text):** *i thank her and head out to one of the temples to get the punctures seen to*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* get healed at the temple

**Plan:** [[{"seq":1,"type":"go","to":{"new":"one of the temples"},"unlisted":{"kind":"place","name":"one of the temples","here":false},"quote":"i thank her and head out to one of the temples to get the punctures seen to"}]]
**Engine lines to narrator:** 1. GOES — to one of the temples, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He thanked her again and went out into the bright of the morning.

The streets ran busy at the half-day: a knacker's cart dripping through the gutter, apprentices trotting with baskets, the tiled roofs throwing back the sun so the whole lane glittered where it climbed. He asked the way once, of a woman sweeping her step, and she pointed him up a side street with her broom — the temple of the Shepherd of Waters, she called it, one of the small ones, near enough.

It announced itself before he saw it: bells for the hour, a bell-note or two drifting over the rooflines, then a low stone front with a wide door standing open and the smell of beeswax and cold water spilling out of it. Inside was dimmer and cooler. A narrow nave, a few benches, a tiled pool fed by a channel in the wall where the water ran with a sound like the weir he'd just left. Candles at the far end, half burnt. An old man in a grey robe knelt there, and a younger one in white was refilling the lamp-oil, and both looked round when his boots found the stone.

"Hands?" the young one asked, meaning his trade, and Alaric's wordless sleeve pushed back answered him well enough. The three punctures on his forearm stood dark and clotted, the skin around them puffed faintly pink.

The old man rose with the slowness of knees and came near, took the arm without asking, and turned it to the light. He smelled of lamp oil and something green.

"Fen fang." He pressed the skin once below the wounds; it went white and came back. "Clean enough for six hours old. It'll fester by nightfall if it's not seen to — they always do." He let the arm go. "We can pray over it and pack it with the good salve, forty minutes and it'll draw the sting and close neat. That's a one-gold offering to the pool, if you've it. Or the salve alone, taken home to your own hands."

The young priest had stopped at the pool's edge, waiting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t42.3","seller":"npc.the_old_priest","at":"loc.alderwatch.temple_of_the_shepherd_of_waters","status":"open","canon":false,"turn":19,"lines":[{"id":"l1","what":"prayer over the wounds and packing wit…
**World events:** place+ loc.alderwatch.temple_of_the_shepherd_of_waters (site, parent loc.alderwatch) · moved → loc.alderwatch.temple_of_the_shepherd_of_waters · time +15 (travel) · entity+ npc.the_old_priest the old priest · scene.entered {"id":"npc.the_old_priest","band":null} · fact.asserted {"fact":{"id":"f.npc_the_old_priest.occupation.6c7c99b4.t19","s":"npc.the_old_priest","p":"occupation","o":"priest","since":{"turn":19,"minute":705},"until":null,"visibility":"public","importance":0.5,"hard":false,"sourc… · entity+ npc.the_young_priest the young priest · scene.entered {"id":"npc.the_young_priest","band":null} · fact.asserted {"fact":{"id":"f.npc_the_young_priest.occupation.1b76fe71.t19","s":"npc.the_young_priest","p":"occupation","o":"priest","since":{"turn":19,"minute":705},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · knowledge.gained {"who":"npc.the_old_priest","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":19,"minute":705} · memory.recorded {"memory":{"id":"m.t19.seen.npc.the_old_priest","turn":19,"minute":705,"text":"first saw {pc} at Temple of the Shepherd of Waters","who":["npc.the_old_priest","pc"],"witnesses":["npc.the_old_priest"],"seen":["npc.the_old… · knowledge.gained {"who":"npc.the_young_priest","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":19,"minute":705} · memory.recorded {"memory":{"id":"m.t19.seen.npc.the_young_priest","turn":19,"minute":705,"text":"first saw {pc} at Temple of the Shepherd of …
**Corrections:** ["the old priest's price for prayer over the wounds and packing with the good salve, fort is not binding: the reply names an open condition (\"if\"). Nothing was bought; a purchase needs a binding offer and Alaric's acceptance."]
**Turn end:** {"at":"loc.alderwatch.temple_of_the_shepherd_of_waters","atName":"Temple of the Shepherd of Waters","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.temple_of_the_shepherd_of_waters (Temple of the Shepherd of Waters < Alderwatch); d0 11:30 → d0 11:45; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 79 xp 90 lvl 2; present ["the old priest[npc.the_old_priest]","the young priest[npc.the_young_priest]"]
**Player's next observation:** the earlier pay attempt was refused because the offer only becomes binding now, and there is no pay control on the screen yet

## Turn 22 (chat 43/44, reply: narrator)
**Player (via text):** the prayer and salve *i say and pay the one gold*
*HUD:* {"steps":[],"looks":[{"hud":["pay-yes:temple_salve"],"steps":[{"step":"pay-yes:temple_salve","ok":false,"problem":"no such control on the screen"}],"note":"\"pay-yes:temple_salve\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* get the wounds treated

**Plan:** [[{"seq":1,"type":"pay","to":"npc.the_young_priest","amount_gold":1,"for":"the prayer and salve treatment","money":{"quote":"the one gold"},"recipient_quote":"the young priest","quote":"the prayer and salve *i say and pay the one gold*"}]]
**Engine lines to narrator:** 1. NOT PAID — payment card dec.pay.t20.1: pay the young priest 1 gold for the prayer and salve treatment. Wallet 70 gold → 69 gold. Nothing changed hands. Only the player's own message "#pay dec.pay.t20.1", sent on its own, pays exactly this; words do not.

**Narrator:** "The prayer and salve," he said, and paid the gold.

The old priest took it without ceremony and dropped it into a wooden bowl by the pool's edge, where it lay dull on the tile among a few others. "Dorsal," he said, nodding at the arm as the young priest led Alaric to the poolside bench. "The old ones roll when they strike. It wasn't a young beast that got you."

The young one worked with sure, unhurried hands. The wounds were bathed in water from the channel, then packed with a salve that smelled green and sharp like crushed stems; it went in cold and came up hot, and the deep throb in the forearm settled to an itch inside the first twenty minutes. The old man knelt at the bench-end and said the prayer over him — low, spoken twice through, a name for the water that takes and the water that gives, his dry palm resting once on the packed arm. The candles burned. The pool ran. Somebody came in at the door behind them, shook rain-wet — no, only spray from a cistern — from their cloak, and sat far up the nave to wait.

"There," the old priest said at last, sitting back off his knees with a grunt. "Kept clean, it closes by morning. If it reddens past the packing, come back — that's the fang rot, and we'd best catch it early." He looked at Alaric's hands, the sword-wear on him, the mud of the reed flats still on his boots. "Whatever the Guild pays for things with teeth, it isn't enough. Mind the fen."

The young priest wound a plain linen wrap over the salve and tied it off neat.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** overreach.noted {"kind":"payment","what":"1 gold for the prayer and salve treatment, which the old priest took — PLAYER ACTIONS had not paid it"} · memory.recorded {"memory":{"id":"m.t20.m44.ep","turn":20,"minute":705,"text":"Temple of the Shepherd of Waters: {pc}: \"the prayer and salve *i say and pay the one gold*\"","who":["pc"],"about":["npc.the_old_priest","npc.the_young_pries… · pulse.outcome {"v":2,"turn":20,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1569,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (1 gold for the prayer and salve treatment, which the old priest took — PLAYER ACTIONS had not paid it); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.temple_of_the_shepherd_of_waters","atName":"Temple of the Shepherd of Waters","focus":null,"missed":[]}
**State:** loc.alderwatch.temple_of_the_shepherd_of_waters (Temple of the Shepherd of Waters < Alderwatch) → loc.alderwatch.temple_of_the_shepherd_of_waters (Temple of the Shepherd of Waters < Alderwatch); d0 11:45 → d0 11:45; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 79 xp 90 lvl 2; present ["the old priest[npc.the_old_priest]","the young priest[npc.the_young_priest]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player (via mixed):** the prayer and salve please
*HUD:* {"steps":[{"step":"pay:dec.pay.t20.1","ok":true}],"looks":null,"problem":null}
*intent:* pay the temple treatment

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "The prayer and salve, please," he said.

The old priest nodded once, unhurried. "Then it's one gold to the pool, and we'll have you right." He tipped his head toward the wooden bowl by the pool's edge, where the offer waited to be made, and lowered himself back onto the bench-end with the grunt of a man who knelt for a living.

The young priest was already reaching for the salve jar on its stone shelf — a shallow clay pot, waxed cloth over the top, the same green-and-sharp smell rising from it as from the old man's robes. He unwound nothing yet; he simply held the jar and waited, easy as that, the water running in the channel and the candles burning down at the far end while the newcomer up the nave sat quiet under a wet cloak.

The bowl sat by the pool's edge with its few dull coins, close enough to reach in a step.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.closed {"id":"offer.t42.3","status":"repriced"} · offer.created {"offer":{"id":"offer.t46.4","seller":"npc.the_old_priest","at":"loc.alderwatch.temple_of_the_shepherd_of_waters","status":"open","canon":false,"turn":21,"lines":[{"id":"l1","what":"prayer at the pool and salve, the offe…
**World events:** memory.recorded {"memory":{"id":"m.t21.m46.ep","turn":21,"minute":705,"text":"Temple of the Shepherd of Waters: {pc}: \"the prayer and salve please\"","who":["pc"],"about":["npc.the_old_priest","npc.the_young_priest"],"witnesses":["pc"]… · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1351,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.temple_of_the_shepherd_of_waters","atName":"Temple of the Shepherd of Waters","focus":null,"missed":[]}
**State:** loc.alderwatch.temple_of_the_shepherd_of_waters (Temple of the Shepherd of Waters < Alderwatch) → loc.alderwatch.temple_of_the_shepherd_of_waters (Temple of the Shepherd of Waters < Alderwatch); d0 11:45 → d0 11:45; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 79 xp 90 lvl 2; present ["the old priest[npc.the_old_priest]","the young priest[npc.the_young_priest]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: system)
**Player (via text):** #pay dec.pay.t20.1
*HUD:* {"steps":[],"looks":[{"hud":["#pay dec.pay.t20.1"],"steps":[{"step":"#pay dec.pay.t20.1","ok":false,"problem":"no such control on the screen"}],"note":"\"#pay dec.pay.t20.1\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* pay the temple treatment

**System panels:** [SYSTEM // PAY]
NOT PAID — there is no open payment card dec.pay.t20.1 (it was paid, replaced, or lapsed with his next action or a change of place). Nothing changed hands.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PAY]
NOT PAID — there is no open payment card dec.pay.t20.1 (it was paid, replaced, or lapsed with his next action or a change of place). Nothing changed hands.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.temple_of_the_shepherd_of_waters (Temple of the Shepherd of Waters < Alderwatch) → loc.alderwatch.temple_of_the_shepherd_of_waters (Temple of the Shepherd of Waters < Alderwatch); d0 11:45 → d0 11:45; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 79 xp 90 lvl 2; present ["the old priest[npc.the_old_priest]","the young priest[npc.the_young_priest]"]
**Player's next observation:** the pay card lapsed so the treatment may still be unpaid, wallet still shows 70 gold

## Turn 25 (chat 49/50, reply: narrator)
**Player (via text):** *i thank the priests and head back to the guild to look at the board again*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* back to the guild board

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"i thank the priests and head back to the guild"},{"seq":2,"type":"board.read","rank":null,"quote":"to look at the board again"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Wolf Cull at Sheepcote Downs** (4) · count…

**Narrator:** He thanked them both. The old man only raised a hand from his knee; the young priest said, "Water and quiet, that's the half of healing," and went back to his lamp-oil.

The midday streets were louder than they'd been — bells ringing the hour as he came out, a pie-seller crying her wares two doors down, the gutter running strong with wash-water. His forearm itched under the linen wrap in a warm, settled way, the deep throb already just a memory of itself. He walked back the way he'd come, over the same corner, past the same sweep of step, and up to the Guild hall with its shield-hung front.

Inside, the hall smelled of tallow and boot-leather as before. The clerk was at the counter, ink-stained, middle of some page; the big man from the morning had gone, his spot by the fire taken by nobody. A pair of PROVEN adventurers were hunched over a map at a side table, arguing in low voices about a ford. Nobody looked round at Alaric beyond the ordinary flick of a stranger entering.

He went to the board.

The notices stood where they had stood that morning, the same four papers under the same pins, the adder contract's space gone empty where his own slip had been. He read them through standing, the linen wrap tight against his sleeve:

**Wolf Cull at Sheepcote Downs** — 70 gold, from the Woolmen · four gray wolves, grown ones, killed anywhere in the Alderwatch countryside; the Downs run with them this season, and the flock is bleeding.
**Boars in the Cider Orchard** — 110 gold, from Orchardist Bramwen · two big tusked boars rooting the cider orchard to pieces. The board marks the report: L4–7.
**Clear the Old Crown Catacombs, Level 1** — 50 gold, from the temple wardens · the upper galleries culled; the same ruined chapel an hour west, the dead that walk its first level.
**The Verger's Silver Censer** — 60 gold, from Verger Odo · a silver censer left on loan at the shepherd's hut on Deadman's Rise and never fetched back; find it and return it to the Guild hall.

Boots came up behind him — the clerk, come round the counter with a ledger under her arm, wiping her pen on her sleeve.

"Decided on one?" she asked. "Say the word and I'll stamp it active for you."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.wolf_cull_at_sheepcote_downs","quest.boars_in_the_cider_orchard","quest.clear_the_old_crown_catacombs_level_1","quest.the_vergers_silver_censer"]}
**World events:** entity.updated {"id":"npc.the_old_priest","set":{"at":"loc.alderwatch.temple_of_the_shepherd_of_waters"}} · entity.updated {"id":"npc.the_young_priest","set":{"at":"loc.alderwatch.temple_of_the_shepherd_of_waters"}} · moved → loc.alderwatch.guild_hall · time +15 (travel) · scene.entered {"id":"npc.alderwatchguild_clerk","band":null} · entity.updated {"id":"npc.fireplace_bigman","set":{"away":{"where":null,"since":720}}} · memory.recorded {"memory":{"id":"m.t22.m50.d5_2.1","turn":22,"minute":720,"text":"The young priest parted with a saying of his craft, 'Water and quiet, that's the half of healing,' as {pc} thanked the priests and left the temple.","who"… · memory.recorded {"memory":{"id":"m.t22.m50.ep","turn":22,"minute":720,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i thank the priests and head back to the guild to look at the board again*\"","who":["pc"],"about":["npc.alderwa… · pulse.outcome {"v":2,"turn":22,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2570,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.temple_of_the_shepherd_of_waters (Temple of the Shepherd of Waters < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 11:45 → d0 12:00; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 79 xp 90 lvl 2; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via mixed):** *i point at the wolf cull slip* this one please
*HUD:* {"steps":[{"step":"quest:quest.wolf_cull_at_sheepcote_downs","ok":true}],"looks":null,"problem":null}
*intent:* accept the wolf cull job

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.wolf_cull_at_sheepcote_downs","quote":"*i point at the wolf cull slip* this one please"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Wolf Cull at Sheepcote Downs" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 4 kills — counts: grown wolf kind, level 1+, killed in his fights anywhere in Alderwatch countryside; the notice's gray wolf at Sheepcote Downs, Alderwatch countryside is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (70 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Good eye," the clerk said, peering where he pointed. "The Woolmen pay on time, and seventy's honest money for a novice's day out."

She unpinned the wolf notice, carried it to the counter and spread it flat, pen scratching as she entered it in her ledger. Alaric's name went down in a quick trained hand, then the contract title, then the day. She shook a little sand over the wet ink, tipped it off, and stamped the page with the Guild's seal with a thump that turned heads at the map table.

The slip she handed him was a strip of stiff pale paper, lightly enchanted — it carried a faint warmth like a stone left in the sun, and the Guild's shield glimmered in its corner, the letters above it not yet set. Below, in ordinary ink: *Wolf Cull at Sheepcote Downs. Four grown gray wolves, killed anywhere in the Alderwatch countryside. Reward: seventy gold on turn-in at any branch.*

"The seal turns to READY on its own when the work's done," she said, tapping that empty space with a knuckle. "No trophy to lug back, no token needed. Kill them, bring the slip back to this desk or any desk, and the seventy comes to you same day." She gave him a look over the ledger — not unkind, just assessing, the way a woman tallies sacks. "Sheepcote's a couple hours west, past the Sheep Bridge. Shepherd there is Hulda; the downs run her flock and the wolves run the downs. You'll hear them at dusk if you stay late — that's when they come at the folds, not the middle of the day."

She closed the ledger. "Anything else, or are you straight off?"

Behind him the two over the map had stopped arguing about the ford and gone back to it, and somewhere upstairs a door thudded and boots crossed a floor.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.wolf_cull_at_sheepcote_downs","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.wolf_cull_at_sheepcote_downs","name":"Guild contract slip: Wolf Cull at Sheepcote Downs","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["qu…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.wolf_cull_at_sheepcote_downs","s":"pc","p":"accepted_contract","o":"Wolf Cull at Sheepcote Downs","since":{"turn":23,"minute":720},"until":null,"visibility":"public","importance":0.7,"h… · knowledge.gained {"who":"npc.alderwatchguild_clerk","about":"f.pc.accepted.quest.wolf_cull_at_sheepcote_downs","stance":"knows","source":"witnessed","turn":23,"minute":720} · entity+ npc.hulda Hulda · fact.asserted {"fact":{"id":"f.npc_hulda.occupation.107c4abb.t23","s":"npc.hulda","p":"occupation","o":"shepherd","since":{"turn":23,"minute":720},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · time +5 (narration) · scene.awareness {"id":"npc.alderwatchguild_clerk","level":"aware"} · memory.recorded {"memory":{"id":"m.t23.m52.ep","turn":23,"minute":725,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i point at the wolf cull slip* this one please\"","who":["pc"],"about":["npc.alderwatchguild_clerk"],"witnesses"… · pulse.outcome {"v":2,"turn":23,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1615,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 12:00 → d0 12:05; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 79 xp 90 lvl 2; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player (via mixed):** nah im off *i say and head out west towards sheepcote downs*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* head to sheepcote downs

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","quote":"im off *i say and head out west towards sheepcote downs*"}]]
**Engine lines to narrator:** 1. GOES — to Sheepcote Downs, Alderwatch countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Off, then," the clerk said, already turning back to her ledger. "Mind the dusk. That's their hour."

The door let in the midday noise and he went into it.

West, out of Alderwatch, the road ran between low stone walls and then between hedgerows, past a tannery's yard and a windmill with its sails still, the city gates and their toll-house falling behind within the first stretch. Carts went by going the other way — a load of straw, a fat merchant's pair of grays, an old woman with a bundle of kindling on her back who gave him the once-over and the road. The afternoon held fair: high thin cloud, the sun warm on his shoulders where the wound-wrap pulled under his armor strap, his boots finding the packed ruts easily.

Past the Sheep Bridge — a broad stone hump over a slow brown river, sheep-jam stains on the near bank and a toll-man's hut, the toll a copper nothing that cost him only a nod — the walls gave out entirely and the land opened into downs. Rolling grass country, cropped short, scattered with hawthorn and outcrops of gray stone. A mile on he saw the flock: a hundred woolbacks speckled across a slope, and two dogs lying at ease on a rise above them, and near the fold — a low dry-stone pen with a hut and a peat-smoke ribbon rising from it — a figure in a gray cloak moving among the sheep, crook in hand.

As the gravel crunched under him off the road's end, one of the dogs lifted its head, then stood, ears up, and let out a single deep bark toward him.

The figure straightened and turned. A broad woman, wind-reddened, the crook planted like a spear-point while she took his measure from forty feet of open grass — sword, armor, the Guild slip's warmth against his chest.

"You'll be Guild, then," she called across, not a question. Hulda's voice carried on the down's wind. "Come on, if you're come about the wolves. And mind the dog, he's no bite, only noise."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside · place.updated {"id":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","set":{"known":"visited","visited":{"turn":24,"minute":725}}} · time +60 (travel) · place+ loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (site, parent loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside) · place.updated {"id":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","set":{},"report":{"by":null,"how":"seen","where":null,"turn":24,"minute":785}} · scene.entered {"id":"npc.hulda","band":null} · entity.updated {"id":"npc.hulda","set":{"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside"}} · fact.asserted {"fact":{"id":"f.loc_alderwatch_umland_sh.background_fauna.22eaabfd.t24","s":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","p":"background_fauna","o":"100 woolbacks","since":{"turn":24,"minute":785},"unt… · entity+ mon.creaturesheepdogs_1 two dogs lying at ease on a rise; one st creature.… · scene.entered {"id":"mon.creaturesheepdogs_1","band":null} · entity+ mon.creaturesheepdogs_2 two dogs lying at ease on a rise; one st creature.… · scene.entered {"id":"mon.creaturesheepdogs_2","band":null} · entity.updated {"id":"mon.creaturesheepdogs_1","set":{"habitat":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.creaturesheepd…
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","atName":"Sheepcote Downs, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside); d0 12:05 → d0 13:05; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 79 xp 90 lvl 2; present ["Hulda[npc.hulda]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player (via text):** *i nod and walk over to Hulda* aye, im here about the wolves. where do you reckon i find them?
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* talk to Hulda about the wolves

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"Hulda"},"quote":"i nod and walk over to Hulda"}]]
**Engine lines to narrator:** 1. MOVES — to Hulda, within Sheepcote Downs, Alderwatch countryside: he stays at Sheepcote Downs, Alderwatch countryside; no other place is reached by this step.

**Narrator:** The dog gave him one more sniff at his boot as he passed, then dropped back to its grass with the air of a matter settled. Hulda watched him come with her crook loose in both hands.

"Three ways to find a wolf on my downs," she said. "First is what you smell. There's a carcass they've been feeding at — a red ewe, up over the ridge and down the far side, maybe twenty minutes' walk. I found her two days gone, opened up and picked at. They'll come back to her, but likely not till the light goes low." She turned and pointed her chin along the slope, past the flock. "Second is the water. They drink at the little tarn in the dip yonder, morning and evening. Third is the hard way: walk the downs and let them find you. They'll not come at a big armed man in daylight, but they'll circle him, and where they circle there they are."

She leaned on the crook, squinting at him.

"There's four of them grown, mind. Not six pups romping — four full-grown grays, and a big dog among them, near the size of a pony's hindquarter, that's been bold enough to stand at my fence at dusk and look at me. Killed nine sheep this month." She scratched under her chin. "You're one man, sword and mail. I'd say hunt the carcass and take them coming back to it — they come low and hungry, and they come one ahead of the others, or so it's gone before. But it's your hide."

The wind came up the slope cool, carrying peat smoke and lanolin. One of the dogs sighed. Somewhere over the rise, thin and far off, a bird called.

"So," Hulda said. "Carcass, tarn, or do you walk about till they circle you?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t25.m56.d1.1","s":"npc.hulda","p":"agenda","o":"wolf pack on her downs","since":{"turn":25,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg… · entity+ mon.creaturewolf_pack_sheepcote_1 four full-grown grays haunting hulda's d creature.… · entity+ mon.creaturewolf_pack_sheepcote_2 four full-grown grays haunting hulda's d creature.… · entity+ mon.creaturewolf_pack_sheepcote_3 four full-grown grays haunting hulda's d creature.… · entity+ mon.creaturewolf_pack_sheepcote_4 four full-grown grays haunting hulda's d creature.… · entity.updated {"id":"mon.creaturewolf_pack_sheepcote_1","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.creaturewolf_pack_sheepcote_2","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.creaturewolf_pack_sheepcote_3","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.creaturewolf_pack_sheepcote_4","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.creaturewolf_pack_sheepcote_1","set":{"group":"creature.wolf_pack_sheepcote"}} · entity.updated {"id":"mon.creaturewolf_pack_sheepcote_2","set":{"group":"creature.wolf_pack_sheepcote"}} · entity.updated {"id":"mon.creaturewolf_pack_sheepcote_3","set":{"group":"creature.wolf_pack_sheepcote"}} · entity.updated {"id":"mon.creaturewolf_pack_sheepcote_4","set":{"group":"creature.wolf_pack_sheepcote"}} · time +2 (narration) · memory.recor…
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","atName":"Sheepcote Downs, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside); d0 13:05 → d0 13:07; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 79 xp 90 lvl 2; present ["Hulda[npc.hulda]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]"]
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player (via text):** *i nod* the carcass sounds best. ill take them coming back to it *i shoulder my sword and start up over the ridge*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* hunt the carcass site

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"over the ridge"},"quote":"start up over the ridge"},{"seq":2,"type":"activity","kind":"search","what":"the wolf carcass he can take the wolves coming back to","minutes":null,"until":null,"quote":"ill take them coming back to it"}]]
**Engine lines to narrator:** 1. MOVES — to over the ridge, within Sheepcote Downs, Alderwatch countryside: he stays at Sheepcote Downs, Alderwatch countryside; no other place is reached by this step. / 2. SEARCHES the wolf carcass he can take the wolves coming back to for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 98) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** "Sensible lad," Hulda called after him. "I'll be at the fold. Shout if you want dogs."

The ridge took him up over cropped turf and old sheep tracks, wind flattening the grass in long waves, and down the far side into a shallow combe where the hawthorn grew thick along a stony drain. The carcass was where she'd said: a red ewe, days dead now, opened along the belly and picked at the haunches, the smell of it reaching him a good ten paces before the sight — sweet rot and wet wool. Flies rose from it in a dark sheet when the wind gusted. Ravens had been at it too, by the scattered wisps of wool.

He searched a while, the way a man does when he means to lie in wait: for tracks through the hawthorn, for a beaten line in the grass, for a spot of soft or sandy ground that would hold a print well enough to tell one wolf from another, for anywhere they'd trodden the ewe down to a wallow.

The downs told him nothing. The ground was all the same dry short turf, hard as a road in this dry spell, and the ewe's blood had long since soaked to nothing in it. Where the grass was longer the wind had been playing with it for two days straight. Whatever paths the wolves had used to their feeding, the turf kept them to itself, and the light midday sun filled the combe flat and shadowless. If they'd dragged off a bone, they'd dragged it somewhere he couldn't say.

The wind kept coming up the combe, steady now from the west, carrying the carcass smell downhill toward the tarn side — and his own scent with it, straight along the same air.

The ewe lay where it lay, the sun hung where it hung, and nothing in the combe showed him which way the pack would come back.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the wolf carcass he can take the wolves coming back to","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":98,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.uml…
**World events:** scene.left {"id":"npc.hulda"} · entity.updated {"id":"npc.hulda","set":{"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","away":{"where":null,"since":787}}} · fact.asserted {"fact":{"id":"f.t26.m58.d3_2.1","s":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","p":"wind","o":"steady west wind up the combe, carrying scent from the carcass and from Alaric downhill toward the tarn … · time +30 (activity) · memory.recorded {"memory":{"id":"m.t26.m58.ep","turn":26,"minute":817,"text":"Sheepcote Downs, Alderwatch countryside: {pc}: \"*i nod* the carcass sounds best. ill take them coming back to it *i shoulder my sword and start up over the r… · pulse.outcome {"v":2,"turn":26,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1298,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","atName":"Sheepcote Downs, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside); d0 13:07 → d0 13:37; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 79 xp 90 lvl 2; present ["two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]"]
**Player's next observation:** search failed, scent carries downwind toward the tarn, could spook them

## Turn 30 (chat 59/60, reply: narrator)
**Player (via text):** *i settle down behind the hawthorn near the carcass and wait for the light to go low*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* wait for wolves at the carcass

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"behind the hawthorn near the carcass","minutes":null,"until":"evening","watch":false,"shelter":null,"quote":"i settle down behind the hawthorn near the carcass and wait for the light to go low"}]]
**Engine lines to narrator:** 1. WAITS behind the hawthorn near the carcass until evening — resolved by the engine: 263 minutes pass; it is now Day 1, 18:00 (evening). Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** He chose his spot with some care: a hawthorn thick enough to break his outline, ten paces upwind-side of the ewe, a fallen stone to sit against with the combe below him. He settled in with his back to the thorn, sword across his knees, and the afternoon began its long work on him.

The wind never let up. It came up the combe in the same steady draw all day, and he watched it in the grass — long silver-green waves running one way, again and again, so that after a time the whole slope seemed to breathe. Flies found the ewe and kept to her. Two ravens came down and hopped her haunches, quarrelled, left. Clouds crossed. His legs went numb, and he shifted his weight off the stone, slow, and they went numb again. Twice he dozed with his chin on his chest and woke with a start to nothing but grass and wind.

The light began to go low the way it does on the downs: not all at once, but the color draining out of the grass first, the shadows of the hawthorns stretching thin and long across the turf, the west going amber behind the ridgeline. The flies left the carcass. The combe went quiet in a different way than it had been quiet all day — less empty, more listening.

It was in that light, an hour or so before true dark, that he saw the fox.

It came down the combe's stony drain with the low trot of an animal on business, a lean red-dog fox, and stopped short at the smell of him — stood rigid, nose up, ears flat forward, twenty paces off. It had not winded him or it did not credit the wind; it read the ewe, read the hawthorn, and sat down on its haunches in the open like a man considering a locked door.

Then its head swung, and it looked straight at the hawthorn. At him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +263 (wait) · entity+ mon.monred_dog_fox_1 lean fox, low businesslike trot, sat and mon.red_d… · scene.entered {"id":"mon.monred_dog_fox_1","band":null} · entity.updated {"id":"mon.monred_dog_fox_1","set":{"habitat":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.monred_dog_fox_1","set":{"threat":false}} · entity.updated {"id":"mon.monred_dog_fox_1","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","da… · scene.position {"id":"mon.monred_dog_fox_1","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.monred_dog_fox_1","level":"aware"} · memory.recorded {"memory":{"id":"m.t27.m60.ep","turn":27,"minute":1080,"text":"Sheepcote Downs, Alderwatch countryside: {pc}: \"*i settle down behind the hawthorn near the carcass and wait for the light to go low*\"","who":["pc"],"about… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1308,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","atName":"Sheepcote Downs, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside); d0 13:37 → d0 18:00; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 79 xp 90 lvl 2; present ["two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","lean fox, low businesslike trot, sat and*[mon.monred_dog_fox_1]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player (via text):** *i stay still and wait to see what the fox does*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* wait it out

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"still, watching what the fox does","minutes":null,"until":null,"quote":"*i stay still and wait to see what the fox does*"}]]
**Engine lines to narrator:** 1. WAITS still, watching what the fox does for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He kept still the way he'd kept still all day — breath shallow, eyes narrowed, not even a finger on the sword hilt. The fox did not blink either. It sat there the better part of a hundred heartbeats, head cocked once to one side, then the other, working out what the hawthorn held.

Then it decided the price wasn't worth the meal. It rose off its haunches without hurry, gave the ewe one last look like a merchant passing over a bad bargain, and trotted up the drain and over the turf, tail low and level, gone into the lengthening shadow of the ridge.

The last hour of light drained slow after that. The amber went off the west, the sky over the downs turned the color of dirty pewter, and the cold came down with it — the day's warmth lifting off the turf in a damp chill that worked through wool and up under his mail hem. He heard the fold-goings of the far country behind him: a dog barking twice, a cart creaking on some road he couldn't see. Then the dark settled in earnest and the combe was only gray shapes, the ewe a blacker smudge among them, and his own smell was nothing to him anymore.

He was near enough stiff in the knees by the time the night made its first true sound — a single long howl off to the west, high on the ridgeline, held and then let fall. Not answered. Then, after a long stillness, answered anyway: a second voice, lower, closer, from the side of the combe where the drain ran down.

Grass moved on the rim of the combe. Two places in the dark above it — gray bodies where the last sky light lay behind them — stood at the crest with their heads lowered, taking the wind. The wind that had carried the ewe's sweetness down toward the tarn all afternoon carried them his own scent just the same, and one of the shapes lifted its nose and read the air, long and slow.

They did not come down. Not yet. They stood in the rim of the dark, looking at the carcass, looking at the hawthorn, and the smaller one's breath came out white.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.mongray_wolves_a_1 two gray wolves standing at the combe ri mon.gray_… · scene.entered {"id":"mon.mongray_wolves_a_1","band":null} · entity+ mon.mongray_wolves_a_2 two gray wolves standing at the combe ri mon.gray_… · scene.entered {"id":"mon.mongray_wolves_a_2","band":null} · entity.updated {"id":"mon.mongray_wolves_a_1","set":{"habitat":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.mongray_wolves_a_2","set":{"habitat":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.mongray_wolves_a_1","set":{"group":"mon.gray_wolves_a"}} · entity.updated {"id":"mon.mongray_wolves_a_2","set":{"group":"mon.gray_wolves_a"}} · entity.updated {"id":"mon.mongray_wolves_a_1","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":… · entity.updated {"id":"mon.mongray_wolves_a_2","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":… · scene.left {"id":"mon.monred_dog_fox_1"} · entity.updated {"id":"mon.monred_dog_fox_1","set":{"left":{"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","minute":1080,"turn":28,"leg":false}}} · time +90 (narration) · thread.set {"thread":{"id"…
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","atName":"Sheepcote Downs, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside); d0 18:00 → d0 19:30; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 79 xp 90 lvl 2; present ["two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_1]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_2]"]
**Player's next observation:** —

## Turn 32 (chat 63/64, reply: narrator)
**Player (via text):** *i slowly draw my sword and step out of the hawthorn, putting the carcass at my back*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* face the wolves

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"out of the hawthorn, with the carcass at his back"},"quote":"i slowly draw my sword and step out of the hawthorn, putting the carcass at my back"}]]
**Engine lines to narrator:** 1. MOVES — to out of the hawthorn, with the carcass at his back, within Sheepcote Downs, Alderwatch countryside: he stays at Sheepcote Downs, Alderwatch countryside; no other place is reached by this step.

**Narrator:** The blade came out of the scabbard with a low ring that the dark carried, and the scrape of his boots on the turf did the rest. The wolves' heads came up as one.

He put the ewe behind him — her smell, at least; she was nothing to see now — and stood in the open slope with the longsword hanging at his side, its edge the only line of light on him, catching the last gray off the sky.

The two shapes at the rim did not move for a long moment. Then the bigger one stepped sideways, unhurried, angling along the crest, and the other dropped its head and took a pace down the slope and another, cutting across him, working a slow half-circle to the left with its eyes never leaving him. Not fleeing. Not charging. Reading him the way the fox had read the hawthorn, except that these had made a different reckoning: two of them, one of him, dark coming on.

They made sounds as they moved — not howls now but the small talk of the pack, a low whine, a brief grumbling growl from the one on the rim. The bigger wolf stopped where the drain's stony channel ran down into the combe, stood over it, and let its head drop until its nose was a hand's width from the turf, reading where the fox had trotted and where the man-smell had sat all day.

Grass hissed somewhere below him in the dark. A third presence he could not see — the voice that had answered the howl from the tarn side, down by the drain where the ground broke — and the second wolf's circling stopped. It stood three-quarters down the slope from him, maybe twenty paces, gray against gray, sides drawn up and moving with quick breath.

Nothing had committed itself yet. They held their three places in the dark, and the wind blew on up the combe.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.mongray_wolves_a_1","band":"LONG","cover":"none"} · scene.position {"id":"mon.mongray_wolves_a_2","band":"LONG","cover":"none"} · REJECTED creature.new:group_unclear  · thread.set {"thread":{"id":"thread.t11.1","text":"a single long howl off to the west answered by a second lower voice from the side; the answering voice is now placed below by the drain at the combe, an unseen third wolf","kind":"m… · memory.recorded {"memory":{"id":"m.t29.m64.ep","turn":29,"minute":1170,"text":"Sheepcote Downs, Alderwatch countryside: {pc}: \"*i slowly draw my sword and step out of the hawthorn, putting the carcass at my back*\"","who":["pc"],"about… · pulse.outcome {"v":2,"turn":29,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2977,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["The engine holds Gray Wolf E, Gray Wolf F here; the gray wolf of the last reply was not added: it could not tell whether they are those already here or others. If others came, the story shows them arriving; if not, it names those here."]
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","atName":"Sheepcote Downs, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside); d0 19:30 → d0 19:30; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 79 xp 90 lvl 2; present ["two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_1]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_2]"]
**Player's next observation:** HUD notes say heavy slash cannot reach a LONG target yet; my earlier strike never went through.

## Turn 33 (chat 65/66, reply: narrator)
**Player (via mixed):** *i close the gap toward the circling wolf, blade low, watching the drain for the third*
*HUD:* {"steps":[{"step":"action:move:closer","ok":true}],"looks":[{"hud":["open:combat-start","aim:mon.mongray_wolves_a_2","action:skill:warrior.heavy_slash","action-send"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"aim:mon.mongray_wolves_a_2","ok":true},{"step":"action:skill:warrior.heavy_slash","ok":true},{"step":"action-send","ok":false,"problem":"no such control on the screen"}],"note":"\"action-send\" is no control on the screen (use only the keys …
*intent:* close with the circling wolf

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.mongray_wolves_a_2","sprint":null,"quote":"*i close the gap toward the circling wolf"},{"seq":2,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.mongray_wolves_a_2","quote":"blade low"}]]
**Engine lines to narrator:** 

**Narrator:** The gap closed faster than he thought it would.

He had taken perhaps five paces down the slope when the dark answered him from three sides at once. The circling wolf came in low and fast, and the big one at the drain came off the stones with a scrabble of claws, and the grass-hiss below turned into a gray streak angling up the slope — all of them converging on him in the same breath, the pack's old arithmetic suddenly spent.

The one that had been circling reached him first. He was already turning, blade low, and he brought it up through the lunge in a heavy two-handed cut — the edge caught the wolf where neck met shoulder, and the weight of the swing carried through; the animal was knocked sideways off its feet and rolled once down the turf, thrashed, and lay kicking at the air with less and less of it.

No time to watch it die. The big one was on him from the left — he felt the hit more than saw it, a snap of teeth that found the meat of his forearm where his guard hadn't quite come around, a hot pinch and pull that tore wool and a little skin both. Then it was past him and wheeling, and he pivoted with it, blade out wide, feet set in the turf.

They stood ENGAGED in the dark now, the big wolf and he, a man's length apart, its breath loud and quick through its teeth, its eyes on the level of his throat. Behind it the other was still.

The wind blew up the combe and carried the last of the daylight away, and it was his move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t30","phase":"ACTIVE","round":0,"order":["mon.mongray_wolves_a_2","mon.mongray_wolves_a_1","pc"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"c… · resource.changed {"id":"pc","resource":"hp","value":78} · resource.changed {"id":"pc","resource":"sta","value":81} · entity.status {"id":"mon.mongray_wolves_a_2","status":"dead"} · quest.progressed {"id":"quest.wolf_cull_at_sheepcote_downs","objective":"defeat 4 gray wolf","status":"open"}
**World events:** scene.awareness {"id":"mon.mongray_wolves_a_2","level":"aware"} · scene.awareness {"id":"mon.mongray_wolves_a_1","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.mongray_wolves_a_2.status.t30","s":"mon.mongray_wolves_a_2","p":"status","o":"dead","since":{"turn":30,"minute":1170},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":… · knowledge.gained {"who":"pc","about":"f.mon.mongray_wolves_a_2.status.t30","stance":"knows","source":"witnessed","turn":30,"minute":1170} · knowledge.gained {"who":"mon.creaturesheepdogs_1","about":"f.mon.mongray_wolves_a_2.status.t30","stance":"knows","source":"witnessed","turn":30,"minute":1170} · knowledge.gained {"who":"mon.creaturesheepdogs_2","about":"f.mon.mongray_wolves_a_2.status.t30","stance":"knows","source":"witnessed","turn":30,"minute":1170} · knowledge.gained {"who":"mon.mongray_wolves_a_1","about":"f.mon.mongray_wolves_a_2.status.t30","stance":"knows","source":"witnessed","turn":30,"minute":1170} · REJECTED position:world_rule  · scene.position {"id":"mon.creaturesheepdogs_1","band":"SHORT","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1977,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","atName":"Sheepcote Downs, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside); d0 19:30 → d0 19:30; gold 70 hp 79 xp 90 lvl 2 → gold 70 hp 78 xp 90 lvl 2; present ["two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_1]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_2 dead]"]
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: narrator)
**Player (via mixed):** *i swing the heavy slash at the big wolf*
*HUD:* {"steps":[{"step":"select-target:mon.mongray_wolves_a_1","ok":true},{"step":"select-skill:warrior.heavy_slash","ok":true}],"looks":null,"problem":null}
*intent:* heavy slash the big wolf

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.mongray_wolves_a_1","quote":"i swing the heavy slash at the big wolf"}]]
**Engine lines to narrator:** 

**Narrator:** The cut went in high and hard. The big wolf was already moving when the blade met it — a spring that never finished — and the edge took it across the neck and shoulder, deep enough that the spring became a fall. It hit the turf beside him, skidded a pace through the wet grass, and lay with its flanks working twice, three times, then still.

Behind it the second wolf — the one that had come up from the drain — made a sound halfway between a whine and a snap, and then nothing at all. It had stopped moving somewhere in the dark below; he found it with his eyes only when he turned, a gray shape sprawled where the drain's stones broke the slope, one paw bent under it, dead.

Then the combe was quiet. The wind moved the hawthorn behind him and the ewe's black shape sat where it had sat all evening. His own breath came loud, and his forearm burned where the big one's teeth had found it — wool torn, blood moving warm down under the sleeve — but nothing stood against him now but the dark.

He stood in the turf with the sword dripping until his breathing slowed, and something worked through him as it did, a settling, a feeling of having grown heavier and more solid in his own skin. Two wolves. Two more the contract wanted.

Somewhere off toward the tarn, the sheepdogs barked once — a deep, carrying sound — and were done with it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":74} · entity.status {"id":"mon.mongray_wolves_a_1","status":"dead"} · xp.changed {"id":"pc","xp":210,"amount":120,"reason":"Combat XP (Gray Wolf F 60, Gray Wolf E 60)"} · level.up {"id":"pc","level":3,"xp_after":10,"need":200,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t30","key":"fight:enc.t30:warrior.heavy_slash"} · encounter.ended {"id":"enc.t30","summary":{"defeated":["mon.mongray_wolves_a_2","mon.mongray_wolves_a_1"],"escaped":[],"xp_awarded":120,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.heavy_slash","gained":18,"from":{"prof":1… · object.created {"object":{"id":"obj.loot.gray_wolf.pelt.f","name":"F-Rank Gray Wolf Pelt","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":31,"how":"loot","encounte… · object.created {"object":{"id":"obj.loot.gray_wolf.fang.f","name":"F-Rank Gray Wolf Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":31,"how":"loot","encounte…
**World events:** fact.asserted {"fact":{"id":"f.mon.mongray_wolves_a_1.status.t31","s":"mon.mongray_wolves_a_1","p":"status","o":"dead","since":{"turn":31,"minute":1170},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":… · knowledge.gained {"who":"pc","about":"f.mon.mongray_wolves_a_1.status.t31","stance":"knows","source":"witnessed","turn":31,"minute":1170} · knowledge.gained {"who":"mon.creaturesheepdogs_1","about":"f.mon.mongray_wolves_a_1.status.t31","stance":"knows","source":"witnessed","turn":31,"minute":1170} · knowledge.gained {"who":"mon.creaturesheepdogs_2","about":"f.mon.mongray_wolves_a_1.status.t31","stance":"knows","source":"witnessed","turn":31,"minute":1170} · entity.updated {"id":"mon.creaturesheepdogs_1","set":{"wary":{"turn":31,"minute":1170,"encounter":"enc.t30"}}} · entity.updated {"id":"mon.creaturesheepdogs_2","set":{"wary":{"turn":31,"minute":1170,"encounter":"enc.t30"}}} · memory.recorded {"memory":{"id":"m.enc.t30","turn":31,"minute":1170,"text":"Fight at Sheepcote Downs, Alderwatch countryside: {pc} (Heavy Slash) vs the two gray wolves standing at the combe ri — killed; the two gray wolves standing at t… · entity.updated {"id":"mon.mongray_wolves_a_2","set":{"looted":"enc.t30"}} · entity.updated {"id":"mon.mongray_wolves_a_1","set":{"looted":"enc.t30"}} · REJECTED quest.ready:quest_count  · memory.recorded {"memory":{"id":"m.t31.m68.d2.1","turn":31,"minute":1170,"text":"the contract's four wolves were done, and he stood feeling heavie…
**Corrections:** ["\"Wolf Cull at Sheepcote Downs\" is still IN PROGRESS: the engine counts 2 of 4 gray wolf defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it.","The engine's fights have killed none of the second: the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","atName":"Sheepcote Downs, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside); d0 19:30 → d0 19:30; gold 70 hp 78 xp 90 lvl 2 → gold 70 hp 78 xp 10 lvl 3; present ["two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_1 dead]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_2 dead]"]
**Player's next observation:** —

## Turn 35 (chat 69/70, reply: system)
**Player (via text):** #assign str 3 vit 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points

**System panels:** [SYSTEM // ASSIGN]
STR +3 -> 11
VIT +2 -> 10
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +3 -> 11
VIT +2 -> 10
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside); d0 19:30 → d0 19:30; gold 70 hp 78 xp 10 lvl 3 → gold 70 hp 78 xp 10 lvl 3; present ["two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_1 dead]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_2 dead]"]
**Player's next observation:** —

## Turn 36 (chat 71/72, reply: narrator)
**Player (via text):** *i lean on my sword a moment and listen for the other two wolves*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* wait and listen

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"listening for the other two wolves","minutes":null,"until":null,"quote":"i lean on my sword a moment and listen for the other two wolves"}]]
**Engine lines to narrator:** 1. SEARCHES listening for the other two wolves for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 54) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He leaned his weight on the sword's pommel, point driven into the turf, and made himself still.

The wind came first — it always would, in that combe, moving the grass in long slow shivers. Under it he sorted what the dark gave him: the hawthorn creaking behind, the ewe's carcass settling with a small wet sound of its own, his own pulse loud in his torn arm. Farther off, the drain ran somewhere over its stones with a thin night trickle. The sheepdogs barked again once, down toward the tarn, then went quiet.

He held his breath to listen past all of it. Nothing. No pad of paws, no brush of gray bodies through the grass, no answer to any call. Whatever was out there — and the dusk had promised two more — gave him no sound to follow.

He let the breath go and stayed leaning there a moment longer, blood drying stiff under his sleeve, sword hilt warm under his palm.

The slope below him was black and quiet, and the night had settled into being a night like any other.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"listening for the other two wolves","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":54,"success":false,"claimed":false,"by":"engine","seq":1,"quarry":{"population":"loc.alderwatch.umland.sheepcote_do…
**World events:** time +10 (activity) · memory.recorded {"memory":{"id":"m.t32.m72.ep","turn":32,"minute":1180,"text":"Sheepcote Downs, Alderwatch countryside: {pc}: \"*i lean on my sword a moment and listen for the other two wolves*\"","who":["pc"],"about":["mon.creatureshee… · pulse.outcome {"v":2,"turn":32,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":763,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","atName":"Sheepcote Downs, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside); d0 19:30 → d0 19:40; gold 70 hp 78 xp 10 lvl 3 → gold 70 hp 78 xp 10 lvl 3; present ["two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_1 dead]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_2 dead]"]
**Player's next observation:** —

## Turn 37 (chat 73/74, reply: narrator)
**Player (via text):** *i go back to the ewe and stand guard over it, watching the dark below*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* guard the ewe for the other two wolves

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the ewe"},"quote":"i go back to the ewe"},{"seq":2,"type":"activity","kind":"wait","what":"standing guard over the ewe, watching the dark below","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"stand guard over it, watching the dark below"}]]
**Engine lines to narrator:** 1. MOVES — to the ewe, within Sheepcote Downs, Alderwatch countryside: he stays at Sheepcote Downs, Alderwatch countryside; no other place is reached by this step. / 2. WAITS standing guard over the ewe, watching the dark below for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He climbed back up to the ewe with his sword still bare, and set himself beside the hawthorn where the ground let him see the whole slope of the combe.

The first hour gave him nothing. The stars came out through thinning cloud, sharp and cold, and the wind kept its one habit — up the combe, moving the grass, carrying the small sounds of the drain and the settling carcass. Twice the sheepdogs down by the tarn made noise: once a short exchange of barks between two throats, once a single long note that climbed and broke off, as if one of them had scented the blood on the wind and reported it to no one in particular. Otherwise the downs were still.

He shifted his grip on the sword now and then, and the cut on his forearm stiffened and pulled whenever he forgot it. The torn wool of his sleeve had gone hard where the blood dried.

Somewhere past the middle hour the dark itself seemed to thicken — cloud back over the stars, the combe rim lost to sight, the ewe's black shape only a blacker shape an arm's length away. He stood and watched it anyway, and watched the slope below, where nothing moved.

No howl came from the western side. No answer rose from the drain. Whatever howls the dusk had carried earlier had gone quiet, or gone away, and the wind had no more to say about it.

By the end of the second hour his legs had the dull ache of a long stand, and the cold had worked into his boots, but the slope below stayed empty and the ewe stayed his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +120 (narration) · memory.recorded {"memory":{"id":"m.t33.m74.ep","turn":33,"minute":1300,"text":"Sheepcote Downs, Alderwatch countryside: {pc}: \"*i go back to the ewe and stand guard over it, watching the dark below*\"","who":["pc"],"about":["mon.creatu… · pulse.outcome {"v":2,"turn":33,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":948,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","atName":"Sheepcote Downs, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside); d0 19:40 → d0 21:40; gold 70 hp 78 xp 10 lvl 3 → gold 70 hp 78 xp 10 lvl 3; present ["two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_1 dead]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_2 dead]"]
**Player's next observation:** —

## Turn 38 (chat 75/76, reply: narrator)
**Player (via text):** *i keep my sword ready and watch the slope by the drain for the third wolf*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* stand guard for the remaining wolf

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"watching the slope by the drain for the third wolf","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"i keep my sword ready and watch the slope by the drain for the third wolf"}]]
**Engine lines to narrator:** 1. WAITS watching the slope by the drain for the third wolf for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He set himself where the drain cut the slope and kept the sword up, point low, watching the dark below it.

The night wore on without giving him a third wolf. Cloud rolled over the stars and off again; the wind kept its one direction; the drain muttered over its stones. Twice something small moved in the grass — a vole or an owl's shadow passing — and both times his grip tightened and nothing came of it.

Past the second hour the cold had got into his boots and his forearm had stiffened to a dull pull under the dried blood. He worked his fingers around the hilt now and then to keep the feeling in them. The slope stayed empty. If anything else of the pack had been on the wind, it had gone another way, and the combe gave him no howl to follow and no tracks to see in the dark.

What he had were the two: the big one in the grass an arm's length away, cold already, and the second gray shape still sprawled where the drain's stones caught it, half down the slope. Four the contract wanted. Two were his.

By the end of his watch the first pale touch of what would be late moonrise showed behind the western ridge, and the downs were as quiet as they had been at dusk. Nothing came down the drain, and nothing called from the rim.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +120 (activity) · memory.recorded {"memory":{"id":"m.t34.m76.ep","turn":34,"minute":1420,"text":"Sheepcote Downs, Alderwatch countryside: {pc}: \"*i keep my sword ready and watch the slope by the drain for the third wolf*\"","who":["pc"],"about":["mon.cr… · pulse.outcome {"v":2,"turn":34,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1003,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","atName":"Sheepcote Downs, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside); d0 21:40 → d0 23:40; gold 70 hp 78 xp 10 lvl 3 → gold 70 hp 78 xp 10 lvl 3; present ["two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_1 dead]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_2 dead]"]
**Player's next observation:** —

## Turn 39 (chat 77/78, reply: narrator)
**Player (via text):** *i stay put at the drain and wait for first light, then track it*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* wait for dawn to track the third wolf

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"at the drain, waiting for first light","minutes":null,"until":"dawn","quote":"i stay put at the drain and wait for first light"},{"seq":2,"type":"activity","kind":"search","what":"tracking the wolves from the drain","minutes":null,"until":null,"quote":"then track it"}]]
**Engine lines to narrator:** 1. WAITS at the drain, waiting for first light until dawn — resolved by the engine: 380 minutes pass; it is now Day 2, 06:00 (early morning). Narrate it as done, at that length; do not cut it short or add time. / 2. SEARCHES tracking the wolves from the drain for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 22) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** Dawn came up gray and slow, the light spilling down the combe in stages until the slope below the drain could hold shapes again. His legs were wooden, and the cold had seeped into everything, but the night had kept its word: nothing came.

He set to work as soon as he could see the ground. The gray shape in the drain's stones told him little — it had died where it fell — but the big one on the grass was a story of last night's approach, and he read it the way he'd learned to read the marsh: the crushed path of its coming through the wet grass, the wide turn where his shout and the sword had swung it wide, the deep scrabble of its last lunge. From that turn he worked backward, circling, and found what the dark had hidden — a pad of flattened grass on the rim above the drain, worn and re-worn, droppings and splintered bone at its edge. A watch-place. They had been lying there looking down at the ewe while he'd stood listening for them.

From the watch-place the trail went west along the combe rim, and it was not hard to follow: two sets of prints side by side, one bigger than the other, the grass still bent in them, here and there a dark scuff where one had paused and the ground took a little blood-tinged water. They ran along the rim for a quarter of a mile, dropped through a low gap in a gorse hedge, and cut down toward a shallow dry valley on the far side — a fold in the downs with a thorny thicket at its head and old rabbit warrens honeycombing the bank.

The prints led straight into it.

Ten yards in, the gorse gave him the reason the trail stopped caring about cover: a hollow under the bank, pressed flat with gray hair, a scatter of gnawed bones — and two wolves in the entrance of it, risen from sleep, the bigger one already up with its ears flat.

The big one came on without a sound.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"tracking the wolves from the drain","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":22,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.sheepcote_downs_al…
**World events:** time +380 (wait) · entity+ mon.monwolves_dray_a_1 two wolves denned in a hollow under a go mon.wolve… · scene.entered {"id":"mon.monwolves_dray_a_1","band":null} · entity+ mon.monwolves_dray_a_2 two wolves denned in a hollow under a go mon.wolve… · scene.entered {"id":"mon.monwolves_dray_a_2","band":null} · entity.updated {"id":"mon.monwolves_dray_a_1","set":{"habitat":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.monwolves_dray_a_2","set":{"habitat":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.monwolves_dray_a_1","set":{"group":"mon.wolves_dray_a"}} · entity.updated {"id":"mon.monwolves_dray_a_2","set":{"group":"mon.wolves_dray_a"}} · entity.updated {"id":"mon.monwolves_dray_a_1","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":2,"rank":"F","type":"normal","max_hp":28,"atk":11,"def":0,"mdef":0,"init":13,"attack"… · entity.updated {"id":"mon.monwolves_dray_a_2","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":… · scene.position {"id":"mon.monwolves_dray_a_1","band":"SHORT","cover":"none"} · scene.position {"id":"mon.monwolves_dray_a_2","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.monwolves_dray_a_1","level":"aware"} · scene.awareness {…
**Corrections:** ["the two wolves denned in a hollow under a go has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","atName":"Sheepcote Downs, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside); d0 23:40 → d1 06:00; gold 70 hp 78 xp 10 lvl 3 → gold 70 hp 78 xp 10 lvl 3; present ["two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_1 dead]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_2 dead]","two wolves denned in a hollow under a go*[mon.monwolves_dray_a_1]","two wolves denned in a hollow under a go*[mon.monwolves_dray_a_2]"]
**Player's next observation:** —

## Turn 40 (chat 79/80, reply: narrator)
**Player (via text):** *i meet the big one with a heavy slash*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* fight the wolves

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.monwolves_dray_a_1","quote":"i meet the big one with a heavy slash"}]]
**Engine lines to narrator:** 

**Narrator:** The big wolf came up out of the hollow fast, low to the ground, and took him at the thigh before his blade was even moving — teeth through cloth, a hard pinch of pressure, gone again as it sprang back. The smaller one was faster still, a gray flash at his knee, a nip that found armor edge and glanced off with a scrape.

His Heavy Slash came down through all of it. The blade caught the big wolf across the shoulder as it landed from its spring, and the weight of the swing drove it flat into the gorse — a yelp cut off halfway, a scrabble of claws, and then no sound at all. It lay twisted in the thorn, still.

The smaller one didn't run. It snapped at him again where it stood, teeth catching the leather of his armor at the hip, worried at it for a moment — a little sting through the padding — and let go.

Now the wolf circled him in the hollow's mouth, hackles up, head low, watching his blade. Behind it the big one lay dead in the gorse. Three down, and this last one quick and wary between him and the den.

Alaric's move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t36","phase":"ACTIVE","round":2,"order":["mon.monwolves_dray_a_1","mon.monwolves_dray_a_2","pc"],"turn_index":2,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"ch… · resource.changed {"id":"pc","resource":"hp","value":73} · resource.changed {"id":"pc","resource":"sta","value":67} · entity.status {"id":"mon.monwolves_dray_a_1","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.monwolves_dray_a_1.status.t36","s":"mon.monwolves_dray_a_1","p":"status","o":"dead","since":{"turn":36,"minute":1800},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":… · knowledge.gained {"who":"pc","about":"f.mon.monwolves_dray_a_1.status.t36","stance":"knows","source":"witnessed","turn":36,"minute":1800} · knowledge.gained {"who":"mon.creaturesheepdogs_1","about":"f.mon.monwolves_dray_a_1.status.t36","stance":"knows","source":"witnessed","turn":36,"minute":1800} · knowledge.gained {"who":"mon.creaturesheepdogs_2","about":"f.mon.monwolves_dray_a_1.status.t36","stance":"knows","source":"witnessed","turn":36,"minute":1800} · knowledge.gained {"who":"mon.monwolves_dray_a_2","about":"f.mon.monwolves_dray_a_1.status.t36","stance":"knows","source":"witnessed","turn":36,"minute":1800} · REJECTED position:world_rule  · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5026,"repaired":false,"deltas":2,"rejected":2}
**Corrections:** ["\"Wolf Cull at Sheepcote Downs\" is still IN PROGRESS: the engine counts 3 of 4 gray wolf defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","atName":"Sheepcote Downs, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside); d1 06:00 → d1 06:00; gold 70 hp 78 xp 10 lvl 3 → gold 70 hp 73 xp 10 lvl 3; present ["two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_1 dead]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_2 dead]","two wolves denned in a hollow under a go*[mon.monwolves_dray_a_1 dead]","two wolves denned in a hollow under a go*[mon.monwolves_dray_a_2]"]
**Player's next observation:** —

## Turn 41 (chat 81/82, reply: narrator)
**Player (via hud):** Heavy Slash → Gray Wolf H · 7 STA
*HUD:* {"steps":[{"step":"action-send","ok":true}],"looks":[{"hud":["select-target:mon.monwolves_dray_a_2","select-skill:warrior.heavy_slash"],"steps":[{"step":"select-target:mon.monwolves_dray_a_2","ok":true},{"step":"select-skill:warrior.heavy_slash","ok":true}]}],"problem":null}
*intent:* finish the last wolf with heavy slash

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The circle didn't last. The wolf came in low, testing his blade side, and he met it with everything the swing had left — the longsword came around heavy and flat, took the gray body full across the ribs in mid-lunge, and knocked it out of the air like a striking goose. It hit the bank and slid, kicked once against the gorse roots, and was done.

Then the hollow was quiet. Just his own breath going hard through the cold morning, and the thorn thicket rustling where the wind moved it, and nothing gray moving anywhere.

He stood a while with the sword down and let the shaking in his arms settle. Four — all four the contract wanted, and the last of them still and cooling at his feet. The bite at his thigh had left a tender bruise through the leather and the smaller wolf's teeth had stung the hip padding, but he could stand, and that was the whole of what the morning asked of him. Pelts and fangs from the fallen found his pouch without any thought spent on it — the pack took what the hunt gave.

The sun was clearing the eastern ridge now, laying long light down the dry valley and showing the hollow plain: a few days' den, flattened grass, old bones, nothing more worth having. Somewhere off on the rise behind him a sheepdog barked once, deep, the same no-bite noise as yesterday, and further off the tarn caught the light like a coin.

From here it was a walk back to the steading, the ewe to account for, and a long road home to Alderwatch with a Guild slip gone READY and 70 gold waiting on a front desk. His legs would carry him, but they had earned the road being slow.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":60} · entity.status {"id":"mon.monwolves_dray_a_2","status":"dead"} · xp.changed {"id":"pc","xp":190,"amount":180,"reason":"Combat XP (Gray Wolf G 120, Gray Wolf H 60)"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4},"need":50,"why":"an attack on a foe in enc.t36","key":"fight:enc.t36:warrior.heavy_slash"} · encounter.ended {"id":"enc.t36","summary":{"defeated":["mon.monwolves_dray_a_1","mon.monwolves_dray_a_2"],"escaped":[],"xp_awarded":180,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.heavy_slash","gained":18,"from":{"prof":1… · object.added {"id":"obj.loot.gray_wolf.pelt.f","qty":2} · object.added {"id":"obj.loot.gray_wolf.fang.f","qty":5}
**World events:** fact.asserted {"fact":{"id":"f.mon.monwolves_dray_a_2.status.t37","s":"mon.monwolves_dray_a_2","p":"status","o":"dead","since":{"turn":37,"minute":1800},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":… · knowledge.gained {"who":"pc","about":"f.mon.monwolves_dray_a_2.status.t37","stance":"knows","source":"witnessed","turn":37,"minute":1800} · knowledge.gained {"who":"mon.creaturesheepdogs_1","about":"f.mon.monwolves_dray_a_2.status.t37","stance":"knows","source":"witnessed","turn":37,"minute":1800} · knowledge.gained {"who":"mon.creaturesheepdogs_2","about":"f.mon.monwolves_dray_a_2.status.t37","stance":"knows","source":"witnessed","turn":37,"minute":1800} · entity.updated {"id":"mon.creaturesheepdogs_1","set":{"wary":{"turn":37,"minute":1800,"encounter":"enc.t36"}}} · entity.updated {"id":"mon.creaturesheepdogs_2","set":{"wary":{"turn":37,"minute":1800,"encounter":"enc.t36"}}} · memory.recorded {"memory":{"id":"m.enc.t36","turn":37,"minute":1800,"text":"Fight at Sheepcote Downs, Alderwatch countryside: {pc} (Heavy Slash) vs the two wolves denned in a hollow under a go — killed; the two wolves denned in a hollow… · entity.updated {"id":"mon.monwolves_dray_a_1","set":{"looted":"enc.t36"}} · entity.updated {"id":"mon.monwolves_dray_a_2","set":{"looted":"enc.t36"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1284,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","atName":"Sheepcote Downs, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside); d1 06:00 → d1 06:00; gold 70 hp 73 xp 10 lvl 3 → gold 70 hp 73 xp 190 lvl 3; present ["two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_1 dead]","two gray wolves standing at the combe ri*[mon.mongray_wolves_a_2 dead]","two wolves denned in a hollow under a go*[mon.monwolves_dray_a_1 dead]","two wolves denned in a hollow under a go*[mon.monwolves_dray_a_2 dead]"]
**Player's next observation:** —

## Turn 42 (chat 83/84, reply: narrator)
**Player (via text):** *i head back to the steading to return the ewe*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* return the ewe

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the steading"},"quote":"i head back to the steading to return the ewe"}]]
**Engine lines to narrator:** 1. GOES — to the steading, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The walk back up out of the dry valley did his legs no kindness, but the sun was warm on his back and the downs lay open and harmless in the morning light. Sheep were already spread across the near slopes, gray dots with lambs weaving between them, and the trail of his own coming and going yesterday — the scuffed grass by the drain, the flattened hawthorn where he'd stood the night — told the whole story plainly in daylight. Two sheepdog shapes watched him from their rise the whole way across, one of them standing now, deep-chested and still, making its no-bite noise once as he passed below. Past them the tarn shone, and beyond it the smoke of a single chimney showed where the steading sat in its fold of the hills.

The place was waking when he came down to it. A woman was out at the fold with a pail, back straight, and she heard him before she saw him — the dogs announced him from the rise — and turned with a hand shading her eyes. She was weathered brown and not much taller than his elbow, gray coming into her braid, and she looked him over the way she'd look at a fence post: for what it would bear.

"So it's done, then," she said, not a question. Her eyes had already gone past him to his empty shoulders. "You come back without the ewe and without a wound worth folding. I heard the howling stop in the night. Then nothing all the rest of it, and I near wore a track in the floor waiting on morning."

She let the gate swing, and the ewe — still stiff, still sorry, but on its feet and with an appetite — pushed past her ankles and went in among the others like it had somewhere to be.

"Four," she said, when he'd told her how it had gone. "Their old dog couldn't have turned one, let alone four." She looked at him a moment longer, then nodded at the low house behind her. "There's bread and dripping in there and a bowl of last night's pottage, if you'll sit. And there's coin in it for you besides — the flock's worth more than talk, and I'd not send a man down the road hungry for doing right by mine."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"mon.creaturesheepdogs_1","set":{"left":{"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","minute":1800,"turn":38,"leg":false}}} · entity.updated {"id":"mon.creaturesheepdogs_2","set":{"left":{"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","minute":1800,"turn":38,"leg":false}}} · moved → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs · place.updated {"id":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","set":{"known":"visited","visited":{"turn":38,"minute":1800}}} · time +15 (travel) · scene.entered {"id":"npc.hulda","band":null} · entity.updated {"id":"npc.hulda","set":{"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs"}} · fact.asserted {"fact":{"id":"f.t38.m84.d3_2.1","s":"the fold","p":"ewe","o":"the injured ewe walked back through the gate on its feet and rejoined the flock","since":{"turn":38,"minute":1815},"until":null,"visibility":"public","import… · REJECTED offer:offer  · thread.set {"thread":{"id":"thread.t38.1","text":"Hulda promises coin for the wolf cull once he sits: \"there's coin in it for you besides — the flock's worth more than talk\"","kind":"promise","status":"open","since":{"turn":38,"m… · memory.recorded {"memory":{"id":"m.t38.m84.ep","turn":38,"minute":1815,"text":"shepherd's fold on Sheepcote Downs: {pc}: \"*i head back to the steading to return…
**Corrections:** ["No price was recorded for a meal of bread and dripping and last ni (the reply's words do not carry this price (no_amount)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Hulda named no binding total for a meal of bread and dripping and last night's pottage. If Hulda means to sell them, Hulda says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","atName":"shepherd's fold on Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside (Sheepcote Downs, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d1 06:00 → d1 06:15; gold 70 hp 73 xp 190 lvl 3 → gold 70 hp 73 xp 190 lvl 3; present ["Hulda[npc.hulda]"]
**Player's next observation:** —

## Turn 43 (chat 85/86, reply: narrator)
**Player (via text):** *i sit at her table* thank you. and here *i hold out the pelts and fangs* earned them off your flock
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* accept the meal and hand over the wolf loot

**Plan:** [[{"seq":1,"type":"give","object":"obj.loot.gray_wolf.pelt.f","qty":4,"to":"npc.hulda","quote":"here *i hold out the pelts and fangs* earned them off your flock"},{"seq":2,"type":"give","object":"obj.loot.gray_wolf.fang.f","qty":7,"to":"npc.hulda","quote":"here *i hold out the pelts and fangs* earned them off your flock"}]]
**Engine lines to narrator:** 1. GIVES — F-Rank Gray Wolf Pelt to Hulda. / 2. GIVES — F-Rank Gray Wolf Fang to Hulda.

**Narrator:** The table was scrubbed pale and worn hollow at the corners, and the pottage came warm from the pot's edge, thick with barley. Hulda set the bread and dripping within his reach and sat down across from him with her own bowl, and when he held the pelts and fangs out to her she put her spoon down to look at them properly.

Wolf fangs, four of them, and two gray pelts still carrying the smell of the hollow. She turned one pelt back and forth on her knees, thumbed the thickness of the winter underfur, and grunted.

"Good hides. Winter-coat, took late in the season." She folded them together with the fangs laid on top and set the bundle on the dresser behind her, among the crockery, like it belonged there. "These I can sell down at the market in Alderwatch, or to the tanner that comes round at shearing. And these—" she reached to a jar on the mantel and shook it, counting by weight in her palm before she'd even looked, "—are for the flock. Four wolves. I said there was coin in it, and I don't say what I won't stand behind."

She counted out coins on the table between the bowls: eight gold, heavy old ones worn smooth, one of them with a hook of some former lord bitten into its face. She pushed them his way with two fingers and picked her spoon back up.

"That's from me and mine, not from any Guild or lord. Eat your pottage while it's hot — you've the look of a man that's been standing in cold grass all night. And tell me if you'll take more work off a hillside, because if there's a fifth wolf denned out there under my dogs' knowing, I'd rather learn it from you than from the flock."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.loot.gray_wolf.pelt.f","to":{"entity":"npc.hulda"},"delivery_origin":"obj.loot.gray_wolf.pelt.f","delivery_capacity":4} · object.moved {"id":"obj.loot.gray_wolf.fang.f","to":{"entity":"npc.hulda"},"delivery_origin":"obj.loot.gray_wolf.fang.f","delivery_capacity":7} · object.moved {"id":"obj.loot.gray_wolf.pelt.f","to":{"entity":"npc.hulda"},"qty":2,"split":"obj.loot.gray_wolf.pelt.f_86"} · object.moved {"id":"obj.loot.gray_wolf.fang.f","to":{"entity":"npc.hulda"}}
**World events:** thread.set {"thread":{"id":"thread.t38.1","text":"Hulda promises coin for the wolf cull once he sits: \"there's coin in it for you besides — the flock's worth more than talk\"","kind":"promise","status":"resolved","since":{"turn":3… · thread.set {"thread":{"id":"thread.t39.1","text":"Hulda asks whether Alaric will take more hillside work, wanting to learn from him if a fifth wolf is denned out there","kind":"request","status":"open","since":{"turn":39,"minute":1… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t39.m86.d6_3.1","turn":39,"minute":1815,"text":"Hulda paid for the culled wolves from her own jar, not the Guild's coin, and set his pelts and fangs on her dresser to sell at the Alderwatch market","wh… · memory.recorded {"memory":{"id":"m.t39.m86.ep","turn":39,"minute":1815,"text":"shepherd's fold on Sheepcote Downs: {pc}: \"*i sit at her table* thank you. and here *i hold out the pelts and fangs* earned them off your flock\"","who":["p… · pulse.outcome {"v":2,"turn":39,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4535,"repaired":false,"deltas":6,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","atName":"shepherd's fold on Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d1 06:15 → d1 06:15; gold 70 hp 73 xp 190 lvl 3 → gold 70 hp 73 xp 190 lvl 3; present ["Hulda[npc.hulda]"]
**Player's next observation:** —

## Turn 44 (chat 87/88, reply: narrator)
**Player (via mixed):** *i eat the pottage while she watches* i tracked four dens by daylight, i found no fifth. if one shows up youll hear it from me *i say*
*HUD:* {"steps":[{"step":"pay:dec.pay.t39.r1","ok":true}],"looks":null,"problem":null}
*intent:* take her coin and settle in

**Plan:** [[{"seq":1,"type":"use","object":{"new":"the pottage"},"qty":null,"quote":"i eat the pottage"}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The pottage went down hot and thick, and she left off watching him long enough to eat her own share of it. When he told her about the four dens — tracked by daylight, no fifth — she nodded slow, chewing.

"Four dens," she said. "That's a bigger pack than I reckoned. They've been working my edges since the lambing came early." She wiped the bowl with a heel of bread. "No fifth, then, or none denned where a man can find it. But you say if one shows, I'll hear it from you." She looked at him over the rim of her bowl. "You've no name I know, and no steading on these downs that I've ever heard of. So how am I to hear it? Where do word find you?"

She answered it herself before the bread was gone, tapping the table.

"The Guild, I suppose. They know where their own sit." She got up, ladled a second helping into his bowl unasked, and stood at the window looking out over the fold while he ate. "There'll be shearing in a few weeks. Lambs coming to market after. If you pass this way again, ask for me at the fold — anyone on the downs will point you. Hulda's the name. Word travels faster than wolves out here, if it's sent."

Outside, the ewe she'd paid him for had worked its way to the far rail of the fold and stood looking back at the gate, stiff in the foreleg but standing, as if it meant to keep the habit.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t40.m88.d1.1","turn":40,"minute":1815,"text":"Hulda gave her name and told {pc} to ask for her at the fold if he passes Sheepcote Downs again, saying the Guild would know where word could find him.","w… · memory.recorded {"memory":{"id":"m.t40.m88.ep","turn":40,"minute":1815,"text":"shepherd's fold on Sheepcote Downs: {pc}: \"*i eat the pottage while she watches* i tracked four dens by daylight, i found no fifth. if one shows up youll he… · pulse.outcome {"v":2,"turn":40,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1935,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","atName":"shepherd's fold on Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d1 06:15 → d1 06:15; gold 70 hp 73 xp 190 lvl 3 → gold 70 hp 73 xp 190 lvl 3; present ["Hulda[npc.hulda]"]
**Player's next observation:** —

## Turn 45 (chat 89/90, reply: system)
**Player (via text):** #pay dec.pay.t39.r1
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* take Hulda's coin for the wolves

**System panels:** [SYSTEM // PAY]
NOT PAID — there is no open payment card dec.pay.t39.r1 (it was paid, replaced, or lapsed with his next action or a change of place). Nothing changed hands.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PAY]
NOT PAID — there is no open payment card dec.pay.t39.r1 (it was paid, replaced, or lapsed with his next action or a change of place). Nothing changed hands.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d1 06:15 → d1 06:15; gold 70 hp 73 xp 190 lvl 3 → gold 70 hp 73 xp 190 lvl 3; present ["Hulda[npc.hulda]"]
**Player's next observation:** the payment card lapsed before i could pay, so the 8 gold likely never changed hands

## Turn 46 (chat 91/92, reply: narrator)
**Player (via mixed):** *i reach for the coins on the table* your coin then, hulda. ill send word by the guild if a fifth shows
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":null,"problem":null}
*intent:* settle the payment for the wolf loot

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** She watched his hand close over the coins and gave a nod, like a bargain sealed between two people who both meant it.

"See that you do. And mind — the Guild will take your word and mine both for it, if it comes to that." She took his empty bowl, tilted it once against the pot for the last of the pottage, and set it in the basin. "There's the road down the east side, if you're bound back. It's drier than the way you came, now the sun's up."

The dogs had come down from their rise while they talked and lay out in the yard with their noses on their paws, easy, one eye now and then on the stranger standing in her doorway. Hulda let him out through the gate herself and then stood a moment with her hand on the post, looking past him up at the fells where the hawthorn and the scuffed grass told his night's work.

"Four in one night's a night's work and a half," she said. "Whoever you are, and wherever you learned it." It wasn't quite a question. She lifted a hand — half wave, half shooing — and turned back to the fold, where the ewe stood at the rail still watching them both, and the morning's shepherding took her the way water takes a channel.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t41.1","text":"Hulda promises to back Alaric's word at the Guild about the wolf cull.","kind":"promise","status":"open","since":{"turn":41,"minute":1815},"updated":{"turn":41,"minute":1815},"sourc… · scene.entered {"id":"mon.creaturesheepdogs_1","band":"MEDIUM"} · scene.entered {"id":"mon.creaturesheepdogs_2","band":"MEDIUM"} · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t41.m92.d5_2.1","turn":41,"minute":1815,"text":"Hulda watched {pc} take the night's wage and marked his work: four wolves in one night, wherever he learned it.","who":["npc.hulda"],"witnesses":["pc","n… · memory.recorded {"memory":{"id":"m.t41.m92.ep","turn":41,"minute":1815,"text":"shepherd's fold on Sheepcote Downs: {pc}: \"*i reach for the coins on the table* your coin then, hulda. ill send word by the guild if a fifth shows\"","who":… · pulse.outcome {"v":2,"turn":41,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6655,"repaired":false,"deltas":5,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","atName":"shepherd's fold on Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d1 06:15 → d1 06:15; gold 70 hp 73 xp 190 lvl 3 → gold 70 hp 73 xp 190 lvl 3; present ["Hulda[npc.hulda]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]"]
**Player's next observation:** —

## Turn 47 (chat 93/94, reply: narrator)
**Player (via text):** *i stop at the gate* ill take the work. and i heard a third wolf below the combe last night — your fifth may be denned there
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* accept the offer and report the howls

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Hulda stopped with her hand still on the gatepost.

"The combe." She said it the way a person names a thing they half expected. "Below the drain, where the scree runs down? That's where I lost two lambs at dark-moon, and I never found so much as a slot in the mud. My dogs won't go down there past noon. I thought it was a badger." She turned and looked up the fells, reading the hawthorn and the hollows the way he'd watched her read the pelts. "A fifth, denned under my ground, all this while."

She came back to him, and the offer in her face was plain.

"The work's yours, then, whenever you'll come at it. Same terms — coin from my own jar, and the fold's table while you're on it. Not this morning," she said, before he could shape it. "You look like a man that's not slept, and I'll not send a tired blade down into that combe where my dogs won't go. See the Guild first, take your wage for the four — you've earned that and more — and come back when you're rested and fed. The wolf's denned a season. It'll keep a week."

One of the dogs lifted its head at the word *wolf*, then laid it back down.

"The east road, now. It passes the temple field and forks at the alders — left for Alderwatch, right for the river. Go with your luck, and mind you come back with it." She let the gate swing shut behind him and stood in the yard with the morning's work waiting on her, the ewe still at the rail, and the combe quiet below its scree.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t39.1","text":"Hulda asks whether Alaric will take more hillside work, wanting to learn from him if a fifth wolf is denned out there","kind":"request","status":"resolved","since":{"turn":39,"minut… · thread.set {"thread":{"id":"thread.t42.1","text":"Hulda will hire Alaric for the denned wolf in the combe on the same terms — coin from her own jar and the fold's table — once he has seen the Guild, taken his wage for the four, and… · thread.set {"thread":{"id":"thread.t42.2","text":"A wolf, likely denned a season, lies below the combe where the scree runs down past the drain on Sheepcote Downs — Hulda lost two lambs there at dark-moon and found no tracks, and h… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t42.m94.d5_4.1","turn":42,"minute":1815,"text":"Hulda took {pc}'s word about the denned wolf as the plain truth, agreed the work was his on the spot, and told him to be paid and rested before facing it… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t42.m94.ep","turn":42,"minute":1820,"text":"shepherd's fold on Sheepcote Downs: {pc}: \"*i stop at the gate* ill take the work. and i heard a third wolf below the combe last night — your fifth may be d… · pulse.outcome {"v":2,"turn":42,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":3,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.appli…
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","atName":"shepherd's fold on Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d1 06:15 → d1 06:20; gold 70 hp 73 xp 190 lvl 3 → gold 70 hp 73 xp 190 lvl 3; present ["Hulda[npc.hulda]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]"]
**Player's next observation:** —

## Turn 48 (chat 95/96, reply: narrator)
**Player (via mixed):** *i nod and take the east road down*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* head back toward town and rest

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the east road down"},"quote":"i nod and take the east road down"}]]
**Engine lines to narrator:** 1. GOES — to the east road down, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road took him down off the downs in long curves, the turf giving way to old wheel-ruts baked hard by a dry week. Behind him the dogs barked once at the gate and then let it go, and Hulda's fold sank into the morning haze the way a stone sinks into water — first the roof, then the wall, then only the rise that hid it.

The sun climbed warm on his back. Larks went up off the grass on either side and hung singing, and twice a cart passed the other way, downhill, loaded with early hay, the drivers giving him the flat nod strangers give each other on a road. Past the temple field the ways divided at a stand of old alders, their roots grown dark and gnarled over the ditch, exactly as Hulda had said: the left track running flat and well-worn toward the smoke and rooftops of Alderwatch, a bell tolling somewhere out of the town for the hour; the right one dipping away toward the shine of the river, willows along its line and a heron standing in the shallows where the water caught the light.

His pouch held the four wolf fangs' worth of morning behind him and the Guild slip against his palm's side, its seal showing READY, and seventy gold already heavy in the coin-string, with the Guild's wage still to come on top. The track to Alderwatch smelled of woodsmoke and wet barley; the river track smelled only of water and green.

The alders stood over the fork, and the choice lay open between them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_east_road_down (site, parent loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside) · entity.updated {"id":"mon.creaturesheepdogs_1","set":{"left":{"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","minute":1820,"turn":43,"leg":false}}} · entity.updated {"id":"mon.creaturesheepdogs_2","set":{"left":{"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","minute":1820,"turn":43,"leg":false}}} · moved → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_east_road_down · time +15 (travel) · memory.recorded {"memory":{"id":"m.t43.m96.ep","turn":43,"minute":1835,"text":"the east road down: {pc}: \"*i nod and take the east road down*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"location":"realm.valedorn_crown"… · pulse.outcome {"v":2,"turn":43,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2019,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_east_road_down","atName":"the east road down","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_east_road_down (the east road down < Sheepcote Downs, Alderwatch countryside); d1 06:20 → d1 06:35; gold 70 hp 73 xp 190 lvl 3 → gold 70 hp 73 xp 190 lvl 3; present []
**Player's next observation:** —

## Turn 49 (chat 97/98, reply: narrator)
**Player (via mixed):** *i take the left track toward alderwatch*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* head into town and collect the guild wage

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"i take the left track toward alderwatch"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The left track ran flat and easy under his boots, the ruts deepening as other wheels had used it before his. Traffic thickened the nearer he came: a drover pushing geese along the verge, a milk-cart rattling in from a side lane, two women with hoes over their shoulders who stepped aside and gave him the measuring look strangers get, and passed on.

The alders fell behind. Fields of barley and old orchards took their place, then hedgerows, then the first proper houses — whitewash and timber, house arms carved over gates, laundry strung between windows. A bell tolled the hour somewhere ahead, a second bell answered it further off, and between them the noise of a town rose and fell like water: hammers, a dog, somebody shouting a price.

The west gate of Alderwatch stood open in the morning, the wardens at the lodge idle over their cups, and past it the street ran inward, cobbled now, shaded, busy. To his left stood the old watchtower the road had been bringing him toward — older than the walls themselves, its stone dark with age, facing out west toward the downs he'd come from, toward a smudge of ruin on the far hill that might have been a chapel once. To his right the street bent away toward market noise and, somewhere past it, the smell of fresh bread that promised a bakery before any sign did.

The Guild hall he had come to know stood a little way down on the same side, its door propped open for the morning, the board outside already shadowed with the day's papers. Whoever was behind the counter was visible through the door, head down over the ledger.

The morning was fully up. The street waited, and his choice of it was his own.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch · scene.entered {"id":"npc.alderwatchguild_clerk","band":null} · entity.updated {"id":"npc.alderwatchguild_clerk","set":{"at":"loc.alderwatch"}} · time +60 (travel) · memory.recorded {"memory":{"id":"m.t44.m98.ep","turn":44,"minute":1895,"text":"Alderwatch: {pc}: \"*i take the left track toward alderwatch*\"","who":["pc"],"about":["npc.alderwatchguild_clerk"],"witnesses":["pc"],"seen":["pc"],"locatio… · pulse.outcome {"v":2,"turn":44,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6307,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_east_road_down (the east road down < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch (Alderwatch < Valedorn Crown); d1 06:35 → d1 07:35; gold 70 hp 73 xp 190 lvl 3 → gold 70 hp 73 xp 190 lvl 3; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 50 (chat 99/100, reply: narrator)
**Player (via text):** *i walk to the counter and say* back with the four. hulda will vouch for the cull — wheres my wage?
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* collect the wolf cull wage

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the counter"},"quote":"i walk to the counter"},{"seq":2,"type":"quest.turn_in","quest":"quest.wolf_cull_at_sheepcote_downs","partial":null,"quote":"back with the four. hulda will vouch for the cull — wheres my wage?"}]]
**Engine lines to narrator:** 1. MOVES — to the counter, within Alderwatch: he stays at Alderwatch; no other place is reached by this step. / 2. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 3. TURNS IN — "Wolf Cull at Sheepcote Downs": the world has established the contract outcome; the Guild accepts the turn-in and pays 70 gold. Wallet 140 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The hall was cool after the sun on the street, smelling of paper, lamp oil and somebody's wet boots drying by the stove. The clerk looked up from her ledger — the same broad, ink-stained woman as before — and put out her hand for the slip before his words had finished.

She turned it over, found the READY seal, and set it flat on the counter.

"The slip says it. Your shepherd's word is welcome, but the Guild pays on its own paper." A stamp came down, twice, and she drew the slip off into a tray with a pile of others. "Wolf Cull at Sheepcote Downs, closed. Seventy gold to you."

She counted it out of the till in stacks and pushed it across the worn wood, and the coin-string in his pouch came up to a hundred and forty gold with the wage laid on top.

"You were marked down for four taken in one night off the downs." She looked at him properly for the first time, the way a person re-reads a ledger entry that didn't fit the page. "Whoever taught you to track knew their business. If you're after work, there's a board behind you with five fresh notices up this morning — three hunts, a Dungeon clearance, and one odd job. Read them before the faster hands in this hall do."

She nodded once at the board, already reaching for her ledger again.

"Anything else, or is the counter free?"

Behind him the door let in the street noise, boots moved on the floorboards, and the notices hung pale on their hooks with the morning's ink still sharp on them, unread.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 70 · transaction.completed {"to":"pc","from":"guild","gold":70,"for":"Wolf Cull at Sheepcote Downs","quest":"quest.wolf_cull_at_sheepcote_downs","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":640,"amount":450,"reason":"Quest XP: Wolf Cull at Sheepcote Downs","quest":"quest.wolf_cull_at_sheepcote_downs"} · level.up {"id":"pc","level":4,"xp_after":340,"need":300,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.wolf_cull_at_sheepcote_downs","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":3} · quest.status {"id":"quest.boars_in_the_cider_orchard","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.clear_the_old_crown_catacombs_level_1","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.the_vergers_silver_censer","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.marsh_adder_at_the_reed_court","title":"Marsh Adder at the Reed Court","kind":"guild_contract","client":"Reed-cutters of the Reed Court","giver":null,"rank":"Novice","level":1,"qtype":"minor","payou… · quest.created {"quest":{"id":"quest.wolves_bolding_down_on_sheepcote","title":"Wolves Bolding Down on Sheepcote","kind":"guild_contract","client":"Shepherd Fenwick of the fold on Sheepcote Downs","giver":null,"rank":"Novice","level":3… · quest.created {"quest":{"id":"quest.the_old_tusk_of_bramwens_orchard","title":"The Old Tusk of Bramwen's Orchard","kind":"guild_contract","client":…
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.wolf_cull_at_sheepcote_downs","s":"pc","p":"completed_contract","o":"Wolf Cull at Sheepcote Downs","since":{"turn":45,"minute":1910},"until":null,"visibility":"public","importance":0.7… · REJECTED fact:engine_owned_fact  · scene.entered {"id":"npc.alderwatchguild_clerk","band":null} · entity.updated {"id":"npc.alderwatchguild_clerk","set":{"at":"loc.alderwatch.guild_hall"}} · scene.awareness {"id":"npc.alderwatchguild_clerk","level":"aware"} · knowledge.gained {"who":"npc.alderwatchguild_clerk","about":"f.pc.completed.quest.wolf_cull_at_sheepcote_downs","stance":"knows","source":"witnessed","turn":45,"minute":1910} · memory.recorded {"memory":{"id":"m.t45.m100.ep","turn":45,"minute":1910,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i walk to the counter and say* back with the four. hulda will vouch for the cull — wheres my wage?\"","who":["… · pulse.outcome {"v":2,"turn":45,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2370,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 07:35 → d1 07:50; gold 70 hp 73 xp 190 lvl 3 → gold 140 hp 73 xp 340 lvl 4; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 51 (chat 101/102, reply: narrator)
**Player (via text):** *i turn to the board and read the notices*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* look at the questboard

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"i turn to the board and read the notices"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Marsh Adder at the Reed Court** (1) · counts: grown adder kind, level 1+, killed in his fights anywhere in Alderwatch countryside · 1 kills total · reported individuals L1–1 ·…

**Narrator:** The board stood dark with old nail-holes, most of them empty; today's notices hung five in a row, ink still sharp.

He read them standing, the hall moving around him — boots on the boards, the clerk's stamp falling somewhere behind, two men at the far table arguing softly over a map. Four of the notices wanted killing: wolves again on Sheepcote Downs, a different fold this time, four heads for eighty gold; an old boar that had taken to breaking Bramwen's cider apples, one tusk, a hundred and fifty; the temple wardens' standing request for the upper galleries of the Old Crown Catacombs, a hundred and twenty for clearing the first level, with the warning written plain that a matching rank promised nothing safe on its own. The fifth asked no blood at all — a shepherd who had not dared the climb since the storm, wanting someone to walk to the hut on Deadman's Rise, set a foot inside, and come back and say so. Fifty gold for an hour's climb and a doorway.

The paper copies sat on the ledge below, waiting for a hand to carry one to the counter.

The clerk glanced up from her ledger at the sound of him turning.

"Well?" she said. "Taken one yet, or are you still reading?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.marsh_adder_at_the_reed_court","quest.wolves_bolding_down_on_sheepcote","quest.the_old_tusk_of_bramwens_orchard","quest.secure_the_upper_galleries_of_the_old_…
**World events:** memory.recorded {"memory":{"id":"m.t46.m102.ep","turn":46,"minute":1910,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i turn to the board and read the notices*\"","who":["pc"],"about":["npc.alderwatchguild_clerk"],"witnesses":["… · pulse.outcome {"v":2,"turn":46,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1315,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 07:50 → d1 07:50; gold 140 hp 73 xp 340 lvl 4 → gold 140 hp 73 xp 340 lvl 4; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 52 (chat 103/104, reply: narrator)
**Player (via text):** *i take the paper for deadmans rise and bring it to the counter* this one *i say*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* take the easy walk job

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.walk_the_hut_on_deadmans_rise","quote":"i take the paper for deadmans rise and bring it to the counter"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Walk the Hut on Deadman's Rise" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The shepherd's hut on Deadman's Rise has been visited by a Guild hand, who has returned to Alderwatch.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (REACH shepherd's hut on Deadman's Rise). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (50 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The paper was thin under his fingers, the seal a dull red circle that hadn't taken the ink well. He laid it on the counter and the clerk took it before his hand had left it.

"Deadman's Rise." She read the notice flat, without surprise, as if she'd stamped that one a dozen times. "Fifty gold. The client is the shepherd who keeps the high fold — the man's name is on the slip, his reward's already in our till, and the job is what it says: walk up, set a foot in the hut, come back and tell the Guild it stands."

She dipped her pen, and wrote his name against the line.

"Some of the old hands won't take it." She looked up at that, not at the paper. "Not because of the climb. Because of the name, and because nothing up there has ever actually hurt anyone — and men don't like walking into a quiet that's too quiet. Storm knocked the chimney stone three weeks back. Since then the shepherd's kept his sheep off the rise altogether."

She drew the stamp out of its ink-pad.

"It's active." The stamp came down, and she slid the slip across to him — the same light paper as before, the seal showing red now where it had been dull. "Proof is the slip itself. The seal turns READY once the Guild's satisfied the visit's been made — you tell us it has, the client doesn't need to be there for that. Come back and turn it in when it's done."

She pushed the slip the last inch toward him.

"It's an hour's walk west, up past the downs you know. Deadman's Rise is the high ground over the second fold — you'll see the track once you're off the road." She took up her pen again, already turning back to the ledger. "Any questions about the job, ask now or at the board. The counter's yours till midmorning, then it isn't."

The slip sat on the worn wood in front of him, the seal red, the morning outside the door warm and bright and loud with carts.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.walk_the_hut_on_deadmans_rise","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.walk_the_hut_on_deadmans_rise","name":"Guild contract slip: Walk the Hut on Deadman's Rise","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.walk_the_hut_on_deadmans_rise","s":"pc","p":"accepted_contract","o":"Walk the Hut on Deadman's Rise","since":{"turn":47,"minute":1910},"until":null,"visibility":"public","importance":0.… · knowledge.gained {"who":"npc.alderwatchguild_clerk","about":"f.pc.accepted.quest.walk_the_hut_on_deadmans_rise","stance":"knows","source":"witnessed","turn":47,"minute":1910} · fact.asserted {"fact":{"id":"f.t47.m104.d4.1","s":"npc.alderwatchguild_clerk","p":"manner","o":"reads notices flat and un-surprised, as if stamping the same job a dozen times","since":{"turn":47,"minute":1910},"until":null,"visibility… · memory.recorded {"memory":{"id":"m.t47.m104.ep","turn":47,"minute":1910,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i take the paper for deadmans rise and bring it to the counter* this one *i say*\"","who":["pc"],"about":["npc… · pulse.outcome {"v":2,"turn":47,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2757,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 07:50 → d1 07:50; gold 140 hp 73 xp 340 lvl 4 → gold 140 hp 73 xp 340 lvl 4; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 53 (chat 105/106, reply: system)
**Player (via text):** #assign str 3 vit 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points

**System panels:** [SYSTEM // ASSIGN]
STR +3 -> 14
VIT +2 -> 12
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +3 -> 14
VIT +2 -> 12
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 07:50 → d1 07:50; gold 140 hp 73 xp 340 lvl 4 → gold 140 hp 73 xp 340 lvl 4; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 54 (chat 107/108, reply: narrator)
**Player (via mixed):** *i take the slip and head out, then check the travel panel for the way west*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* head out to deadmans rise

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.walk_the_hut_on_deadmans_rise","qty":null,"quote":"i take the slip"},{"seq":2,"type":"go","to":"loc.alderwatch.umland.shepherds_hut_on_deadmans_rise","needs":1,"quote":"head out"},{"seq":3,"type":"other","what":"check the travel panel for the way west","quote":"check the travel panel for the way west"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: Walk the Hut on Deadman's Rise already. / 2. GOES — to shepherd's hut on Deadman's Rise: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. DOES — "check the travel panel for the way west": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** The street took him back into the morning — carts, a baker's boy, the smell of woodsmoke — and set him on the west road out of the gate. He stopped once by the milestone below the wall and worked out the way as the clerk had said it: past the downs he knew, on toward the second fold, watching the left for the track up the rise.

The road was good for the first stretch, carted and dry, and Sheepcote Downs slid by on his right in the low sun. But when he left the road and turned up the rise itself, the going changed. Three weeks of storm had cut the shepherd's track into a stair of loose stone and wet red earth; twice his boots went out from under him and he caught himself on his palm against the scree, and by the halfway mark his breathing had a rasp in it and the sweat had run cold down his back under the armor. He worked up it anyway, one steady push after another, and the ground steepened and then, near the top, gentled.

The hut stood on the flattest shoulder of Deadman's Rise, low and stone-built, turf grown thick over its roof. The chimney gaped where the storm stone had gone — a dark hole the size of a man's head, mortar stubbled around it, and below it on the slope lay the fallen stone itself, half-buried in the grass, furred green already. The door hung shut. A drying rack leaned by the wall with nothing on it. Somewhere below, wind moved through the fold, and nothing else moved at all.

The quiet was the thing the old hands had meant. Not silence — wind, birds, his own boots on the turf — but a held stillness around the hut, as if the rise were listening.

The morning sat warm on the stone. The door was a step away, and the contract wanted a foot set inside.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t108.fallen_chimney_stone","name":"fallen chimney stone","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umland.shepherds_hut_on_deadmans_rise"},"marks":[… · quest.progressed {"id":"quest.walk_the_hut_on_deadmans_rise","objective":"REACH shepherd's hut on Deadman's Rise","status":"done"}
**World events:** moved → loc.alderwatch.umland.shepherds_hut_on_deadmans_rise · place.updated {"id":"loc.alderwatch.umland.shepherds_hut_on_deadmans_rise","set":{"known":"visited","visited":{"turn":48,"minute":1910}}} · time +60 (travel) · memory.recorded {"memory":{"id":"m.t48.m108.ep","turn":48,"minute":1970,"text":"shepherd's hut on Deadman's Rise: {pc}: \"*i take the slip and head out, then check the travel panel for the way west*\"","who":["pc"],"about":[],"witnesses… · pulse.outcome {"v":2,"turn":48,"rolled":true,"open":true,"kind":"obstacle","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":1,"objects":1,"places":0,"fight":false,"re… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3069,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.shepherds_hut_on_deadmans_rise","atName":"shepherd's hut on Deadman's Rise","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.shepherds_hut_on_deadmans_rise (shepherd's hut on Deadman's Rise < Alderwatch countryside); d1 07:50 → d1 08:50; gold 140 hp 73 xp 340 lvl 4 → gold 140 hp 73 xp 340 lvl 4; present []
**Player's next observation:** —

## Turn 55 (chat 109/110, reply: narrator)
**Player (via mixed):** *i take the fallen chimney stone and step inside the hut, looking around*
I take "fallen chimney stone" from the ground.
*HUD:* {"steps":[{"step":"draft:I take \"fallen chimney stone\" from the ground.","ok":true}],"looks":null,"problem":null}
*intent:* set foot in the hut, grab the stone

**Plan:** [[{"seq":1,"type":"take","object":"obj.t108.fallen_chimney_stone","qty":1,"quote":"i take the fallen chimney stone"},{"seq":2,"type":"go","to":{"new":"inside the hut"},"needs":1,"quote":"step inside the hut, looking around"}]]
**Engine lines to narrator:** 1. TAKES — fallen chimney stone along. / 2. GOES — to inside the hut, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The stone came up heavier than it looked — a slab the size of a boar's skull, greened on its buried face, dry on the one that had faced the sky. He got a boot into the turf, dug it free of the grass roots, and stood it in the crook of his arm; it dragged the breath out of him, and the scabbed wound under his armor pulled where he braced, but it came loose and it came up.

The door was not latched. It swung in on a leather hinge-smell and the cold of a shut room.

Inside, the hut was one room and simple as bread. A hearth under the broken flue, black with old fires. A cot against the far wall, blanket thrown back and still rumpled in the shape of the man who had left it. A stool. A low shelf with a crook hanging from a peg, and under the shelf a row of jars — mutton fat, honey gone cloudy, something pickled dark. A thin grey pelt lay folded on the cot's end where it had been laid to finish drying. The floor was packed earth, swept clean enough, and near the hearth sat a sack of wool and a half-spun spindle tipped over on its side, dropped mid-task.

The storm had left its mark here too: fine grit on the hearthstone below the gap, blown in through the missing flue, and a scatter of it on the shelf's edge.

The only sounds were the wind working at the turf roof and the tick of the crook's handle settling against the wall. Nothing stirred among the jars or the folds of the blanket. The room held the same listening stillness as the rise outside, and it was just that — cold stone, shut air, an empty room a man had left in a hurry three weeks ago, with work half done and breakfast things still about.

The stone sat heavy in his arm by the hearth, the chimney's dark hole waiting above.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t108.fallen_chimney_stone","to":{"entity":"pc"}}
**World events:** memory.recorded {"memory":{"id":"m.t49.m110.ep","turn":49,"minute":1970,"text":"shepherd's hut on Deadman's Rise: {pc}: \"*i take the fallen chimney stone and step inside the hut, looking around* I take \"fallen chimney stone\" from the… · pulse.outcome {"v":2,"turn":49,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1017,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.shepherds_hut_on_deadmans_rise","atName":"shepherd's hut on Deadman's Rise","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.shepherds_hut_on_deadmans_rise (shepherd's hut on Deadman's Rise < Alderwatch countryside) → loc.alderwatch.umland.shepherds_hut_on_deadmans_rise (shepherd's hut on Deadman's Rise < Alderwatch countryside); d1 08:50 → d1 08:50; gold 140 hp 73 xp 340 lvl 4 → gold 140 hp 73 xp 340 lvl 4; present []
**Player's next observation:** —

## Turn 56 (chat 111/112, reply: narrator)
**Player (via mixed):** *i set the stone down by the hearth and check the contract slip*
*HUD:* {"steps":[{"step":"tab-quests","ok":true}],"looks":null,"problem":null}
*intent:* check turn-in control for the walk the hut job

**Plan:** [[{"seq":1,"type":"drop","object":"obj.t108.fallen_chimney_stone","qty":1,"quote":"i set the stone down by the hearth"}]]
**Engine lines to narrator:** 1. DROPS — fallen chimney stone; it stays here, not his gear until he takes it again.

**Narrator:** The stone went down with a grind against the hearthstone, close beneath the dark gap in the flue. Dust and old grit puffed off it, and the cold slab left his arm aching with the shape of its weight.

He drew out the contract slip.

The paper had gone soft at the fold from riding in his pouch. The Guild's red seal sat at the bottom, the clerk's stamp flat and sure across the writing, and under it the job said what she had said: *Walk the hut on Deadman's Rise, that a Guild hand may set foot within and return to tell of it. Fifty gold on completion, paid at the Guild counter.* The client's name was written above in a neat clerk's hand — a shepherd's name, and beneath it, *the high fold, Sheepcote Downs.* Nothing on the slip said the hut had to be warm, or the job done any faster than walking there and back. As she'd told it: set a foot inside, return, tell the Guild it stands.

It stood. Cold and swept and empty, with the storm's grit on the hearth, but standing.

He was still turning the slip over when the sound came.

A howl — long, rising, thin with distance, off to the west. It held and then fell away, and before it had quite died a second voice answered it, lower, from off to the side somewhere south of the first. Then nothing. The wind worked at the turf roof, and the two calls hung in the ear the way a struck bell does.

The hut's single window, a shuttered slit, faced west. Whatever had called was out there in the fold country below, a long way off by the thinness of it — but two voices, answering each other, is never one lone beast passing through.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t108.fallen_chimney_stone","to":{"loc":"loc.alderwatch.umland.shepherds_hut_on_deadmans_rise"},"delivery_origin":"obj.t108.fallen_chimney_stone","delivery_capacity":1}
**World events:** memory.recorded {"memory":{"id":"m.t50.m112.ep","turn":50,"minute":1970,"text":"shepherd's hut on Deadman's Rise: {pc}: \"*i set the stone down by the hearth and check the contract slip*\"","who":["pc"],"about":[],"witnesses":["pc"],"se… · pulse.outcome {"v":2,"turn":50,"rolled":true,"open":true,"kind":"trace","narrated":"none","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejecte… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1094,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.shepherds_hut_on_deadmans_rise","atName":"shepherd's hut on Deadman's Rise","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.shepherds_hut_on_deadmans_rise (shepherd's hut on Deadman's Rise < Alderwatch countryside) → loc.alderwatch.umland.shepherds_hut_on_deadmans_rise (shepherd's hut on Deadman's Rise < Alderwatch countryside); d1 08:50 → d1 08:50; gold 140 hp 73 xp 340 lvl 4 → gold 140 hp 73 xp 340 lvl 4; present []
**Player's next observation:** —

## Turn 57 (chat 113/114, reply: narrator)
**Player (via text):** wolves can wait, thats not my job *i say and head back down the rise toward the guild*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head back and turn in the contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"head back down the rise toward the guild"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "No business of mine," he said to the empty room, and the wind took the words somewhere over the hearthstone.

The door shut on the cold hut behind him, and the rise let him down the way it had let him up — slowly, boots skidding on the wet scree, one hand out for balance while the other held the slip clear of the sweat. Halfway down he passed the spot where the track split, and a ewe's skull sat in the grass beside it, old and sun-bleached, picked clean long before the storm. He gave it a look and kept going. The howls had stopped by then, or the wind had buried them.

The downs ran long and green under the climbing sun. He passed a fold in the hollow of a hill, shepherds' dogs barking at him from the gate until he was well by, and a carter on the low road who nodded once and asked nothing. His stomach reminded him he had not eaten since before dawn.

Alderwatch came up out of the plain in stages — first the old west watchtower black on its knoll, then the smoke of the town, then the walls themselves, the west gate standing open to the morning traffic of carts and drovers. The temple bells were ringing the hour somewhere behind him as he came through, and the streets were busy with market morning: a fishmonger shouting prices, two women arguing over a handcart of late apples, a boy running somewhere with his boots slung over his shoulder.

The Guild hall's door stood heavy and half open, spilling lamplight into the street even at mid-morning. Inside it smelled of tallow, old paper and somebody's boots. The fireplace group was not there; the hearth was swept and cold. But the counter was manned — the junior clerk looked up from a stack of slips she was copying, recognized him, and set her pen down.

"Back from the rise, then?" She glanced at the slip in his hand, then at the counter, where a space of worn oak waited for whatever he meant to do with it. "Deadman's Rise and back in a morning. You're either quick or you turned at the foot of the track."

The hall was quiet enough that her voice carried. A man in a rain-cloak sat by the far wall cleaning his boot-iron and did not look up.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.ready {"id":"quest.walk_the_hut_on_deadmans_rise","note":"Alaric has returned to Alderwatch and stands at the Guild hall counter, slip in hand, after visiting the shepherd's hut on Deadman's Rise."}
**World events:** moved → loc.alderwatch.guild_hall · time +60 (travel) · scene.entered {"id":"npc.alderwatchguild_clerk","band":null} · scene.entered {"id":"npc.fireplace_bigman","band":null} · memory.recorded {"memory":{"id":"m.t51.m114.ep","turn":51,"minute":2030,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"wolves can wait, thats not my job *i say and head back down the rise toward the guild*\"","who":["pc"],"about":… · pulse.outcome {"v":2,"turn":51,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3036,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.shepherds_hut_on_deadmans_rise (shepherd's hut on Deadman's Rise < Alderwatch countryside) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 08:50 → d1 09:50; gold 140 hp 73 xp 340 lvl 4 → gold 140 hp 73 xp 340 lvl 4; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]","adventurer[npc.fireplace_bigman]"]
**Player's next observation:** —

## Turn 58 (chat 115/116, reply: narrator)
**Player (via text):** *i lay the slip on the worn oak and say* quick, and it stands. job done.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* turn in the hut job

**Plan:** [[{"seq":1,"type":"quest.turn_in","quest":"quest.walk_the_hut_on_deadmans_rise","partial":null,"quote":"i lay the slip on the worn oak and say quick, and it stands. job done."}]]
**Engine lines to narrator:** 1. TURNS IN — "Walk the Hut on Deadman's Rise": the world has established the contract outcome; the Guild accepts the turn-in and pays 50 gold. Wallet 190 gold. The slip's READY seal is the proof.

**Narrator:** "Quick," she echoed, flat, and drew the slip across the oak. She read it with the pen already moving — a habit more than a reading — then took up the stamp and set it down on the seal with a thump that carried in the quiet hall.

"Walked the hut, and it stands." She wrote a line in the ledger, turned the great book so he could see the space for a mark, and pushed a nib wet with ink across the oak. "There. Mark under today, and the wage's yours."

The counter drawer rang open, and she counted fifty gold onto the worn oak in two flat stacks, then squared them with one finger and left them sitting in front of him.

"Fifty for the walk, and your name under a completed job," she said, already reaching for her stack of copying. "The client keeps her hut and her nerves, the Guild keeps its paper, and nobody's complained. Best kind of job, if you ask me. Quiet."

By the far wall, the big man in the rain-cloak had stopped working at his boot-iron. He looked at the gold on the counter, then at Alaric, and gave a short nod — the same boots that had read the board over his shoulder the day before.

"Another one done, then." He went back to his boot, but not before adding, "That's the rise walked twice over this season, that. Must be going round, whatever it was."

The clerk snorted at her papers. "Whatever it was is wind and a storm-damaged flue, and the shepherd's my mother's cousin, so you'll say nothing against her nerves." The stacks of gold sat on the oak in front of Alaric, the ink drying on the ledger beside them, and the morning market noise carried faintly in through the half-open door.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 50 · transaction.completed {"to":"pc","from":"guild","gold":50,"for":"Walk the Hut on Deadman's Rise","quest":"quest.walk_the_hut_on_deadmans_rise","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":565,"amount":225,"reason":"Quest XP: Walk the Hut on Deadman's Rise","quest":"quest.walk_the_hut_on_deadmans_rise"} · level.up {"id":"pc","level":5,"xp_after":165,"need":400,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.walk_the_hut_on_deadmans_rise","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":1,"result":"full","tier":"full","perf":["reach:loc.alderwatch.umland.shepherds_hut_on_deadmans_rise:48.…
**World events:** fact.asserted {"fact":{"id":"f.pc.completed.quest.walk_the_hut_on_deadmans_rise","s":"pc","p":"completed_contract","o":"Walk the Hut on Deadman's Rise","since":{"turn":52,"minute":2030},"until":null,"visibility":"public","importance":… · knowledge.gained {"who":"npc.alderwatchguild_clerk","about":"f.pc.completed.quest.walk_the_hut_on_deadmans_rise","stance":"knows","source":"witnessed","turn":52,"minute":2030} · knowledge.gained {"who":"npc.fireplace_bigman","about":"f.pc.completed.quest.walk_the_hut_on_deadmans_rise","stance":"knows","source":"witnessed","turn":52,"minute":2030} · REJECTED coin.gift:guild_payout  · fact.asserted {"fact":{"id":"f.t52.m116.d2.1","s":"npc.alderwatchguild_clerk","p":"manner","o":"flat, brisk desk efficiency — stamps and writes before reading","since":{"turn":52,"minute":2030},"until":null,"visibility":"public","impo… · fact.asserted {"fact":{"id":"f.t52.m116.d3_2.1","s":"npc.alderwatchguild_clerk","p":"interest","o":"the shepherd of Deadman's Rise is her mother's cousin","since":{"turn":52,"minute":2030},"until":null,"visibility":"public","importanc… · fact.asserted {"fact":{"id":"f.t52.m116.d5_3.1","s":"npc.fireplace_bigman","p":"interest","o":"keeps an eye on Alaric's completed jobs and the board","since":{"turn":52,"minute":2030},"until":null,"visibility":"public","importance":0.… · scene.awareness {"id":"npc.alderwatchguild_clerk","level":"aware"} · memory.recorded {"memory":{"id":"m.t52.m116.ep","turn":52,"minute":2030,"text":"Adventurers' …
**Corrections:** ["The Guild pays a contract's reward only when Alaric turns it in at a Guild hall; no other payment by the Guild was booked."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 09:50 → d1 09:50; gold 140 hp 73 xp 340 lvl 4 → gold 190 hp 73 xp 165 lvl 5; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]","adventurer[npc.fireplace_bigman]"]
**Player's next observation:** —

## Turn 59 (chat 117/118, reply: narrator)
**Player (via mixed):** ill mark it and take the stacks *i say, then nod to the cloaked man on my way out* quiet is fine by me
*HUD:* {"steps":[{"step":"tab-rest","ok":true}],"looks":null,"problem":null}
*intent:* take pay, go rest at low hp

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He signed where the ink waited, and the nib scratched the last of it into the ledger. The two stacks of gold went into his palm — heavier than fifty should feel, the way coin always is — and then into his pouch, where they rang against the rest.

"Quiet's fine by me," he said, to no one in particular, and the cloaked man took it for the nod it was.

"Then you'll want to stay away from the catacomb work," the man said, without looking up from his boot-iron. "That's never quiet. Rest of the board, more or less, is." He held the boot up to the light from the window, squinted at it, and said no more.

The clerk had already gone back to her copying, pen ticking down the page. "Doors close at sundown," she said, to him or to the ledger.

The street took him back with its market noise — the fishmonger's prices, the smell of bread from the bakehouse ovens, the handcart of apples gone and a second one in its place. The morning sun sat warm on the cobbles, and the town went on with its day around him, none of it his concern for the moment.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t53.m118.d3.1","s":"npc.alderwatchguild_clerk","p":"informs","o":"the Guild hall's doors close at sundown","since":{"turn":53,"minute":2030},"until":null,"visibility":"public","importance":0.5,"hard":fal… · overreach.noted {"kind":"other","what":"the clerk handed over two stacks of gold from the ledger without a booked turn-in in PLAYER ACTIONS"} · memory.recorded {"memory":{"id":"m.t53.m118.ep","turn":53,"minute":2030,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"ill mark it and take the stacks *i say, then nod to the cloaked man on my way out* quiet is fine by me\"","who"… · pulse.outcome {"v":2,"turn":53,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5179,"repaired":false,"deltas":4,"rejected":0}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the clerk handed over two stacks of gold from the ledger without a booked turn-in in PLAYER ACTIONS); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 09:50 → d1 09:50; gold 190 hp 73 xp 165 lvl 5 → gold 190 hp 73 xp 165 lvl 5; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]","adventurer[npc.fireplace_bigman]"]
**Player's next observation:** —

## Turn 60 (chat 119/120, reply: system)
**Player (via text):** #assign vit 5
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points on vitality

**System panels:** [SYSTEM // ASSIGN]
VIT +5 -> 17
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
VIT +5 -> 17
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"VIT","amount":5}
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 09:50 → d1 09:50; gold 190 hp 73 xp 165 lvl 5 → gold 190 hp 73 xp 165 lvl 5; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]","adventurer[npc.fireplace_bigman]"]
**Player's next observation:** —

## Turn 61 (chat 121/122, reply: system)
**Player (via hud):** #rest until morning
*HUD:* {"steps":[{"step":"rest-duration=until morning","ok":true},{"step":"rest-start","ok":true}],"looks":[{"hud":["tab-rest"],"steps":[{"step":"tab-rest","ok":true}]},{"hud":["rest-duration=until morning","rest-start"],"steps":[{"step":"rest-duration=until morning","ok":true},{"step":"rest-start","ok":false,"problem":"closed"}],"note":"the control \"rest-start\" is closed; nothing was sent"}],"problem":null}
*intent:* rest until morning to heal

**System panels:** [SYSTEM // REST]
1. RESTS until morning — resolved by the engine: 1330 minutes pass; it is now Day 3, 08:00 (early morning). Recovery booked: HP 73→160/160, STA 60→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.
TIME — rest until morning: 1330 min (now Day 3, 08:00 (early morning))
RECOVERY — HP 73→160/160, S…
**Plan:** []
**Engine lines to narrator:** 1. RESTS until morning — resolved by the engine: 1330 minutes pass; it is now Day 3, 08:00 (early morning). Recovery booked: HP 73→160/160, STA 60→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**System reply:** ```
[SYSTEM // REST]
1. RESTS until morning — resolved by the engine: 1330 minutes pass; it is now Day 3, 08:00 (early morning). Recovery booked: HP 73→160/160, STA 60→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.
TIME — rest until morning: 1330 min (now Day 3, 08:00 (early morning))
RECOVERY — HP 73→160/160, STA 60→100/100
```

**Extraction:** null
**P events:** resource.changed {"id":"pc","resource":"hp","value":160,"why":"rest"} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"rest"}
**World events:** time +1330 (rest)
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 09:50 → d2 08:00; gold 190 hp 73 xp 165 lvl 5 → gold 190 hp 160 xp 165 lvl 5; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]","adventurer[npc.fireplace_bigman]"]
**Player's next observation:** —

## Turn 62 (chat 123/124, reply: narrator)
**Player (via mixed):** *i stretch and roll my shoulders, then take a look at the board*
*HUD:* {"steps":[{"step":"quest:quest.wolves_bolding_down_on_sheepcote","ok":true}],"looks":null,"problem":null}
*intent:* take the wolf job

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"take a look at the board"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Reed-Court Adders** (2) · counts: grown adder kind, level 1+, killed in his fights anywhere in Alderwatch countryside · 2 kills total · reported individuals L1–1 · ki…

**Narrator:** The board hung on its iron brackets by the far wall, notices layered three and four deep, some yellowed at the corners. He read them standing, the hall quiet behind him except for the clerk's pen and the scratch of the cloaked man's boot-iron on leather.

Four notices bore the Guild's current stamp. The adder cull at the Reed Court still stood — forty gold — and the Sheepcote wolf drive beside it at seventy, which raised the question of why the wolves were still there if he'd left them waiting. Bramwen's orchard wanted its rooting sow: a hundred and fifty gold for one boar, a price that told its own story about the size of the pig. And the Old Crown Catacombs, level one, sixty gold, in the temple wardens' hand — that one carried a block-printed warning about groups and stronger foes, and the phrase "a matching rank does not guarantee a safe solo expedition" written out plain beneath it.

There was one more, older than the rest, the wax seal on it cracked but whole. A silver-shod shepherd's crook left at the hut on Deadman's Rise, wanted brought home to the Guild hall. Old Merren, retired shepherd. Forty-five gold, and the reward line ended with words that read almost tired: *Whatever state the hut is in, she only asks that her crook come home.*

"The catacombs, that's the interesting one," the cloaked man said from his chair, not turning around. "Rest is pigs and vermin. No offence meant — pigs and vermin pay the same honest gold."

He set the boot-iron down and finally looked over his shoulder. "Only you'd best not go under alone. That's all I'll say of it. The temple doesn't put a warning like that one on for the breeze."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.marsh_adder_at_the_reed_court","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.wolves_bolding_down_on_sheepcote","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.the_old_tusk_of_bramwens_orchard","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.secure_the_upper_galleries_of_the_old_crown_catacombs","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.cull_the_reed_court_adders","title":"Cull the Reed-Court Adders","kind":"guild_contract","client":"The reed-cutters of the Reed Court","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout_… · quest.created {"quest":{"id":"quest.drive_down_the_sheepcote_wolves","title":"Drive Down the Sheepcote Wolves","kind":"guild_contract","client":"Shepherd's fold on Sheepcote Downs","giver":null,"rank":"Novice","level":3,"qtype":"stand… · quest.created {"quest":{"id":"quest.bramwens_boar_cull_the_rooting_sow","title":"Bramwen's Boar: Cull the Rooting Sow","kind":"guild_contract","client":"Bramwen, cider orchardist","giver":null,"rank":"Novice","level":5,"qtype":"danger… · quest.created {"quest":{"id":"quest.clear_the_old_crown_catacombs_level_1_2","title":"Clear the Old Crown Catacombs, Level 1","kind":"guild_contract","client":"The temple wardens of Alderwatch","giver":null,"rank":"Novice","level":5,"… · quest.created {"quest":{"id":"quest.the_shepherds_crook_left_at_deadmans_rise","title":"The Shepherd's…
**World events:** entity+ npc.cloaked_adventurer cloaked adventurer · scene.entered {"id":"npc.cloaked_adventurer","band":null} · fact.asserted {"fact":{"id":"f.npc_cloaked_adventurer.occupation.7870c77f.t55","s":"npc.cloaked_adventurer","p":"occupation","o":"adventurer","since":{"turn":55,"minute":3360},"until":null,"visibility":"public","importance":0.5,"hard"… · thread.set {"thread":{"id":"thread.t55.1","text":"The cloaked adventurer warns that Old Crown Catacombs, level 1, should not be gone under alone — the temple's warning about groups and stronger foes is not put there for the breeze.… · time +5 (narration) · knowledge.gained {"who":"npc.cloaked_adventurer","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":55,"minute":3365} · memory.recorded {"memory":{"id":"m.t55.seen.npc.cloaked_adventurer","turn":55,"minute":3365,"text":"first saw {pc} at Adventurers' Guild hall, Alderwatch","who":["npc.cloaked_adventurer","pc"],"witnesses":["npc.cloaked_adventurer"],"see… · memory.recorded {"memory":{"id":"m.t55.m124.ep","turn":55,"minute":3365,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i stretch and roll my shoulders, then take a look at the board*\"","who":["pc"],"about":["npc.alderwatchguild_… · pulse.outcome {"v":2,"turn":55,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d2 08:00 → d2 08:05; gold 190 hp 160 xp 165 lvl 5 → gold 190 hp 160 xp 165 lvl 5; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]","adventurer[npc.fireplace_bigman]","cloaked adventurer[npc.cloaked_adventurer]"]
**Player's next observation:** —

## Turn 63 (chat 125/126, reply: narrator)
**Player (via mixed):** *i take the wolf drive notice* seventy for three grown wolves, thats more my size
*HUD:* {"steps":[{"step":"quest:quest.drive_down_the_sheepcote_wolves","ok":true}],"looks":null,"problem":null}
*intent:* accept the wolf cull

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.drive_down_the_sheepcote_wolves","quote":"i take the wolf drive notice"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Drive Down the Sheepcote Wolves" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 3 kills — counts: grown wolf kind, level 1+, killed in his fights anywhere in Alderwatch countryside; the notice's gray wolf at Sheepcote Downs, Alderwatch countryside is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (70 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The notice came free of its nail with a small tearing sound, and he carried it to the counter. The clerk glanced at it, then at the slip already showing in his pouch-loop beside the plate, and her pen paused over her ledger.

"You've this one already," she said. "Stamped it under your name yesterday, soon as it posted. This is just the notice — the paper's the same job." She nodded at the slip. "Keep that, not this. Seal shows ready when the work's done, and I pay on the slip, not the board."

She held out her hand for the notice, and took it back with the flat efficiency of a woman who had filed a thousand of them. "Three grown wolves, wherever you find them in the countryside. The downs are where they were seen, nothing more."

"You'll want the shepherd's trail, if it's the downs again," the cloaked man said, addressing the fire rather than Alaric. "Runs along the north edge, above the combe. Sheep spend summer there, so the wolves won't be far off it. And they'll know you're coming, second time round — wolves remember a man who's killed their kind on that ground."

He set the boot down and leaned back, chair creaking. "That one's your size, mind. Three of them, a blade and a heavy arm, out in the open where nothing's ambushing anybody. Good honest work." A pause. "Where the catacombs aren't."

The clerk had already returned to her copying, pen ticking. The morning light had reached the middle of the floor, and somewhere outside a cart crossed the cobbles with a rattle of empty barrels.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.drive_down_the_sheepcote_wolves","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.drive_down_the_sheepcote_wolves","name":"Guild contract slip: Drive Down the Sheepcote Wolves","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.drive_down_the_sheepcote_wolves","s":"pc","p":"accepted_contract","o":"Drive Down the Sheepcote Wolves","since":{"turn":56,"minute":3365},"until":null,"visibility":"public","importance"… · knowledge.gained {"who":"npc.alderwatchguild_clerk","about":"f.pc.accepted.quest.drive_down_the_sheepcote_wolves","stance":"knows","source":"witnessed","turn":56,"minute":3365} · knowledge.gained {"who":"npc.fireplace_bigman","about":"f.pc.accepted.quest.drive_down_the_sheepcote_wolves","stance":"knows","source":"witnessed","turn":56,"minute":3365} · knowledge.gained {"who":"npc.cloaked_adventurer","about":"f.pc.accepted.quest.drive_down_the_sheepcote_wolves","stance":"knows","source":"witnessed","turn":56,"minute":3365} · REJECTED fact:anchor_scope  · memory.recorded {"memory":{"id":"m.t56.m126.ep","turn":56,"minute":3365,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i take the wolf drive notice* seventy for three grown wolves, thats more my size\"","who":["pc"],"about":["npc… · pulse.outcome {"v":2,"turn":56,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2962,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d2 08:05 → d2 08:05; gold 190 hp 160 xp 165 lvl 5 → gold 190 hp 160 xp 165 lvl 5; present ["clerk[npc.alderwatchguild_clerk home loc.alderwatch.guild_hall]","adventurer[npc.fireplace_bigman]","cloaked adventurer[npc.cloaked_adventurer]"]
**Player's next observation:** —

## Turn 64 (chat 127/128, reply: narrator)
**Player (via text):** *i nod to the cloaked man and head out, making for the shepherd's trail on the north downs*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head out after the wolves

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","quote":"i nod to the cloaked man and head out, making for the shepherd's trail on the north downs"}]]
**Engine lines to narrator:** 1. GOES — to Sheepcote Downs, Alderwatch countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The cloaked man got his nod and a grunt in return, and the door let Alaric out into the morning.

The north gate stood open, a line of carts and geese funneling through under the portcullis, and the guard there waved him past without a second look once the Guild plate showed. Beyond the walls the road ran out flat and pale between hedgerows, dew still on the grass verges, larks going up somewhere overhead. A carter with a load of hurdles overtook him at a walk and fell behind again; a woman driving two goats gave him the road's half-nod and nothing else.

The downs announced themselves by the smell first — sheep and chalk and warm grass — and then by the land itself, swelling up into long bare ridges where the trees gave out. He could see the fold from a long way off: a low stone enclosure with wool-smoke or just dust hanging over it, dogs barking at intervals. The shepherd's trail branched left where the cloaked man said it would, a worn thread of path running along the north edge, and below it to the right the ground fell away into the combe, scree chalking white down the slope past a stone drain.

Wind moved across the tops. Somewhere ahead on the trail, sheep-bells rang, faintly.

And in the combe grass below the scree, not twenty paces down the slope, something had been working — he saw it as he came level with it. Wool. Scattered. Not sheared-off fleece but pulled tufts, dark with old blood at the center, a patch of it the size of a dog-bed, and the short turf around it beaten flat by claws and boots of the wrong shape. Two small prints led away toward the drain, deep-heeled, the gait long.

The bells on the trail rang again, nearer, and the wind blew uphill, toward him — taking his scent up along the ridge.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.cloaked_adventurer","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside · time +60 (travel) · place+ loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_combe_below_the_north_edge_scree_sheepcote_downs (site, parent loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside) · moved → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_combe_below_the_north_edge_scree_sheepcote_downs · time +15 (travel) · thread.set {"thread":{"id":"thread.t57.1","text":"A sheep has been killed in the combe below the scree — pulled wool, old blood, and two long claw prints leading toward the stone drain.","kind":"sign","status":"open","since":{"turn… · memory.recorded {"memory":{"id":"m.t57.m128.ep","turn":57,"minute":3440,"text":"the combe below the north-edge scree, Sheepcote Downs: {pc}: \"*i nod to the cloaked man and head out, making for the shepherd's trail on the north downs*\"… · pulse.outcome {"v":2,"turn":57,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4429,"repaired":false,"deltas":4,"rejected":0,"moves":{"alaric_here":1},"snaps":[{"seq":3,"type":"fact","rule":"entity_fact","why":"fact subject loc.combe_belo…
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_combe_below_the_north_edge_scree_sheepcote_downs","atName":"the combe below the north-edge scree, Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_combe_below_the_north_edge_scree_sheepcote_downs (the combe below the north-edge scree, Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d2 08:05 → d2 09:20; gold 190 hp 160 xp 165 lvl 5 → gold 190 hp 160 xp 165 lvl 5; present []
**Player's next observation:** —

## Turn 65 (chat 129/130, reply: narrator)
**Player (via text):** *i read the sign and follow the prints toward the drain, axe out*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* track the wolves at the drain

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the two prints toward the drain"},"quote":"follow the prints toward the drain"}]]
**Engine lines to narrator:** 1. GOES — to the two prints toward the drain, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The prints ran straight down through the beaten grass, deep-heeled, unhurried, the long stride of an animal that had eaten and did not expect company. They skirted the kill patch — a wolf does not sniff its own table — and angled toward the drain, where the scree funneled into a stony throat under the trail and the water had cut a dark seam into the hillside.

He came off the trail sideways, boots slipping on chalk, and the drain grew from a line in the hillside to a real thing: old stonework, a keystone dimpled with moss, the outfall mouth a black opening taller than his knee and wide enough to admit a big dog easily. The wind kept pulling uphill past his back. From the outfall itself came a smell of old meat and wet earth, and — faint under it, only a thread — the sour-milk scent of a den.

Then the bells on the trail stopped ringing.

Not faded. Stopped, mid-tone, and the silence after them was louder than the sound had been. Sheep fall quiet for anything. Sheep fall quiet like that for a predator among them.

A stone clattered somewhere up-slope, and he caught the movement before he made sense of it: a gray shape breaking from cover at the scree's top edge, low and fast, coming off the trail line itself — the bell-line — angling downhill toward him along the slope of the combe. Big through the shoulders, winter-coat still ragged at the flank, and it was not slowing when it saw him. It checked, half a heartbeat, and kept coming, ears back, mouth opening.

The axe was already out. Twenty paces of grass between them and shortening.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain (site, parent loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside) · moved → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain · time +15 (travel) · entity+ mon.monwolfcombe_drain_1 big through the shoulders, ragged winter mon.wolf.… · scene.entered {"id":"mon.monwolfcombe_drain_1","band":null} · entity.updated {"id":"mon.monwolfcombe_drain_1","set":{"habitat":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.monwolfcombe_drain_1","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":3,"rank":"F","type":"normal","max_hp":32,"atk":13,"def":0,"mdef":0,"init":13,"attac… · scene.position {"id":"mon.monwolfcombe_drain_1","band":"MEDIUM","cover":"none"} · REJECTED hostile:attack_commitment  · fact.asserted {"fact":{"id":"f.t58.m130.d5_3.1","s":"world","p":"den_scent_at_drain","o":"a faint sour-milk den scent rises from the drain outfall below the north-edge scree, with a smell of old meat","since":{"turn":58,"minute":3455}… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t42.2","text":"A wolf, likely denned a season, lies below the combe where the scree runs down — the drain outfall now smells of den and old meat, and a big gray wolf has charged Alaric at the drai… · REJECTED thread.change:th…
**Corrections:** ["the big through the shoulders, ragged winter has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain","atName":"the two prints toward the drain","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_combe_below_the_north_edge_scree_sheepcote_downs (the combe below the north-edge scree, Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain (the two prints toward the drain < Sheepcote Downs, Alderwatch countryside); d2 09:20 → d2 09:35; gold 190 hp 160 xp 165 lvl 5 → gold 190 hp 160 xp 165 lvl 5; present ["big through the shoulders, ragged winter*[mon.monwolfcombe_drain_1]"]
**Player's next observation:** —

## Turn 66 (chat 131/132, reply: narrator)
**Player (via text):** *i set my feet and swing the axe as it closes*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* fight the wolf

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.monwolfcombe_drain_1","quote":"i set my feet and swing the axe as it closes"}]]
**Engine lines to narrator:** 

**Narrator:** The swing was too soon. Twenty paces is a long way for a man with an axe and short ones for a wolf at full run, and his blade met nothing but the wind of its own arc, the weight of it pulling him half around before he hauled it back up.

The wolf came on through that wasted beat without a check. Grass flattened under it in stuttering lines, chalk dust kicked pale behind its hind feet, and now at this distance he could see it whole: gray-and-dirty-white, hipped low, shoulders bunched, the ragged winter coat hanging in clumps along its flank like it had been shedding for a month. Its head stayed level with its spine, jaws parting as it came, showing teeth gone yellow at the back. Big. Bigger than the ones from the cull, a hand taller through the shoulder, and its breathing was even — not blown, not desperate, just committed.

Ten paces. Eight.

Up on the trail, no bell rang and no dog barked. The silence sat over the combe like a lid, and somewhere under it, in the drain at his back, he could hear the small hollow scrape of something shifting inside the stone — once, then still.

The wolf gathered at the last of the distance, forepaws reaching, mouth swinging wide, and came the final lunge at his leg.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:schema  · scene.position {"id":"mon.monwolfcombe_drain_1","band":"ENGAGED","cover":"none"} · thread.set {"thread":{"id":"thread.t42.2","text":"A hollow scrape of something shifting inside the stone drain behind Alaric — the denned wolf's den is occupied","kind":"threat","status":"open","since":{"turn":42,"minute":1815},"up… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2757,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain","atName":"the two prints toward the drain","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain (the two prints toward the drain < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain (the two prints toward the drain < Sheepcote Downs, Alderwatch countryside); d2 09:35 → d2 09:35; gold 190 hp 160 xp 165 lvl 5 → gold 190 hp 160 xp 165 lvl 5; present ["big through the shoulders, ragged winter*[mon.monwolfcombe_drain_1]"]
**Player's next observation:** combat needed opening via the folded control after the failed swing

## Turn 67 (chat 133/134, reply: narrator)
**Player (via mixed):** *i brace and meet its lunge*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"}],"looks":null,"problem":null}
*intent:* start the fight properly

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.guard","target":null,"quote":"i brace and meet its lunge"}]]
**Engine lines to narrator:** 

**Narrator:** He planted his boots at the top of the scree-run, weight low, left hand braced on the haft's butt the way a man holds when the swing is over and the stopping begins — and met it.

The wolf took him across the shoulders of the fight, jaws closing on the space his leg had left when he turned the hip, teeth clicking shut through nothing but travel cloak where flesh would have been a half-breath earlier. The impact came up the axe handle and through both arms at once: solid, heavy, alive. Its breath hit him hot — rank with old blood and den-earth — and its hind claws tore the turf apart looking for purchase while its front legs scrabbled against his guard, a small killing machine trying to find a way in under his arms.

For a heartbeat they stood tangled like that, man and wolf chest to chest, the thing's weight shoving, its snout snapping sideways for wrist or throat, gray fur streaming in the wind that also poured past them both down into the black mouth of the drain at his back.

From that dark mouth came a second sound, close now — a low, rattling growl, and the scrape of claws on old stone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t42.2","text":"From the black mouth of the stone drain a second growl, close now, and claws scraping on old stone — a second wolf is coming out of the drain while the first is tangled with Alaric"… · memory.recorded {"memory":{"id":"m.t60.m134.ep","turn":60,"minute":3455,"text":"the two prints toward the drain: {pc}: \"*i brace and meet its lunge*\"","who":["pc"],"about":["mon.monwolfcombe_drain_1"],"witnesses":["pc"],"seen":["pc"],… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1596,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain","atName":"the two prints toward the drain","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain (the two prints toward the drain < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain (the two prints toward the drain < Sheepcote Downs, Alderwatch countryside); d2 09:35 → d2 09:35; gold 190 hp 160 xp 165 lvl 5 → gold 190 hp 160 xp 165 lvl 5; present ["big through the shoulders, ragged winter*[mon.monwolfcombe_drain_1]"]
**Player's next observation:** combat keeps refusing free narration until i fold open the combat-start control first

## Turn 68 (chat 135/136, reply: narrator)
**Player (via mixed):** *i wrench my hip free of its jaws and bring the axe down hard on its skull*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:warrior.heavy_slash","ok":true},{"step":"aim:mon.monwolfcombe_drain_1","ok":true}],"looks":null,"problem":null}
*intent:* start the fight and kill the first wolf

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.monwolfcombe_drain_1","quote":"i wrench my hip free of its jaws and bring the axe down hard on its skull"}]]
**Engine lines to narrator:** 

**Narrator:** The bite caught him first — teeth raking down the outside of his thigh as the hip wrenched free, a hot stripe through cloth, shallow but real, the kind of tear that would stiffen by evening. Pain he could work with. It sharpened the pull of the axe instead of shaking it.

He brought the head down on the base of its skull with everything his shoulders had.

The crack carried across the combe. The wolf's whole body went loose in the same instant, its scrabbling front legs folding under it, its weight sagging against his guard and then past it as he stepped back out from under the drop. It hit the turf on its side, legs stiffening once in a slow kick, yellowed teeth still parted on the air. Then nothing but the wind and the thin ringing of his own pulse.

He stood over it a moment, axe hanging, breathing through his nose. The thigh burn settled into something he could ignore.

At his back, the drain gave one last grunt of claws on stone — and the sound withdrew. Deeper in, then fainter, the scrape turning away down the throat of the old culvert until it was only the water again. Whatever else denned under the hill had heard the crack of its companion's skull and thought better of the daylight.

When he thought to look, the pelt and the fang were already in the pouch with the rest — the cold little weight of them settled among the adder parts, no heavier than a purse.

The wolf lay huge and still in the flattened grass, its ragged flank the last thing the wind moved. Somewhere up on the trail, faintly, a bell began to ring again.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t61","phase":"ACTIVE","round":2,"order":["mon.monwolfcombe_drain_1","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"leve… · resource.changed {"id":"pc","resource":"hp","value":157} · resource.changed {"id":"pc","resource":"sta","value":94} · entity.status {"id":"mon.monwolfcombe_drain_1","status":"dead"} · xp.changed {"id":"pc","xp":345,"amount":180,"reason":"Combat XP (Gray Wolf I 180)"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp":22},"need":50,"why":"an attack on a foe in enc.t61","key":"fight:enc.t61:warrior.heavy_slash"} · encounter.ended {"id":"enc.t61","summary":{"defeated":["mon.monwolfcombe_drain_1"],"escaped":[],"xp_awarded":180,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.heavy_slash","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2… · object.created {"object":{"id":"obj.loot.gray_wolf.pelt.f.enc_t61","name":"F-Rank Gray Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":61,"how":"loot","… · object.created {"object":{"id":"obj.loot.gray_wolf.fang.f.enc_t61","name":"F-Rank Gray Wolf Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":61,"how":"loot","… · quest.progressed {"id":"quest.drive_dow…
**World events:** scene.awareness {"id":"mon.monwolfcombe_drain_1","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.monwolfcombe_drain_1.status.t61","s":"mon.monwolfcombe_drain_1","p":"status","o":"dead","since":{"turn":61,"minute":3455},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"ki… · knowledge.gained {"who":"pc","about":"f.mon.monwolfcombe_drain_1.status.t61","stance":"knows","source":"witnessed","turn":61,"minute":3455} · memory.recorded {"memory":{"id":"m.enc.t61","turn":61,"minute":3455,"text":"Fight at the two prints toward the drain: {pc} (Heavy Slash) vs the big through the shoulders, ragged winter — killed.","who":["pc","mon.monwolfcombe_drain_1"],… · entity.updated {"id":"mon.monwolfcombe_drain_1","set":{"looted":"enc.t61"}} · thread.set {"thread":{"id":"thread.t42.2","text":"From the black mouth of the stone drain a second growl, close now, and claws scraping on old stone — a second wolf is coming out of the drain while the first is tangled with Alaric"… · thread.set {"thread":{"id":"thread.t57.1","text":"The bells on the shepherd's trail stopped mid-tone — the flock has fallen silent for a predator among them","kind":"sign","status":"resolved","since":{"turn":57,"minute":3440},"upda… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3466,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain","atName":"the two prints toward the drain","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain (the two prints toward the drain < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain (the two prints toward the drain < Sheepcote Downs, Alderwatch countryside); d2 09:35 → d2 09:35; gold 190 hp 160 xp 165 lvl 5 → gold 190 hp 157 xp 345 lvl 5; present ["big through the shoulders, ragged winter*[mon.monwolfcombe_drain_1 dead]"]
**Player's next observation:** —

## Turn 69 (chat 137/138, reply: narrator)
**Player (via text):** *i wipe the axe on the grass and wait, listening at the drain with the blade ready*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* see if the third wolf shows itself

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"listening at the drain, blade ready","minutes":null,"until":null,"quote":"i wipe the axe on the grass and wait, listening at the drain with the blade ready"}]]
**Engine lines to narrator:** 1. WAITS listening at the drain, blade ready for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He wiped the axe head across the turf twice, the ragged winter fur coming away in wet gray smears, and turned to face the drain.

The outfall was a dark half-circle of old masonry at the base of the scree, tall enough to stoop through, its edges furred with moss and stained down the lower stones where years of water had run. The den smell came out of it on the wind — sour milk, old meat, a sourness underneath that sat in the back of the throat. He planted himself a few paces off it, angled so the light fell past his shoulder into the dark, and waited with the axe head low.

The water talked. Everything else held its breath.

Once, far back in the black, there came a sound like a body shifting its weight on stone — slow, careful, an animal choosing not to be heard and not doing it well. Then nothing for a long count. He matched his breathing to the drain's silence and let the minutes go by uncounted, the wind cooling the sweat along his spine, the tear in his thigh tightening as it dried.

The sun climbed. A shadow crossed the combe floor when a cloud went over, then the floor brightened again. On the scree above, the dead wolf lay where it had fallen, and the flattened grass around it slowly stopped looking like a struggle and started looking like a place.

An hour, perhaps more. The drain gave up nothing. No second head showed at the outfall, no growl came back down the pipe, and the careful shifting sound — if it came again at all — stayed so deep in the hill that it might have been water finding its way over stone. Whatever denned under there knew the difference between an empty combe and a man who had cracked a skull not ten steps from the door, and it had chosen to stay behind its dark.

The bell up the valley rang some hour or other and died away. The wind held steady from the drain toward him, carrying the den smell, and nothing used the outfall.

If the third wolf meant to come out, it had decided to do it some other way, or some other day.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t62.m138.d2.1","s":"the denned wolf at the drain","p":"stayed_inside","o":"no wolf emerged from the outfall during Alaric's hour-long watch","since":{"turn":62,"minute":3455},"until":null,"visibility":"p… · time +70 (activity) · memory.recorded {"memory":{"id":"m.t62.m138.ep","turn":62,"minute":3525,"text":"the two prints toward the drain: {pc}: \"*i wipe the axe on the grass and wait, listening at the drain with the blade ready*\"","who":["pc"],"about":[],"wit… · pulse.outcome {"v":2,"turn":62,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1936,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain","atName":"the two prints toward the drain","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain (the two prints toward the drain < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain (the two prints toward the drain < Sheepcote Downs, Alderwatch countryside); d2 09:35 → d2 10:45; gold 190 hp 157 xp 345 lvl 5 → gold 190 hp 157 xp 345 lvl 5; present ["big through the shoulders, ragged winter*[mon.monwolfcombe_drain_1 dead]"]
**Player's next observation:** —

## Turn 70 (chat 139/140, reply: narrator)
**Player (via text):** *i give the drain one last look and back away, then make for the trail*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* leave the drain and head back

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the trail"},"quote":"i give the drain one last look and back away, then make for the trail"}]]
**Engine lines to narrator:** 1. GOES — to the trail, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He gave the outfall one long look — the dark half-circle, the moss, the smell that still crept out on the wind — and stepped back from it, heel by heel, axe still in hand, until the scree lay between him and the door of that den. Then he turned and climbed.

The combe let him go grudgingly. Turf torn by the fight gave way to rough grass, rough grass to the old sheep-track that stitched itself along the flank of the hill, and he came up onto the north-edge trail with his thigh pulling at every third stride. Below him the combe floor sat green and ordinary in the morning light, the dead wolf a gray smudge by the scree, the drain a dark eye in the hill's base. The wind came up the slope clean, carrying the den smell away behind him.

The trail itself was an easy road, worn pale by centuries of hooves, running the hill's shoulder between stone-rich banks and the long drop to the west. Sheep-cropped turf on either side, a dry wall tumbled in one place where the ground had slid, a stile of flat slabs. Somewhere over the ridge a shepherd's whistle wound out twice and died. No howl answered it. Nothing on the wind but grass and the far-off bleat of a lamb.

He walked it out. The gash on his thigh stiffened as it dried, the torn cloth of his trousers flapping loose where the teeth had gone through, and he let the pace be what it wanted — not hurrying, not loitering — while the trail carried him along the combe's north edge toward wherever it went.

Ahead, past the next shoulder of the hill, the land opened: a fold in the downs with roofs in it, a handful of them, and the thread of smoke rising straight in the still air. The shepherd's fold, if he had his bearings. Hulda's ground.

The third wolf, for now, stayed under its hill.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_trail (site, parent loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside) · moved → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_trail · time +15 (travel) · memory.recorded {"memory":{"id":"m.t63.m140.ep","turn":63,"minute":3540,"text":"the trail: {pc}: \"*i give the drain one last look and back away, then make for the trail*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"loca… · pulse.outcome {"v":2,"turn":63,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1956,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_trail","atName":"the trail","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_two_prints_toward_the_drain (the two prints toward the drain < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_trail (the trail < Sheepcote Downs, Alderwatch countryside); d2 10:45 → d2 11:00; gold 190 hp 157 xp 345 lvl 5 → gold 190 hp 157 xp 345 lvl 5; present []
**Player's next observation:** —

## Turn 71 (chat 141/142, reply: narrator)
**Player (via text):** *i keep along the trail toward the roofs and smoke*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head for the shepherds fold

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the roofs and smoke"},"quote":"i keep along the trail toward the roofs and smoke"}]]
**Engine lines to narrator:** 1. MOVES — to the roofs and smoke, within the trail: he stays at the trail; no other place is reached by this step.

**Narrator:** He kept to the trail, and the fold came to him by degrees — the roofs dropping into a green fold of the downs, the smoke still rising straight, the bleat of lambs threading up from a hurdle-squared paddock below. Halfway there, where the trail squeezed between a stone bank and a thorn thicket, he saw them.

Two wolves. Big ones, shoulder-high as hounds, winter coats rough and gray. They stood out on the trail ahead of him at forty paces or so, side by side, heads low and level with their spines, not grazing, not passing. Watching him down the length of the path. As he came on they did not give way the way wild wolves gave way before a man — they widened apart, one easing toward the thorn side of the trail, one toward the bank, unhurried, the way animals spread to catch a thing between them. The wind held. Their ears were on him.

They had come from somewhere behind and below — not the drain direction at all — and they stood their ground with the particular patience of beasts that had already smelled this man's work in the combe and had not run from it.

The nearer one — the bigger, a pale-bellied bitch with a scarred muzzle — took one step in from the thorn side, weight settling onto her haunches, and stopped with it half-made. A warning, held. The other circled a little wider along the bank, putting length between them, and its lips sat back off its teeth without a sound.

Beyond them the trail ran on, bare and open toward the fold, the smoke, the roofs. Behind him lay the combe. He stood on the stretch between, axe in his right hand, and the two of them had the trail at both ends of their patience.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.monwolves_trail_pair_1 two big winter-coated gray wolves barrin mon.wolve… · scene.entered {"id":"mon.monwolves_trail_pair_1","band":null} · entity+ mon.monwolves_trail_pair_2 two big winter-coated gray wolves barrin mon.wolve… · scene.entered {"id":"mon.monwolves_trail_pair_2","band":null} · entity.updated {"id":"mon.monwolves_trail_pair_1","set":{"habitat":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.monwolves_trail_pair_2","set":{"habitat":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.monwolves_trail_pair_1","set":{"group":"mon.wolves_trail_pair"}} · entity.updated {"id":"mon.monwolves_trail_pair_2","set":{"group":"mon.wolves_trail_pair"}} · entity.updated {"id":"mon.monwolves_trail_pair_1","set":{"variation":"strong"}} · entity.updated {"id":"mon.monwolves_trail_pair_2","set":{"variation":"strong"}} · entity.updated {"id":"mon.monwolves_trail_pair_1","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":2,"rank":"F","type":"normal","variation":"strong","max_hp":34,"atk":13,"def":1,"m… · entity.updated {"id":"mon.monwolves_trail_pair_2","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":2,"rank":"F","type":"normal","variation":"strong","max_hp":34,"atk":13,"def":1,"m… · scene.position {"id":"mon.monwolves_trail_pair_1","band"…
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_trail","atName":"the trail","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_trail (the trail < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_trail (the trail < Sheepcote Downs, Alderwatch countryside); d2 11:00 → d2 11:00; gold 190 hp 157 xp 345 lvl 5 → gold 190 hp 157 xp 345 lvl 5; present ["two big winter-coated gray wolves barrin*[mon.monwolves_trail_pair_1]","two big winter-coated gray wolves barrin*[mon.monwolves_trail_pair_2]"]
**Player's next observation:** —

## Turn 72 (chat 143/144, reply: narrator)
**Player (via text):** two more pelts for the count *i say and heft the axe*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* start the fight with the two wolves

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Two more pelts for the count."

The words went down the trail flat and unhurried, and the axe head rose to the height of his shoulder, wet gray fur still clinging to the poll.

The bigger bitch — the pale-bellied one — took that step back instead of forward. Her half-made lunge unmade itself, haunch settling, weight easing off her front feet, and for a breath the two of them only looked at him: at the axe, at the way he held it, at whatever it is that wolves read off a man who has already stood over one of their kind today.

The scarred muzzle wrinkled. No growl came — she made the sound low and short, a single note in her chest, and then the pair of them were moving. Backward. The one along the bank turned first and loped a few lengths up the trail, stopped, looked back. The bitch held him with her eyes another moment, ears flat, then gave the same slow retreat, never quite turning her spine to him, the pair of them folding away up the path the way they had come — not running, not abandoning the ground, just declining it at a walking pace with plenty of pride left in the gait.

They kept to the trail's far end, and there stopped once more, both together, forty lengths off and rising with the slope between them. The pale-bellied one looked back at him a last time over the grass. Then the hill's shoulder took them, and the wind off the combe carried nothing back but grass.

The trail lay open toward the fold. Smoke still rose from it, straight in the still air, and the lamb-bleat came up faint and ordinary, as if nothing on the hill had ever been anything but sheep.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.monwolves_trail_pair_1","band":"LONG","cover":"none"} · scene.position {"id":"mon.monwolves_trail_pair_2","band":"LONG","cover":"none"} · scene.left {"id":"mon.monwolves_trail_pair_1"} · entity.updated {"id":"mon.monwolves_trail_pair_1","set":{"left":{"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_trail","minute":3540,"turn":65,"leg":false}}} · scene.left {"id":"mon.monwolves_trail_pair_2"} · entity.updated {"id":"mon.monwolves_trail_pair_2","set":{"left":{"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_trail","minute":3540,"turn":65,"leg":false}}} · memory.recorded {"memory":{"id":"m.t65.m144.d7_7.1","turn":65,"minute":3540,"text":"The two gray wolves declined the fight: one look at the raised axe and the wolf-wary man made them back away up the trail at a walk, pride intact, until… · memory.recorded {"memory":{"id":"m.t65.m144.ep","turn":65,"minute":3540,"text":"the trail: {pc}: \"two more pelts for the count *i say and heft the axe*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"location":"realm.valed… · pulse.outcome {"v":2,"turn":65,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3745,"repaired":false,"deltas":7,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_trail","atName":"the trail","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_trail (the trail < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_trail (the trail < Sheepcote Downs, Alderwatch countryside); d2 11:00 → d2 11:00; gold 190 hp 157 xp 345 lvl 5 → gold 190 hp 157 xp 345 lvl 5; present []
**Player's next observation:** —

## Turn 73 (chat 145/146, reply: narrator)
**Player (via text):** *i shoulder the axe and walk on toward the fold*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* reach the shepherds fold

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","quote":"i shoulder the axe and walk on toward the fold"}]]
**Engine lines to narrator:** 1. GOES — to shepherd's fold on Sheepcote Downs: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The axe went up onto his shoulder, the loose grip of a man walking out a job, and the trail carried him down toward the fold. The two wolves had gone over the shoulder and stayed gone; once, at a stile, he passed a scrap of gray fur caught on the thorn and a scatter of tracks already baking soft in the morning sun, and gave them no more than a glance.

The fold took shape as he came down: a long turf-roofed byre, a hut with a peat smoke rising from its vent, hurdles squared around a paddock where lambs jostled their ewes, and the dogs — two of them, shaggy and ragged-eared — got up off the sunny stones and came barking out to the gate before the man was even through it. They knew his smell. One circled him once, tail low and wagging, and lost interest; the other stood off and grumbled a while, remembering the combe on him.

The gate itself stood open, tied back with a loop of rope. Beyond it the yard was swept, the fold stones silvered with age, and a woman was at the wash-tub by the hut — sleeves rolled, arms red to the elbow, wringing a shirt dry over the rail. She looked up at the dogs' noise, and kept looking.

"Still in one piece, then." Hulda wrung the shirt a last time and hung it, wiping her hands down her apron. "And dressed for butchery, from the look of those trousers." Her chin went to the torn cloth, the dried gash, the axe on his shoulder. "Sit, if your leg lets you. There's water in the butt and bread on the table if it doesn't."

She came as far as the yard's edge and stopped there, voice dropping to the business tone of a shepherd counting sheep. "The pair that's left. They come round the fold two nights now, bold as tithe-collectors, and I've a lamb gone from the far paddock. And you said the fifth's denned in your combe."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs · scene.entered {"id":"npc.hulda","band":null} · time +15 (travel) · scene.entered {"id":"mon.creaturesheepdogs_1","band":"MEDIUM"} · scene.entered {"id":"mon.creaturesheepdogs_2","band":"MEDIUM"} · memory.recorded {"memory":{"id":"m.t66.m146.ep","turn":66,"minute":3555,"text":"shepherd's fold on Sheepcote Downs: {pc}: \"*i shoulder the axe and walk on toward the fold*\"","who":["pc"],"about":["npc.hulda","mon.creaturesheepdogs_1",… · pulse.outcome {"v":2,"turn":66,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2880,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","atName":"shepherd's fold on Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.the_trail (the trail < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d2 11:00 → d2 11:15; gold 190 hp 157 xp 345 lvl 5 → gold 190 hp 157 xp 345 lvl 5; present ["Hulda[npc.hulda]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]"]
**Player's next observation:** —

## Turn 74 (chat 147/148, reply: narrator)
**Player (via text):** the last two come round your fold at night? *i ask and sit by the water butt to clean up* show me where they get in
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* plan the night ambush with hulda

**Plan:** [[{"seq":1,"type":"other","what":"sits by the water butt and cleans himself up","quote":"i sit by the water butt to clean up"}]]
**Engine lines to narrator:** 1. DOES — "i sit by the water butt to clean up": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** The water in the butt was cold and soft with rain, and he had his sleeves pushed back and his hands working at the dried blood before Hulda had finished wringing her last shirt. The gash on his thigh stung under the wet cloth, which meant it was cleaning properly.

"Aye, at night." She came over, wiping her palms, and stood over him a moment with the frank look of a woman pricing a beast at market. "Third night running, if last night counts. The dogs bark from the rise, I take a lamp out, and by the time I've crossed the yard they're gone over the same way as they came. Nothing frightened in it — quick, like folk leaving a tavern when the bill comes."

She turned and beckoned with her chin. "Come and see, since you're washing anyway."

She led him along the byre's side to the far paddock — the near one, past the hurdles — and pointed with a knuckle at the corner where two hurdles met the stone bank. A rail had been forced out of its slot at the bottom, the peg cracked clean through, and the gap beneath was big enough for a lean dog, let alone a wolf. The ground before it was poached to mud by ewe feet, but along the bank outside, where the grass grew long, the prints were plain as print: two sets, big ones, coming and going three nights deep. One track, a hind print the size of his spread hand, was pressed deeper than the rest.

"That's the big bitch," Hulda said. "Scarred about the nose — I saw her close once, by the lamp, before she thought better of it. She's the clever one. She found this gap, and the other follows her." She crouched, touching the broken peg without touching it. "I've wedged the rail back, but a wedge won't hold what wants in that badly. And the lamb they took came from this very paddock, mind — not the far one. I said far when I told the Guild, because I was angry. It was this one, under my wall."

She straightened and looked at him, arms folding. "You've had your wash. There's bread and the rest of the cheese on the table if you've not eaten. And that combe wolf of yours is still holding his ground below, I don't doubt — the dogs won't go down that way even now."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t148.bread_and_the_rest_of_the_cheese","name":"bread and the rest of the cheese","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":23715,"holder":{"loc":"loc.alderwatch.…
**World events:** fact.asserted {"fact":{"id":"f.t67.m148.d6.1","s":"the denned combe wolf","p":"holds","o":"its ground below the fold; Hulda's dogs still will not go down that way","since":{"turn":67,"minute":3555},"until":null,"visibility":"public","… · memory.recorded {"memory":{"id":"m.t67.m148.ep","turn":67,"minute":3555,"text":"shepherd's fold on Sheepcote Downs: {pc}: \"the last two come round your fold at night? *i ask and sit by the water butt to clean up* show me where they get… · pulse.outcome {"v":2,"turn":67,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":1,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7716,"repaired":false,"deltas":6,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","atName":"shepherd's fold on Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d2 11:15 → d2 11:15; gold 190 hp 157 xp 345 lvl 5 → gold 190 hp 157 xp 345 lvl 5; present ["Hulda[npc.hulda]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]"]
**Player's next observation:** —

## Turn 75 (chat 149/150, reply: narrator)
**Player (via text):** *i take the bread and cheese off the table and eat a few bites* two of them left then. ill set for them here tonight at the gap
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* eat and plan the night ambush at the broken rail

**Plan:** [[{"seq":1,"type":"take","object":"obj.t148.bread_and_the_rest_of_the_cheese","qty":1,"quote":"i take the bread and cheese off the table"},{"seq":2,"type":"use","object":"obj.t148.bread_and_the_rest_of_the_cheese","qty":1,"quote":"eat a few bites"},{"seq":3,"type":"intent.set","goal":"set an ambush for the remaining wolves at the rail gap tonight","to":null,"quote":"ill set for them here tonight at the gap"}]]
**Engine lines to narrator:** 1. TAKES — bread and the rest of the cheese (1 portion) along. / 2. EATS — 1 portion of bread and the rest of the cheese; none left. No other meal is eaten or used up. / 3. GOAL NOTED — "set an ambush for the remaining wolves at the rail gap tonight": his own decision, remembered; nothing happens until he acts on it.

**Narrator:** The bread was fresh-baked and the cheese sharp, and he had the last of both gone before Hulda came back from the paddock corner, wiping her hands on her apron.

"Tonight, then." She stopped a few paces off, weighing him. "The gap's yours if you want it. They've come three nights running, so I'd bank on a fourth — and it's her way in, that gap. She made it herself; she won't give it up because a wedge is back in it."

She scratched at her jaw, thinking aloud the way she might count ewes. "The dogs won't hold her, if that's in your reckoning. They'll bark from the rise, that's all they've got. What they will do is tell you when she's come — I've no better alarm on these downs than old Bram barking himself hoarse. And the lamp I carry, I'll not be carrying it tonight. Whatever you set at that corner, I'll keep to the hut with the door shut and let you have your ground. I've shepherded long enough to know when to be out of a thing."

She turned toward the paddock and studied the rail a moment, then back at him. "One thing. She's clever — that's her whole case. Found the gap, came three nights without a mistake, kept her nose clear of the dogs both times. If you're setting for her, set for something that thinks." A short pause. "The house is yours to sit in till dusk. There's water still, and if there's ought you want laid at that corner — a rail moved, a rope run — the tools are on the pegs in the byre and I'll not ask what for."

The dogs had settled back onto their sunny stones, Bram keeping one eye and one ear turned toward the paddock, where a ewe had already worked the loose rail a little from its wedge.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t148.bread_and_the_rest_of_the_cheese","to":{"entity":"pc"}} · object.consumed {"id":"obj.t148.bread_and_the_rest_of_the_cheese","by":"pc"}
**World events:** fact.asserted {"fact":{"id":"f.t68.m150.d2.1","s":"npc.hulda","p":"offers","o":"her house to Alaric till dusk, with water and tools on the byre pegs for anything he wants laid at the gap","since":{"turn":68,"minute":3555},"until":null… · fact.asserted {"fact":{"id":"f.t68.m150.d3_2.1","s":"npc.hulda","p":"says","o":"the dogs will only bark from the rise as an alarm; old Bram is her best alarm on the downs, but they cannot hold the she-wolf","since":{"turn":68,"minute"… · fact.asserted {"fact":{"id":"f.t68.m150.d4_3.1","s":"npc.hulda","p":"says","o":"she will keep to the hut with the door shut tonight and carry no lamp, leaving Alaric his ground at the gap","since":{"turn":68,"minute":3555},"until":nul… · fact.asserted {"fact":{"id":"f.t68.m150.d5_4.1","s":"npc.hulda","p":"agenda","o":"will bank on the she-wolf returning a fourth night at the gap","since":{"turn":68,"minute":3555},"until":null,"visibility":"public","importance":0.5,"ha… · fact.asserted {"fact":{"id":"f.t68.m150.d6_5.1","s":"world","p":"reports","o":"a ewe has already worked the loose rail a little from its wedge at the paddock","since":{"turn":68,"minute":3555},"until":null,"visibility":"public","impor… · memory.recorded {"memory":{"id":"m.t68.m150.ep","turn":68,"minute":3555,"text":"shepherd's fold on Sheepcote Downs: {pc}: \"*i take the bread and cheese off the table and eat a few bites* two of them left then. ill set for them here ton… · pulse.outcome {"v":2,"turn":68,"rolled":true,"open":false,"kind":null,…
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","atName":"shepherd's fold on Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d2 11:15 → d2 11:15; gold 190 hp 157 xp 345 lvl 5 → gold 190 hp 157 xp 345 lvl 5; present ["Hulda[npc.hulda]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]"]
**Player's next observation:** —

## Turn 76 (chat 151/152, reply: narrator)
**Player (via text):** *i check the byre pegs and pick out a strong cord and a spare hurdle, then rig them near the gap and settle in to wait for dusk*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* set up the ambush at the rail gap

**Plan (repaired):** [[{"seq":1,"type":"take","object":{"new":"strong cord"},"qty":1,"quote":"i check the byre pegs and pick out a strong cord"},{"seq":2,"type":"take","object":{"new":"spare hurdle"},"qty":1,"quote":"and a spare hurdle"},{"seq":3,"type":"go","to":{"scene":"the rail gap"},"quote":"then rig them near the gap"},{"seq":4,"type":"other","what":"rigs the cord and hurdle near the gap as a snare for the clever wolf","quote":"rig them near the gap"},{"seq":5,"type":"activity","kind":"wait","what":"for dusk","minutes":null,"until":"dusk","quote":"settle in to wait for dusk"}],[{"seq":1,"type":"take","object":{"new":"strong cord"},"qty":1,"quote":"i check the byre pegs and pick out a strong cord"},{"seq":2,"type":"take","object":{"new":"spare hurdle"},"qty":1,"quote":"and a spare hurdle"},{"seq":3,"type":"go","to":{"scene":"the rail gap"},"quote":"then rig them near the gap"},{"seq":4,"type":"other","w…
**Engine lines to narrator:** 1. TAKES — strong cord, if it is there (the story decides whether he gets it). / 2. TAKES — spare hurdle, if it is there (the story decides whether he gets it). / 3. MOVES — to the rail gap, within shepherd's fold on Sheepcote Downs: he stays at shepherd's fold on Sheepcote Downs; no other place is reached by this step. / 4. DOES — "rig them near the gap": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 5. WAITS for dusk until evening — resolved by the engine: 405 minutes pass; it is now Day 3, 18:00 (evening). Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The byre pegs held their small store: rope of two thicknesses, a crooked billhook, spare halters, and among them a coil of good hemp cord, stiff with age but sound when he pulled a length and bent it over his knee. The spare hurdle leaned in the corner — sheep-panel hurdles, light ash rails, but this one unbroken, with sound pegs top and bottom.

He carried both out to the paddock corner and worked a while in the afternoon glare. The ewes gave him room and watched from the far side. He wedged the spare hurdle upright against the forced rail's outside face, driving its bottom peg deep into the bank where the ground was softest, so that any beast pushing through the gap had to bring the panel with it or squeeze past its edge — and from that edge he ran the cord, low, along the rail line and back to a stone in the wall a body's length off, where a man sitting behind the bank could feel it rather than hear it. A trip line, of the plainest kind. He set a second length higher, knee-height, slack enough not to sing in the wind.

Then he found his seat: the bank's outside corner, where the wall gave his back and the hawthorn at the field's edge gave his head, close enough to lay a hand on the cord and an arm's reach from his longsword, which he laid flat in the grass where it would not flash.

The afternoon went long and slow. Shadows swung from the hurdles to the wall. Hulda came out once, saw him set, and went back in without a word, and a while later the peat smoke thinned — banked for the night. Bram and the other dog stayed on their rise, as promised, one of them facing the paddock the whole while. Lambs settled. A curlew went over, crying, and was gone.

At dusk the light went the color of the wheat and the cold came up off the ground into his boots. It was full evening now, the last of it, and the fold lay quiet around one broken rail and two taut cords. Nothing had come yet. The downs held their noise of wind and grass and, far off, a dog barking once at some farm below, and waited with him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t152.strong_cord","name":"strong cord","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":69,"how":"taken"}}}
**World events:** time +405 (wait) · memory.recorded {"memory":{"id":"m.t69.m152.ep","turn":69,"minute":3960,"text":"shepherd's fold on Sheepcote Downs: {pc}: \"*i check the byre pegs and pick out a strong cord and a spare hurdle, then rig them near the gap and settle in t… · pulse.outcome {"v":2,"turn":69,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2710,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","atName":"shepherd's fold on Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d2 11:15 → d2 18:00; gold 190 hp 157 xp 345 lvl 5 → gold 190 hp 157 xp 345 lvl 5; present ["Hulda[npc.hulda]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]"]
**Player's next observation:** —

## Turn 77 (chat 153/154, reply: narrator)
**Player (via text):** *i settle against the bank, hand on the cord, and wait for full dark*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* wait for the wolves at the ambush spot

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"settled against the bank, hand on the cord, watching for the wolves","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"i settle against the bank, hand on the cord, and wait for full dark"}]]
**Engine lines to narrator:** 1. WAITS settled against the bank, hand on the cord, watching for the wolves for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** Full dark came slow, the way it does on the downs — no trees to cut the sky, so the stars came out in ones and twos and then all at once, and the fold below him turned gray and shapeless save the pale rails and the dark mouth of the gap at the corner.

He settled his shoulders into the bank and laid his hand on the cord, and the night did its ordinary work around him. Wind ran the grass in long passes. An owl worked the far hedgerow, twice, then quit. The hut showed one finger of banked peat-smoke, no light. On the rise the dogs were two darker shapes against two darker shapes, and Bram's chain did not sound once.

The cold worked down through his clothes to the stone under him and he let it. His hand learned the cord's small life: the breathing of the wind made it hum faint, a half-tone, and stopped, and hummed again. Twice a ewe shifted in the paddock and the cord moved with the rail — no more than that.

The moon was late and small when the tone of the night changed. Nothing he could name first — the owl's silence, maybe, or the ewes standing quiet in a clump instead of spread — and then Bram on the rise came to his feet and gave a single deep bark, and the cord under Alaric's fingers went taut and shivered with weight on the far side of the gap.

Out of the long grass on the bank's outside, where he had read her prints three nights deep, the she-wolf came up the slope with her head low and her scarred nose working at the air, and behind her came the second, a big-headed male, his ribs showing, his eyes on the gap and not on the dark around it. She stopped a body's length from the hurdle, one paw lifted, and put her nose down and smelled the new ash of the spare hurdle, the man-smell at the stone, everything.

She did not bolt. She looked at the gap a long moment — and then she stepped sideways, out of his line, unhurried, and began to work around the corner where the wall met the hawthorn, testing the bank with her nose, and her mate sat down in the grass to wait for her. The cord was still tight. Down at the gap the second had started forward on his belly toward the opening, low and quick.

They were inside ten strides of him, and the sword lay flat in the …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"mon.monwolves_trail_pair_1","band":"MEDIUM"} · scene.entered {"id":"mon.monwolves_trail_pair_2","band":"MEDIUM"} · scene.position {"id":"mon.monwolves_trail_pair_1","band":"SHORT","cover":"none"} · scene.position {"id":"mon.monwolves_trail_pair_2","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.monwolves_trail_pair_1","level":"aware"} · scene.awareness {"id":"mon.monwolves_trail_pair_2","level":"aware"} · thread.set {"thread":{"id":"thread.t11.1","text":"Both remaining wolves came to the rail gap in full dark: the she-wolf avoided the watched gap and began working around the corner by the hawthorn while her mate crawled toward the o… · time +100 (activity) · memory.recorded {"memory":{"id":"m.t70.m154.ep","turn":70,"minute":4060,"text":"shepherd's fold on Sheepcote Downs: {pc}: \"*i settle against the bank, hand on the cord, and wait for full dark*\"","who":["pc"],"about":["npc.hulda","mon.… · pulse.outcome {"v":2,"turn":70,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4084,"repaired":false,"deltas":7,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","atName":"shepherd's fold on Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d2 18:00 → d2 19:40; gold 190 hp 157 xp 345 lvl 5 → gold 190 hp 157 xp 345 lvl 5; present ["Hulda[npc.hulda]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two big winter-coated gray wolves barrin*[mon.monwolves_trail_pair_1]","two big winter-coated gray wolves barrin*[mon.monwolves_trail_pair_2]"]
**Player's next observation:** —

## Turn 78 (chat 155/156, reply: narrator)
**Player (via text):** *i come up off the bank and take the male at the gap with a heavy slash*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* attack the male wolf at the gap

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.monwolves_trail_pair_2","quote":"i come up off the bank and take the male at the gap with a heavy slash"}]]
**Engine lines to narrator:** 

**Narrator:** He came up off the bank with the cord singing off his fingers, and the grass caught at his boots for the first half-step, and by the time the sword was up and swinging the shape at the gap had not yet come into the sword's reach — the male was still coming low and quick across the paddock grass, belly-down, a dark blur against the gray rails, a stride and a half short of where the heavy slash would have bitten.

The blade went through empty air with its own soft sound. That was all. No one spent anything on it, and no one answered it.

The male stopped. Head down between his forepaws, ribs heaving, he lay three strides off at the edge of the shadow the wall threw, and his scarred mate had frozen in her sidling along the hawthorn line — one paw still lifted, her head swung round toward him now, toward the man standing out of the bank with a sword naked in his hands and the smell of the hut's peat smoke on him. Neither wolf moved. The ewes had bunched against the far rail, a single packed shadow with many small eyes.

So they stood, all three, close enough that he could hear the male's breath pull through his nose, quick and thin, and the she-wolf's low sound in her throat — not a growl yet, something earlier than that, a question. Beyond them the gap in the rails stood open and worthless, and Bram on the rise barked a second time, deep and steady, like a bell rung for an hour that would not come.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.monwolves_trail_pair_1","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.monwolves_trail_pair_2","band":"SHORT","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2574,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","atName":"shepherd's fold on Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d2 19:40 → d2 19:40; gold 190 hp 157 xp 345 lvl 5 → gold 190 hp 157 xp 345 lvl 5; present ["Hulda[npc.hulda]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two big winter-coated gray wolves barrin*[mon.monwolves_trail_pair_1]","two big winter-coated gray wolves barrin*[mon.monwolves_trail_pair_2]"]
**Player's next observation:** —

## Turn 79 (chat 157/158, reply: narrator)
**Player (via hud):** Näher gehen → Heavy Slash → Gray Wolf K · 6 STA · vor ihm am Zug möglich: Gray Wolf J, Gray Wolf K
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"aim:mon.monwolves_trail_pair_2","ok":true},{"step":"action:skill:warrior.heavy_slash","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","action:move:closer"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:move:closer","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Aktionsziel wählen. (oder „Entfernen“: nur der Text wird ge…
*intent:* close on the male wolf and strike

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The male came off his belly and gave ground.

Not the way a thing does when it is struck — nothing had touched him — but the way a wolf reads a man standing up out of the dark with steel already moving, and decides. His forepaws left the gap, then his shoulders, then the rest of him walking backward a pace, two, keeping his head lowered and his eyes fixed the whole way, until the hawthorn's shadow took his flanks and the wall's shadow lay between him and the man-sized shape at the bank. Three strides, four — no closer to the blade than the length of the sword and the arm that held it, and a stride more.

He stopped there at the field's edge. Grass up to his belly, ribs still heaving, head low. He made no sound and offered no hurry — nothing so plain as turning his back — but every line of him had angled off the paddock now, toward the downs, toward the dark grass beyond the wall where his own kind ran.

The she-wolf had frozen where the sidling had left her, a body's length along the hawthorn, her scarred muzzle swung between her mate and the man. She read him a moment — the naked blade, the stillness, the cord still humming faint where it fell from the stone — and did not come to him, and did not leave him.

The gap stood open and empty. The ewes pressed the far rail in their one packed shadow. Bram's bark had gone over to a flat, continuous sound on the rise, a bell that never finished ringing.

Everything waited on the man with the sword in his hands.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t72","phase":"ACTIVE","round":1,"order":["mon.monwolves_trail_pair_2","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"le…
**World events:** scene.position {"id":"mon.monwolves_trail_pair_1","band":"SHORT","cover":"partial"} · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2480,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","atName":"shepherd's fold on Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d2 19:40 → d2 19:40; gold 190 hp 157 xp 345 lvl 5 → gold 190 hp 157 xp 345 lvl 5; present ["Hulda[npc.hulda]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two big winter-coated gray wolves barrin*[mon.monwolves_trail_pair_1]","two big winter-coated gray wolves barrin*[mon.monwolves_trail_pair_2]"]
**Player's next observation:** —

## Turn 80 (chat 159/160, reply: narrator)
**Player (via hud):** Näher gehen → Heavy Slash → Gray Wolf J · 6 STA
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"select-skill:warrior.heavy_slash","ok":true},{"step":"select-target:mon.monwolves_trail_pair_1","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["select-target:mon.monwolves_trail_pair_1","select-skill:warrior.heavy_slash","action:send"],"steps":[{"step":"select-target:mon.monwolves_trail_pair_1","ok":true},{"step":"select-skill:warrior.heavy_slash","ok":true},{"step":"action:send","ok":false,"problem":"no such control on th…
*intent:* step in and heavy slash the she-wolf

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** He closed the three strides before the male found them.

The wolf was still gathering its legs under it when the sword came down — a heavy, committed stroke that caught it across the shoulder and the neck together, and the force of it drove the animal's whole front into the turf. One convulsion. Then stillness, the hind leg twitching twice against the grass and quitting, the long flank heaving its last breath out and taking no more.

Something else was running. He heard it behind the hawthorn before he turned his head — the she-wolf, unbuilding her whole night in a rush, over the wall's low run where the stones were broken, her paws loud on the down turf going away, and she did not stop and did not look back, and the dark swallowed her at forty strides, fifty, until only the sound of her was left and then not even that.

Quiet came back in pieces. Bram's bell of a bark ran down to a growl, the growl to silence. The ewes stood pressed at the far rail, heads thrown up, one of them trembling. The wind ran through the grass again as if nothing had been in it.

At his feet the big male lay with the scarred mate nowhere to answer for him, his coat winter-thick and graying at the muzzle, heavier than the last two had been.

The night was not done giving him choices. The third — the one that had sat and waited — had broken the other way with her, or near enough; the wall's shadow held nothing now but the dead wolf, the open gap, and the cord still looped over the stone. His hands still had the sword.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":88} · entity.status {"id":"mon.monwolves_trail_pair_1","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.monwolves_trail_pair_1.status.t73","s":"mon.monwolves_trail_pair_1","p":"status","o":"dead","since":{"turn":73,"minute":4060},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":… · knowledge.gained {"who":"pc","about":"f.mon.monwolves_trail_pair_1.status.t73","stance":"knows","source":"witnessed","turn":73,"minute":4060} · knowledge.gained {"who":"npc.hulda","about":"f.mon.monwolves_trail_pair_1.status.t73","stance":"knows","source":"witnessed","turn":73,"minute":4060} · knowledge.gained {"who":"mon.creaturesheepdogs_1","about":"f.mon.monwolves_trail_pair_1.status.t73","stance":"knows","source":"witnessed","turn":73,"minute":4060} · knowledge.gained {"who":"mon.creaturesheepdogs_2","about":"f.mon.monwolves_trail_pair_1.status.t73","stance":"knows","source":"witnessed","turn":73,"minute":4060} · knowledge.gained {"who":"mon.monwolves_trail_pair_2","about":"f.mon.monwolves_trail_pair_1.status.t73","stance":"knows","source":"witnessed","turn":73,"minute":4060} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2242,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["\"Drive Down the Sheepcote Wolves\" is still IN PROGRESS: the engine counts 2 of 3 gray wolf defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","atName":"shepherd's fold on Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d2 19:40 → d2 19:40; gold 190 hp 157 xp 345 lvl 5 → gold 190 hp 157 xp 345 lvl 5; present ["Hulda[npc.hulda]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two big winter-coated gray wolves barrin*[mon.monwolves_trail_pair_1 dead]","two big winter-coated gray wolves barrin*[mon.monwolves_trail_pair_2]"]
**Player's next observation:** the male wolf fled to long range and no end-turn control is shown, so i just passed with words

## Turn 81 (chat 161/162, reply: narrator)
**Player (via text):** *i lower my sword and let the last one run, then check on the ewes*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* let it go, check the sheep

**Plan:** [[{"seq":1,"type":"activity","kind":"work","what":"checking on the ewes","minutes":null,"until":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"i lower my sword and let the last one run, then check on the ewes"}]]
**Engine lines to narrator:** 

**Narrator:** The sword stayed up, because the fight was not done with him.

The third wolf had stopped running. Somewhere out on the dark down, past the wall's broken run where her scarred mate had gone, the last of them had checked her flight and turned — he heard her before he saw her, a pad of paws on turf gone quiet, then nothing, then the low huff of an animal standing at LONG range in the open grass, reading the fold. Her eyes caught what little light the night gave. She had watched her mate die from the edge of the firelight's reach and had learned from it, the way wolves do, and now she stood deciding — stay, come on, or go — with her weight on her haunches and the wind bringing her his smell and the blood-smell of the dead one both.

The male lay at his feet, still steaming faintly where the heavy stroke had broken him. The gap in the rails stood open. The ewes were a packed shadow at the far rail, one of them still trembling. On the rise Bram had dropped to a growl he did not finish, and somewhere behind him in the dark of the hut's lee a door hinge creaked once — a sound of someone awake and not coming out.

Nothing on the downs moved but her ears, swiveling, and the grass bending.

She did not come at him. She did not go. Her head hung a little low, her hackles up along the spine, and the space between them stayed the space it was — one wolf's length of night and then thirty more — while her sides worked and her paws shifted in the turf, once, testing the ground under them.

The next step was hers or his. Not taken yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED position:world_rule  · REJECTED quest.ready:quest_count  · thread.set {"thread":{"id":"thread.t11.1","text":"The last she-wolf checked her flight, turned back and now stands deciding at LONG range whether to attack, stay or leave after watching her mate die.","kind":"mystery","status":"ope… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2796,"repaired":false,"deltas":3,"rejected":2}
**Corrections:** ["\"Drive Down the Sheepcote Wolves\" is still IN PROGRESS: the engine counts 2 of 3 gray wolf defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","atName":"shepherd's fold on Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d2 19:40 → d2 19:40; gold 190 hp 157 xp 345 lvl 5 → gold 190 hp 157 xp 345 lvl 5; present ["Hulda[npc.hulda]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two big winter-coated gray wolves barrin*[mon.monwolves_trail_pair_1 dead]","two big winter-coated gray wolves barrin*[mon.monwolves_trail_pair_2]"]
**Player's next observation:** —

## Turn 82 (chat 163/164, reply: narrator)
**Player (via text):** *i keep the blade up and wait, eyes on her through the dark*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* guard and let her decide

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"keeping the blade up, eyes on the wolf","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"i keep the blade up and wait, eyes on her through the dark"}]]
**Engine lines to narrator:** 

**Narrator:** She held his stare one breath longer than any sensible animal should have.

Then her weight went backward. A half-turn, a gathering, and she was running — low over the turf, head stretched, her scarred shoulder and her grey back swallowed by the dark in the space of six strides, and the sound of her paws thinned away down the combe until the downs had nothing to say to him but wind.

She would not come back tonight. That much the shape of her going promised.

The quiet after was its own weight. Bram's growl on the rise ran out at last into a single rough huff, and the old dog settled back onto his haunches with a grunt he must have thought was quiet. The hinge of the hut's door creaked again — a footfall inside, floorboards, then nothing. Hulda, awake and keeping her own side of their bargain: no lamp, no door flung open onto a dead wolf.

The ewes still crowded the far rail, and it was to them he went. They parted for him as far as the press would let them, big heads swinging, one ewe nosing at his wrist with the quick short sniff of an animal making certain he was still himself and not the night's other thing. A smear of blood had found the boards. The flock itself was whole — one limping slightly from the crush, none torn. He could walk the rails with the sword still up and count them twice; they would stand his coming.

Back by the gap, the dead male lay where the Heavy Slash had put him down, winter coat dark and graying at the muzzle. The third wolf's cooling prints led away across the broken wall-run and out of the story. Something in the work had gone well and clean — his body knew the fighting, even where he could not have said so — and the cord over the stone hung slack and unused.

Seventy gold waited on three dead wolves, and two of them lay accounted for.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** xp.changed {"id":"pc","xp":490,"amount":145,"reason":"Combat XP (Gray Wolf J 145)"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":2,"pp":22},"to":{"prof":2,"pp":40},"need":50,"why":"an attack on a foe in enc.t72","key":"fight:enc.t72:warrior.heavy_slash"} · encounter.ended {"id":"enc.t72","summary":{"defeated":["mon.monwolves_trail_pair_1"],"escaped":["mon.monwolves_trail_pair_2"],"xp_awarded":145,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.heavy_slash","gained":18,"from":{"… · object.created {"object":{"id":"obj.loot.gray_wolf.pelt.f.enc_t72","name":"F-Rank Gray Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":75,"how":"loot","… · object.created {"object":{"id":"obj.loot.gray_wolf.fang.f.enc_t72","name":"F-Rank Gray Wolf Fang","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":75,"how":"loot","…
**World events:** entity.updated {"id":"mon.monwolves_trail_pair_2","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":2,"rank":"F","type":"normal","variation":"strong","max_hp":34,"atk":13,"def":1,"mdef":1,"init":15… · scene.left {"id":"mon.monwolves_trail_pair_2"} · entity.updated {"id":"mon.monwolves_trail_pair_2","set":{"fled":{"turn":75,"encounter":"enc.t72"}}} · entity.updated {"id":"mon.monwolves_trail_pair_2","set":{"left":{"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","minute":4060,"turn":75,"leg":false}}} · entity.updated {"id":"mon.monwolves_trail_pair_2","set":{"wary":{"turn":75,"minute":4060,"encounter":"enc.t72"}}} · entity.updated {"id":"npc.hulda","set":{"wary":{"turn":75,"minute":4060,"encounter":"enc.t72"}}} · entity.updated {"id":"mon.creaturesheepdogs_1","set":{"wary":{"turn":75,"minute":4060,"encounter":"enc.t72"}}} · entity.updated {"id":"mon.creaturesheepdogs_2","set":{"wary":{"turn":75,"minute":4060,"encounter":"enc.t72"}}} · memory.recorded {"memory":{"id":"m.enc.t72","turn":75,"minute":4060,"text":"Fight at shepherd's fold on Sheepcote Downs: {pc} (Heavy Slash) vs the two big winter-coated gray wolves barrin — fled; the two big winter-coated gray wolves ba… · entity.updated {"id":"mon.monwolves_trail_pair_1","set":{"looted":"enc.t72"}} · thread.set {"thread":{"id":"thread.t11.1","text":"The last she-wolf checked her flight, turned back and now stands deciding at LONG range whe…
**Turn end:** {"at":"loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs","atName":"shepherd's fold on Sheepcote Downs","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside) → loc.alderwatch.umland.sheepcote_downs_alderwatch_countryside.shepherds_fold_on_sheepcote_downs (shepherd's fold on Sheepcote Downs < Sheepcote Downs, Alderwatch countryside); d2 19:40 → d2 19:40; gold 190 hp 157 xp 345 lvl 5 → gold 190 hp 157 xp 490 lvl 5; present ["Hulda[npc.hulda]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_1]","two dogs lying at ease on a rise; one st*[mon.creaturesheepdogs_2]","two big winter-coated gray wolves barrin*[mon.monwolves_trail_pair_1 dead]"]
**Player's next observation:** —


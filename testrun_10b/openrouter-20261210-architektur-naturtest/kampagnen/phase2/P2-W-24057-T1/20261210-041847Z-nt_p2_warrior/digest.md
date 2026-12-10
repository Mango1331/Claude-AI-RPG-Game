# Digest 20261210-041847Z-nt_p2_warrior (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** #create Warrior
*intent:* Choose Warrior class

**System panels:** [SYSTEM]
Unknown command #create. Use #help.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM]
Unknown command #create. Use #help.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** #create is not a valid command; need the actual menu syntax.

## Turn 2 (chat 3/4, reply: system)
**Player:** #help
*intent:* Find the correct creation command

**System panels:** [SYSTEM // HELP]
#status              — full current status (alias #stats)
#skills              — all known Skills
#skill <name>        — full Skill definition with current values
#feats               — lifetime career and exceptional deeds
#class               — Base Class, growth, evolution
#passives            — Passive slots, his Passives and developments offered to him
#domain              — …
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // HELP]
#status              — full current status (alias #stats)
#skills              — all known Skills
#skill <name>        — full Skill definition with current values
#feats               — lifetime career and exceptional deeds
#class               — Base Class, growth, evolution
#passives            — Passive slots, his Passives and developments offered to him
#domain              — Domain state
#equipment           — equipped Gear and totals
#bag                 — inventory and coin (alias #inventory)
#item <name>         — Item definition
#quests              — known Quests
#quest <name>        — Quest details
#effects             — active effects
#effect <name>       — effect details
#combat              — encounter audit (read-only)
#system <question>   — mechanics question answered by the System
#equip <item>        — equip an item from the bag
#unequip <slot or item> — take off worn gear (into the bag)
#take <object id> [n] — take a free object from the ground here
#drop <inventory id> [n] — put something from the bag down here
#use <inventory id>  — a healing item or food, outside a fight
#rest <minutes>      — choose a duration, e.g. #rest 30 or #rest 2h, or #rest until dawn / #rest until morning
#assign <STAT> <n>   — spend free Stat Points outside a fight (state-changing)
#abandon <learning id> — give up a learning goal for good; its place is free (state-changing)
#pay <card id>       — pay exactly that payment card (alone in the message)
#npc <name>          — what Alaric knows about someone
#log [n]             — Alaric's recent memories
#journal             — goals, places known by report, open and settled threads
#map                 — the rooms and ways of the dungeon you are in, as far as you know them
#audit               — rolls, rejected reports and corrections of the last turn; integrity of the campaign record
#help                — this list
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** #help lists no #create command; class choice seems to be made by plain declaration.

## Turn 3 (chat 5/6, reply: system)
**Player:** I choose Warrior as my base class.
*intent:* Select the Warrior class in the creation menu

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
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** Class selected; starter gear equips once step 2 completes.

## Turn 4 (chat 7/8, reply: system)
**Player:** I choose Heavy Slash and Guard.
*intent:* Complete Warrior creation with two starter skills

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
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** Creation complete: Warrior with Heavy Slash and Guard, 50 gold, level 1.

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I head to the Adventurers' Guild in town to register as a new adventurer.
*intent:* Travel to the Guild and register

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I head to the Adventurers' Guild in town"},{"seq":2,"type":"guild.register","needs":1,"quote":"to register as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The walk took him through streets still waking: a carter cursing a stalled wheel by the bridge, the reek of the tanneries sharpening as the wind shifted. The Guild hall stood on a low rise above the road, a squat building of dark timber and fieldstone with a sword-and-staff emblem in bronze on the door, dulled by years of thumbs.

Inside, it smelled of lamp oil and old smoke. A woman behind the counter was arguing with a tanner over a receipt; a boy swept the flagstones with more enthusiasm than results. The clerk, a lean man with a grey stubble and ink to the wrist, finished the tanner's receipt, stamped it, and turned to Alaric.

"New face. Registering?"

He nodded toward the counter, where a palm-sized plate of dark steel lay in a wooden tray, and a measuring stone of some pale grain sat beside it. "Twenty gold, the one-time fee. That gets you on the rolls, a Novice plate, first crack at the board there." A nod toward the far wall, where five notices hung on iron hooks. "Board's just been posted this morning, so it's fresh. Now — the plate." He tapped the measuring stone. "You'll touch that, and it reads your strength honestly. F to S. The Guild reads that number, we don't grant it. What the stone says is what the back of your plate won't show — only your name and hall. Nobody in the trade asks what you are and what the stone says is nobody's business but yours and the wall ledger."

He slid the tray a little closer, then folded his hands. "Twenty gold, and you touch the stone. That's the whole ceremony. Ready when you are."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.cull_the_kemps_downs_wolf_pack","title":"Cull the Kemp's Downs Wolf Pack","kind":"guild_contract","client":"Sheepwrights' Common of Ashbridge","giver":null,"rank":"Novice","level":3,"qtype":"standar… · quest.created {"quest":{"id":"quest.clear_the_old_barley_barn_of_the_hornet_nest","title":"Clear the Old Barley Barn of the Hornet Nest","kind":"guild_contract","client":"Barley Barn Ciderhouse","giver":null,"rank":"Novice","level":4,… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens, Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard"… · quest.created {"quest":{"id":"quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","title":"Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut ","kind":"guild_contract… · quest.created {"quest":{"id":"quest.the_lantern_left_at_fenlow_cairn","title":"The Lantern Left at Fenlow Cairn","kind":"guild_contract","client":"Widow Haldis of the Weavers' Row, Ashbridge","giver":null,"rank":"Novice","level":2,"qt… · object.created {"object":{"id":"obj.t10.measuring_stone","name":"measuri…
**World events:** moved → loc.ashbridge.guild_hall · time +15 (travel) · place+ loc.ashbridge.umland.the_sheep_walks_of_kemps_downs_north_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_sheep_walks_of_kemps_downs_north_of_ashbridge","set":{"populations":[{"anchor":"wolf","species":"downs wolf","levels":[1,3]}]}} · place+ loc.ashbridge.umland.the_derelict_barley_barn_on_the_verge_south_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_derelict_barley_barn_on_the_verge_south_of_ashbridge","set":{"populations":[{"anchor":"arthropod","species":"common hornet","levels":[4,7]}]}} · place+ realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (wilderness, parent realm.duskreach) · place.updated {"id":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","set":{"populations":[{"anchor":"serpent","species":"serpent","levels":[1,1]}]}} · place+ loc.ashbridge.umland.fenlow_cairn (site, parent loc.ashbridge.umland) · REJECTED fact:guild_canon  · entity+ npc.ashbridge_guild_clerk clerk lean man with grey stubble, ink to the w · scene.entered {"id":"npc.ashbridge_guild_clerk","band":null} · entity.updated {"id":"npc.ashbridge_guild_clerk","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_ashbridge_guild_cler.occupation.20102188.t3","s":"npc.ashbridge_guild_clerk","p":"occupation","o":"clerk","since":{"turn":3,"minute":…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:20; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.ashbridge_guild_clerk home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I pay the clerk twenty gold, touch the measuring stone, and register as a new adventurer.
*intent:* Register at the Guild

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"I pay the clerk twenty gold, touch the measuring stone, and register as a new adventurer"},{"seq":2,"type":"take","object":"obj.t10.measuring_stone","qty":1,"quote":"touch the measuring stone"},{"seq":3,"type":"use","object":"obj.t10.measuring_stone","qty":1,"quote":"touch the measuring stone"}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold"},"quote":"I pay the clerk twenty gold"},{"seq":2,"type":"take","object":"obj.t10.measuring_stone","qty":1,"quote":"touch the measuring stone"},{"seq":3,"type":"use","object":"obj.t10.measuring_stone","qty":1,"quote":"touch the measuring stone"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it. / 2. TAKES — measuring stone along. / 3. USES — measuring stone (a tool: it stays with him, not used up; the story tells what it achieves). Using it gives him no Skill, no Learning Progress and no new ability or power: the engine books those, and it booked none here.

**Narrator:** The coins crossed the counter with a dull clatter, twenty gold counted out of his pouch into the clerk's waiting palm. The man didn't count it twice; he swept it into a drawer, pulled a ledger toward him, and dipped his pen.

"Name's written how?"

He took it down in a quick, cramped hand, then turned the ledger so Alaric could see the line — his name, Ashbridge hall, the day — and stamped it. "Touch the stone."

The pale grain was cool under his palm and faintly rough, like river-worn rock. For a heartbeat nothing happened. Then a thin glow ran up through it from his fingertips and settled into a soft, steady light, no brighter than a candle. The clerk read it without leaning in.

"F. Fair enough — everyone starts somewhere." He said it without judgment, the way a man reads weather. "Stone's an honest friend like that."

He reached beneath the counter, came up with a palm-sized plate of dark steel, and set it on the worn wood. The emblem was struck into its face — sword, staff, plain round shield — bronze inlay gone nearly the color of the steel itself. He turned it over with one finger: the back bore the name, the hall, a registry number.

"That's yours. Don't lose it — a replacement's another fee, and the rolls don't forget." He slid the plate across, then nodded at the board on the far wall, five notices still hanging fresh on their iron hooks, morning light from the window falling across them. "Fresh as of dawn. Take a look whenever you like. A word to the wise: nothing on a Novice board is kind, it's just small."

The boy with the broom had stopped sweeping to watch, and wandered off again when the business was done.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"… · object.moved {"id":"obj.t10.measuring_stone","to":{"entity":"pc"}}
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":560},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.ashbridge_guild_clerk","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":560} · knowledge.gained {"who":"npc.ashbridge_guild_clerk","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":560} · memory.recorded {"memory":{"id":"m.t4.m12.ep","turn":4,"minute":560,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I pay the clerk twenty gold, touch the measuring stone, and register as a new adventurer.\"","who":["pc"],"about":["… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3512,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:20 → d0 09:20; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.ashbridge_guild_clerk home loc.ashbridge.guild_hall]"]
**Player's next observation:** Registration confirmed; coin now 30 gold.

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I pick up my Novice plate and walk over to the board, reading all five notices to see what contracts are available.
*intent:* Read the Novice contract board

**Plan:** [[{"seq":1,"type":"take","object":"obj.guild_plate","qty":1,"quote":"I pick up my Novice plate"},{"seq":2,"type":"board.read","rank":null,"quote":"walk over to the board, reading all five notices to see what contracts are available"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild plate already. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Kemp's Downs Wolf Pack** (4) · 4 kills total · reported individuals L1–3 · kills are a total contract goal, not enc…

**Narrator:** The plate went into his hand — heavier than it looked, the steel taking the warmth of his palm slowly. The clerk was already half-turned to the next matter, so Alaric crossed the worn flagstones to the board alone.

The five notices hung on iron hooks, paper crisp, the ink still sharp. He read them in the morning light from the window.

Two were culls. A wolf pack on the sheep walks north of the city, four animals, eighty gold, posted by the Sheepwrights' Common. A serpent down at the reed beds of Miller's Slough where the dye workers cut their reeds — one beast, thirty gold, the smallest sum on the board and the smallest job with it.

The hornet notice was the biggest number — a hundred and twenty gold for clearing a great nest out of the derelict Barley Barn south of town, three hornets — but the reported sizes on it ran heavier than anything else hanging there, and the paper itself had been posted higher, like something the clerk expected to sit untouched a while.

The Mossback Warrens job was the Guild's own: clear the first level of the goblin tunnels half a day east, ninety gold, with the risk line written plainly — groups, and things deeper than the label.

And one that was no hunt at all. A widow on Weavers' Row wanted her late husband's tin lantern brought back down from Fenlow Cairn, where he'd carried it last autumn and never returned with it. Sixty gold for a walk and a search.

The broom-boy had drifted over again, sweeping nothing near the board, craning his neck at the papers. The tanner was gone; the hall had gone quiet around the reading.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.ashbridge_guild_clerk","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_the_kemps_downs_wolf_pack","quest.clear_the_old_barley_barn_of_the_hornet_nest","quest.clear_mossback_warrens_level_1","quest.cull_one_serpent_at_the_reed…
**World events:** place.updated {"id":"loc.ashbridge.umland.the_sheep_walks_of_kemps_downs_north_of_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Kemp's Downs Wolf Pack","turn":5,"minute… · place.updated {"id":"loc.ashbridge.umland.the_derelict_barley_barn_on_the_verge_south_of_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Old Barley Barn of the Hornet Ne… · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens, Level 1","turn":5,"minute":560}} · place.updated {"id":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull one serpent at the reed beds of Mil… · place.updated {"id":"loc.ashbridge.umland.fenlow_cairn","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Lantern Left at Fenlow Cairn","turn":5,"minute":560}} · entity+ npc.ashbridge_broom_boy broom-boy hall boy sweeping nothing, craning his n · scene.entered {"id":"npc.ashbridge_broom_boy","band":null} · fact.asserted {"fact":{"id":"f.npc_ashbridge_broom_boy.occupation.98cce6bf.t5","s":"npc.ashbridge_broom_boy","p":"occupation","o":"broom-boy","since":{"turn":5,"minute":560},"until":null,"visibility":"public","importance":0.5,"hard":f… · …
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:20 → d0 09:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.ashbridge_guild_clerk home loc.ashbridge.guild_hall]","broom-boy[npc.ashbridge_broom_boy]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I take the Miller's Slough serpent contract off the board and accept it with the clerk, asking him for directions to the reed beds.
*intent:* Take the easiest Novice contract and get directions

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","quote":"I take the Miller's Slough serpent contract off the board and accept it with the clerk"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut " at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 serpent killed at the reed beds of Miller's Slough, where the dye workers cut reeds.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The paper came off its hook with a dry rasp. He carried it to the counter, and the clerk read it, dipped his pen, and entered the contract in the ledger — the hall's copy in one column, Alaric's name against it in the next. Then the slip itself went under the stamp and came out marked, the Guild seal dark on the paper.

"There. Yours now." He slid the stamped slip across the counter. "Thirty gold at the desk when it's done. Bring the slip back — that's your proof, no need to drag anything messy through my door."

He straightened, thinking for a moment, then drew a rough line on the back of a scrap with his pen: the river road, a ford, a branch south.

"Miller's Slough is south and east, an hour's walk if the road's not mud. Take the river road out the south gate, follow it until the second ford — you'll know it by the flagstones in the water. Cross, and there's a cart track running along the old mill race. Follow that to where the ground goes soft and the reeds start. The dye workers cut there most mornings — one of them posted the notice, or their overseer did. Ask for Renn. Careful of the footing once you're off the track; the slough's deep enough to swallow a boot and keep it." He paused, pen still in hand. "Serpents in the reeds mostly take the fish and the frogs. Sometimes a hand that goes where a hand shouldn't. That's why the job exists."

The broom-boy had drifted close enough to hear, and piped up from behind his broom. "You're going after the snake? solo?"

The clerk shot him a look that settled the question before Alaric could answer, and the boy went back to sweeping — though not far, and not very hard.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","name":"Guild contract slip: Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut … · quest.progressed {"id":"quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","objective":"REACH the reed beds of Miller's Slough","status":"open"}
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","s":"pc","p":"accepted_contract","o":"Cull one serpent at the reed beds of Miller's Slough, where th… · knowledge.gained {"who":"npc.ashbridge_guild_clerk","about":"f.pc.accepted.quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","stance":"knows","source":"witnessed","turn":6,"minute":560} · knowledge.gained {"who":"npc.ashbridge_broom_boy","about":"f.pc.accepted.quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","stance":"knows","source":"witnessed","turn":6,"minute":560} · REJECTED person.new:ambient  · scene.awareness {"id":"npc.ashbridge_guild_clerk","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m16.ep","turn":6,"minute":560,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I take the Miller's Slough serpent contract off the board and accept it with the clerk, asking him for directions to… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2742,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:20 → d0 09:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.ashbridge_guild_clerk home loc.ashbridge.guild_hall]","broom-boy[npc.ashbridge_broom_boy]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I answer the broom-boy on my way out: "Yes, solo — that's the point of the job." Then I head out the south gate and follow the river road toward the second ford.
*intent:* Travel to Miller's Slough for the serpent contract

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the second ford on the river road"},"quote":"I head out the south gate and follow the river road toward the second ford"}]]
**Engine lines to narrator:** 1. GOES — to find the second ford on the river road, here in Ashbridge: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** "Solo's the point of the job." The broom-boy stopped mid-sweep, mouth open, and Alaric was past him and out into the street before anything came of it.

Morning in Ashbridge was well and truly awake. The south gate street ran downhill between leaning gable ends, past a smith with his hammer already going and a woman hauling a handcart of turnips, and the smell of the town at this hour was woodsmoke and wet flour and, near the gate, the sourness of the cattle pens. The guards at the south arch barely looked up — a glance at the sword at his hip, and a nod — and then the road opened out along the river.

The river road was packed earth, dry from days without rain, and it ran with the water on his left, willows at the bank and beyond them the brown gleam of the current. Carts came the other way now and then, hay and barrels, a drover with six geese that hissed at him from a wicker cage. The walking was easy.

The first ford came within half an hour: a wide shingle spit where the water spread thin over stones, a mule team mid-crossing, water to their knees. He kept to the road and kept walking. The second ford was farther, a good while past, where the clerk had said — flagstones laid in the streambed, dark and slanted under the current, a worn track dipping down to them from both banks.

The light had gone from morning toward noon by then, and the air off the water carried the first hint of green rot and dyestuff from downstream — south, where the track on the far bank ran along the old mill race, toward the reeds.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t7.m18.ep","turn":7,"minute":560,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I answer the broom-boy on my way out: \"Yes, solo — that's the point of the job.\" Then I head out the south gate an… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3036,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:20 → d0 09:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.ashbridge_guild_clerk home loc.ashbridge.guild_hall]","broom-boy[npc.ashbridge_broom_boy]"]
**Player's next observation:** HUD still shows Guild hall at 09:20 despite the travel narration; newest result is authoritative so I treat travel as pending until confirmed.

## Turn 10 (chat 19/20, reply: narrator)
**Player:** I cross the second ford and follow the cart track along the old mill race until I reach the reed beds, then ask for Renn.
*intent:* Reach Miller's Slough and find Renn

**Plan:** [[{"seq":1,"type":"go","to":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","quote":"I cross the second ford and follow the cart track along the old mill race until I reach the reed beds"}]]
**Engine lines to narrator:** 1. GOES — to the reed beds of Miller's Slough, where the dye workers cut reeds: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The flagstones took him over the river at a slow, careful pace, the current shoving at his shins through the gaps, and then the near bank gave onto the cart track and the walk went on.

The mill race ran beside the track, a straight channel of slow green water, its old sluice gates furred with weed. Beyond it the ground began to change. First the grass went ranker, coarser, then came patches of standing water where frogs plopped off the mud at the sound of his boots, and then the reeds started in earnest — a pale grey-brown stand of them, head high in places, spreading out along the slough until it merged with the far haze. The smell was the dye-smell from before, close now: bitter, mineral, with the rot underneath it. Cut stubble showed in patches where the workers had been, stalks chopped at knee height in neat squares.

The first sign of the workers was the squeal of an oiled wheelbarrow, somewhere off in the reeds. The second was a stack of bundled reeds on the track ahead, heaped like hay, and beside it three knives driven upright into a stump with the yet-to-cut pile going green and pale behind them.

"Hello?" The voice was a woman's, from the reeds to the left, and then she came out with the barrow — a broad, brown-armed woman in a leather apron gone black at the front, sleeves rolled to the shoulder, reed sap drying on her hands. She looked him over: the sword, the armor, the way he stood. "If you're wanting day work at the cutting, the answer's no, we're full up."

She tilted her head. "If you're the Guild — the snake — I'm Renn."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.ashbridge_guild_clerk","set":{"at":"loc.ashbridge.guild_hall"}} · entity.updated {"id":"npc.ashbridge_broom_boy","set":{"at":"loc.ashbridge.guild_hall"}} · moved → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds · place.updated {"id":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","set":{"known":"visited","visited":{"turn":8,"minute":560}}} · time +60 (travel) · place+ loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (site, parent realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds) · moved → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds · time +15 (travel) · entity+ npc.renn Renn · scene.entered {"id":"npc.renn","band":null} · fact.asserted {"fact":{"id":"f.npc_renn.occupation.51029494.t8","s":"npc.renn","p":"occupation","o":"reed cutter","since":{"turn":8,"minute":635},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narra… · knowledge.gained {"who":"npc.renn","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":8,"minute":635} · memory.recorded {"memory":{"id":"m.t8.seen.npc.renn","turn":8,"minute":635,"text":"first saw {pc} at the reed beds of Miller's Slough, where the dye workers cut reeds","who":["npc.renn","pc"],"witnesses":["npc.renn"],"seen":["npc.renn"]… · memory.recorded {"memory":{"id":"m.t8.m20.ep","turn":8,"minute":635,"text":"the reed beds of Miller's…
**Turn end:** {"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 09:20 → d0 10:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Renn[npc.renn]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player:** "I'm the Guild serpent contract," I tell Renn. "Where have the serpents been seen lately?"
*intent:* Get serpent sighting details from Renn

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Guild contract." Renn set the barrow down with a thump and wiped her hands on her apron, which moved the sap stains around without improving anything. "Good. Took them long enough. We lose a morning every time one of the cutters steps wrong."

She pointed down the slough with her chin. "Seen lately — two days back, big one, out past the third cut square. Where the water goes from knee-deep to waist-deep and there's that old sunken punt, half under. It took a goose off the mud in front of six of us. Long as a fence rail, black-backed, and quick — quicker than Tam, and Tam's quick." She bent and dragged a stub of reed from her barrow, then used it to scratch lines in the wet mud of the track: the track, the race, the cut squares, a rough mark past the third. "Here. You're standing about there."

She straightened and looked at him again, longer this time.

"It's not the only one, mind. We see the young ones sunning on the stubble most warm days — those we can shoo. The big one's the problem. It's got clever about the barrows, comes up the cut channels when the wheel squeaks, thinking we're stupid enough to leave a basket." She shrugged. "Maybe you are not."

Down in the reeds, the wheelbarrow of another worker squealed somewhere off to the right, and Renn's head turned toward the sound before she looked back at him.

"If you're going out there, walk the cut squares — the cut ground holds, the uncut mud doesn't. And if the reeds go quiet, all quiet, no frogs, no birds — that's when it's moving. You'll hear it before you see it or you won't see it at all." She picked the barrow back up by its handles. "I'll be cutting this side of the slough with the rest. If something goes wrong out there, shout loud. We'll hear you."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t9.m22.ep","turn":9,"minute":635,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"\"I'm the Guild serpent contract,\" I tell Renn. \"Where have the serpents been seen … · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3005,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 10:35 → d0 10:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Renn[npc.renn]"]
**Player's next observation:** HUD confirms location as the reed beds; Renn warns big serpent frequents the sunken punt past the third cut.

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I thank Renn and head out along the cut squares toward the third cut, watching for the sunken punt and keeping my ears open if the reeds go quiet.
*intent:* Hunt the big serpent at the third cut

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the third cut along the cut squares"},"quote":"I thank Renn and head out along the cut squares toward the third cut"}]]
**Engine lines to narrator:** 1. MOVES — to the third cut along the cut squares, within the reed beds of Miller's Slough, where the dye workers cut reeds: he stays at the reed beds of Miller's Slough, where the dye workers cut reeds; no other place is reached by this step.

**Narrator:** Renn's boots took her back into the reeds with the barrow, and its squeal faded behind him as the track narrowed and the cut ground began.

The squares were easy walking once he found the rhythm of them: cut stubble firm under his boots, then a channel of water to step across — thigh-wide, shin-deep, the ripples in it settling slow — then more stubble. The reeds stood thick on either side, and past the second square the workers' noises dropped away until there was only his own boots, the water dripping somewhere off to his left, and the small industry of the marsh. A moorhen scolded from the slough. Frogs chimed and plopped ahead of each step. Two young snakes lay sunning on a stubble edge, banded grey and no longer than his forearm; at his shadow they poured into the water and were gone.

The ground changed the way Renn had said it would. The third cut square ended where the stubble gave out, and beyond it the reeds grew from true water — dark, still, the stalks coming up out of a foot of it. The punt sat out there where she'd marked it, older than two days by the look of it, half-swamped and listing, its gunwales green-black with weed. A channel of open water led past it where something wide had beaten down the reeds — not once, but repeatedly, the passage worn smooth at the edges.

He stopped at the last of the firm ground, sword still sheathed, and listened.

The frogs were going. A reed warbler somewhere upstream. Not quiet, then. Not yet.

The wind moved the reed heads in slow combed waves, and out past the punt the water lay flat and unhelpful, giving up nothing — no wake, no ripple off the rhythm of the wind. Mud at the edge of the cut, close to his boots, showed a single drag-mark: a body-width groove pulled down toward the water, a day old at most, its edges still holding the sheen of wet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"npc.renn"} · entity.updated {"id":"npc.renn","set":{"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","away":{"where":null,"since":635}}} · entity+ mon.young_reed_serpents_1 young banded grey snakes sunning on a st young_ree… · entity+ mon.young_reed_serpents_2 young banded grey snakes sunning on a st young_ree… · entity.updated {"id":"mon.young_reed_serpents_1","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.young_reed_serpents_2","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.young_reed_serpents_1","set":{"group":"young_reed_serpents"}} · entity.updated {"id":"mon.young_reed_serpents_2","set":{"group":"young_reed_serpents"}} · entity.updated {"id":"mon.young_reed_serpents_1","set":{"threat":false}} · entity.updated {"id":"mon.young_reed_serpents_2","set":{"threat":false}} · fact.asserted {"fact":{"id":"f.t10.m24.d3_3.1","s":"the third cut at the reed beds","p":"has","o":"a worn channel of open water past the sunken punt, reeds beaten down repeatedly by something wide","since":{"turn":10,"minute":635},"un… · thread.set {"thread":{"id":"thread.t10.1","text":"A fresh body-width drag-mark, a day old at most, leads down toward the water near the third cut — something big hauls itself out there","kind":"sign","status":"open","since":{"turn"… · memory.recorded {"memory":{"id":"m.t10.m24.ep","turn":10,"minute":635,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {…
**Turn end:** {"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 10:35 → d0 10:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player:** I draw my sword at the edge of the firm ground and wait quietly at the drag-mark, letting the wheel-less silence do the trick — if the reeds go quiet, I ready for the serpent's approach.
*intent:* Ambush the big serpent at the third cut

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"quietly at the drag-mark, listening for the reeds going quiet","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"I draw my sword at the edge of the firm ground and wait quietly at the drag-mark"}]]
**Engine lines to narrator:** 1. WAITS quietly at the drag-mark, listening for the reeds going quiet for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He found a stance at the edge of the stubble, sword out and point low, and made himself still. That was the whole of the work now: stillness, and patience, and letting the marsh forget he was there.

The marsh tried. A heron came down the slough on slow wingbeats and stood fishing forty yards out, grey against grey. The wind combed the reeds. The warbler moved its song from one patch to another. Time went by in the small coin of the marsh — a distant cart over the ford, the frogs chiming and falling silent and chiming again, the sun climbing warm on the back of his neck. The drag-mark at his boots slowly dried at its edges.

An hour on, the heron spooked. It went up in a clatter of wings, no apparent cause, and did not come back to that stretch of the slough. The warbler stopped. He noticed the absence before he noticed the cause: the frogs were not answering each other anymore, and then they were not calling at all, and the quiet spread down the reed line toward him like a tide going out.

He held where he stood.

Nothing showed. The worn passage out past the punt stayed flat. But the water in the channel at his boots — the thigh-wide one he'd stepped over — shivered once without wind, then once again, and down the reed line to his left, deep in the stand, something began to move. Not toward the water. Along the bank, in the cover, the tops of the reeds shivering in a slow traveling line the wind had nothing to do with, coming on at a patient crawl. The mud at the drag-mark trembled.

Then the reeds at their base split, ten feet off, and the head came out.

Black-backed, wedge-shaped, eyes set high and forward, a head as long as a child's arm holding still in the shade of the stalks — and behind it the body was still coming, the reeds bending over it in a long arc, without a sound now at all. It had circled him. It came from the bank side, where the firm ground put him between it and deep water.

The eyes fixed on him, and the head rose, and the mouth opened.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","objective":"REACH the reed beds of Miller's Slough","status":"done"}
**World events:** entity+ mon.serpentreedbank black-backed, wedge-shaped head as long  serpent.r… · scene.entered {"id":"mon.serpentreedbank","band":null} · entity.updated {"id":"mon.serpentreedbank","set":{"habitat":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","life_stage":"adult"}} · entity.updated {"id":"mon.serpentreedbank","set":{"profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,"attack":{"name":… · scene.position {"id":"mon.serpentreedbank","band":"ENGAGED","cover":"none"} · time +70 (activity) · memory.recorded {"memory":{"id":"m.t11.m26.ep","turn":11,"minute":705,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"I draw my sword at the edge of the firm ground and wait quietly at the drag-mark, l… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3023,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 10:35 → d0 11:45; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["black-backed, wedge-shaped head as long *[mon.serpentreedbank]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** I cut down hard at the serpent's head as it strikes.
*intent:* Fight the serpent at the third cut

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.serpentreedbank","quote":"I cut down hard at the serpent's head as it strikes."}]]
**Engine lines to narrator:** 

**Narrator:** The strike came faster than the eye could follow — the head dropped out of its rise and its jaws took him across the outside of his left forearm, a hard pinch of teeth through the sleeve, a stripe of sting and one thin line of blood where a fang had scraped instead of punched through armor and leather. Nothing worse. The jaws weren't wide enough yet for anything worse.

He was already swinging.

The longsword came down through the top of the wedge-shaped skull, through scale and bone both, and carried on into the mud beneath. The body behind the head kept moving for a long moment — the reeds thrashing, the black back knotting and rolling against the bank — but the head stayed where the blade had put it, and the movement spent itself in slow, weaker coils until there was only the reeds swaying and his own breath going hard.

He worked the sword free. The serpent lay half out of the water at his feet, as long as Renn's fence-rail and thicker, the black of its back shading to bone-white along the belly, its mouth still open in a way the dead do not manage gracefully. The marsh noise returned around him in ones and twos: a frog, then the frogs, then the warbler back in its patch as though nothing had a memory.

The fang-mark on his forearm was shallow, the cloth hardly marked. He'd pay that more in pride than blood.

In his pouch, unbidden, the useful parts had already found their place: a length of pale scaled skin, folded small, and two of the fangs, curved and needle-fine. The rest belonged to the mud and the heron that had come back to fish, further off now, well down the slough.

Up the bank, where the track ran, a barrow squealed and fell silent. Someone had heard the thrashing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t12","phase":"ACTIVE","round":2,"order":["mon.serpentreedbank","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,… · resource.changed {"id":"pc","resource":"hp","value":84} · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.serpentreedbank","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Reed Serpent A 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t12","key":"fight:enc.t12:warrior.basic_attack"} · encounter.ended {"id":"enc.t12","summary":{"defeated":["mon.serpentreedbank"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp"… · object.created {"object":{"id":"obj.loot.reed_serpent.skin.f","name":"F-Rank Reed Serpent Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":12,"how":"loot","en… · object.created {"object":{"id":"obj.loot.reed_serpent.fang.f","name":"F-Rank Reed Serpent Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":12,"how":"loot","en…
**World events:** scene.awareness {"id":"mon.serpentreedbank","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.serpentreedbank.status.t12","s":"mon.serpentreedbank","p":"status","o":"dead","since":{"turn":12,"minute":705},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine… · knowledge.gained {"who":"pc","about":"f.mon.serpentreedbank.status.t12","stance":"knows","source":"witnessed","turn":12,"minute":705} · memory.recorded {"memory":{"id":"m.enc.t12","turn":12,"minute":705,"text":"Fight at the reed beds of Miller's Slough, where the dye workers cut reeds: {pc} (Basic Attack) vs the black-backed, wedge-shaped head as long  — killed.","who":… · entity.updated {"id":"mon.serpentreedbank","set":{"looted":"enc.t12"}} · REJECTED quest.ready:quest_count  · thread.set {"thread":{"id":"thread.t10.1","text":"A fresh body-width drag-mark, a day old at most, leads down toward the water near the third cut — something big hauls itself out there","kind":"sign","status":"resolved","since":{"t… · memory.recorded {"memory":{"id":"m.t12.m28.d3_2.1","turn":12,"minute":705,"text":"{pc} cut the striking reed serpent's skull through with one blow of his longsword; only a shallow fang-scrape across his left forearm","who":["pc"],"witne… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2524,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["\"Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut \" is still IN PROGRESS: the engine counts 0 of 1 serpent defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 11:45 → d0 11:45; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["black-backed, wedge-shaped head as long *[mon.serpentreedbank dead]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I wipe my blade on the reeds and gather the skin and fangs, then head back along the cut squares toward Renn to tell her the big serpent is dead.
*intent:* Report the serpent kill to Renn

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"Renn"},"quote":"then head back along the cut squares toward Renn"}]]
**Engine lines to narrator:** 1. MOVES — to Renn, within the reed beds of Miller's Slough, where the dye workers cut reeds: he stays at the reed beds of Miller's Slough, where the dye workers cut reeds; no other place is reached by this step.

**Narrator:** The reed beds took the body back slowly. He wiped the blade clean across the cut stalks and gathered the folded skin and the two fangs into his pouch, and the only witness was the heron, working its way back down the slough with one greedy eye on the ribs.

The walk back along the cut squares took less time going the other way — he knew the channels now, and stepped the crossings without slowing. Sound carried well over the water: by the second square he could hear voices, and a honing stone ringing on steel somewhere near the drying racks.

He found Renn at the edge of the first square, standing over her barrow with her arms folded, three of her cutters a few paces behind her in that particular stillness of people waiting to hear news. She'd heard something, clearly. The drag of her eyes went down to his sleeve, to the scratch and the dried line of blood along his forearm, then back up to his face.

"Well?" she said.

The big serpent was dead. Killed at the third cut, out past the sunken punt, and he'd taken the skin and fangs for the Guild.

For a moment she said nothing. Then she turned to the cutters behind her and spat into the reeds, a short, satisfied gesture. "Out past the punt. That's where young Tob had his hand taken, two years back." She looked at the line of his sleeve again, at the fang-stripe. "It got your arm."

"A scrape," he might as well have said — the mark said it for him — but her attention had already moved on to the practical matter. "You'll be wanting the skin dry before the Guild takes it. Tretch will salt it for you." A jerk of her chin toward a low shed by the racks. "Better than carrying it wet and green through the gates. Serpent-grease stinks out a whole guardhouse; I've seen them refuse a man at the wicket for it."

One of the cutters, a lean older man with sap-blackened fingers, was already heading for the shed with a look of grim professional interest.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"npc.renn","band":null} · entity+ npc.tretch Tretch · scene.entered {"id":"npc.tretch","band":null} · fact.asserted {"fact":{"id":"f.npc_tretch.occupation.9bb85773.t13","s":"npc.tretch","p":"occupation","o":"reed cutter","since":{"turn":13,"minute":705},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":… · fact.asserted {"fact":{"id":"f.t13.m30.d3_3.1","s":"npc.renn","p":"advises","o":"the serpent skin should be salted dry before the Guild takes it, else the wicket may refuse a man for wet serpent-grease","since":{"turn":13,"minute":705… · fact.asserted {"fact":{"id":"f.t13.m30.d4_4.1","s":"npc.tretch","p":"will_salt","o":"the serpent skin for Alaric at the low shed by the racks","since":{"turn":13,"minute":705},"until":null,"visibility":"public","importance":0.5,"hard"… · memory.recorded {"memory":{"id":"m.t13.m30.d5_5.1","turn":13,"minute":705,"text":"Renn and her cutters learned the great reed serpent was slain out past the sunken punt — where young Tob lost his hand two years back","who":["npc.renn","… · knowledge.gained {"who":"npc.tretch","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":13,"minute":705} · memory.recorded {"memory":{"id":"m.t13.seen.npc.tretch","turn":13,"minute":705,"text":"first saw {pc} at the reed beds of Miller's Slough, where the dye workers cut reeds","who":["npc.tretch","pc"],"witnesses":["npc.tretch"],"seen":["np… · memory.recorded {"memory":{"id":"m.t13.m30.ep","turn":13,…
**Turn end:** {"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 11:45 → d0 11:45; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["black-backed, wedge-shaped head as long *[mon.serpentreedbank dead]","Renn[npc.renn]","Tretch[npc.tretch]"]
**Player's next observation:** Quest panel still shows serpent contract 0/1 defeated despite the engine-confirmed kill; may only tick on Guild turn-in.

## Turn 16 (chat 31/32, reply: narrator)
**Player:** "Aye, a scrape — the beast got the worse end," I say. "Tretch can salt the skin, thank you."
*intent:* Report success and have the skin salted

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Aye, a scrape," he said. "The beast got the worse end. Tretch can salt the skin — thank you."

"That's a man's answer." Renn unfolded her arms and put a hand on the barrow handle. "The Guild doesn't send one with a sword every time. Usually it's a boy with a snare and a great deal of luck." She looked past him, out over the squares, at the flat water past the punt. "It'll make the day's cutting easier, that. Won't half the marsh talk of it."

Tretch came back out of the shed with the door propped and the salt-barrel lid already off, and held out both hands for the skin. He turned it over with a working man's fingers, checking the scale edges, and made a low approving sound at the pale underside.

"Good hide. Clean kill, by the look of the neck." He carried it inside and laid it out over the drying frame, and the sound of handfuls of coarse salt hissing onto scale carried out the low door. "Give it two days, three if the weather turns," he called. "Come back for it whenever. Nobody'll touch it."

Renn had already turned back to her cutters, but she stopped with one boot on the barrow's tread. "You'll want your paper marked somewhere? The Guild's in Blackgate, is that where you came from?" A practical question, no more — but she was waiting on the answer, arms folded again, sap drying black on her forearms. The other cutters were drifting back to their squares behind her, and the honing stone had started ringing once more by the racks.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.move:pc_inventory  · fact.asserted {"fact":{"id":"f.t14.m32.d2.1","s":"npc.tretch","p":"treats_hides","o":"salts serpent skins over a drying frame in his shed, two to three days to cure","since":{"turn":14,"minute":705},"until":null,"visibility":"public",… · thread.set {"thread":{"id":"thread.t14.1","text":"Tretch is curing the reed serpent skin at his shed in the reed beds — ready in two days, three if the weather turns; Alaric may come back for it whenever.","kind":"promise","status"… · memory.recorded {"memory":{"id":"m.t14.m32.ep","turn":14,"minute":705,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"\"Aye, a scrape — the beast got the worse end,\" I say. \"Tretch can salt the skin,… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2338,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply."]
**Turn end:** {"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 11:45 → d0 11:45; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["black-backed, wedge-shaped head as long *[mon.serpentreedbank dead]","Renn[npc.renn]","Tretch[npc.tretch]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player:** "Blackgate Guild, aye — I'll head back and get the paper marked proper," I say. "I'll come back for the skin in two days, Tretch. Renn, good cutting to you all." I start the walk back to the Blackgate road.
*intent:* Return to Blackgate to turn in the serpent contract at the Guild

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the Blackgate road"},"quote":"I start the walk back to the Blackgate road"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","partial":null,"needs":1,"quote":"I'll head back and get the paper marked proper"}]]
**Engine lines to narrator:** 1. GOES — to find the Blackgate road, here in the reed beds of Miller's Slough, where the dye workers cut reeds: where the story shows him get there, he is there; nothing else is booked for the way. / 2. CANNOT TURN IN — "Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut ": contracts are turned in at a Guild hall.

**Narrator:** "Good cutting to you all," he said, and took the track back the way he'd come.

Tretch raised a salt-white hand without looking up from the frame. Renn touched her brow with two fingers, half salute, half swatting a fly, and the wheelbarrow went grinding off down the bank with her behind it.

The walk back through the squares was quicker for knowing the crossings. Cutters worked the shallows ahead of him with their long knives, and one of them paused to watch him pass — not hostility, just the arithmetic of a man marking that the sword-walker had come back with both arms whole. The drying racks clicked and smelled of sap and warm mud.

Past the last square the marsh gave way to stubble fields, and the stubble gave way to the wider cart track, where the wheel ruts ran deep and the going grew easy underfoot. A dung cart overtook him halfway along, the driver giving him a nod and nothing more, and by degrees the morning's work settled into an ordinary road and the reed beds fell behind into a brown-green line at the edge of the plain.

The Blackgate road ran wide and worn toward the walls, well travelled with foot traffic, a mile or more of carts, walkers and one limping mule ahead of him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"npc.renn"} · entity.updated {"id":"npc.renn","set":{"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","away":{"where":null,"since":705}}} · fact.asserted {"fact":{"id":"f.t15.m34.d3_2.1","s":"npc.tretch","p":"cures","o":"the reed serpent skin at his shed, ready in two days","since":{"turn":15,"minute":705},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · memory.recorded {"memory":{"id":"m.t15.m34.d4_3.1","turn":15,"minute":705,"text":"The cutters watched the sword-walker pass and marked him come back whole; Tretch and Renn gave easy parting salutes","who":["npc.tretch","npc.renn"],"witn… · memory.recorded {"memory":{"id":"m.t15.m34.ep","turn":15,"minute":705,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"\"Blackgate Guild, aye — I'll head back and get the paper marked proper,\" I say. \… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2060,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 11:45 → d0 11:45; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["black-backed, wedge-shaped head as long *[mon.serpentreedbank dead]","Tretch[npc.tretch]"]
**Player's next observation:** Refusal confirmed the turn-in must happen at a Guild hall itself; travel now in progress.

## Turn 18 (chat 35/36, reply: narrator)
**Player:** I walk the road to Blackgate and head to the Adventurers' Guild hall to turn in the serpent contract.
*intent:* Turn in the serpent contract at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","quote":"I walk the road to Blackgate"},{"seq":2,"type":"go","to":"loc.ashbridge.guild_hall","quote":"head to the Adventurers' Guild hall"},{"seq":3,"type":"quest.turn_in","quest":"quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","partial":null,"quote":"turn in the serpent contract"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. TURNS IN, when he reaches the Guild hall — "Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut ": the desk will refuse it: the engine counts 0 of 1 serpent. If the reply does not reach the hall, nothing is turned in.
**Conditionals:** [{"seq":3,"kind":"turn_in","quest":"quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","condition":"arrive_guild_hall","hall":"loc.ashbridge.guild_hall"}]

**Narrator:** The road took him into Ashbridge by early afternoon, the walls rising out of the plain lane by lane, and the town noise swelling around him — cart wheels, a dog, someone hammering at a half-timbered gable. The stone bridge stood at the river's edge with its blackened old beam set into the parapet, and a woman ahead of him, passing over with a basket of washing, brushed it with two fingers as she went.

The Guild hall sat a street back from the water, a long low building of dark timber with a notice board beside the door. Inside, the floor smelled of boot oil and lamp smoke; the broom-boy was working his broom industriously over a patch of floor that needed nothing, and behind the counter the lean clerk with grey stubble looked up from a ledger.

"Alaric. Back quick." He put out a hand for the contract slip.

Alaric laid the slip on the counter with the fangs and the folded skin beside it — the skin salted, the fangs pale and curved — and said he'd come to turn the serpent in.

The clerk turned the slip over. His thumb found the seal, and he ran it back and forth over the wax with the particular attention of a man checking a coin edge. Then he held it up to the window light.

"That's no good to me." He laid it back on the counter, facing Alaric. "The seal's not marked. Soon as the outcome's set, it shows me READY, and there's nothing on it but the original stamp." He tapped the wax once, twice. "Dead serpent and a pouch of fangs is a fine afternoon's work, but the desk pays against the paper, not the story. I can't close it on your word alone, or anyone's."

He pushed the slip back across the counter, next to the fangs, and waited with his hand flat on the ledger.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.tretch","set":{"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds"}} · moved → loc.ashbridge · time +60 (travel) · moved → loc.ashbridge.guild_hall · scene.entered {"id":"npc.ashbridge_guild_clerk","band":null} · scene.entered {"id":"npc.ashbridge_broom_boy","band":null} · time +15 (travel) · memory.recorded {"memory":{"id":"m.t16.m36.ep","turn":16,"minute":780,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I walk the road to Blackgate and head to the Adventurers' Guild hall to turn in the serpent contract.\"","who":["p… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2378,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 11:45 → d0 13:00; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["clerk[npc.ashbridge_guild_clerk home loc.ashbridge.guild_hall]","broom-boy[npc.ashbridge_broom_boy]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player:** "How does the seal get marked, then?" I ask. "The serpent's dead — who sets the outcome?"
*intent:* Learn how to mark the contract as READY for turn-in

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk leaned back from the ledger.

"Marked by this desk, once the outcome's set — and set means more than your say-so, no offence to your sword arm." He picked up the slip again, held it flat. "It's a paper chain, see. The seal's lightly charmed. When the thing the contract names is done, and the Guild hears of it from a source it can weigh — a witness of standing, a report that matches, word come up through the right mouths — the wax takes the second mark. READY. Then I pay against it."

He set it down and tapped the counter with two fingers.

"Your problem is you were quick. Half the time the story walks back to us on its own — a cutter mentions it at the market, the dye house sends word up about their reed beds, someone on the river road saw the thing float. The seal hears it same as I do. Give it a day, two." He shrugged one shoulder. "Or bring me the word yourself, but not off your own tongue. That cutter — Renn, the one with the barrow? If she or her crew came in and said it, or sent word up, that carries weight. They've cut that slough for years. A man's own telling of his own kill is worth the paper it's not written on."

Behind Alaric, the broom stopped. The boy had drifted a few steps closer, broom held like a spear butt, listening with his whole face.

The clerk noticed and waved him off. "Back to your sweeping." The broom resumed, more quietly.

"Or," the clerk went on, "you go about your business and let the marsh do its own talking. The fangs and the skin you keep regardless — those are yours, contract or no. The thirty gold waits on the wax." He spread his hands. "Your choice. Nothing I can stamp from behind this counter before the wax says ready."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t17.m38.ep","turn":17,"minute":780,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"How does the seal get marked, then?\" I ask. \"The serpent's dead — who sets the outcome?\"\"","who":["pc"],"abo… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2057,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 13:00 → d0 13:00; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["clerk[npc.ashbridge_guild_clerk home loc.ashbridge.guild_hall]","broom-boy[npc.ashbridge_broom_boy]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player:** I take the road back to Miller's Slough to find Renn and ask her to send word of the serpent kill up to the Guild.
*intent:* Get an independent report so the seal marks the contract READY

**Plan:** [[{"seq":1,"type":"go","to":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","relation":null,"mark":null,"after":null,"guide":null,"alone":true,"quote":"I take the road back to Miller's Slough to find Renn"}]]
**Engine lines to narrator:** 1. GOES — to the reed beds of Miller's Slough, where the dye workers cut reeds: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road unspooled behind him the same way it had come, only warmer now, the afternoon sun on the back of his neck and the river glittering away to his left past the willows. A hay waggon creaked past in the opposite direction, the driver asleep at the reins with the mule finding its own way. Ashbridge fell behind into smoke and wall-top, and then it was stubble, ditch, the long flatten of the plain.

The marsh took him back with its old smell — warm mud, cut sap, somewhere the tar-like boil of the dye vats. The walkways were busier than the morning: cutters coming in heavy-laden, bundles of reed taller than the men carrying them, and the low sheds along the last square steaming in the sun.

He found Renn at the edge of the shallows, standing over a floating frame where a second cutter was feeding reeds under a strap. Her sleeves were rolled and her forearms were wet to the elbow.

She saw him before he'd picked his way along the last plank, and straightened up, wiping one hand down the apron.

"The walker again." She looked him over, frank about it. "Come for your skin? Tretch said two days. It's been two hours."

He said what he'd come to say — that the Guild's paper wouldn't pay until the Guild heard the serpent was dead from someone it trusted, and would she send that word up to Ashbridge.

Renn listened with her head tilted, then snorted.

"We heard. Half the slough heard — the punt men have been arguing about whether it's the same beast since midday." She glanced at the young cutter at the frame. "Dag. You're going up with the last reed cart anyway. Stop at the Guild hall, tell the man at the counter the great serpent of the far slough is dead on the bank past the sunken punt, cut down by the walker here, fangs and all. Tell him the cutters saw it laid out."

Dag leaned on the strap and grinned. "The walker with the sword? I saw it float. That'll be worth telling."

"There," Renn said, and turned back to her frame. "Word goes up with the cart before the light goes. Anything else, or do you mean to stand there dripping?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds · scene.entered {"id":"npc.renn","band":null} · time +60 (travel) · entity+ npc.dag Dag · scene.entered {"id":"npc.dag","band":null} · fact.asserted {"fact":{"id":"f.npc_dag.occupation.51782231.t18","s":"npc.dag","p":"occupation","o":"reed cutter","since":{"turn":18,"minute":840},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narra… · REJECTED quest.ready:quest_count  · thread.set {"thread":{"id":"thread.t18.1","text":"Dag rides up with the last reed cart and tells the man at the Ashbridge Guild counter that the great serpent of the far slough is dead on the bank past the sunken punt, cut down by … · knowledge.gained {"who":"npc.dag","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":18,"minute":840} · memory.recorded {"memory":{"id":"m.t18.seen.npc.dag","turn":18,"minute":840,"text":"first saw {pc} at the reed beds of Miller's Slough, where the dye workers cut reeds","who":["npc.dag","pc"],"witnesses":["npc.dag"],"seen":["npc.dag"],"… · memory.recorded {"memory":{"id":"m.t18.m40.ep","turn":18,"minute":840,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"I take the road back to Miller's Slough to find Renn and ask her to send word of th… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":1,"creatures":0,"fea…
**Corrections:** ["\"Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut \" is still IN PROGRESS: the engine counts 0 of 1 serpent defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 13:00 → d0 14:00; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["Renn[npc.renn]","Dag[npc.dag]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player:** "Only thanks, Renn. I'll be back for the skin when Tretch has it cured," I say, and leave the cutters to their reeds.
*intent:* Let the report travel; wait for the seal to mark, meanwhile use the time in the slough or head onward

**Plan:** [[{"seq":1,"type":"go","to":{"new":"away from the cutters"},"quote":"I say, and leave the cutters to their reeds"}]]
**Engine lines to narrator:** 1. GOES — to find away from the cutters, here in the reed beds of Miller's Slough, where the dye workers cut reeds: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** "Two days," Renn said, already back at her frame. "Three if it rains." Dag gave him a wave with the hand that held the strap, and the last of the reeds went under it in a creak of wet fibre.

He went back along the planks the way he'd come, past the low sheds and the drying racks, where the smell of the vats gave way to plain hot sap and mud. Behind him the cutters' talk picked up again, and once a laugh — the same argument about the beast, going around the slough a second time.

At the last bend of the walkway, where the boards crossed a slow brown channel, a woman was crouched at the rail with her skirts hiked up out of the water. She was older, sunburnt down to brown leather, with a hooked wooden hook hanging off her wrist by a thong, and a half-full basket of cut reeds at her feet — clearly set down in a hurry.

She looked up at the sound of his boots and stayed crouched.

"You the one who's been out past the sunken punt?" She pointed with her chin down the channel. "Then you'll know the water better than most. There's something gone into my cutting basket — went in while I had my back to it. Something small, mind. Slippery as a wet rope and it's been circling the boards there." She shifted her grip on the rail. "I can't reach the bottom of it and I'm not putting my arm in blind. A hand's worth of trouble to a man with a sword."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.reed_woman_old reed cutter older sunburnt woman with a hooked woo… · scene.entered {"id":"npc.reed_woman_old","band":null} · fact.asserted {"fact":{"id":"f.npc_reed_woman_old.occupation.3b0883b6.t19","s":"npc.reed_woman_old","p":"occupation","o":"reed cutter","since":{"turn":19,"minute":840},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · REJECTED thread:world_rule  · thread.set {"thread":{"id":"thread.t19.1","text":"She asks Alaric to get the small slippery thing out of her cutting basket at the walkway over the brown channel","kind":"request","status":"open","since":{"turn":19,"minute":840},"u… · knowledge.gained {"who":"npc.reed_woman_old","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":19,"minute":840} · memory.recorded {"memory":{"id":"m.t19.seen.npc.reed_woman_old","turn":19,"minute":840,"text":"first saw {pc} at the reed beds of Miller's Slough, where the dye workers cut reeds","who":["npc.reed_woman_old","pc"],"witnesses":["npc.reed… · memory.recorded {"memory":{"id":"m.t19.m42.ep","turn":19,"minute":840,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"\"Only thanks, Renn. I'll be back for the skin when Tretch has it cured,\" I say, a… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract…
**Turn end:** {"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 14:00 → d0 14:00; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["Renn[npc.renn]","Dag[npc.dag]","reed cutter[npc.reed_woman_old]"]
**Player's next observation:** Quest still shows 0/1; Dag's report promised but seal not yet marked. New side request at the channel walkway.

## Turn 22 (chat 43/44, reply: narrator)
**Player:** "Small, is it? Keep back — I'll see what's in the basket before my sword comes out," I say, and peer into her cutting basket, ready to flick the slippery thing out with the flat of my blade.
*intent:* Help the cutter by fishing the small creature out of her basket

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the slippery thing hiding in the old reed cutter's basket","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"peer into her cutting basket, ready to flick the slippery thing out with the flat of my blade"}]]
**Engine lines to narrator:** 1. SEARCHES the slippery thing hiding in the old reed cutter's basket for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 14) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The old woman shifted back along the rail just far enough to give him room, and Alaric crouched over the basket at the walkway's edge.

The cut reeds were green and dense, laid criss-cross and still dripping, and whatever was inside had burrowed deep — the middle of the bundle trembled when the shadow of his head passed over it. He reached with the flat of the blade, slid it under the top layer, and lifted.

Water ran out of the cut stems, and with it the thing came loose — sleek, long as his forearm and thick as his wrist, dark grey-green, finned low along its back like a whip. A young reed serpent, no more, all muscle and panic. It hit the boards with a slap, coiled once, and went between the planks before the flat could come down.

"There!" the old woman said, up on her knees, hook swinging free of her wrist. "That's it, that's the — see, it went under."

It surfaced in the brown channel an arm's length off the walkway, head up, eyes set forward on its wedge of a skull, and hung there in the slow current, looking at them. Then it rolled and swam a lazy circle under the planks, tail sliding up and gone, and surfaced again on the far side of the boards, small ripples fanning out around it.

"Not the beast you cut down," the old woman said. She had not stood up. "That one I'd have smelled from the vats. But its kind spawn in every ditch hereabouts, and this one's been under my boards two days — my cut's been short, my hooks pulled empty. I've half a mind it's been robbing the baskets to the last egg." She got her feet under her,slowly, watching the water. "It won't leave now it's seen the way in. You mean to take it, or do I fetch someone with a net?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the slippery thing hiding in the old reed cutter's basket","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":14,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at":"loc.the_reed_beds…
**World events:** entity+ mon.c_young_reed_serpent young, sleek, forearm-long, grey-green,  c_young_r… · scene.entered {"id":"mon.c_young_reed_serpent","band":null} · entity.updated {"id":"mon.c_young_reed_serpent","set":{"habitat":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","life_stage":"young"}} · entity.updated {"id":"mon.c_young_reed_serpent","set":{"threat":false}} · entity.updated {"id":"mon.c_young_reed_serpent","set":{"profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,"attack":{"n… · scene.position {"id":"mon.c_young_reed_serpent","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t20.m44.d4_3.1","s":"mon.c_young_reed_serpent","p":"at","o":"the brown channel under the old reed cutter's walkway","since":{"turn":20,"minute":840},"until":null,"visibility":"public","importance":0.5,"h… · fact.asserted {"fact":{"id":"f.t20.m44.d5_4.1","s":"npc.reed_woman_old","p":"says","o":"it won't leave now it's seen the way in","since":{"turn":20,"minute":840},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · fact.asserted {"fact":{"id":"f.t20.m44.d6_5.1","s":"npc.reed_woman_old","p":"blames","o":"the young serpent has robbed her baskets two days, her cut short and hooks empty","since":{"turn":20,"minute":840},"until":null,"visibility":"pu… · thread.set {"thread":{"id":"thread.t20.1","text":"The old reed cutter a…
**Turn end:** {"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 14:00 → d0 14:02; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["Renn[npc.renn]","Dag[npc.dag]","reed cutter[npc.reed_woman_old]","young, sleek, forearm-long, grey-green, *[mon.c_young_reed_serpent]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player:** "Stay back — I'll take it now it's out in the open." I keep my eyes on the young serpent's circle under the planks and ready my blade to strike when it surfaces next.
*intent:* Fight the young reed serpent at the walkway

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Alaric set his feet on the narrow planks and waited, blade low and loose over the water, watching the ripples work their circle beneath the walkway. The old woman had gone quiet behind him — only the creak of her boots and a soft rattle of reeds told him she had pulled her basket back out of reach.

The circle tightened. Twice the tail fin broke the surface, a dark scythe of it, heading each way under the planks. Then the young serpent came up on the far side, close against the boards where the shade pooled — head first, wedge-shaped and small, mouth working at the stem of a reed it had found growing off the pilings. It had not made Alaric for anything but a shadow leaning over the rail. It rolled, easy in the brown water, drifting along the walkway edge toward him, no more than a sword's reach off.

Behind him, low: "It's a young'un. Don't let it get back under."

The serpent's eye slid past his boot. It surfaced full along its length to bask for a heartbeat, sleek and grey-green in the last of the light, finned flat along its back — and Alaric's grip tightened on the hilt, the blade already turning flat, the strike gathered to fall the moment it drifted an inch closer.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.c_young_reed_serpent","band":"ENGAGED","cover":"none"} · memory.recorded {"memory":{"id":"m.t21.m46.ep","turn":21,"minute":842,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"\"Stay back — I'll take it now it's out in the open.\" I keep my eyes on the young … · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1388,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 14:02 → d0 14:02; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["Renn[npc.renn]","Dag[npc.dag]","reed cutter[npc.reed_woman_old]","young, sleek, forearm-long, grey-green, *[mon.c_young_reed_serpent]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player:** I bring the blade down on the basking serpent while it is within reach.
*intent:* Kill the young reed serpent at the walkway

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.c_young_reed_serpent","quote":"I bring the blade down on the basking serpent while it is within reach."}]]
**Engine lines to narrator:** 

**Narrator:** The blade came down and the water came up together — the serpent rolled at the last instant, not away but up, and its small mouth found the back of his hand where it gripped the rail. A sting like a hot wire, two pinpoints, gone almost before he felt them. The flat struck a heartbeat later and struck true: a crack of it, and the young thing came apart from the blow, flung half out of the water and slapping down across the planks in a spill of brown spray, fin still shivering, then still.

The channel settled. Ripples ran out under the walkway and faded.

"Good clean stroke," the old woman said. She was at the rail beside him now, hook hanging from her wrist, looking down at the kill without reaching for it. She sucked her teeth. "Spawning year, that one. There'll be more of its kind in these ditches before summer's out, but this one won't rob my baskets." She bent, took the body by the tail, held it at arm's length a moment — muscle still twitching faintly along the spine — and laid it back across the boards for him. "Take it if you've a use for young snake. The hide's soft at that age, near worthless, but the fang I'd keep off your own wrist next time."

Alaric's hand throbbed where the bite had gone through. Two small marks, beading dark, already cooling. He flexed his fingers around the hilt and the pain settled into something dull and far-off — the fight had been quick, but something in him felt quicker for it, a straightness through the shoulders that had not been there an hour ago.

The old woman hoisted her basket, reeds and all.

"Well," she said. "That's my trouble gone. You want paying for it, you'd best come up the walkway and ask me plain, because I'm not offering twice."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t22","phase":"ACTIVE","round":2,"order":["mon.c_young_reed_serpent","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"leve… · resource.changed {"id":"pc","resource":"hp","value":83} · resource.changed {"id":"pc","resource":"sta","value":90} · entity.status {"id":"mon.c_young_reed_serpent","status":"dead"} · xp.changed {"id":"pc","xp":120,"amount":60,"reason":"Combat XP (Reed Serpent B 60)"} · level.up {"id":"pc","level":2,"xp_after":20,"need":100,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t22","key":"fight:enc.t22:warrior.basic_attack"} · encounter.ended {"id":"enc.t22","summary":{"defeated":["mon.c_young_reed_serpent"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":… · object.added {"id":"obj.loot.reed_serpent.skin.f","qty":1} · object.added {"id":"obj.loot.reed_serpent.fang.f","qty":1} · object.created {"object":{"id":"obj.t48.young_reed_serpent_body","name":"young reed serpent body","kind":"trophy","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers… · object.moved {"id":"obj.t48.young_reed_serpent_body","…
**World events:** scene.awareness {"id":"mon.c_young_reed_serpent","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.c_young_reed_serpent.status.t22","s":"mon.c_young_reed_serpent","p":"status","o":"dead","since":{"turn":22,"minute":842},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kin… · knowledge.gained {"who":"pc","about":"f.mon.c_young_reed_serpent.status.t22","stance":"knows","source":"witnessed","turn":22,"minute":842} · knowledge.gained {"who":"npc.renn","about":"f.mon.c_young_reed_serpent.status.t22","stance":"knows","source":"witnessed","turn":22,"minute":842} · knowledge.gained {"who":"npc.dag","about":"f.mon.c_young_reed_serpent.status.t22","stance":"knows","source":"witnessed","turn":22,"minute":842} · knowledge.gained {"who":"npc.reed_woman_old","about":"f.mon.c_young_reed_serpent.status.t22","stance":"knows","source":"witnessed","turn":22,"minute":842} · entity.updated {"id":"npc.renn","set":{"wary":{"turn":22,"minute":842,"encounter":"enc.t22"}}} · entity.updated {"id":"npc.dag","set":{"wary":{"turn":22,"minute":842,"encounter":"enc.t22"}}} · entity.updated {"id":"npc.reed_woman_old","set":{"wary":{"turn":22,"minute":842,"encounter":"enc.t22"}}} · memory.recorded {"memory":{"id":"m.enc.t22","turn":22,"minute":842,"text":"Fight at the reed beds of Miller's Slough, where the dye workers cut reeds: {pc} (Basic Attack) vs the young, sleek, forearm-long, grey-green,  — killed.","who":… · entity.updated {"id":"mon.c_young_reed_serpent","set":{"looted"…
**Corrections:** ["\"Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut \" is still IN PROGRESS: the engine counts 0 of 1 serpent defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 14:02 → d0 14:02; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 83 xp 20 lvl 2; present ["Renn[npc.renn]","Dag[npc.dag]","reed cutter[npc.reed_woman_old]","young, sleek, forearm-long, grey-green, *[mon.c_young_reed_serpent dead]"]
**Player's next observation:** Level 2 reached with 5 free stat points to assign; contract still shows 0/1 until Dag's report marks it.

## Turn 25 (chat 49/50, reply: narrator)
**Player:** I take the young reed serpent's body, then follow her up the walkway and ask her plain: "Name your price for ridding your baskets of that thief."
*intent:* Collect loot and ask the reed cutter plainly for payment

**Plan:** [[{"seq":1,"type":"take","object":"obj.t48.young_reed_serpent_body","qty":null,"quote":"I take the young reed serpent's body"},{"seq":2,"type":"go","to":{"scene":"up the walkway after her"},"quote":"follow her up the walkway"}]]
**Engine lines to narrator:** 1. TAKES — young reed serpent body along. / 2. MOVES — to up the walkway after her, within the reed beds of Miller's Slough, where the dye workers cut reeds: he stays at the reed beds of Miller's Slough, where the dye workers cut reeds; no other place is reached by this step.

**Narrator:** The young serpent's body was not heavy — sleek and still warm along the spine — and he carried it in one hand, dangling by the tail, while he followed her up the walkway.

She walked faster than her age had promised, hook swinging at her knee, past the racks of reeds drying on rails and out along the raised path to a low hut on stilts at the walkway's end, its roof thatched with last year's own cut. Dye-stained hands, he saw now, and the walking rings of a woman who had spent forty years on these boards. She set her basket down by the door, turned, and looked him over once — the sword, the armor, the dead snake in his fist.

"Plainly asked, plainly answered. Two gold." She held up two gnarled fingers before he could answer. "That's near a day's cutting, mind, and I'd have paid a net-man three to come out from the town. Two, and you can skin your little one on my rack if you've no better table." She jerked her chin at the body. "Blood's still in it. Don't drip it on my boards."

It was then that Alaric saw the water moving behind her.

Not one ripple but a wake — a long V of it, coming down the brown channel below the walkway, steady and unslanted, made by something that did not stop for reeds. It had followed the blood. The old woman saw his face change and turned, and the wake turned with her, running along under the planks beneath their feet, and where the walkway narrowed at the tidewater gate there it surfaced: another young serpent, this one longer — near to his full arm-span and thick as his calf — grey-green gone dark at the fin-edges, scarred pale along one flank where something had once taken hold of it and let go.

It did not dive. It came up against the side of the walkway and held there in the current, head out of the water, mouth slightly open, watching the two of them over the dead one's blood-oil still sliding down his hand. Behind it, out in the channel, two more wakes bent toward the gate, smaller.

The old woman put her back against her own door.

"That'll be the mother," she said, low. "You've killed her spawn under her nose." The hook came off her wrist and into her hand.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t48.young_reed_serpent_body","to":{"entity":"pc"}}
**World events:** place+ loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (site, parent realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds) · place.updated {"id":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end","set":{},"report":{"by":null,"how":"seen","where":null,"turn":23,"minute":842}} · thread.set {"thread":{"id":"thread.t23.1","text":"The old reed cutter names her price for ridding her baskets of the thief: two gold, and leave to skin the dead serpent on her rack, with a warning not to drip blood on her boards","… · entity+ mon.crmother_reed_serpent the mother — near his full arm-span and  cr.mother… · scene.entered {"id":"mon.crmother_reed_serpent","band":null} · entity.updated {"id":"mon.crmother_reed_serpent","set":{"habitat":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","life_stage":"adult"}} · entity.updated {"id":"mon.crmother_reed_serpent","set":{"profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,"attack":{"… · entity+ mon.crsmall_serpents_1 two smaller wakes out in the channel, be cr.small_… · scene.entered {"id":"mon.crsmall_serpents_1","band":null} · entity+ mon.crsmall_serpents_2 two smaller wakes out in the channel, be cr.small_… · scene.entered {"id":"mon.crsmall_serpents_2","band":null} · entity.updated {"id":"mon.crsmall_serpents_1","set":{"habitat":"realm.duskreac…
**Corrections:** ["the the mother — near his full arm-span and  has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked.","the two smaller wakes out in the channel, be did not attack Alaric in the last reply: only one hostile group was authorized (the engine's PULSE); no fight started. Whoever the story brought in is there, nothing more; a threat or a demand leaves his choice open."]
**Turn end:** {"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 14:02 → d0 14:05; gold 30 hp 83 xp 20 lvl 2 → gold 30 hp 83 xp 20 lvl 2; present ["Renn[npc.renn]","Dag[npc.dag]","reed cutter[npc.reed_woman_old]","young, sleek, forearm-long, grey-green, *[mon.c_young_reed_serpent dead]","the mother — near his full arm-span and *[mon.crmother_reed_serpent]","two smaller wakes out in the channel, be*[mon.crsmall_serpents_1]","two smaller wakes out in the channel, be*[mon.crsmall_serpents_2]"]
**Player's next observation:** Threat panel lists Serpents C, D, E active; only C is ENGAGED — the two smaller wakes may or may not join.

## Turn 26 (chat 51/52, reply: narrator)
**Player:** "Two gold it is — after we settle her," I say, drawing my blade as the mother serpent holds at the planks. "Get inside and keep low."
*intent:* Accept her price conditionally and ready for the mother serpent's attack

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.crmother_reed_serpent","quote":"drawing my blade as the mother serpent holds at the planks"}]]
**Engine lines to narrator:** 

**Narrator:** "Two gold it is — after we settle her." The door latch rattled behind him; the old woman had gone in at his word, and the hook's scrape came once against the inner wall and was still.

The mother held at the planks, head up, the current folding around her scarred flank. Alaric gave her no longer to think about it. He set his weight on the boards, and the longsword fell the way the first young one had fallen — a flat, hard stroke, no flourish in it, timed to come down between the head and the fin-ridge.

Steel met the dark fin-edges and went through. The great body kicked once against the walkway pilings — a shudder he felt through his boot soles — and then slackened, rolling under the rail with the head lolling, and the channel took her weight and swung her slowly out along the tidewater gate. Brown water closed over the scarred flank.

Then quiet. Out in the channel the two smaller wakes hung off — circling wide of the gate, not bending closer — and after a long moment they turned away down the slough, drawn out by the current or the loss of the wake they had followed, until the ripples thinned to nothing against the reeds.

The door cracked open behind him.

"Settled, is it?" The old woman looked past his boots to the dark shape riding low at the gate, then out to the empty channel, and let out a slow breath through her nose. She came out onto her own boards and stood over the dead mother, arms folded on the rail. "Forty years I've cut these beds. Forty years, and never seen her leave. Won't say I'm sorry she's gone." She looked at the blood dried on the back of his hand, and at the sword, and back to him. "Come in, then. There's two gold owed, and you can skin your little one at my rack like I said — mind the boards."

The mother's hide had come loose where the blow landed, a strip of it already peeling; the fang, thick as his thumb, glinted at her jaw. The rest of what was worth taking sat quietly in the pouch at his hip, and the young serpent he still carried by the tail dripped its last onto the walkway boards.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t24","phase":"ACTIVE","round":2,"order":["mon.crmother_reed_serpent","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"lev… · resource.changed {"id":"pc","resource":"sta","value":85} · entity.status {"id":"mon.crmother_reed_serpent","status":"dead"} · xp.changed {"id":"pc","xp":80,"amount":60,"reason":"Combat XP (Reed Serpent C 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4},"need":50,"why":"an attack on a foe in enc.t24","key":"fight:enc.t24:warrior.basic_attack"} · encounter.ended {"id":"enc.t24","summary":{"defeated":["mon.crmother_reed_serpent"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":36},"to":{"prof"… · object.added {"id":"obj.loot.reed_serpent.skin.f","qty":1} · object.added {"id":"obj.loot.reed_serpent.fang.f","qty":1}
**World events:** scene.awareness {"id":"mon.crmother_reed_serpent","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.crmother_reed_serpent.status.t24","s":"mon.crmother_reed_serpent","p":"status","o":"dead","since":{"turn":24,"minute":845},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"k… · knowledge.gained {"who":"pc","about":"f.mon.crmother_reed_serpent.status.t24","stance":"knows","source":"witnessed","turn":24,"minute":845} · knowledge.gained {"who":"npc.renn","about":"f.mon.crmother_reed_serpent.status.t24","stance":"knows","source":"witnessed","turn":24,"minute":845} · knowledge.gained {"who":"npc.dag","about":"f.mon.crmother_reed_serpent.status.t24","stance":"knows","source":"witnessed","turn":24,"minute":845} · knowledge.gained {"who":"npc.reed_woman_old","about":"f.mon.crmother_reed_serpent.status.t24","stance":"knows","source":"witnessed","turn":24,"minute":845} · knowledge.gained {"who":"mon.crsmall_serpents_1","about":"f.mon.crmother_reed_serpent.status.t24","stance":"knows","source":"witnessed","turn":24,"minute":845} · knowledge.gained {"who":"mon.crsmall_serpents_2","about":"f.mon.crmother_reed_serpent.status.t24","stance":"knows","source":"witnessed","turn":24,"minute":845} · entity.updated {"id":"npc.renn","set":{"wary":{"turn":24,"minute":845,"encounter":"enc.t24"}}} · entity.updated {"id":"npc.dag","set":{"wary":{"turn":24,"minute":845,"encounter":"enc.t24"}}} · entity.updated {"id":"npc.reed_woman_old","set":{"wary":{"turn":24,"minute":845,"…
**Corrections:** ["\"Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut \" is still IN PROGRESS: the engine counts 0 of 1 serpent defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 14:05 → d0 14:05; gold 30 hp 83 xp 20 lvl 2 → gold 30 hp 83 xp 80 lvl 2; present ["Renn[npc.renn]","Dag[npc.dag]","reed cutter[npc.reed_woman_old]","young, sleek, forearm-long, grey-green, *[mon.c_young_reed_serpent dead]","the mother — near his full arm-span and *[mon.crmother_reed_serpent dead]"]
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player:** I step inside and hold out my hand: "Two gold, as agreed — and thank you for the use of your rack."
*intent:* Collect the two gold payment from the reed cutter

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the old reed cutter's low hut on stilts"},"relation":"enter","mark":null,"after":null,"guide":null,"alone":null,"quote":"I step inside"}]]
**Engine lines to narrator:** 1. GOES — to the old reed cutter's low hut on stilts at the walkway's end: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Inside, the hut smelled of cut reed and river mud, dye-stains layered dark on the worktable, a low iron stove ticking away at one corner. She dug in a pouch at her belt and counted it out onto her scarred palm — two heavy coins, bitten once each out of habit — and paid them into his hand without ceremony.

"Two, as agreed." She nodded at the young serpent still dangling from his other fist. "Rack's the side door there, past the dye vats. Salt's in the crock — Renn'll have told you right, a skin wants salting dry before any Guild man will touch it. Mind you keep the blood off my boards going round."

She settled onto her stool by the stove, hook across her knees, and watched him with the plain appraising look of a woman pricing work she had just paid for.

"Forty years on this slough," she said, more to the stove than to him, "and the great one never showed herself to me once. Then a stranger with a sword walks the walkway and she's dead inside a morning." She snorted. "Dag'll carry the tale up to town with the reed cart, and it'll grow a tail before it gets there. Swordsman three times your size, likely." A wave of the hook toward the side door. "Go on, then. Rack's yours while the light lasts."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED coin.gift:guild_payout  · entity.updated {"id":"npc.dag","set":{"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds"}} · entity.updated {"id":"npc.reed_woman_old","set":{"at":"loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds"}} · moved → loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end · place.updated {"id":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end","set":{"known":"visited","visited":{"turn":25,"minute":845}}} · scene.entered {"id":"npc.reed_woman_old","band":null} · entity.updated {"id":"npc.reed_woman_old","set":{"at":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end"}} · time +15 (travel) · thread.set {"thread":{"id":"thread.t23.1","text":"The old reed cutter names her price for ridding her baskets of the thief: two gold, and leave to skin the dead serpent on her rack, with a warning not to drip blood on her boards","… · memory.recorded {"memory":{"id":"m.t25.m54.ep","turn":25,"minute":860,"text":"the old reed cutter's low hut on stilts at the walkway's end: {pc}: \"I step inside and hold out my hand: \"Two gold, as agreed — and thank you for the use of… · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5777,"rep…
**Corrections:** ["The reward of a Guild contract is paid only by the Guild when Alaric turns it in at a Guild hall; the payment by npc.reed_woman_old in the last reply was not booked."]
**Turn end:** {"at":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end","atName":"the old reed cutter's low hut on stilts at the walkway's end","focus":null,"missed":[]}
**State:** loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 14:05 → d0 14:20; gold 30 hp 83 xp 80 lvl 2 → gold 30 hp 83 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player:** I carry the young serpent to the rack past the dye vats and skin it, salting the hide dry in the crock as she said.
*intent:* Skin and salt the young serpent pelt at her rack

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the rack past the dye vats"},"quote":"I carry the young serpent to the rack past the dye vats"},{"seq":2,"type":"activity","kind":"work","what":"skinning the young serpent and salting the hide dry in the crock","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"skin it, salting the hide dry in the crock as she said"}]]
**Engine lines to narrator:** 1. MOVES — to the rack past the dye vats, within the old reed cutter's low hut on stilts at the walkway's end: he stays at the old reed cutter's low hut on stilts at the walkway's end; no other place is reached by this step. / 2. WORKS skinning the young serpent and salting the hide dry in the crock for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The rack stood in a lean-to past the dye vats, a long trestle of scarred planks worn smooth by decades of hides, with a killing board, a curved skinning knife on a nail and a drain channel running down to the brown water below. He laid the young serpent out on it and set to work.

It came apart the way river-serpents do — loose-skinned, the hide parting easily from the meat once he found the line along the belly — but the tail-end fought him, the membrane clinging tight where the fin-ridge ran down to the tail-tip, and the smell of it was green and musky, the blood thin and slow to clot. He took his time. The fangs came free with a twist and a crack of cartilage, four of them in all, small but whole.

Through the open side of the lean-to he could hear the old woman at her stove, the hiss of water, once the scrape of her stool across the boards. She did not come to watch.

When the carcass was emptied and folded aside, he packed the hide into the great crock by the vats and worked coarse salt into it — laid it flat, salting, folding it over on itself, salting again — until the grey-green skin sat stiff and white-crusted and no longer wept. The fat and the guttings he slid down the drain channel, where the water below took them, and something small and dark rose once to the surface of the channel, turned, and sank again.

He washed his hands and arms at the vats' edge. The hide would want a day or two of dry weight in the crock before it made anything but a wet mess of a Guild counter, but it was his now, salted and whole, along with the fangs — and the two gold already warm in his pouch, and thirty in it besides from the Guild's last pay.

The light through the lean-to had gone amber. Down the walkway, past the drying racks, the reed beds ran on into the slough, quiet now, the only wake on the water a cart-punt being poled somewhere far off between the stands.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.new:pc_inventory  · time +90 (activity) · memory.recorded {"memory":{"id":"m.t26.m56.ep","turn":26,"minute":950,"text":"the old reed cutter's low hut on stilts at the walkway's end: {pc}: \"I carry the young serpent to the rack past the dye vats and skin it, salting the hide dr… · pulse.outcome {"v":2,"turn":26,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4238,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end","atName":"the old reed cutter's low hut on stilts at the walkway's end","focus":null,"missed":[]}
**State:** loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 14:20 → d0 15:50; gold 30 hp 83 xp 80 lvl 2 → gold 30 hp 83 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]"]
**Player's next observation:** Contract still 0/1 despite three serpents defeated — likely needs Dag's report or a Guild turn-in.

## Turn 29 (chat 57/58, reply: narrator)
**Player:** I come back in, wiping my hands: "The great one's worth a hide too — may I lay her on the rack and skin her before the light goes?"
*intent:* Harvest the mother serpent's pelt and fangs

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** She looked up from the stove, hook across her knees, and considered him a while.

"It's near arm-span, that one," she said. "Hide's worth coin to the right buyer — more than the little one, if you find the right man at the wicket." A shrug. "Rack's no secret from you now. But you'll want her up off the gate first, and she'll be heavy with water. There's a hauling rope on the walkway post and a block the punt-men use for reed loads. My help ends at pointing at the rope. My back's done with serpents today."

She jerked her chin toward the door. "And whatever you don't take, the channel will. It always does."

Outside, the light had gone long and low over the reed beds, and the mother's dark shape still rode the tidewater gate, rolling gently with the current.

As he came down the boards toward the hauling post, something caught at the corner of his eye. Far out in the slough, where the channel bent toward the stand of dead snags, the water carried a light — a soft blue-green shimmer just under the surface, moving slow against the current and gone again in the time it took to blink. No punt was poled there. No bird lifted. Only the brown water, quiet again, and one pale flat stone out at the snags' edge showing the same faint color along a crack in it, fading as he watched.

Then the slough was only the slough — reeds, current, the far-off cry of a wader.

The rope hung coiled on its post, the block above it greased and sound, the mother waiting at the gate.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t58.hauling_rope_and_block","name":"hauling rope and block","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_en…
**World events:** REJECTED fact:engine_owned_fact  · fact.asserted {"fact":{"id":"f.t27.m58.d1.1","s":"npc.reed_woman_old","p":"advises","o":"the mother's hide is worth more than the little one's, to the right buyer at the wicket","since":{"turn":27,"minute":950},"until":null,"visibilit… · thread.set {"thread":{"id":"thread.t27.1","text":"A soft blue-green shimmer moved slow against the current far out in the slough by the dead snags, then vanished; a pale flat stone at the snags' edge showed the same faint colour al… · memory.recorded {"memory":{"id":"m.t27.m58.ep","turn":27,"minute":950,"text":"the old reed cutter's low hut on stilts at the walkway's end: {pc}: \"I come back in, wiping my hands: \"The great one's worth a hide too — may I lay her on t… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3394,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end","atName":"the old reed cutter's low hut on stilts at the walkway's end","focus":null,"missed":[]}
**State:** loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 15:50 → d0 15:50; gold 30 hp 83 xp 80 lvl 2 → gold 30 hp 83 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]"]
**Player's next observation:** Odd blue-green shimmer by the dead snags — noted as a possible future lead.

## Turn 30 (chat 59/60, reply: narrator)
**Player:** I grab the hauling rope and rig the block to haul the mother serpent up off the gate onto the rack, then skin her and salt the hide before the light goes.
*intent:* Harvest the mother serpent's hide and fangs

**Plan:** [[{"seq":1,"type":"take","object":"obj.t58.hauling_rope_and_block","quote":"I grab the hauling rope and rig the block"},{"seq":2,"type":"use","object":"obj.t58.hauling_rope_and_block","quote":"rig the block to haul the mother serpent up off the gate onto the rack"},{"seq":3,"type":"activity","kind":"craft","what":"skin the mother serpent and salt the hide before the light goes","needs":2,"quote":"then skin her and salt the hide before the light goes"}]]
**Engine lines to narrator:** 1. TAKES — hauling rope and block along. / 2. USES — hauling rope and block (a tool: it stays with him, not used up; the story tells what it achieves). Using it gives him no Skill, no Learning Progress and no new ability or power: the engine books those, and it booked none here. / 3. CRAFTS skin the mother serpent and salt the hide before the light goes for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The rope took the block well enough — old hemp, greased at the sheave, the kind of gear punt-men trust with full reed loads. He ran the line over the gate-post crossbeam, made a rolling hitch about the mother's middle where the body was thickest, and hauled. She came up out of the water by inches, shedding it in sheets, near his full arm-span and heavy as a drowned ox, and the walkway boards complained under the weight as he walked her along, hand over hand, until her tail and then her whole dark length slid onto the rack with a wet slap.

Old Reave — if that was her name, he had not learned it — stood in her side door with the hook idle at her knee and watched that part without shame.

"Big as any I've heard of on this slough," she said. "Mind the tail fin. That ridge is where the hide's worth its coin."

She was right about the tail. The skinning of her took better than an hour and a half of steady knife-work, the blade finding the belly line and then the long seam down the flanks, the hide parting in great grey-green sheets where the young one had clung, but fighting again along the fin-ridge until the membrane let go all at once, with a sound like tearing sailcloth. The smell was stronger, the blood ran thicker, and by the end his forearms burned and his shirt clung to his back.

The hide came off whole. He laid it out in the crock and salted it as he had the small one, fold over fold, until the great skin sat stiff and white, twice the length of a man's arm and more. Four fangs came free of the jaw, these long as his thumb and pale as horn, and joined the others in his pouch.

The light had gone from amber to a red dying over the snags. From the doorway the old woman spoke once more, jerking the hook toward the rack.

"There's a barrow under the lean-to, for what you don't carry. Channel takes the rest."

Down on the water, dusk was coming on, and the slough lay still.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t58.hauling_rope_and_block","to":{"entity":"pc"}} · object.created {"object":{"id":"obj.t60.great_salted_reed_serpent_hide","name":"great salted reed serpent hide","kind":"resource","stack":true,"qty":1,"unit":null,"use":"consumable","holder":{"entity":"pc"},"marks":[],"for_quests":[],"…
**World events:** time +100 (activity) · memory.recorded {"memory":{"id":"m.t28.m60.ep","turn":28,"minute":1050,"text":"the old reed cutter's low hut on stilts at the walkway's end: {pc}: \"I grab the hauling rope and rig the block to haul the mother serpent up off the gate on… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3064,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end","atName":"the old reed cutter's low hut on stilts at the walkway's end","focus":null,"missed":[]}
**State:** loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds); d0 15:50 → d0 17:30; gold 30 hp 83 xp 80 lvl 2 → gold 30 hp 83 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player:** I thank the old woman and head back toward Ashbridge to turn in the serpent contract at the Guild before dark.
*intent:* Travel back to the Guild and turn in the serpent cull contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I thank the old woman and head back toward Ashbridge"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","partial":null,"quote":"to turn in the serpent contract at the Guild before dark"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. TURNS IN — "Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut ": the desk refuses it, the engine counts 0 of 1 serpent.

**Narrator:** The old woman took his thanks with a nod toward the crocks. "Mind the salt crust when you carry them. And tell your Guild man the big hide's worth a fair price — don't let him lowball a slough hide."

The barrow took the smaller crock; the great hide he carried slung over his shoulder, stiff and crackling, the rope coiled over one arm. The track out of the reed beds was dark underfoot by the time he reached the quarry road, and Ashbridge showed him its wall and the ember-glow of its kilns against the last of the light. The gate guards let him pass with a glance at the salted skin and the smell of serpent on him.

The Guild hall still had its lamps lit. Inside, the hall was thinning toward evening — a pair of adventurers at the far table arguing over a map, the broom-boy dragging his broom in slow circles along the flagstones. The lean clerk with the grey stubble stood at the wicket, and he looked up from a ledger as the slough smell arrived before Alaric did.

"You'll be the walker," he said. "Dag was here with the last cart before sundown. Word of the great one, out past the sunken punt." He put out a hand for the contract slip, turned it over, and ran his thumb along the Guild seal.

The seal stayed dull. No light moved in it.

He set the slip down on the counter and tapped it once. "The seal's not ready. By my rolls, no serpent's been culled where the contract puts it — the beds where the dye workers cut. What's on record is the great beast out at the far slough, and half the punt men swear that's a different water entirely." He shrugged, not unkindly. "I can't pay against a count of none. The slip stays active — bring me a serpent out of the beds and it'll light up and you'll have your thirty gold same hour."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","objective":"REACH the reed beds of Miller's Slough: done","status":"open"}
**World events:** moved → loc.ashbridge.guild_hall · time +60 (travel) · REJECTED fact:engine_owned_fact  · REJECTED answer:schema  · scene.entered {"id":"npc.ashbridge_guild_clerk","band":null} · scene.entered {"id":"npc.ashbridge_broom_boy","band":null} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t18.1","text":"Dag rides up with the last reed cart and tells the man at the Ashbridge Guild counter that the great serpent of the far slough is dead on the bank past the sunken punt, cut down by … · memory.recorded {"memory":{"id":"m.t29.m62.ep","turn":29,"minute":1110,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I thank the old woman and head back toward Ashbridge to turn in the serpent contract at the Guild before dark.\""… · pulse.outcome {"v":2,"turn":29,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3607,"repaired":false,"deltas":6,"rejected":3}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 17:30 → d0 18:30; gold 30 hp 83 xp 80 lvl 2 → gold 30 hp 83 xp 80 lvl 2; present ["clerk[npc.ashbridge_guild_clerk home loc.ashbridge.guild_hall]","broom-boy[npc.ashbridge_broom_boy]"]
**Player's next observation:** Contract counts 0/1 despite three serpents killed; clerk refuses to accept the report alone.

## Turn 32 (chat 63/64, reply: narrator)
**Player:** "Dag's report and the cutters themselves saw her laid out — she was killed right at the dye workers' cutting beds. But if your ledger wants a fresh one, I'll fetch a serpent from the beds and light that seal tomorrow."
*intent:* Challenge the count and promise a bed-bed serpent, but wrap up for the evening

**Plan:** [[{"seq":1,"type":"intent.set","goal":"cull a serpent at the reed beds of Miller's Slough to light the seal tomorrow","to":null,"quote":"if your ledger wants a fresh one, I'll fetch a serpent from the beds and light that seal tomorrow"}]]
**Engine lines to narrator:** 1. GOAL NOTED — "cull a serpent at the reed beds of Miller's Slough to light the seal tomorrow": his own decision, remembered; nothing happens until he acts on it.

**Narrator:** The clerk took that without heat, thumb still on the slip.

"Dag's word is word," he said, "and I don't doubt the beast is dead. But Dag's word isn't the seal. If I could light these by a cutter's telling, every cousin in the march would be slaying serpents from a comfortable chair." He slid the slip back across the counter. "One serpent out of the beds where the dye workers cut, and we're square. Come in tomorrow before the hall closes — it's lit by lamplight now, but the desk pays in daylight hours same as dark."

He rubbed the ink at his wrist and added, almost as an afterthought: "Mind you, if the great one was killed short of the beds, the beds themselves will have gone quiet or gone crowded — beasts know their own waters better than we write them. Take it as you find it."

Behind him, the two map-men at the far table had raised their voices over some mark on the vellum — "that's the fen road, you've it wrong, that bend is the cairn road" — and the broom-boy had abandoned his sweeping entirely, hanging over the notice board by the door, reading the postings with his lips moving. One of the map-men threw up his hands, the map rolled itself off the table, and the broom-boy caught it with his foot before it hit the flagstones, looking pleased with himself.

The hall smelled of lamp oil and old paper. Outside, Ashbridge was settling into its evening, the last kiln-glow dying beyond the wall, and the slough road he'd come by lay dark the way he'd ride it again come morning.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t30.m64.d2.1","s":"npc.ashbridge_guild_clerk","p":"voice_manner","o":"dry, practical; pragmatic about word and seal, lit by lamplight but pays same as day","since":{"turn":30,"minute":1110},"until":null,… · memory.recorded {"memory":{"id":"m.t30.m64.d3_2.1","turn":30,"minute":1110,"text":"The clerk slid the slip back over the counter and demanded a fresh serpent kill out of the cutting beds before he lights the seal, unconvinced by Dag's r… · time +3 (narration) · memory.recorded {"memory":{"id":"m.t30.m64.ep","turn":30,"minute":1113,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"Dag's report and the cutters themselves saw her laid out — she was killed right at the dye workers' cutting bed… · pulse.outcome {"v":2,"turn":30,"rolled":true,"open":true,"kind":"life","narrated":"none","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3165,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 18:30 → d0 18:33; gold 30 hp 83 xp 80 lvl 2 → gold 30 hp 83 xp 80 lvl 2; present ["clerk[npc.ashbridge_guild_clerk home loc.ashbridge.guild_hall]","broom-boy[npc.ashbridge_broom_boy]"]
**Player's next observation:** —

## Turn 33 (chat 65/66, reply: narrator)
**Player:** I ask the clerk where a walker can get a hot meal and a bed for the night in Ashbridge.
*intent:* Find lodging and food for the evening

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk considered, thumb still on the ledger.

"Broken Spear, by the market cross," he said. "Best bed and a stew worth the name. Two parts back a stable-yard has rooms cheaper, but you'd hear the dogs through the wall." He tapped the counter once. "Ask for Wenna — she keeps the Spear. Tell her the Guild sent you down dry from the slough and she'll not skin you on the price of a bath, neither."

He was already reaching for the ledger to mark something, and the matter was done.

The broom-boy abandoned his post at the notice board and came padding over, broom slung like a yoke, and looked up at Alaric with all the confidence of a boy who had never swept a flagstone in his life.

"Broken Spear's got a singer tonight," he said. "Market man from two roads down said so. You going to be there?" His eyes went to the crock-stiffened hide slung at the shoulder, then back to Alaric's face. "You been in the beds, then? Is it true about the big one? Dag says her head was the size of a gate-post — no, a punt. He said punt."

The two map-men at the far table had gone quiet, or at least quieter, and one had turned about on his bench, listening. Outside, the last of the light was failing against the shutters, and the smell of somewhere near was someone's suppering bread, warm on the evening air.

The clerk, without looking up from his ink: "Boy. Brooms don't sweep themselves."

"That's true," the boy said, and swept a single pass, all of three feet, eyes never leaving Alaric.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.ashbridge.broken_spear_inn (site, parent loc.ashbridge) · place.updated {"id":"loc.ashbridge.broken_spear_inn","set":{},"report":{"by":"npc.ashbridge_guild_clerk","how":"told","where":"by the market cross","turn":31,"minute":1113}} · fact.asserted {"fact":{"id":"f.t31.m66.d1.1","s":"npc.ashbridge_guild_clerk","p":"interest","o":"marks the ledger as business concludes","since":{"turn":31,"minute":1113},"until":null,"visibility":"public","importance":0.5,"hard":fals… · memory.recorded {"memory":{"id":"m.t31.m66.ep","turn":31,"minute":1113,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I ask the clerk where a walker can get a hot meal and a bed for the night in Ashbridge.\"","who":["pc"],"about":[… · pulse.outcome {"v":2,"turn":31,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3858,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 18:33 → d0 18:33; gold 30 hp 83 xp 80 lvl 2 → gold 30 hp 83 xp 80 lvl 2; present ["clerk[npc.ashbridge_guild_clerk home loc.ashbridge.guild_hall]","broom-boy[npc.ashbridge_broom_boy]"]
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: narrator)
**Player:** I tell the boy, "Dag's telling is near enough — the big one's head was nearer a punt than a gate-post, and I've her hide slung here. But the beds themselves have gone quiet, so I'll walk them fresh come morning." Then I head to the Broken Spear at the market cross, ask for Wenna, and take a room, a hot bath and a bowl of her stew for the night.
*intent:* Lodging, food and rest at the Broken Spear before hunting a beds serpent tomorrow

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.broken_spear_inn","quote":"Then I head to the Broken Spear at the market cross"},{"seq":2,"type":"buy","what":"a room, a hot bath and a bowl of Wenna's stew for the night","from":{"new":"Wenna"},"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"take a room, a hot bath and a bowl of her stew for the night"}]]
**Engine lines to narrator:** 1. GOES — to Broken Spear inn: he arrives at Broken Spear inn (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Broken Spear inn. / 2. WANTS — a room, a hot bath and a bowl of Wenna's stew for the night; no price is known.

**Narrator:** The boy took the news the way a man takes a legend confirmed, mouth open, broom forgotten. "A punt. I'll tell the market man his gate-post's wrong." He swept his three feet again, twice, showing off.

The Broken Spear stood at the market cross with its sign creaking on two rings, a spear broken clean at the haft painted on the boards. Inside, the common room was half full and warming — a fire going, the smell of onions and broth, a table of carters arguing companionably about wool prices. Somewhere near the hearth a fiddler was tuning rather than playing, which the carters seemed to prefer.

Wenna was the woman behind the bar, sleeves rolled, forearms in the washtub to the elbow. She took Alaric in with one look — the salt crust on the hide, the smell of the slough, the Guild plate.

"Guild sent you down dry," she said, not a question. She shook the water off her arms and dried them on her apron. "Bath'll take a half hour to heat through, no less, whoever tells you different. Room's a bed and a lock, stew's good tonight, it's barley and the last of the smoked goose."

She named the total plainly: "Eight gold the lot — room, bath, stew and bread, and breakfast in it come morning. Six if you'll skip the bath and smell of the slough in my clean sheets."

The fiddler found his note behind the tuning, and the carters' argument turned, as such arguments do, to who'd seen the biggest serpent.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t68.3","seller":"npc.wenna","at":"loc.ashbridge.broken_spear_inn","status":"open","canon":false,"turn":32,"lines":[{"id":"l1","what":"a room, hot bath, stew and bread, and breakfast come morning","k…
**World events:** moved → loc.ashbridge.broken_spear_inn · place.updated {"id":"loc.ashbridge.broken_spear_inn","set":{"known":"visited","visited":{"turn":32,"minute":1113}}} · time +15 (travel) · entity+ npc.wenna Wenna · scene.entered {"id":"npc.wenna","band":null} · entity.updated {"id":"npc.wenna","set":{"home":"loc.ashbridge.broken_spear_inn"}} · fact.asserted {"fact":{"id":"f.npc_wenna.occupation.49f9facc.t32","s":"npc.wenna","p":"occupation","o":"innkeeper","since":{"turn":32,"minute":1128},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"na… · fact.asserted {"fact":{"id":"f.t32.m68.d6_2.1","s":"npc.wenna","p":"bath_note","o":"bath takes a half hour to heat through","since":{"turn":32,"minute":1128},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · knowledge.gained {"who":"npc.wenna","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":32,"minute":1128} · memory.recorded {"memory":{"id":"m.t32.seen.npc.wenna","turn":32,"minute":1128,"text":"first saw {pc} at Broken Spear inn","who":["npc.wenna","pc"],"witnesses":["npc.wenna"],"seen":["npc.wenna"],"location":"loc.ashbridge","place":"Broke… · memory.recorded {"memory":{"id":"m.t32.m68.ep","turn":32,"minute":1128,"text":"Broken Spear inn: {pc}: \"I tell the boy, \"Dag's telling is near enough — the big one's head was nearer a punt than a gate-post, and I've her hide slung her… · pulse.outcome {"v":2,"turn":32,"rolled":false,"open":false,"kind":null,"narrated"…
**Corrections:** ["Wenna's price for room, stew and bread, breakfast come morning — without the b is not binding: the reply names an open condition (\"if\"). Nothing was bought; a purchase needs a binding offer and Alaric's acceptance.","NOT BOUGHT — a room, a hot bath and a bowl of Wenna's stew for the night: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.ashbridge.broken_spear_inn","atName":"Broken Spear inn","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.broken_spear_inn (Broken Spear inn < Ashbridge); d0 18:33 → d0 18:48; gold 30 hp 83 xp 80 lvl 2 → gold 30 hp 83 xp 80 lvl 2; present ["Wenna[npc.wenna home loc.ashbridge.broken_spear_inn]"]
**Player's next observation:** —

## Turn 35 (chat 69/70, reply: narrator)
**Player:** I tell Wenna, "Eight the lot, bath and all — Guild's paying me square soon enough." I hand her the eight gold for the room, bath, stew and bread, and breakfast come morning.
*intent:* Accept Wenna's confirmed 8-gold offer for room, bath, stew and breakfast

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t68.3","lines":["l1"],"qty":null,"party_words":"Wenna","agreed_gold":8,"price_evidence":{"basis":"total","quote":"Eight the lot, bath and all"},"quote":"Eight the lot, bath and all — Guild's paying me square soon enough."}],[{"seq":1,"type":"offer.accept","offer":"offer.t68.3","lines":["l1"],"qty":null,"party_words":"Wenna","agreed_gold":8,"price_evidence":null,"quote":"Eight the lot, bath and all — Guild's paying me square soon enough."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — a room, hot bath, stew and bread, and breakfast come morning for 8 gold; he pays Wenna.

**Narrator:** "Eight the lot it is," Wenna said, and swept the coins off the bar top with one wet hand before they could be argued with. "Bath's heating now, half hour like I said. Stew's on the hearth — help yourself to bread with it, there's no call to be shy."

She counted nothing aloud, just dropped the gold through the slot of the strongbox at her elbow and went back to the washtub.

The common room filled slowly as the dark came down. The carters' serpent contest ran on — one swore he'd seen one in the Veilmarsh the length of a hay-wagon, and his fellows told him so at length. The fiddler found a tune at last, something plainer than he'd been tuning for, and nobody minded. A dog by the fire opened one eye at Alaric when he passed and shut it again.

The stew was barley and smoked goose, thick enough to stand a spoon in, with bread on the side that had been done that evening and still crackled. It went down hot.

The bath came as a wooden tub before the fire in the back room, steam standing off the water, and half an hour was not so long when there was bread to finish in it. The slough came off in sheets. His shoulders found the shape of the day at the bottom of the tub — the pull of the hauling rope, the salt weight of the great hide on the walk back — and stayed there, warm.

Wenna came in once with a fresh kettle of hot water, set it by, and took up the soaked clothes without being asked. "They'll be dry enough by morning," she said. "Stairs is up and left, second door. Plate's on the latch of the door when you've done with it, if you want the lock."

The fiddler was still playing, fainter now, through the floorboards. The carters had gone quiet, or gone to bed. The room up the stairs was small and dark and the lock on the door turned with a real click, and the bed was narrow, clean straw, and gave under him like a thing with no argument in it at all.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t68.3","lines":["l1"],"gold":8,"seller":"npc.wenna"} · coin pc -8 · object.created {"object":{"id":"obj.t69.a_room_hot_bath_stew_and_bread_and_breakfast_come_morning","name":"a room, hot bath, stew and bread, and breakfast come morning","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food",… · offer.closed {"id":"offer.t68.3","status":"accepted","lines":["l1"]}
**World events:** REJECTED object.move:object  · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t33.m70.ep","turn":33,"minute":1128,"text":"Broken Spear inn: {pc}: \"I tell Wenna, \"Eight the lot, bath and all — Guild's paying me square soon enough.\" I hand her the eight gold for the room, bath,… · pulse.outcome {"v":2,"turn":33,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3095,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"loc.ashbridge.broken_spear_inn","atName":"Broken Spear inn","focus":null,"missed":[]}
**State:** loc.ashbridge.broken_spear_inn (Broken Spear inn < Ashbridge) → loc.ashbridge.broken_spear_inn (Broken Spear inn < Ashbridge); d0 18:48 → d0 18:48; gold 30 hp 83 xp 80 lvl 2 → gold 22 hp 83 xp 80 lvl 2; present ["Wenna[npc.wenna home loc.ashbridge.broken_spear_inn]"]
**Player's next observation:** —

## Turn 36 (chat 71/72, reply: narrator)
**Player:** I eat the last of the bread, take the bath, and sleep until morning in my room at the Broken Spear.
*intent:* Rest overnight before returning to the Guild with the serpent contract

**Plan:** [[{"seq":1,"type":"use","object":"obj.t69.a_room_hot_bath_stew_and_bread_and_breakfast_come_morning","qty":1,"quote":"I eat the last of the bread, take the bath"},{"seq":2,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"quote":"sleep until morning in my room at the Broken Spear"}]]
**Engine lines to narrator:** 1. EATS — 1 portion of a room, hot bath, stew and bread, and breakfast come morning; none left. No other meal is eaten or used up. / 2. SLEEPS until morning — resolved by the engine: 792 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: HP 83→90/90, STA 85→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** Sleep took him the way the fiddle faded, mid-note, and the night was nothing at all.

He woke to grey-gold light through the shutter and the smell of the kitchen already working — woodsmoke, bacon fat, bread with another day's crackle on it. His shoulders had come back from the shape of yesterday; when he rolled them over the edge of the bed there was no argument left in them, and the pull of the hauling rope was only a memory that didn't ache.

Downstairs, the common room was a different animal in the morning: shutters open, the market cross creaking somewhere outside, two men at the far end over porridge and a paper of figures. Wenna had a cloth over one shoulder and a jug under her arm, and she nodded him to a table without ceremony.

"Breakfast is in what you paid," she said. "Porridge, egg, bacon, bread. Tea or the end of yesterday's broth, take your pick. Eat it while it's hot and mind the dog — he'll look at you like he's never been fed, and he has."

The bacon was good. Out through the window the market was building itself, stalls and barrows and somebody arguing cheerfully about the price of eels, and the morning was cool and dry on the flagstones beyond the door.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.consumed {"id":"obj.t69.a_room_hot_bath_stew_and_bread_and_breakfast_come_morning","by":"pc"} · resource.changed {"id":"pc","resource":"hp","value":90,"why":"sleep"} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"sleep"}
**World events:** time +792 (sleep) · REJECTED recover:engine_recovery  · memory.recorded {"memory":{"id":"m.t34.m72.ep","turn":34,"minute":1920,"text":"Broken Spear inn: {pc}: \"I eat the last of the bread, take the bath, and sleep until morning in my room at the Broken Spear.\"","who":["pc"],"about":["npc.w… · pulse.outcome {"v":2,"turn":34,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1563,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.broken_spear_inn","atName":"Broken Spear inn","focus":null,"missed":[]}
**State:** loc.ashbridge.broken_spear_inn (Broken Spear inn < Ashbridge) → loc.ashbridge.broken_spear_inn (Broken Spear inn < Ashbridge); d0 18:48 → d1 08:00; gold 22 hp 83 xp 80 lvl 2 → gold 22 hp 90 xp 80 lvl 2; present ["Wenna[npc.wenna home loc.ashbridge.broken_spear_inn]"]
**Player's next observation:** —

## Turn 37 (chat 73/74, reply: narrator)
**Player:** I eat the breakfast Wenna set out, then head to the Guild hall to settle the serpent contract — if the clerk still balks at the count, I'll walk the reed beds fresh and bring proof of a beds kill.
*intent:* Turn in the serpent cull contract at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"then head to the Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_one_serpent_at_the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","partial":null,"quote":"to settle the serpent contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. TURNS IN — "Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut ": the desk refuses it, the engine counts 0 of 1 serpent.

**Narrator:** The porridge was good and the bacon better, and the dog got nothing but a long look at him that it pretended not to make. Wenna took the plate without comment and said the day would hold dry, if the sky had any say in it.

The Guild hall was a short walk through a market still setting itself up — eel-man arguing with the same buyer as yesterday, by the sound of it — and the hall smelled of lamp oil and paper as it always did. The morning clerk's lamp still burned on the counter, though the window behind it had gone bright.

The lean man with the grey stubble was at the desk, ledger open, and he knew the plate when Alaric set it down. He knew the slip too. He took it, read the seal, and looked at the ledger a long moment before he spoke.

"Dag came up with the last cart, aye. I have it that the great one's dead — dead on the bank, past the sunken punt, cut down by the walker. The cutters saw her laid out." He turned the slip over once, set it down on his side of the counter, and did not stamp it. "That's her. That's not this."

He tapped the ledger line with a dry finger.

"The contract reads one serpent out of the cutting beds. She died at the beds, I'll grant it, but she wasn't of the beds — she came up out of the far slough after the punt, and Dag's own telling puts her there. My ledger's not paid for the far slough." He slid the slip back across the counter, seal dark and unlit. "The beds have killed nobody yet, far as the rolls show. Bring me one serpent out of the reed beds where the dye workers cut, and the seal lights and the thirty's yours. Desk pays day or dark, as I told you."

The hall was quiet behind him — the broom-boy sweeping the same stretch of floor at the far end, morning light coming through in bars. The slip sat on the counter between them, and the ledger line under the clerk's finger still read nothing paid.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_the_kemps_downs_wolf_pack","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.clear_the_old_barley_barn_of_the_hornet_nest","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.clear_mossback_warrens_level_1","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.the_lantern_left_at_fenlow_cairn","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.cull_three_downs_wolves_by_lambing_time","title":"Cull Three Downs Wolves by Lambing Time","kind":"guild_contract","client":"Shepherds of the Kemp's Downs sheep walks","giver":null,"rank":"Novice","… · quest.created {"quest":{"id":"quest.clear_the_hornet_hive_in_the_derelict_barley_barn","title":"Clear the Hornet Hive in the Derelict Barley Barn","kind":"guild_contract","client":"Verdmoor farm tenants, south of Ashbridge","giver":nu… · quest.created {"quest":{"id":"quest.boars_trampling_the_old_quarry_track_fields","title":"Boars Trampling the Old Quarry Track Fields","kind":"guild_contract","client":"Ostlers of the Broken Spear inn, Ashbridge","giver":null,"rank":"… · quest.created {"quest":{"id":"quest.secure_mossback_warrens_level_1","title":"Secure Mossback Warrens, Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standar… · quest.created {"quest":{"id":"quest.a_visit_to_the_reed_cutters_stilted_hut","title":"A Visit to the Reed Cutter…
**World events:** entity.updated {"id":"npc.wenna","set":{"at":"loc.ashbridge.broken_spear_inn"}} · moved → loc.ashbridge.guild_hall · time +15 (travel) · place+ loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_old_quarry_track_east_of_ashbridge","set":{"populations":[{"anchor":"boar","species":"wild boar","levels":[4,7]}]}} · place+ loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (site, parent loc.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds) · scene.entered {"id":"npc.ashbridge_guild_clerk","band":null} · REJECTED answer:schema  · REJECTED thread:world_rule  · memory.recorded {"memory":{"id":"m.t35.m74.ep","turn":35,"minute":1935,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I eat the breakfast Wenna set out, then head to the Guild hall to settle the serpent contract — if the clerk stil… · pulse.outcome {"v":2,"turn":35,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7716,"repaired":false,"deltas":3,"rejected":2}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.broken_spear_inn (Broken Spear inn < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d1 08:00 → d1 08:15; gold 22 hp 90 xp 80 lvl 2 → gold 22 hp 90 xp 80 lvl 2; present ["clerk[npc.ashbridge_guild_clerk home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 38 (chat 75/76, reply: narrator)
**Player:** I walk back to the reed beds of Miller's Slough and, on arrival, go to the walkway over the brown channel where the cutter asked me to get the small slippery thing out of her cutting basket.
*intent:* Return to the reed beds and answer the cutter's request, aiming for a beds serpent kill to satisfy the contract

**Plan:** [[{"seq":1,"type":"go","to":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"I walk back to the reed beds of Miller's Slough"},{"seq":2,"type":"go","to":{"new":"the walkway over the brown channel"},"relation":null,"mark":null,"after":null,"guide":null,"alone":null,"needs":1,"quote":"go to the walkway over the brown channel where the cutter asked me to get the small slippery thing out of her cutting basket"}]]
**Engine lines to narrator:** 1. GOES — to the reed beds of Miller's Slough, where the dye workers cut reeds: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to find the walkway over the brown channel, here in Ashbridge: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The road back was dry underfoot and easy on the legs. Carts were already rolling toward Ashbridge with reed bundles stacked high, and one of the drivers knew him enough to touch his hat brim as they passed. The slough opened out ahead the same as yesterday — brown water, grey-green reed, the dye-works smoke standing up thin from its low sheds — but in the morning light it looked more like a place where people worked and less like the fight it had been.

The walkway planks were still down over the brown channel, patched where the great one had come through them. At the walkway's end, at the low stilted hut, the older cutter was out on her platform with her hooked reed-knife in her hand and a basket between her feet.

She saw him coming and did not waste a look on pleasantries.

"Walker. You've come back, good." She hooked the basket toward him across the planks with one foot. "There. I cut that basket this morning and there's a small slippery thing in the bottom of it — came up with the reeds, I'd wager. I'm not putting my hand in after it. It bit at my hook." She lifted the knife a little, as if the hook itself had taken offence. "Get it out of my basket and the reeds are yours to sift for all I care. But out, mind, and alive or dead as suits you — I'll not have it coming up the planks at me tonight."

The basket sat between them on the boards, half-full of cut reed, and something in the bottom of it moved when the shade of the walkway fell across it — a soft, wet shifting of the stalks, no bigger than a forearm's worth of trouble.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t76.cutters_basket_of_cut_reeds","name":"cutter's basket of cut reeds","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"realm.duskreach.the_reed_beds_of_millers_slough_wh…
**World events:** moved → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds · time +60 (travel) · scene.entered {"id":"npc.reed_woman_old","band":null} · entity.updated {"id":"npc.reed_woman_old","set":{"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds"}} · entity+ mon.small_slippery_thing a wet shifting thing at the bottom of th small_sli… · scene.entered {"id":"mon.small_slippery_thing","band":null} · entity.updated {"id":"mon.small_slippery_thing","set":{"habitat":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","life_stage":"adult"}} · entity.updated {"id":"mon.small_slippery_thing","set":{"threat":false}} · entity.updated {"id":"mon.small_slippery_thing","set":{"profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,"attack":{"n… · thread.set {"thread":{"id":"thread.t19.1","text":"She asks Alaric to get the small slippery thing out of her cutting basket at the walkway over the brown channel","kind":"request","status":"open","since":{"turn":19,"minute":840},"u… · memory.recorded {"memory":{"id":"m.t36.m76.ep","turn":36,"minute":1995,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"I walk back to the reed beds of Miller's Slough and, on arrival, go to the walkway… · pulse.outcome {"v":2,"turn":36,"rolled":true,"open":false,"kind":null,"narrated":null…
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 08:15 → d1 09:15; gold 22 hp 90 xp 80 lvl 2 → gold 22 hp 90 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]"]
**Player's next observation:** Engine still counts 0/1 serpent; the great one died in the far slough and doesn't count.

## Turn 39 (chat 77/78, reply: narrator)
**Player:** I tip the cutter's basket carefully over the walkway planks and deal with the small slippery thing when it shows itself — if it's a serpent of the beds, I kill it for the contract.
*intent:* Empty the basket and cull the small serpent to satisfy the contract count

**Plan:** [[{"seq":1,"type":"other","what":"tips the cutter's basket carefully over onto the walkway planks","quote":"I tip the cutter's basket carefully over the walkway planks"}]]
**Engine lines to narrator:** 1. DOES — "I tip the cutter's basket carefully over the walkway planks": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** The basket came up easy — light, half-full of cut reed with a good bite of weight in the bottom of it — and he carried it three steps along the planks to where the brown channel slid past under the boards, and tipped it.

The reeds went out in a rush, hissing dry on wet planks, and the small slippery thing went with them.

It hit the boards at the walkway's edge and lay there for one furious moment, coiling and uncoiling — a reed eel, dark as the channel and slick with its slime, forearm-long and thick as his thumb, with a small wide mouth that snapped at the air. It bit at nothing twice, found its bearing, and went over the edge in one long muscular lurch. The brown water barely frowned where it went in.

"Not a serpent," the old cutter said from her platform, hook resting easy across her knees now. She had come a step nearer and watched it all with a flat satisfaction. "That's an eel of the channel. Different family altogether — sneakier, and mean for its size, but no serpent." She looked down the walkway at the scattered reeds, some of them already drifting off toward the sheds. "Well. It's out of my basket, and that's what I asked. Bit of my cut gone swimming, but reeds grow back faster than fingers."

She set her hook down and drew the emptied basket back under her with her foot, businesslike again.

"You'll be after the big ones still, I take it. The young one under my walkway was the beds' own — hatched in the bank two holes down from here, that one, its mother before it. There's more where that came from, if it's the beds you want. They come up to bask along the flat stones past the snags when the sun's been on the water an hour or two." She nodded out toward the dead snags standing black in the middle distance. "Seen three this morning from up here, lying still as boots. They'll not hear you over the cutting noise, but they'll see a man on the bank plain enough. Your trouble, how you take them."

The morning sun was climbing and the water out past the sheds had gone to dull tin where it caught the light.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t76.cutters_basket_of_cut_reeds","to":{"entity":"npc.reed_woman_old"}}
**World events:** entity+ mon.crereed_eel dark channel eel, forearm-long, slick wi cre.reed_… · entity.updated {"id":"mon.crereed_eel","set":{"habitat":null,"life_stage":"adult"}} · thread.set {"thread":{"id":"thread.t19.1","text":"She asks Alaric to get the small slippery thing out of her cutting basket at the walkway over the brown channel","kind":"request","status":"resolved","since":{"turn":19,"minute":840… · fact.asserted {"fact":{"id":"f.t37.m78.d4_3.1","s":"npc.reed_woman_old","p":"occupation","o":"reed cutter, cutting reeds from her walkway platform","since":{"turn":37,"minute":1995},"until":null,"visibility":"public","importance":0.5,… · entity+ mon.reed_serpent_1 seen basking still on the flat stones pa reed serp… · entity+ mon.reed_serpent_2 seen basking still on the flat stones pa reed serp… · entity+ mon.reed_serpent_3 seen basking still on the flat stones pa reed serp… · entity.updated {"id":"mon.reed_serpent_1","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.reed_serpent_2","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.reed_serpent_3","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.reed_serpent_1","set":{"group":"reed serpent"}} · entity.updated {"id":"mon.reed_serpent_2","set":{"group":"reed serpent"}} · entity.updated {"id":"mon.reed_serpent_3","set":{"group":"reed serpent"}} · time +2 (narration) · memory.recorded {"memory":{"id":"m.t37.m78.ep","turn":37,"minute":1997,"text":"the reed beds of Miller'…
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:15 → d1 09:17; gold 22 hp 90 xp 80 lvl 2 → gold 22 hp 90 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]"]
**Player's next observation:** —

## Turn 40 (chat 79/80, reply: system)
**Player:** I leave the walkway and work out toward the dead snags along the bank, keeping out of the serpents' line of sight — I want to reach the flat stones unseen and strike the closest basking serpent with my sword while it's still lying still.
*intent:* Hunt the basking beds serpents at the flat stones

**System panels:** [SYSTEM // CLARIFY]
You have reached the flat stones unseen — do you attack now?
Options: strike the closest basking serpent with my sword
Also waiting with it: "I leave the walkway and work out toward the dead snags along".
Nothing was spent or rolled; answer and send your message again.
**Plan (repaired):** [[{"seq":1,"type":"go","to":{"new":"the flat stones past the snags"},"manner":{"kind":"stealth","scope":"destination"},"quote":"I leave the walkway and work out toward the dead snags along the bank, keeping out of the serpents' line of sight — I want to reach the flat stones unseen"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":{"new":"the closest basking serpent"},"quote":"strike the closest basking serpent with my sword while it's still lying still"}],[{"seq":1,"type":"go","to":{"new":"the flat stones past the snags"},"manner":{"kind":"stealth","scope":"action"},"quote":"I leave the walkway and work out toward the dead snags along the bank, keeping out of the serpents' line of sight — I want to reach the flat stones unseen"},{"seq":2,"type":"clarify","about":"action","question":"You have reached the flat stones unseen — do you attack now?","options":["strike the …
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
You have reached the flat stones unseen — do you attack now?
Options: strike the closest basking serpent with my sword
Also waiting with it: "I leave the walkway and work out toward the dead snags along".
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 22 hp 90 xp 80 lvl 2 → gold 22 hp 90 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]"]
**Player's next observation:** —

## Turn 41 (chat 81/82, reply: system)
**Player:** I strike the closest basking serpent with my sword.
*intent:* Ambush attack on the basking serpent

**System panels:** [SYSTEM // ATTACK — TARGET NEEDED]
"the closest basking serpent on the flat stones past the snags" — Not in the scene. Describe it more precisely or swipe the last reply. Nothing was spent or rolled.
**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":{"new":"the closest basking serpent on the flat stones past the snags"},"quote":"I strike the closest basking serpent with my sword.","unlisted":{"kind":"creature","name":"the closest basking serpent on the flat stones past the snags","here":false}}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ATTACK — TARGET NEEDED]
"the closest basking serpent on the flat stones past the snags" — Not in the scene. Describe it more precisely or swipe the last reply. Nothing was spent or rolled.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 22 hp 90 xp 80 lvl 2 → gold 22 hp 90 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]"]
**Player's next observation:** System says the serpent target is not in the scene — the flat stones and serpents were not actually rendered as reached yet.

## Turn 42 (chat 83/84, reply: system)
**Player:** I creep closer along the bank toward the basking serpents on the flat stones and strike the nearest one lying still with my sword.
*intent:* Attack the basking serpent with a clearer target naming

**System panels:** [SYSTEM // CLARIFY]
Do you creep up quietly first, or strike at once? Sneaking closer and then striking is more than one turn's main action.
Options: sneak closer only · strike now from here
Nothing was spent or rolled; answer and send your message again.
**Plan (repaired):** [[{"seq":1,"type":"go","to":{"scene":"the basking serpents on the flat stones"},"manner":{"kind":"stealth","scope":"action"},"quote":"I creep closer along the bank toward the basking serpents on the flat stones"},{"seq":2,"type":"use_skill","skill":null,"target":{"new":"the nearest basking serpent lying still"},"quote":"strike the nearest one lying still with my sword"}],[{"seq":1,"type":"clarify","about":"action","question":"Do you creep up quietly first, or strike at once? Sneaking closer and then striking is more than one turn's main action.","options":["sneak closer only","strike now from here"]}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Do you creep up quietly first, or strike at once? Sneaking closer and then striking is more than one turn's main action.
Options: sneak closer only · strike now from here
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 22 hp 90 xp 80 lvl 2 → gold 22 hp 90 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]"]
**Player's next observation:** —

## Turn 43 (chat 85/86, reply: system)
**Player:** I strike now from here at the basking serpent by the dead snags, then chase it down if it dives.
*intent:* Attack the basking serpent from current position

**System panels:** [SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Basic Attack: "the basking serpent by the dead snags" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — Reed Cutter, Cutting Reeds From Her Walkway Platform | Small Slippery Thing A
**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":{"new":"the basking serpent by the dead snags"},"quote":"I strike now from here at the basking serpent by the dead snags"}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Basic Attack: "the basking serpent by the dead snags" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — Reed Cutter, Cutting Reeds From Her Walkway Platform | Small Slippery Thing A
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 22 hp 90 xp 80 lvl 2 → gold 22 hp 90 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]"]
**Player's next observation:** System repeatedly rejects the basking serpents at the snags as targets; only 'Small Slippery Thing A' under the cutter's walkway is in the active scene.

## Turn 44 (chat 87/88, reply: narrator)
**Player:** I attack the Small Slippery Thing under the walkway with my sword.
*intent:* Kill the small serpent — the only valid target present — to fill the 0/1 contract count

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.small_slippery_thing","quote":"I attack the Small Slippery Thing under the walkway with my sword."}]]
**Engine lines to narrator:** 

**Narrator:** The sword came out clean, and the reach came up short.

The eel was already past the walkway's shadow, well out in the brown channel — a long slick curl riding the current, head lifting once against the flow before the water took it on toward the sheds. That was MEDIUM water and more, a good few strides of drifting channel between the planks and the thing, and the longsword's honest reach stopped well short of the first drop. The blade swung through empty air above the boards, close enough to the edge to see the water's wrinkle where the eel had been, and touched nothing.

The old cutter watched the whole useless arc from her platform with the hook across her knees.

"Not a serpent," she said again, unhurried, as if he ought by now to have caught on. "And not under my walkway any longer, either. It's gone with the channel, and good riddance to it — a bite off that one will fester worse than a knife cut, so count yourself lucky it's swimming and not snapping." She tipped her head toward the dead snags standing out in the middle distance, black in the tin-bright water. "The beds' own, like I said. Three of them lying on the flat stones past the snags, sunning themselves stupid. Big enough to be worth the walk, small enough not to eat a man. They'll see you on the bank plain, but the cutting noise will cover your feet."

She picked her hook back up and turned toward her scattered reeds, done with the matter.

The eel was out of sight past the sheds. The flat stones waited out past the snags, and the morning sun had the water shining.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.crreed_serpents_flatstones_1 lying sunning themselves on the flat sto cr.reed_s… · entity+ mon.crreed_serpents_flatstones_2 lying sunning themselves on the flat sto cr.reed_s… · entity+ mon.crreed_serpents_flatstones_3 lying sunning themselves on the flat sto cr.reed_s… · entity.updated {"id":"mon.crreed_serpents_flatstones_1","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.crreed_serpents_flatstones_2","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.crreed_serpents_flatstones_3","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.crreed_serpents_flatstones_1","set":{"group":"cr.reed_serpents_flatstones"}} · entity.updated {"id":"mon.crreed_serpents_flatstones_2","set":{"group":"cr.reed_serpents_flatstones"}} · entity.updated {"id":"mon.crreed_serpents_flatstones_3","set":{"group":"cr.reed_serpents_flatstones"}} · fact.asserted {"fact":{"id":"f.t38.m88.d4_2.1","s":"npc.reed_woman_old","p":"manner","o":"unhurried, dry warnings delivered as if he ought to have caught on","since":{"turn":38,"minute":1997},"until":null,"visibility":"public","import… · thread.set {"thread":{"id":"thread.t27.1","text":"A soft blue-green shimmer moved slow against the current far out in the slough by the dead snags, then vanished; a pale flat stone at the snags' edge showed the same faint colour al… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5128,"repaired":false,"deltas":6,"rejecte…
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 22 hp 90 xp 80 lvl 2 → gold 22 hp 90 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]"]
**Player's next observation:** Only Small Slippery Thing A is in the active scene; the three basking serpents at the flat stones may need explicit travel/scene arrival first.

## Turn 45 (chat 89/90, reply: narrator)
**Player:** I move to engage the nearest basking serpent on the flat stones past the dead snags, then attack it with my sword.
*intent:* Close to range and attack a basking serpent to fill the 0/1 cull count

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the flat stones past the dead snags"},"quote":"I move to engage the nearest basking serpent on the flat stones past the dead snags"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":{"new":"the nearest basking serpent"},"quote":"then attack it with my sword"}]]
**Engine lines to narrator:** 1. MOVES — to the flat stones past the dead snags, within the reed beds of Miller's Slough, where the dye workers cut reeds: he stays at the reed beds of Miller's Slough, where the dye workers cut reeds; no other place is reached by this step.

**Narrator:** The flat stones lay out past the dead snags where the water went shallow and warm, a run of grey slabs shoulder-high above the mud with the reeds thinning around them. Getting there meant leaving the bank — wading the belt of shallow water between, boots finding the sunk timber and soft mud, the channel's brown current tugging at his shins at its laziest point. The dye workers' cutting kept up its steady chop behind him, hooks on reed, hollow knocks of the bundling.

Three reed serpents lay on the stones as promised, spread out like belts somebody had dropped. Grey-green over tan, each of them longer than his arm and thicker than the young one had been, one already lipping at the water's edge with its head resting half in and half out. They lay flat as the slabs themselves while he waded, the way things lie when they have made their living by not being seen.

It did not hold to the last slab.

The nearest lifted its head — a smooth, unhurried lift, the tongue working the air twice — and then its body followed, sliding off the stone in one long pull, a muscular furrow drawing through the shallows toward him with the other two coming awake behind it, unwinding off their stones, heads coming round.

His sword was out and his boots were on the last of the soft bottom, the nearest serpent bearing down through the shin-deep water at an easy, driving pace with its mouth shut and its whole body doing the talking. The other two came off their stones at the same thought, splitting wide to either side, one angling along the snags, one holding back on the warm rock and watching.

The nearest one was two strides out when it gathered itself, and the water bulged.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.serpflatstones_three_1 grey-green over tan, longer than an arm  serp.flat… · scene.entered {"id":"mon.serpflatstones_three_1","band":null} · entity+ mon.serpflatstones_three_2 grey-green over tan, longer than an arm  serp.flat… · scene.entered {"id":"mon.serpflatstones_three_2","band":null} · entity+ mon.serpflatstones_three_3 grey-green over tan, longer than an arm  serp.flat… · scene.entered {"id":"mon.serpflatstones_three_3","band":null} · entity.updated {"id":"mon.serpflatstones_three_1","set":{"habitat":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","life_stage":"adult"}} · entity.updated {"id":"mon.serpflatstones_three_2","set":{"habitat":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","life_stage":"adult"}} · entity.updated {"id":"mon.serpflatstones_three_3","set":{"habitat":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","life_stage":"adult"}} · entity.updated {"id":"mon.serpflatstones_three_1","set":{"group":"serp.flatstones_three"}} · entity.updated {"id":"mon.serpflatstones_three_2","set":{"group":"serp.flatstones_three"}} · entity.updated {"id":"mon.serpflatstones_three_3","set":{"group":"serp.flatstones_three"}} · entity.updated {"id":"mon.serpflatstones_three_1","set":{"profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":2,"rank":"F","type":"normal","max_hp":24,"atk":10,"def":0,"mdef":1,"init":12,"attack":… · e…
**Corrections:** ["the grey-green over tan, longer than an arm  did not attack Alaric in the last reply: no new attacker was authorized in this scene (the engine's PULSE); no fight started. Whoever the story brought in is there, nothing more; a threat or a demand leaves his choice open."]
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 22 hp 90 xp 80 lvl 2 → gold 22 hp 90 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3]"]
**Player's next observation:** —

## Turn 46 (chat 91/92, reply: narrator)
**Player:** I strike Reed Serpent L with my sword as it closes on me.
*intent:* Fight the engaged serpents, starting with the nearest, to fill the 0/1 cull contract

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.serpflatstones_three_1","quote":"I strike Reed Serpent L with my sword as it closes on me."}]]
**Engine lines to narrator:** 

**Narrator:** The water bulged and broke.

Reed Serpent L came up out of the shallows with its mouth already open and its needle teeth found the meat of his thigh below the armor's hem — a hot, dull punch of a bite, the grip instant and the jaw strong for its size. Before he could shake it, the second came along the snags low and fast and snapped at the same side, a shallower catch at the calf, and the third left its warm stone and struck from the front, a quick latch on the knee that held and let go.

All three were on him in the space of one breath, three gray coils churning the shin-deep water white.

His sword came down through the churn. The blade met the nearest serpent behind the head and went in deep — through muscle, grating on bone, the whole long body of it slamming sideways against his leg with the strength of the blow. The grip on his thigh tore free. Reed Serpent L rolled away into the shallows, a red thread unspooling from its flank into the brown water, its lower body lashing but its head low now, dragging, the strike gone crooked out of it.

It did not stop. It turned its ruined weight back on him through the muddy red haze, jaws still working.

The second came with it, the one from the snags, teeth finding him again — a worrying, testing bite, working for a better hold. The third hung back a half-stride, circling, head low on the water and eyes on him.

Three serpents still in the fight, three mouths still snapping, and the blood thread widening behind the wounded one.

His blade was up and his boots were set on the sunken timber, water tugging at his shins.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t40","phase":"ACTIVE","round":2,"order":["mon.serpflatstones_three_1","mon.serpflatstones_three_3","mon.serpflatstones_three_2","pc"],"turn_index":3,"current":"pc","combatants":{"pc":{"id":"pc","n… · resource.changed {"id":"pc","resource":"hp","value":80} · resource.changed {"id":"pc","resource":"sta","value":96}
**World events:** scene.awareness {"id":"mon.serpflatstones_three_1","level":"aware"} · scene.awareness {"id":"mon.serpflatstones_three_2","level":"aware"} · scene.awareness {"id":"mon.serpflatstones_three_3","level":"aware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":874,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 22 hp 90 xp 80 lvl 2 → gold 22 hp 80 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3]"]
**Player's next observation:** —

## Turn 47 (chat 93/94, reply: narrator)
**Player:** I finish Reed Serpent L with my sword before it can bite again.
*intent:* Kill the wounded serpent to fill the cull contract

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.serpflatstones_three_1","quote":"I finish Reed Serpent L with my sword before it can bite again."}]]
**Engine lines to narrator:** 

**Narrator:** The blade came down on the wounded serpent as it squared up for another bite, and this one had nothing left to answer it with. Steel went through the neck behind the jaws and the whole head of Reed Serpent L came away into the red-threaded water, the long body thrashing once, twice, loose and boneless against his leg before the current took it. The grip at his thigh dropped free with it.

One dead, floating.

The other two did not care. The one from the snags lunged low and clamped onto the calf, needle teeth worrying through the boot leather, a sharp hot pinch — and the third struck past its circling companion and latched at the knee, quick and shallow, a snap of jaws that held for a heartbeat and let go.

Then both pulled back a pace, churning the muddy water, heads low, tongues working.

Two left. His sword dripped red into the shallows and the dead serpent drifted against the dead snags, and the two live ones came round him in a slow, wide wheel, water lapping at his shins, waiting to see which way he'd turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":78} · resource.changed {"id":"pc","resource":"sta","value":92} · entity.status {"id":"mon.serpflatstones_three_1","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.serpflatstones_three_1.status.t41","s":"mon.serpflatstones_three_1","p":"status","o":"dead","since":{"turn":41,"minute":1997},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":… · knowledge.gained {"who":"pc","about":"f.mon.serpflatstones_three_1.status.t41","stance":"knows","source":"witnessed","turn":41,"minute":1997} · knowledge.gained {"who":"npc.reed_woman_old","about":"f.mon.serpflatstones_three_1.status.t41","stance":"knows","source":"witnessed","turn":41,"minute":1997} · knowledge.gained {"who":"mon.small_slippery_thing","about":"f.mon.serpflatstones_three_1.status.t41","stance":"knows","source":"witnessed","turn":41,"minute":1997} · knowledge.gained {"who":"mon.serpflatstones_three_2","about":"f.mon.serpflatstones_three_1.status.t41","stance":"knows","source":"witnessed","turn":41,"minute":1997} · knowledge.gained {"who":"mon.serpflatstones_three_3","about":"f.mon.serpflatstones_three_1.status.t41","stance":"knows","source":"witnessed","turn":41,"minute":1997} · REJECTED position:world_rule  · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4638,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 22 hp 80 xp 80 lvl 2 → gold 22 hp 78 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3]"]
**Player's next observation:** —

## Turn 48 (chat 95/96, reply: narrator)
**Player:** I strike Reed Serpent M with my sword, keeping both serpents in view.
*intent:* Kill the next serpent to fill the cull contract

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.serpflatstones_three_2","quote":"I strike Reed Serpent M with my sword, keeping both serpents in view."}]]
**Engine lines to narrator:** 

**Narrator:** His blade found Reed Serpent M as it wheeled past — a cut across the long back that opened it from shoulder to mid-tail, the strike going deep before the coil could slide away. The serpent's strike-line broke. It fell off into the shallow water, the strong lash gone out of its body, dragging its hindquarters crooked through the red-brown murk with jaws still snapping at nothing, at his boot, at the current.

The other one came around at once. Reed Serpent N struck low and fast from the wheel's far side, needle teeth raking his shin through the water — a thin hot line, a scraping catch that found leather more than meat — and pulled off again before the sword could answer it.

Reed Serpent M lunged once more from the churn, its last strong push, jaws closing on his boot with a weak, grinding hold that did not last. It slid back into the water, half-floating now, the deep cut weeping its own red thread.

Two in the fight still, though one of them could barely swim straight. His boots were set on the sunken timber, blade red from wrist to point, the wounded serpent drifting crooked and the unhurt one circling low with its tongue working the air.

The dead one lay tanged against the dead snags, and somewhere behind him, over the steady chop of the dye workers' hooks, the old cutter's walkway creaked — her weight shifting on the boards, watching, and saying nothing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":76} · resource.changed {"id":"pc","resource":"sta","value":88}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1095,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 22 hp 78 xp 80 lvl 2 → gold 22 hp 76 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3]"]
**Player's next observation:** —

## Turn 49 (chat 97/98, reply: narrator)
**Player:** I finish the crippled Reed Serpent M with my sword.
*intent:* Kill the wounded serpent, then deal with N

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.serpflatstones_three_2","quote":"I finish the crippled Reed Serpent M with my sword."}]]
**Engine lines to narrator:** 

**Narrator:** The crippled serpent never stood a chance of slipping away, and it did not try. His blade went through the dragging body where it floated, steel punching deep into the crooked spine, and Reed Serpent M went limp against the snags without so much as a thrash.

Two dead now, tanged grey-green in the brown water beside the flat stones.

Reed Serpent N came in fast and low across the churned shallows, all its turn taken at once, jaws parting on the upswing — needle teeth catching his boot again, a hard snap that ground through the leather and into the shin bone underneath, a dull flare of pain that held and would not let go.

It held. Its whole long body coiled against his leg, tail lashing the water to white, and its black eyes stayed fixed on him above the grip of its jaw.

One left. His sword was red to the hilt, the old cutter's hook glinted on the walkway behind him, and the serpent had his calf in its mouth.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":75} · resource.changed {"id":"pc","resource":"sta","value":84} · entity.status {"id":"mon.serpflatstones_three_2","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.serpflatstones_three_2.status.t43","s":"mon.serpflatstones_three_2","p":"status","o":"dead","since":{"turn":43,"minute":1997},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":… · knowledge.gained {"who":"pc","about":"f.mon.serpflatstones_three_2.status.t43","stance":"knows","source":"witnessed","turn":43,"minute":1997} · knowledge.gained {"who":"npc.reed_woman_old","about":"f.mon.serpflatstones_three_2.status.t43","stance":"knows","source":"witnessed","turn":43,"minute":1997} · knowledge.gained {"who":"mon.small_slippery_thing","about":"f.mon.serpflatstones_three_2.status.t43","stance":"knows","source":"witnessed","turn":43,"minute":1997} · knowledge.gained {"who":"mon.serpflatstones_three_3","about":"f.mon.serpflatstones_three_2.status.t43","stance":"knows","source":"witnessed","turn":43,"minute":1997} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3337,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 22 hp 76 xp 80 lvl 2 → gold 22 hp 75 xp 80 lvl 2; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3]"]
**Player's next observation:** —

## Turn 50 (chat 99/100, reply: narrator)
**Player:** I strike Reed Serpent N with my sword.
*intent:* Kill the last serpent to fill the cull contract

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.serpflatstones_three_3","quote":"I strike Reed Serpent N with my sword."}]]
**Engine lines to narrator:** 

**Narrator:** The sword came down where the jaw held, the edge driving through the top of the coiled neck, and Reed Serpent N went slack around his leg all at once — the grinding hold gone, the lashing tail stilled, the long body sliding off his boot into the brown water.

He stood a moment among the flat stones with his blade running red, breathing hard. Three of them, floating tanged together against the snags, grey-green over tan and gone still. The fight was done.

The old cutter's hook went back into the reeds, chop, chop, as if nothing had happened at all. Then, over the water: "Still standing, then." She didn't look up from her cutting. "Three of them, mind, not the one I asked for. If you want your coin for the trouble, come up the walkway and ask me plain. I've said my piece on that."

The dead serpents rocked gently in the current. His boot was a mess of pinholes where the last one had held on, the shin under it sore to the bone, and the three skins — stripped clean and curled soft in the pouch's dark, along with a handful of pale fangs — carried no weight at all. Somewhere in the water a level deeper, something small and wet shifted against a stone.

The morning sun had cleared the far bank. The walkway planks creaked under her feet, waiting to see what he'd do.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":80} · entity.status {"id":"mon.serpflatstones_three_3","status":"dead"} · xp.changed {"id":"pc","xp":320,"amount":240,"reason":"Combat XP (Reed Serpent L 120, Reed Serpent M 60, Reed Serpent N 60)"} · level.up {"id":"pc","level":3,"xp_after":120,"need":200,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp":22},"need":50,"why":"an attack on a foe in enc.t40","key":"fight:enc.t40:warrior.basic_attack"} · encounter.ended {"id":"enc.t40","summary":{"defeated":["mon.serpflatstones_three_1","mon.serpflatstones_three_2","mon.serpflatstones_three_3"],"escaped":[],"xp_awarded":240,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basi… · object.added {"id":"obj.loot.reed_serpent.skin.f","qty":3} · object.added {"id":"obj.loot.reed_serpent.fang.f","qty":5}
**World events:** fact.asserted {"fact":{"id":"f.mon.serpflatstones_three_3.status.t44","s":"mon.serpflatstones_three_3","p":"status","o":"dead","since":{"turn":44,"minute":1997},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":… · knowledge.gained {"who":"pc","about":"f.mon.serpflatstones_three_3.status.t44","stance":"knows","source":"witnessed","turn":44,"minute":1997} · knowledge.gained {"who":"npc.reed_woman_old","about":"f.mon.serpflatstones_three_3.status.t44","stance":"knows","source":"witnessed","turn":44,"minute":1997} · knowledge.gained {"who":"mon.small_slippery_thing","about":"f.mon.serpflatstones_three_3.status.t44","stance":"knows","source":"witnessed","turn":44,"minute":1997} · entity.updated {"id":"npc.reed_woman_old","set":{"wary":{"turn":44,"minute":1997,"encounter":"enc.t40"}}} · entity.updated {"id":"mon.small_slippery_thing","set":{"wary":{"turn":44,"minute":1997,"encounter":"enc.t40"}}} · memory.recorded {"memory":{"id":"m.enc.t40","turn":44,"minute":1997,"text":"Fight at the reed beds of Miller's Slough, where the dye workers cut reeds: {pc} (Basic Attack) vs the grey-green over tan, longer than an arm  — killed; the gr… · entity.updated {"id":"mon.serpflatstones_three_1","set":{"looted":"enc.t40"}} · entity.updated {"id":"mon.serpflatstones_three_2","set":{"looted":"enc.t40"}} · entity.updated {"id":"mon.serpflatstones_three_3","set":{"looted":"enc.t40"}} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","so…
**Corrections:** ["\"Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut \" is still IN PROGRESS: the engine counts 0 of 1 serpent defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 22 hp 75 xp 80 lvl 2 → gold 22 hp 75 xp 120 lvl 3; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3 dead]"]
**Player's next observation:** —

## Turn 51 (chat 101/102, reply: narrator)
**Player:** I climb her walkway and ask her plain: "Your three serpents are dead. What will you pay me for the trouble?"
*intent:* Ask the reed cutter plainly for the promised coin

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the old cutter's walkway platform"},"quote":"I climb her walkway"}]]
**Engine lines to narrator:** 1. MOVES — to the old cutter's walkway platform, within the reed beds of Miller's Slough, where the dye workers cut reeds: he stays at the reed beds of Miller's Slough, where the dye workers cut reeds; no other place is reached by this step.

**Narrator:** The walkway planks took his weight with a slow creak, one after another, and the old cutter shifted her hook aside to make room without looking up from her cutting.

"Plain, he says." She finished her stroke — reeds parting clean under the blade — and then she set the hook down across her knee and looked at him proper for the first time: sunburnt face, eyes the colour of riverwater, hands scarred around the knife-calluses. "Three of them. My mother-serpent's brood, likely as not, come looking for where she went." She spat thoughtfully into the brown channel. "Renn told you the price?"

Two gold crossed from her apron pocket to his palm — small, worn coins, warm from her sitting on them. She counted nothing aloud; the sum was old business between her and Renn, and she paid it as such.

"That settles the mother's trouble. These three—" a nod at the floating bodies, "—were never mine to hire for. You'll want the Guild money for the cull, and that comes from the Guild, not me." She took up her hook again. "Though if you're selling the skins whole, I'd give better than the dye-house does. Later. We'll speak on—"

She stopped. Her chin came up.

Behind her, at the far end of the walkway, her gathering basket lay where it had been set down — and the wet planks around it were not dry. Something came out of the basket's shadow the way oil comes out of a jug: a forearm-long body, slick and pale grey, legless, its small mouth working around the hook-mark her blade had left on it. It gathered itself with a slow ripple, facing him down the length of the boards.

"There's my slippery thing," the old cutter said, very evenly, and reached past him for the knife at her belt instead of the hook.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 2 · transaction.completed {"to":"pc","from":"npc.reed_woman_old","gold":2,"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","gift":{"id":"gift.102.7a7fdade","said":"Two gold crossed from her apron pocket to hi…
**World events:** thread.set {"thread":{"id":"thread.t22.1","text":"She tells Alaric that if he wants paying for killing her trouble, he must come up the walkway and ask her plain — she is not offering twice","kind":"request","status":"resolved","si… · scene.position {"id":"mon.small_slippery_thing","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.small_slippery_thing","level":"aware"} · REJECTED hostile:attack_commitment  · fact.asserted {"fact":{"id":"f.t45.m102.d7_4.1","s":"npc.reed_woman_old","p":"voice","o":"dry, plain-spoken manner, unhurried even when danger shows","since":{"turn":45,"minute":1997},"until":null,"visibility":"public","importance":0.… · memory.recorded {"memory":{"id":"m.t45.m102.ep","turn":45,"minute":1997,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"I climb her walkway and ask her plain: \"Your three serpents are dead. What will … · pulse.outcome {"v":2,"turn":45,"rolled":true,"open":true,"kind":"danger","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"reje… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6650,"repaired":false,"deltas":7,"rejected":1}
**Corrections:** ["the a wet shifting thing at the bottom of th has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 22 hp 75 xp 120 lvl 3 → gold 24 hp 75 xp 120 lvl 3; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3 dead]"]
**Player's next observation:** Cull contract still shows 0/1 despite three defeated serpents; the small slippery thing may count as the reported L1–1.

## Turn 52 (chat 103/104, reply: narrator)
**Player:** I draw my sword and step between the small slippery thing and the reed cutter. "I'll take this one too — stand back."
*intent:* Kill the slippery thing to secure the cull contract

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.small_slippery_thing","sprint":null,"quote":"I draw my sword and step between the small slippery thing and the reed cutter."}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Small Slippery Thing A (MEDIUM → SHORT): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** The sword came out of the scabbard with a wet ring, and he put himself on the planks between her and the thing from the basket.

It watched him come the one step closer. Up near, it was no trouble at all to look at — forearm of pale grey, slick as a fresh eel, the little mouth still working around the mark her hook had left in it — but it gathered itself the way a whip gathers before the crack, and its small black eyes followed his blade, not his face.

"Stand back," he'd said, and she did — though she did it her own way, backing one slow plank and keeping the belt-knife low against her thigh, saying nothing while the young thing swayed on the walkway between them.

Then wheels on the bank behind. "Oye! Marrow! Barge is late and I've—" A broad brown-armed woman in a leather apron came up short at the head of the walkway, an oiled wheelbarrow loaded with cut reed standing behind her, and took in the whole picture in one look: the drawn sword, the old woman backed along the planks, the three dead serpents floating grey-green past the snags.

"Well," Renn said. "That's the brood dealt with, then." She leaned on the barrow handles, making herself comfortable. "Don't mind me. Marrow, the barge is late, is all — and you've a buyer for those skins when you're done poking at her basket-snake, if you want one."

The small slippery thing rippled a half-length along the planks, tasting the air between them with a flicker of its tongue, and gathered again.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.small_slippery_thing","band":"SHORT","cover":"none"} · entity+ npc.reenn  · scene.entered {"id":"npc.reenn","band":null} · scene.position {"id":"mon.small_slippery_thing","band":"SHORT","cover":"none"} · thread.set {"thread":{"id":"thread.t46.1","text":"Renn says Alaric has a buyer for the dead reed serpents' skins when he is done with the basket-snake","kind":"rumor","status":"open","since":{"turn":46,"minute":1997},"updated":{"tu… · knowledge.gained {"who":"npc.reenn","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":46,"minute":1997} · memory.recorded {"memory":{"id":"m.t46.seen.npc.reenn","turn":46,"minute":1997,"text":"first saw {pc} at the reed beds of Miller's Slough, where the dye workers cut reeds","who":["npc.reenn","pc"],"witnesses":["npc.reenn"],"seen":["npc.… · memory.recorded {"memory":{"id":"m.t46.m104.ep","turn":46,"minute":1997,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"I draw my sword and step between the small slippery thing and the reed cutter. \"… · pulse.outcome {"v":2,"turn":46,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5878,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 24 hp 75 xp 120 lvl 3 → gold 24 hp 75 xp 120 lvl 3; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3 dead]","npc.reenn[npc.reenn]"]
**Player's next observation:** —

## Turn 53 (chat 105/106, reply: narrator)
**Player:** I strike the small slippery thing with my sword.
*intent:* Kill the basket-snake to complete the cull

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.small_slippery_thing","quote":"I strike the small slippery thing with my sword."}]]
**Engine lines to narrator:** 

**Narrator:** The blade came up — and stopped short of anything useful.

The small slippery thing lay a full body-length and more down the wet planks, past the gathering basket, its tail still dripping where it had come out. A sword's reach covered an arm's span, maybe two with a lunge, and the boards between were slick with basket-water besides. Swinging at empty planks would only warn it, and the thing rippled another slow half-length back the way it had come, unhurried, tongue flickering at him across the distance.

"Too far for that, eh?" Renn said from the head of the walkway, not unkindly. She shifted her wheelbarrow to block the planks' far end with a grind of the wheel. "There's a boot-scraper trick to it — or a boot, if you'd rather your sword stayed dry. Your call, sword-walker."

The old cutter had not moved. Belt-knife low, she watched the little grey body work its way along the rail's shadow, and the look on her face was the flat patience of someone who had spent forty years waiting on reeds and water.

"Backed off twice now, it has," she said. "Third time it goes for the dark under my platform and I'll hear it in my baskets all season."

The thing paused at the edge of the basket's shadow, small black eyes on his sword, and gathered itself again.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.small_slippery_thing","band":"SHORT","cover":"none"} · scene.position {"id":"npc.reenn","band":"LONG","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2542,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 24 hp 75 xp 120 lvl 3 → gold 24 hp 75 xp 120 lvl 3; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3 dead]","npc.reenn[npc.reenn]"]
**Player's next observation:** —

## Turn 54 (chat 107/108, reply: narrator)
**Player:** I move into sword's reach of the small slippery thing and strike it with my sword.
*intent:* Close to ENGAGED and kill the basket-snake for the cull

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.small_slippery_thing","sprint":null,"quote":"I move into sword's reach of the small slippery thing"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.small_slippery_thing","quote":"strike it with my sword"}]]
**Engine lines to narrator:** 

**Narrator:** The little grey body came off the planks in a flick, and the walkway turned the fight into a knife-length problem.

He stepped up onto the boards it was on — and it was on him before his boots had settled, whiplashing up the slick wood at his ankle with a mouth that was small only at a distance. He felt the pinch of it through the boot leather, a hot little grip at the top of his foot, and then his sword came down and there was nothing much left to argue about: the blade took the thing clean through and pinned it to the planks, its tail lashing twice against the wood and going still.

Silence, then only the water working under the snags.

"There's my basket-thing done," the old cutter said. She came forward a plank, crouched, looked at the small corpse on the wet boards with its fang still in his boot, and made a short sound that might have been approval or just habit. "Fast little vermin. Bit the hook and it'd have bit my hand in a week."

The dead serpent past the snags drifted on, grey-green, and Renn pushed her barrow one grinding step to see it better.

"That's the whole brood, then," Renn called, easy as counting stock. "Mother, three on the stones, and her youngest in the basket." She looked him over — the boot, the blood on the blade, the pinch already showing dark at the leather — and nodded once. "You've taken a fang for your trouble there, sword-walker. Best get that looked at. And if you want a proper price for the whole mess of skins, I'll not see you cheated — ask me before the dye-house does."

The old cutter was already reaching for her hook again, but she paused, and studied him with those riverwater eyes.

"You gave plain service," she said. "That's worth plain dealing. Come by my shed before you sell anything, and I'll tell you what these hides are truly owed."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t48","phase":"ACTIVE","round":2,"order":["mon.small_slippery_thing","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"leve… · resource.changed {"id":"pc","resource":"hp","value":74} · resource.changed {"id":"pc","resource":"sta","value":76} · entity.status {"id":"mon.small_slippery_thing","status":"dead"} · xp.changed {"id":"pc","xp":180,"amount":60,"reason":"Combat XP (Small Slippery Thing A 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":2,"pp":22},"to":{"prof":2,"pp":40},"need":50,"why":"an attack on a foe in enc.t48","key":"fight:enc.t48:warrior.basic_attack"} · encounter.ended {"id":"enc.t48","summary":{"defeated":["mon.small_slippery_thing"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":2,"pp":22},"to":{"prof":… · object.created {"object":{"id":"obj.loot.small_slippery_thing.skin.f","name":"F-Rank Small Slippery Thing Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":48,… · object.created {"object":{"id":"obj.loot.small_slippery_thing.fang.f","name":"F-Rank Small Slippery Thing Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":48,…
**World events:** fact.asserted {"fact":{"id":"f.mon.small_slippery_thing.status.t48","s":"mon.small_slippery_thing","p":"status","o":"dead","since":{"turn":48,"minute":1997},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"ki… · knowledge.gained {"who":"pc","about":"f.mon.small_slippery_thing.status.t48","stance":"knows","source":"witnessed","turn":48,"minute":1997} · knowledge.gained {"who":"npc.reed_woman_old","about":"f.mon.small_slippery_thing.status.t48","stance":"knows","source":"witnessed","turn":48,"minute":1997} · knowledge.gained {"who":"npc.reenn","about":"f.mon.small_slippery_thing.status.t48","stance":"knows","source":"witnessed","turn":48,"minute":1997} · entity.updated {"id":"npc.reed_woman_old","set":{"wary":{"turn":48,"minute":1997,"encounter":"enc.t48"}}} · entity.updated {"id":"npc.reenn","set":{"wary":{"turn":48,"minute":1997,"encounter":"enc.t48"}}} · memory.recorded {"memory":{"id":"m.enc.t48","turn":48,"minute":1997,"text":"Fight at the reed beds of Miller's Slough, where the dye workers cut reeds: {pc} (Basic Attack) vs the a wet shifting thing at the bottom of th — killed.","who"… · entity.updated {"id":"mon.small_slippery_thing","set":{"looted":"enc.t48"}} · REJECTED quest.ready:quest_count  · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t48.m108.d2.1","turn":48,"minute":1997,"text":"The old cutter calls his plain service worth plain dealing and offers to appraise his hides truly before he sells","who":["npc.r…
**Corrections:** ["\"Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut \" is still IN PROGRESS: the engine counts 0 of 1 serpent defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 24 hp 75 xp 120 lvl 3 → gold 24 hp 74 xp 180 lvl 3; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3 dead]","npc.reenn[npc.reenn]"]
**Player's next observation:** Two buyers now seek the serpent skins: Renn (price check before dye-house) and Tretch the curer — worth comparing prices.

## Turn 55 (chat 109/110, reply: narrator)
**Player:** I check the contract status with #quests.
*intent:* Verify the cull count before selling or leaving

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He drew the contract slip out of his pouch and turned it in the morning light.

The Guild seal at the bottom of the paper sat dull as old wax — no shimmer of enchantment in it, none of the faint wake-up the counters at Ashbridge had shown him on a completed job. Whatever the paper's magic listened for, it was not listening now. The contract said one serpent, culled at the reed beds of Miller's Slough, and the slip said: not yet.

He looked up from the paper at the flat stones past the snags, where three grey-green bodies lay stretched in the sun, and at the small pinned corpse darkening the planks under his boot. It didn't add up to anything the seal would care about.

"Well?" The old cutter had come back to her hook, but her eyes went from his face to the paper in his hand. "That a Guild thing?"

Renn's voice floated up from the walkway's end. "If that's the cull-slip, forget the little ones, sword-walker. Those contracts run on the kill the Guild counts, and the Guild counts what its seal wakes for." She tipped her barrow edge down with a creak, beginning to shed her reed load. "Whatever's got the seal sulking, it wants finishing before your payout's worth anything."

The old cutter snorted and bent back to her cutting, blade hissing through the first stalks of the morning.

The slip stayed dull in his hand, and the seal gave no argument.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t49.m110.ep","turn":49,"minute":1997,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"I check the contract status with #quests.\"","who":["pc"],"about":["npc.reed_woma… · pulse.outcome {"v":2,"turn":49,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1078,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 24 hp 74 xp 180 lvl 3 → gold 24 hp 74 xp 180 lvl 3; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3 dead]","npc.reenn[npc.reenn]"]
**Player's next observation:** —

## Turn 56 (chat 111/112, reply: narrator)
**Player:** I ask Renn plainly: "The slip won't wake — is it the big one past the snags that counts, or is something still out there?"
*intent:* Learn why the cull seal stays dull

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Renn straightened up from the barrow and wiped her hands down the leather apron, leaving two wet streaks.

"The big one?" She barked a short laugh. "Sword-walker, the big one's dead two days. Out past the sunken punt, laid out on the bank where every cutter on the water walked past and looked at it. Dag hauled the last cart past its body yesterday evening and told half the slough." She shrugged, broad shoulders rolling. "Unless the Guild's seal counts serpents that were already dead when you took the job — and it doesn't, or half the cull-work in Duskreach would pay itself — that paper wants its own kill."

She counted on sap-stained fingers, unhurried. "Mother's dead. Three on the stones, I watched you cut them not a quarter hour past. Her youngest there under your boot, dead. That's every serpent I've heard or seen in this stretch of slough since spring." The last finger went down and she spread her empty hand. "So either your slip's gone dull in the damp — happens to cheap paper — or there's one out there nobody's clapped eyes on. The water in a slough runs deep and warm under the roots, and reed serpents lay clutches, they don't march in families."

The old cutter had stopped cutting. Her hook rested across her knees and she looked out past the snags at the brown water, saying nothing, listening the way old people listen.

"If you think it's the counting," Renn said, "ask at the Guild counter, not the paper. The counter keeps its books, the paper only keeps its seal." She hefted the barrow again. "Or you take your six skins and nine fangs into Ashbridge and find out at the wicket. Either way, mind what I said about the dye-house."

Out past the dead snags, out in the middle channel where the reeds stood tallest and thickest, something out of sight in the green was not quite quiet — a single push of water, low and heavy, there once and gone. The old cutter's head came up sharp.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t50.1","text":"Out in the middle channel beyond the dead snags, something unseen in the tallest reeds made a single low, heavy push of water, there once and gone; the old cutter's head came up sha… · memory.recorded {"memory":{"id":"m.t50.m112.ep","turn":50,"minute":1997,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"I ask Renn plainly: \"The slip won't wake — is it the big one past the snags that… · pulse.outcome {"v":2,"turn":50,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7875,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:17; gold 24 hp 74 xp 180 lvl 3 → gold 24 hp 74 xp 180 lvl 3; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3 dead]","npc.reenn[npc.reenn]"]
**Player's next observation:** Renn confirms the big one was dead before the job; the seal wants its own kill. A single heavy push of water in the middle channel suggests a live serpent there.

## Turn 57 (chat 113/114, reply: narrator)
**Player:** I push out toward the middle channel where the heavy push of water came from, sword drawn, and watch the tall reeds for the hidden serpent.
*intent:* Hunt the unseen serpent that the cull seal wants

**Plan:** [[{"seq":1,"type":"go","mark":"thread.t50.1","to":null,"relation":"reach","after":null,"guide":null,"alone":true,"quote":"I push out toward the middle channel where the heavy push of water came from, sword drawn, and watch the tall reeds for the hidden serpent."}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The walkway ran only so far. Past its end the reed beds opened out — brown water, waist-deep at the edge, thick with the smell of cut stalks and river mud — and the middle channel lay beyond the dead snags where the tall reeds stood up dark green against the morning.

"Boy, what are you—" Renn's voice cut off behind him as he waded in, sword low and ready, boots now with two fang-holes and the cold grip of the water climbing his shins. The bottom was soft, then slick clay, then a sunken log that nearly took his footing out from under him. Mud sucked at each step and gave it back with a gulp.

The old cutter had come to the end of her platform, hook forgotten. She said nothing at all, just watched the tall reeds the way he did.

He came up even with the snags and stopped. The water here ran deeper — chest on a short man, and the current of the channel pulled gently past his hips. Reeds stood dense as a fence on either side, and between them the brown water gave back nothing.

Ten breaths. Twenty. Only the midges and the water working under the snags.

Then, off his right shoulder — no more than a long stride, maybe less — the reeds bent and shivered in a line, moving, and the line was coming toward him. No push of water this time, just a bow-wave folding out of the thickest stand, low and heavy, aimed across the channel at the walkway where the old cutter stood.

"Sword-walker," Renn called from behind, flat and quick. "It's coming out."

The bent line of reeds reached the open channel's edge and stopped. Something long held still there in the green shadow, water sheeting off what might have been a back, close enough now that he could see it was far past the mother's size.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.monbig_reed_serpent long low heavy serpent in the channel re mon.big_r… · scene.entered {"id":"mon.monbig_reed_serpent","band":null} · entity.updated {"id":"mon.monbig_reed_serpent","set":{"habitat":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","life_stage":"adult"}} · entity.updated {"id":"mon.monbig_reed_serpent","set":{"variation":"strong"}} · entity.updated {"id":"mon.monbig_reed_serpent","set":{"profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":2,"rank":"F","type":"normal","variation":"strong","max_hp":29,"atk":12,"def":1,"mdef":2,"… · scene.position {"id":"mon.monbig_reed_serpent","band":"ENGAGED","cover":"partial"} · memory.recorded {"memory":{"id":"m.t51.m114.d4_3.1","turn":51,"minute":1997,"text":"The old cutter watched silent and Renn warned him quick as he waded toward the hidden serpent","who":["npc.reenn","npc.reed_woman_old"],"witnesses":["pc… · time +10 (narration) · memory.recorded {"memory":{"id":"m.t51.m114.ep","turn":51,"minute":2007,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"I push out toward the middle channel where the heavy push of water came from, swo… · pulse.outcome {"v":2,"turn":51,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.…
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:17 → d1 09:27; gold 24 hp 74 xp 180 lvl 3 → gold 24 hp 74 xp 180 lvl 3; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3 dead]","npc.reenn[npc.reenn]","long low heavy serpent in the channel re*[mon.monbig_reed_serpent]"]
**Player's next observation:** —

## Turn 58 (chat 115/116, reply: system)
**Player:** I hold my ground in the channel and strike the serpent the moment it comes fully out of the reeds.
*intent:* Engage and kill the hidden Reed Serpent O to satisfy the cull contract

**System panels:** [SYSTEM // CLARIFY]
Which skill does Alaric use for "I hold my ground in the channel and strike the serpent the moment it comes fully"? ("channel" points at a skill)
Options: Basic Attack · Heavy Slash
Nothing was spent or rolled; answer and send your message again.
**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.monbig_reed_serpent","quote":"I hold my ground in the channel and strike the serpent the moment it comes fully out of the reeds."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Which skill does Alaric use for "I hold my ground in the channel and strike the serpent the moment it comes fully"? ("channel" points at a skill)
Options: Basic Attack · Heavy Slash
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:27 → d1 09:27; gold 24 hp 74 xp 180 lvl 3 → gold 24 hp 74 xp 180 lvl 3; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3 dead]","npc.reenn[npc.reenn]","long low heavy serpent in the channel re*[mon.monbig_reed_serpent]"]
**Player's next observation:** —

## Turn 59 (chat 117/118, reply: narrator)
**Player:** I use Basic Attack: I hold my ground in the channel and strike the serpent with my sword the moment it comes fully out of the reeds.
*intent:* Kill Reed Serpent O with a basic attack to complete the cull

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.monbig_reed_serpent","quote":"I use Basic Attack: I hold my ground in the channel and strike the serpent with my sword the moment it comes fully out of the reeds."}]]
**Engine lines to narrator:** 

**Narrator:** It came out of the reeds faster than something that long had any right to move — a grey-green length of muscle that poured off the channel edge and across the water at him, jaws already opening, and there was no time to be anything but what he was.

The first bite caught him above the knee. Fangs sank through cloth and let go in the same wrenching motion, and the pain came a half-breath late, hot and bright, his leg buckling against the current. He got the sword around in the same stumble and put everything the fall gave him into the cut — steel took the serpent along the neck where the water sheeted off it, and the blade bit deep, near down to the spine. Black-ish blood welled into the channel in a slow rope.

The serpent rolled on the wound and came back for him. The second hit landed lower, at his thigh where it crossed his sword arm's reach, another wrench of fangs — and he could feel now what the thing was, even in the water: heavy, powerful, and still holding its head up after a blow that should have folded it.

Then it hung there in the brown water an arm's length off, sides working fast, blood threading out behind it, its long head low and watching him across the current. Between its shoulders the cut gaped open, deep and ugly, and the water around it had gone dark with it.

Behind him, on the walkway, the old cutter had a boathook in her fist and nothing in her stance that promised she would use it.

The channel pulled. His knee burned where the fangs had gone in, and the serpent floated a long stride away in the reeds' shadow, bleeding into its own morning, waiting on him.

His feet found the sunken log and held.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t52","phase":"ACTIVE","round":2,"order":["mon.monbig_reed_serpent","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level… · resource.changed {"id":"pc","resource":"hp","value":64} · resource.changed {"id":"pc","resource":"sta","value":72}
**World events:** scene.awareness {"id":"mon.monbig_reed_serpent","level":"aware"} · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5733,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:27 → d1 09:27; gold 24 hp 74 xp 180 lvl 3 → gold 24 hp 64 xp 180 lvl 3; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3 dead]","npc.reenn[npc.reenn]","long low heavy serpent in the channel re*[mon.monbig_reed_serpent]"]
**Player's next observation:** Renn and the old cutter watch from the walkway; a stranger stands at LONG range, not yet in the fight.

## Turn 60 (chat 119/120, reply: narrator)
**Player:** I finish the wounded serpent with a Heavy Slash.
*intent:* Kill Reed Serpent O for the cull

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.monbig_reed_serpent","quote":"I finish the wounded serpent with a Heavy Slash."}]]
**Engine lines to narrator:** 

**Narrator:** The serpent moved first — a last rush across the current, jaws wide — and he met it. The sword came around heavy, two-handed, and took the thing full across the skull. Steel crunched through cartilage and the rush died mid-strike: the long body slammed into him more than struck him, a dead weight folding past his hip into the water, thrashing once, twice, then just rolling with the current while the dark thread of blood widened behind it.

He held the sunken log and his footing both, chest working, sword dripping.

Out in the channel the big reed serpent turned over and floated, and the reeds closed their lines around it gently, as reeds do.

His knee throbbed where the fangs had gone in, the water cold on the wound, and above that the ache in his arm from the swing sat like a coal under the skin. But it was done. Whatever counted or didn't on that Guild slip, this one had died on his blade.

The old cutter's voice came across the water, dry as her hooks. "Well struck." A pause, and the creak of her weight shifting on the walkway planks. "Two years that thing's been in my channel. Tob's hand went into its grandmother, and I've cut short every morning since, listening for it." The boathook clattered down onto the planks, done with its morning's work before it started. "Come up when your legs are under you. I owe you for a basket and now I owe you a drink, and old women pay slow when they owe twice."

Something had already gone to work on the carcass down-channel — a blue heron, bold as anything, standing on the floating length like a deckhand — and the morning around the slough had gone back to its ordinary sounds: cutters' blades, water, midges.

The fangs and a good slough-length of skin would be his for the taking when he wanted them, the magic pouch taking no argument about it.

His knee bled slow into the brown water, and the walkway, and the old woman on it, waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":65} · entity.status {"id":"mon.monbig_reed_serpent","status":"dead"} · xp.changed {"id":"pc","xp":325,"amount":145,"reason":"Combat XP (Reed Serpent O 145)"} · level.up {"id":"pc","level":4,"xp_after":25,"need":300,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":2,"pp":40},"to":{"prof":3,"pp":8},"need":50,"why":"an attack on a foe in enc.t52","key":"fight:enc.t52:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t52","key":"fight:enc.t52:warrior.heavy_slash"} · encounter.ended {"id":"enc.t52","summary":{"defeated":["mon.monbig_reed_serpent"],"escaped":[],"xp_awarded":145,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":2,"pp":40},"to":{"prof":… · object.added {"id":"obj.loot.reed_serpent.skin.f","qty":1} · object.added {"id":"obj.loot.reed_serpent.fang.f","qty":2}
**World events:** fact.asserted {"fact":{"id":"f.mon.monbig_reed_serpent.status.t53","s":"mon.monbig_reed_serpent","p":"status","o":"dead","since":{"turn":53,"minute":2007},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind… · knowledge.gained {"who":"pc","about":"f.mon.monbig_reed_serpent.status.t53","stance":"knows","source":"witnessed","turn":53,"minute":2007} · knowledge.gained {"who":"npc.reed_woman_old","about":"f.mon.monbig_reed_serpent.status.t53","stance":"knows","source":"witnessed","turn":53,"minute":2007} · knowledge.gained {"who":"npc.reenn","about":"f.mon.monbig_reed_serpent.status.t53","stance":"knows","source":"witnessed","turn":53,"minute":2007} · entity.updated {"id":"npc.reed_woman_old","set":{"wary":{"turn":53,"minute":2007,"encounter":"enc.t52"}}} · entity.updated {"id":"npc.reenn","set":{"wary":{"turn":53,"minute":2007,"encounter":"enc.t52"}}} · memory.recorded {"memory":{"id":"m.enc.t52","turn":53,"minute":2007,"text":"Fight at the reed beds of Miller's Slough, where the dye workers cut reeds: {pc} (Basic Attack, Heavy Slash) vs the long low heavy serpent in the channel re — k… · entity.updated {"id":"mon.monbig_reed_serpent","set":{"looted":"enc.t52"}} · REJECTED quest.ready:quest_count  · REJECTED fact:anchor_scope  · thread.set {"thread":{"id":"thread.t53.1","text":"The old reed cutter owes Alaric a drink on top of the basket debt, and says old women pay slow when they owe twice","kind":"promise","status":"open","since":{"turn":53,"minute"…
**Corrections:** ["\"Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut \" is still IN PROGRESS: the engine counts 0 of 1 serpent defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:27 → d1 09:27; gold 24 hp 64 xp 180 lvl 3 → gold 24 hp 64 xp 25 lvl 4; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3 dead]","npc.reenn[npc.reenn]","long low heavy serpent in the channel re*[mon.monbig_reed_serpent dead]"]
**Player's next observation:** —

## Turn 61 (chat 121/122, reply: narrator)
**Player:** I climb up onto the walkway to the old cutter, bleeding knee and all, and check the seal with #quests.
*intent:* Confirm the cull count and join the cutter

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the walkway to the old cutter"},"quote":"I climb up onto the walkway to the old cutter, bleeding knee and all"}]]
**Engine lines to narrator:** 1. MOVES — to the walkway to the old cutter, within the reed beds of Miller's Slough, where the dye workers cut reeds: he stays at the reed beds of Miller's Slough, where the dye workers cut reeds; no other place is reached by this step.

**Narrator:** The walkway planks came up cold under his hands when he hauled himself onto them, water running off him in ropes, and his knee left a bloody print where he braced it. The old cutter had already turned — no fuss over him, just a jerk of her chin toward the shed's end where a water jug sat — and she was squinting down the channel at her floating dead, chewing on something.

"Noon of that one," she said at last. "That's what, two years off my morning?"

He pulled the contract slip from his pouch while the blood ran thin and warm down his shin. The seal showed as it had shown before: plain lead-grey, no color in it, no READY. The big serpent lay dead in the channel not three strides from where he stood, and the seal did nothing about it.

He looked at it a long moment. The slip wanted its serpent culled, and the seal did not count this one done.

The old cutter watched him over the top of her hook. "Trouble with your paper?"

"Maybe."

"Hm." She went back to the channel. "Well. Whatever the Guild counts, I count a channel I can cut in peace, and the drink stands either way. Sit down before you fall down — that knee's weeping through your boot."

The heron down-channel was still working the carcass, bold as a landlord. Renn had come out along the bank at last, and stood now at the edge of the reed beds with a hook in hand and an expression of someone arriving after the harvest was in.

Somewhere behind the shed a scythe kept its slow ring against the morning — another cutter, working on, not having heard, or having heard and not caring.

His knee throbbed, the seal stayed grey, and the water in the channel ran brown and quiet over a dead thing far past the mother's size.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t54.m122.ep","turn":54,"minute":2007,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"I climb up onto the walkway to the old cutter, bleeding knee and all, and check t… · pulse.outcome {"v":2,"turn":54,"rolled":true,"open":true,"kind":"danger","narrated":"none","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"reject… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4009,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:27 → d1 09:27; gold 24 hp 64 xp 25 lvl 4 → gold 24 hp 64 xp 25 lvl 4; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3 dead]","npc.reenn[npc.reenn]","long low heavy serpent in the channel re*[mon.monbig_reed_serpent dead]"]
**Player's next observation:** Seal still grey after Serpent O died on my blade; contract reads 0/1 despite four dead serpents. Renn arrived at the bank with a hook and missed the fight.

## Turn 62 (chat 123/124, reply: narrator)
**Player:** I settle on the walkway, pull the boot off my bleeding knee, and ask the old cutter what she knows about how the Guild's seal counts its culls.
*intent:* Investigate why the seal stays grey and tend the knee

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The boot came off with a wet reluctance, and the bite showed as two clean punctures above the knee, welling slow. The old cutter watched him do it, then went on watching the channel, her hook across her knees.

"Seal counts," she said, in the voice of someone laying out a lesson she'd had to learn herself once. "You want the seal to wake, ask what it wrote. It wrote cull one serpent. Not clear the beds. Not kill the big old glutton that's been eating my margins." A shrug of one knotted shoulder. "The slip you carry is a F-rank's paper. F-rank pays for F-rank work. That big one out there" — she tilted her chin at the floating carcass, where the heron was still hopping about its deck — "that's not F-rank to the Guild's way of reckoning. Too big, too old, too much water behind it. You killed it sure enough, but the seal isn't counting what you did. It's counting what you were sent for."

She reached over and knocked the water jug with a knuckle. "Drink first. Then it's a matter of what's left to be done."

She let him drink before she went on.

"There's still serpents in these beds. Young ones, a year's set of them — small, quick, a nuisance with the fangs, no more. You want the seal lit, it wants one of those, plain and simple. That's what the paper bought." She worked her jaw, chewing on nothing. "Or you carry your dead glutton to the counter and let the clerk sort it, and they'll tell you the same and look at you sorry about it. Guild pays for the job, not the struggle."

Renn had come up the bank by then, barrow creaking, and stood at the walkway's foot looking at the floating big one with her mouth open. "By the roots," she said. "That's the middle channel thing. That's been the middle channel thing for years."

"It's been," the old cutter agreed, "and now it's hides and fangs, and he's got first refusal before the dye-house, as was said." She glanced back at him, mild as milk. "Drink's yours when you want it. Serpent's still wanted."

Down-channel, the heron stabbed at something in the floating coils and came up with a small silver fish — one of its own, out of the serpent's belly, luck finding luck.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.npc_reenn.occupation.9e9c9ead.t55","s":"npc.reenn","p":"occupation","o":"stranger","since":{"turn":55,"minute":2007},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"nar… · time +10 (narration) · memory.recorded {"memory":{"id":"m.t55.m124.ep","turn":55,"minute":2017,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"I settle on the walkway, pull the boot off my bleeding knee, and ask the old cutt… · pulse.outcome {"v":2,"turn":55,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4090,"repaired":false,"deltas":3,"rejected":0}
**Corrections:** ["The engine's fights have killed none of the big: the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:27 → d1 09:37; gold 24 hp 64 xp 25 lvl 4 → gold 24 hp 64 xp 25 lvl 4; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3 dead]","npc.reenn[npc.reenn]","long low heavy serpent in the channel re*[mon.monbig_reed_serpent dead]"]
**Player's next observation:** The cutter explains the seal only counts the F-rank job: a small young serpent. A young one is reported living under her walkway.

## Turn 63 (chat 125/126, reply: system)
**Player:** #assign STR 3 VIT 2
*intent:* Spend the 5 free stat points from Level 4 as a warrior

**System panels:** [SYSTEM // ASSIGN]
STR +3 -> 9
VIT +2 -> 8
Free Stat Points left: 10 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +3 -> 9
VIT +2 -> 8
Free Stat Points left: 10 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:37 → d1 09:37; gold 24 hp 64 xp 25 lvl 4 → gold 24 hp 64 xp 25 lvl 4; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3 dead]","npc.reenn[npc.reenn]","long low heavy serpent in the channel re*[mon.monbig_reed_serpent dead]"]
**Player's next observation:** —

## Turn 64 (chat 127/128, reply: narrator)
**Player:** I tell the old cutter I'll take the young serpent under her walkway myself, and ask her to point me to where it lurks.
*intent:* Hunt the F-rank young serpent to light the seal

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The old cutter snorted, low, not unkind.

"Under my walkway's done, walker. That yearling's the one you took yesterday, one clean stroke, and its three cousins off the flat stones this morning make four of your counting." She tipped her chin down the channel. "But young ones there are. The beds are crawling with a year's set, same as always — the big one kept the others off my channel, and now it's floating belly-up, the young will come back bold within the week. Right now they're holding where it's warm and quiet."

She leaned out over the rail of her walkway and pointed with the hook, past the shed, up the slough.

"See the dead snags, the grey ones? Past them the water backs up into a mudflat where the warm seep runs in. Every yearling in the beds suns there when the morning's warm like this one — you'll see the mud pocked with their slides and the reeds laid flat where they hunt the minnows coming in." The hook swung a little south. "Stay off the deep cut by the sunken punt, though. That's where Tob lost his hand, and warm mud or not, I'd not wade it on a day the channel's been stirred. Whatever's in there is in there for a reason."

Renn, at the walkway's foot, had given up looking at the floating big one and come up a plank or two, barrow forgotten. "She's right about the flat," she said. "I cut the near edge of it every year. You can walk the bank dry-shod almost, if you go along the north side where the ground's firm."

The old cutter settled back onto her stool and took up her hook again, work done or not. "There's your serpent, if the paper wants one. Go ask the mud." A pause, and something that might have been a smile. "And mind — the drink keeps. Come back whole."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.the_yearling_mudflat_past_the_dead_snags (site, parent realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds) · place.updated {"id":"loc.the_yearling_mudflat_past_the_dead_snags","set":{},"report":{"by":"npc.reed_woman_old","how":"told","where":"past the dead snags, up the slough, where the warm seep runs in","turn":56,"minute":2017}} · thread.set {"thread":{"id":"thread.t50.1","text":"Out in the middle channel beyond the dead snags, something unseen in the tallest reeds made a single low, heavy push of water, there once and gone; the old cutter's head came up sha… · REJECTED fact:anchor_scope  · memory.recorded {"memory":{"id":"m.t56.m128.ep","turn":56,"minute":2017,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"I tell the old cutter I'll take the young serpent under her walkway myself, and a… · pulse.outcome {"v":2,"turn":56,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5764,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 09:37 → d1 09:37; gold 24 hp 64 xp 25 lvl 4 → gold 24 hp 64 xp 25 lvl 4; present ["reed cutter[npc.reed_woman_old]","a wet shifting thing at the bottom of th*[mon.small_slippery_thing dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_1 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_2 dead]","grey-green over tan, longer than an arm *[mon.serpflatstones_three_3 dead]","npc.reenn[npc.reenn]","long low heavy serpent in the channel re*[mon.monbig_reed_serpent dead]"]
**Player's next observation:** —

## Turn 65 (chat 129/130, reply: narrator)
**Player:** I follow Renn's advice along the firm north bank to the mudflat by the warm seep, keeping clear of the deep cut by the sunken punt, and look for the yearling serpents sunning there.
*intent:* Hunt the F-rank young serpent at the mudflat

**Plan:** [[{"seq":1,"type":"go","to":"loc.the_yearling_mudflat_past_the_dead_snags","quote":"I follow Renn's advice along the firm north bank to the mudflat by the warm seep, keeping clear of the deep cut by the sunken punt"},{"seq":2,"type":"activity","kind":"search","what":"the yearling serpents sunning at the mudflat by the warm seep","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"look for the yearling serpents sunning there"}]]
**Engine lines to narrator:** 1. GOES — to the yearling mudflat past the dead snags: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the yearling serpents sunning at the mudflat by the warm seep for a while at the yearling mudflat past the dead snags, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 73) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.
**Conditionals:** [{"seq":2,"kind":"search","condition":"arrive","at":"loc.the_yearling_mudflat_past_the_dead_snags","events":[{"t":"check.recorded","d":{"what":"the yearling serpents sunning at the mudflat by the warm seep","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":73,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.the_yearling_mudflat_past_the_dead_snags","focus":["yearling","serpents","sunning","mudflat","warm","seep"],"found":null,"sig":""}}]}]

**Narrator:** The north bank held true under him, firm turf above the reed root, and he walked it dry-shod past the dead snags, boot in hand, trouser leg slapping wet against his knee with every step. A moorhen clattered off through the reeds somewhere and was gone. The sun had warmed the morning into something almost kind.

The mudflat opened up ahead the way the old cutter had said: water backing into shallow grey-brown, steam wisping faint off the seep's run-in, the mud pocked and scored with old slides, reeds laid flat in wide patches where something had hunted minnows. Good ground. Serpent ground, past arguing.

He looked it over a long while, and the flat looked back empty.

No yearlings lay sunning on the warm mud. No rings spread on the seep's still water. Whatever had made the slides had made them some time ago — the edges of the pressed reeds had sprung back, the pocked mud had crusted — and no quick shape cut the minnow-shoals dimpling the shallows. He quartered his eyes along the bank and up the seep and back again and found the same thing each pass: sign plenty, serpents none. If the yearlings sunned here this morning, they had gone, or not yet come, or lay somewhere he could not see.

Down at the walkway, the scythe behind the shed had stopped. Renn's barrow creaked once in the distance and fell quiet.

The mud steamed gently, the minnows schooled in the warm shallows, and the flat gave him nothing but its waiting look.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the yearling serpents sunning at the mudflat by the warm seep","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":73,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.the_yea…
**World events:** entity.updated {"id":"npc.reenn","set":{"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds"}} · moved → loc.the_yearling_mudflat_past_the_dead_snags · place.updated {"id":"loc.the_yearling_mudflat_past_the_dead_snags","set":{"known":"visited","visited":{"turn":57,"minute":2017}}} · time +15 (travel) · time +20 (activity) · memory.recorded {"memory":{"id":"m.t57.m130.ep","turn":57,"minute":2052,"text":"the yearling mudflat past the dead snags: {pc}: \"I follow Renn's advice along the firm north bank to the mudflat by the warm seep, keeping clear of the dee… · pulse.outcome {"v":2,"turn":57,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1630,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.the_yearling_mudflat_past_the_dead_snags","atName":"the yearling mudflat past the dead snags","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds); d1 09:37 → d1 10:12; gold 24 hp 64 xp 25 lvl 4 → gold 24 hp 64 xp 25 lvl 4; present []
**Player's next observation:** Search failed to find any yearlings; sign is old, they may return later.

## Turn 66 (chat 131/132, reply: narrator)
**Player:** I find a good hiding spot near the pressed reeds overlooking the flat, settle in with my blade ready, and wait to see if the yearlings come back to sun.
*intent:* Ambush the yearling serpents at the mudflat

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"a good hiding spot near the pressed reeds overlooking the flat"},"relation":"approach","quote":"I find a good hiding spot near the pressed reeds overlooking the flat"},{"seq":2,"type":"activity","kind":"wait","what":"hidden with my blade ready, watching for the yearlings to come back to sun","minutes":null,"until":null,"quote":"settle in with my blade ready, and wait to see if the yearlings come back to sun"}]]
**Engine lines to narrator:** 1. MOVES — to a good hiding spot near the pressed reeds overlooking the flat, within the yearling mudflat past the dead snags: he stays at the yearling mudflat past the dead snags; no other place is reached by this step. / 2. WAITS hidden with my blade ready, watching for the yearlings to come back to sun for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The hiding spot chose itself: a hummock of pressed reeds at the flat's north edge, dry-shod, with a fallen dead snag to break his outline and a clear view across the warm mud. He settled into it with the boot beside him and the longsword laid bare along his thigh, and made himself still.

The flat kept its own slow time. A heron fished the far shallows. Midges worked the seep's steam. Once, something big-sounding moved off through the reeds down toward the deep cut — a heavy, unhurried slide of water — and did not come his way. He let that one go by uncounted.

It was the better part of an hour before the mud gave him anything, and then it was under his own nose that he found it: a track line pressed into the crusted silt not three paces from the hummock, fresh enough that water still stood in the prints. A yearling's belly-drag, no wider than a man's two fingers, coming out of the seep's run and going back in. And beyond it, along the steam-warmed margin, two more — the same age, the same boldness, a little road beaten flat where the young ones had been travelling between the warm water and the minnow shoals while nobody watched.

So they had not gone far. They were lying in the seep itself, just back from the flat, and the warm morning was doing what the old cutter had promised.

The sun climbed. The steam thinned as the day warmed past what the seep could add. And near the end of his second hour watching, the water at the seep's mouth dimpled, went quiet, dimpled again — and a yearling came out onto the mud.

Grey-green over tan, no longer than his forearm, it poured itself up the bank in a slow slick S and settled in a coil on the warm mud not twenty paces from his reeds, chin laid flat, eyes half-shut. Presently a second head broke the surface behind it and hung there, tasting the air, undecided.

The blade lay ready along his thigh. The flat waited to see what he would do.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t58.1","text":"Fresh yearling track lines pressed into the crusted silt, water still standing in the prints: yearlings lying in the seep just back from the flat, travelling between the warm water … · entity+ mon.creyearlingsflat_1 grey-green over tan, no longer than a fo cre.yearl… · scene.entered {"id":"mon.creyearlingsflat_1","band":null} · entity+ mon.creyearlingsflat_2 grey-green over tan, no longer than a fo cre.yearl… · scene.entered {"id":"mon.creyearlingsflat_2","band":null} · entity.updated {"id":"mon.creyearlingsflat_1","set":{"habitat":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","life_stage":"young"}} · entity.updated {"id":"mon.creyearlingsflat_2","set":{"habitat":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","life_stage":"young"}} · entity.updated {"id":"mon.creyearlingsflat_1","set":{"group":"cre.yearlings.flat"}} · entity.updated {"id":"mon.creyearlingsflat_2","set":{"group":"cre.yearlings.flat"}} · entity.updated {"id":"mon.creyearlingsflat_1","set":{"profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,"attack":{"nam… · entity.updated {"id":"mon.creyearlingsflat_2","set":{"profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":2,"rank":"F","type":"normal","max_hp":24,"atk":10,"def":0,"mdef":1,"init":12,"a…
**Turn end:** {"at":"loc.the_yearling_mudflat_past_the_dead_snags","atName":"the yearling mudflat past the dead snags","focus":null,"missed":[]}
**State:** loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds); d1 10:12 → d1 12:02; gold 24 hp 64 xp 25 lvl 4 → gold 24 hp 64 xp 25 lvl 4; present ["grey-green over tan, no longer than a fo*[mon.creyearlingsflat_1]","grey-green over tan, no longer than a fo*[mon.creyearlingsflat_2]"]
**Player's next observation:** —

## Turn 67 (chat 133/134, reply: narrator)
**Player:** I burst from the reeds and strike at the coiled yearling A with my longsword before it can reach the water.
*intent:* Attack yearling A to complete the cull

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.creyearlingsflat_1","quote":"I burst from the reeds and strike at the coiled yearling A with my longsword before it can reach the water."}]]
**Engine lines to narrator:** 

**Narrator:** The reeds burst apart under him and he was up and moving, boot abandoned, longsword out and swinging for line — and the flat lied to him.

The coil on the mud was farther than it had looked. Steam, sun and a morning of stillness had drawn the distance in; the yearling lay a good twenty paces off, and a sword's edge does not reach twenty paces. His stroke cut empty warm air and finished its arc against nothing, and the sound of it — a flat whip-crack of steel through reed-stalks — did what the blade could not.

The yearling's head came up off the mud, whole body going rigid, then pouring backward in a fast slick S toward the seep's run. The second one snapped down off the surface and was gone in a swirl of silt, brown water closing over it clean. The minnow-shoals scattered like thrown gravel. The heron on the far shallows flapped up heavily and beat away north.

Then the flat was quiet again, except for the seep's slow run and his own blood in his ears.

He stood there in the open on the warm mud's margin, sword out, and saw it plain now: the little road of belly-drags ran along the steam-warmed edge, and the yearling that had been sunning was pouring itself the last few feet into the seep's shallows, its wake closing toward the reeds on the far side where the tracks said the others lay.

Twenty paces of soft warm mud between him and the water. The first of the two might yet be taken on the bank before it made deep water — if he ran, and ran fast. Or the flat would give him nothing but this one startled glimpse, and the day's waiting would have to begin again.

The yearling's wake thinned toward the seep. His choice stood open on the steaming mud.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.creyearlingsflat_1","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.creyearlingsflat_2","band":"MEDIUM","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2593,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.the_yearling_mudflat_past_the_dead_snags","atName":"the yearling mudflat past the dead snags","focus":null,"missed":[]}
**State:** loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds); d1 12:02 → d1 12:02; gold 24 hp 64 xp 25 lvl 4 → gold 24 hp 64 xp 25 lvl 4; present ["grey-green over tan, no longer than a fo*[mon.creyearlingsflat_1]","grey-green over tan, no longer than a fo*[mon.creyearlingsflat_2]"]
**Player's next observation:** —

## Turn 68 (chat 135/136, reply: narrator)
**Player:** I charge across the soft mud after yearling A, closing to ENGAGED, and strike at it with my longsword before it reaches deep water.
*intent:* Close range and kill yearling A for the cull

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.creyearlingsflat_1","sprint":true,"quote":"I charge across the soft mud after yearling A, closing to ENGAGED"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.creyearlingsflat_1","quote":"strike at it with my longsword before it reaches deep water"}]]
**Engine lines to narrator:** 

**Narrator:** The mud said no before his foot did.

He had taken one step off the bank's firm edge when the ground went wrong under him — soft, warm, waist-deep in sodden reed-muck that closed over his shin and gripped like a hand. His boots' twin still lay by the hummock where he'd left it, and the flat, which had let him cross dry-shod along Renn's firm turf, gave him this stretch honestly: there was no charging across it. Every stride would be a struggle, and the yearling was no man to be outfought in its own element.

It was still flowing ahead of him, unhurried now, its slick grey-green body drawing the last of itself off the warm mud and into the seep's shallows. The steam hung between them. Behind the dead snags, the flat lay quiet, holding its warm water and its young ones and its twenty-odd paces of ground that would swallow any man who tried to run it.

The longsword was out and his blood was up, and the mud between him and the yearling simply was what it was: soft ground, and water beyond, and a snake that had every right to be quicker than he was from here to the deep.

He stood in the muck to his shin with the blade ready, and the choice stayed his — to fight for that distance somehow, or to let this one go and find where else the flat would give him fair ground.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4736,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.the_yearling_mudflat_past_the_dead_snags","atName":"the yearling mudflat past the dead snags","focus":null,"missed":[]}
**State:** loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds); d1 12:02 → d1 12:02; gold 24 hp 64 xp 25 lvl 4 → gold 24 hp 64 xp 25 lvl 4; present ["grey-green over tan, no longer than a fo*[mon.creyearlingsflat_1]","grey-green over tan, no longer than a fo*[mon.creyearlingsflat_2]"]
**Player's next observation:** —

## Turn 69 (chat 137/138, reply: system)
**Player:** I wade step by careful step through the soft mud toward yearling A, closing to ENGAGED, and strike at it with my longsword once I am in reach.
*intent:* Close to ENGAGED through the mud and kill yearling A

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.creyearlingsflat_1","sprint":null,"quote":"I wade step by careful step through the soft mud toward yearling A, closing to ENGAGED"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.creyearlingsflat_1","quote":"strike at it with my longsword once I am in reach"}]]
**Engine lines to narrator:** 

**System reply:** ```
Reed Serpent Yearling A is at SHORT; Basic Attack reaches ENGAGED at most and no declared movement brings it into range
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds); d1 12:02 → d1 12:02; gold 24 hp 64 xp 25 lvl 4 → gold 24 hp 64 xp 25 lvl 4; present ["grey-green over tan, no longer than a fo*[mon.creyearlingsflat_1]","grey-green over tan, no longer than a fo*[mon.creyearlingsflat_2]"]
**Player's next observation:** Serpent A moved from MEDIUM to SHORT while I waded, but still out of Basic Attack reach; charging across the mud failed and soft ground blocks approach.

## Turn 70 (chat 139/140, reply: narrator)
**Player:** I back off to the firm bank edge, keep still with my sword ready, and wait to see if the yearling comes back out of the seep within reach.
*intent:* Wait for the yearling to close rather than fight the mud

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the firm bank edge"},"quote":"I back off to the firm bank edge"},{"seq":2,"type":"activity","kind":"wait","what":"still, sword ready, watching whether the yearling comes back out of the seep within reach","minutes":null,"until":null,"quote":"keep still with my sword ready, and wait to see if the yearling comes back out of the seep within reach"}]]
**Engine lines to narrator:** 1. MOVES — to the firm bank edge, within the yearling mudflat past the dead snags: he stays at the yearling mudflat past the dead snags; no other place is reached by this step. / 2. WAITS still, sword ready, watching whether the yearling comes back out of the seep within reach for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He backed off the mud the way he'd come in, keeping his weight low and his blade out of the muck, and gained the firm north bank again with a shin's worth of cold slime down each bootless leg. From the hummock's shadow — close enough now to the dead snags that the reeds gave him some cover of smell and sound — he settled in to wait properly this time.

The flat went back to its own business slowly. The minnow shoals regathered. The steam rose and thinned and rose again. Once, far across the flat, the heron's shape stood where it had stood before, fishing the warm shallows as though the whole morning had never broken.

He gave the yearlings a long hour before anything showed, and what showed was not what he watched for. The water at the seep's mouth stayed dimple-free through the whole of it; whatever lay in the seep's run was lying deep and still, tasting the day through the mud rather than coming up to lie in it.

What came instead, near the end of his second hour of stillness, was Yearling B — or what he took for B, from its smaller head — coming out on the far side of the seep, where the tracks said the third had lain. It poured up onto the warm mud there, twenty-five paces from him and a seep's run of water between, and coiled itself down in the sun with the same flat-chinned content as before, as if the alarm on the bank had happened to some other serpent.

Twenty-five paces, soft ground between. The longsword along his thigh, dry and ready. Beyond it, the seep stayed quiet, holding A somewhere below the mud.

The sun was nearly at noon. His legs were stiff from stillness and his shin was cold where the slime dried. The yearling on the far mud did not look like it meant to move, and the near water did not look like it meant to give anything up.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.creyearlingsflat_2","band":"MEDIUM","cover":"none"} · time +120 (activity) · memory.recorded {"memory":{"id":"m.t61.m140.ep","turn":61,"minute":2282,"text":"the yearling mudflat past the dead snags: {pc}: \"I back off to the firm bank edge, keep still with my sword ready, and wait to see if the yearling comes ba… · pulse.outcome {"v":2,"turn":61,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6963,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.the_yearling_mudflat_past_the_dead_snags","atName":"the yearling mudflat past the dead snags","focus":null,"missed":[]}
**State:** loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds); d1 12:02 → d1 14:02; gold 24 hp 64 xp 25 lvl 4 → gold 24 hp 64 xp 25 lvl 4; present ["grey-green over tan, no longer than a fo*[mon.creyearlingsflat_1]","grey-green over tan, no longer than a fo*[mon.creyearlingsflat_2]"]
**Player's next observation:** —

## Turn 71 (chat 141/142, reply: narrator)
**Player:** I circle along the firm bank around the seep, looking for a dry crossing point so I can approach yearling B on the far mud within sword reach, then attack it.
*intent:* Reach dry ground to engage yearling B

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"a dry crossing point around the seep","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I circle along the firm bank around the seep, looking for a dry crossing point"},{"seq":2,"type":"go","to":{"scene":"yearling B on the far mud"},"guide":null,"alone":true,"mark":null,"after":null,"relation":"reach","quote":"so I can approach yearling B on the far mud within sword reach"}]]
**Engine lines to narrator:** 1. SEARCHES a dry crossing point around the seep for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 52) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it. / 2. MOVES — to yearling B on the far mud, within the yearling mudflat past the dead snags: he stays at the yearling mudflat past the dead snags; no other place is reached by this step.

**Narrator:** He worked the bank first, giving the crossing an honest look before committing to anything. He followed the firm ground up the seep's run, testing the edge with a bootless foot every few paces, watching for a gravel bar, a beaver-fast narrows, a stretch of stones — anything that would carry him over dry-shod.

The seep gave him none. Its run was soft the whole way: warm silt, reed-muck, water standing in every low place. Where the channel narrowed it deepened; where it shallowed it widened into the same sodden flat that had swallowed his shin on the first try. A quarter-hour of circling told him plainly what there was to tell: there was no dry crossing on this seep, not here, not upstream, not at its mouth.

So it would be wet or nothing.

He picked the shallowest head of the channel, put his sword through his belt for the wading, and went through it to his knees and then his thighs — warm water, then cold mud beneath it, hands out for balance — and came up the far bank streaming from the waist down, footing onto the crusted silt where the belly-drags ran thick. Behind him, the seep's surface settled. It had given him nothing but the crossing, and taken nothing for it.

Yearling B lay coiled on the warm mud ahead of him, twenty paces on, grey-green over tan, chin flat to the ground, dark eye shut in the sun. It had not marked him yet — or if it had, it had judged him weather, not trouble. The wind sat right: it came off the flat toward the snags, carrying his smell away from the coil.

He came down onto the mud slow and low, weight on his heels, longsword drawn again and held back along his leg so the sun wouldn't run up the blade. Ten paces. The yearling's skin slid with its breath, faint scale-shine under the dust of the dried mud. Five. Its head did not lift. Its lid still showed a sliver of eye.

The blade hung at his thigh. The yearling lay warm and unguarded, an easy stroke away, asleep in the sun.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"a dry crossing point around the seep","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":52,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.the_yearling_mudflat_past_the_de…
**World events:** REJECTED answer:schema  · fact.asserted {"fact":{"id":"f.t62.m142.d3.1","s":"the seep at the yearling mudflat","p":"has","o":"no dry crossing, not here, not upstream, not at its mouth","since":{"turn":62,"minute":2282},"until":null,"visibility":"public","impor… · scene.position {"id":"mon.creyearlingsflat_2","band":"ENGAGED","cover":"none"} · scene.awareness {"id":"mon.creyearlingsflat_2","level":"unaware"} · time +15 (activity) · memory.recorded {"memory":{"id":"m.t62.m142.ep","turn":62,"minute":2297,"text":"the yearling mudflat past the dead snags: {pc}: \"I circle along the firm bank around the seep, looking for a dry crossing point so I can approach yearling … · pulse.outcome {"v":2,"turn":62,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3152,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.the_yearling_mudflat_past_the_dead_snags","atName":"the yearling mudflat past the dead snags","focus":null,"missed":[]}
**State:** loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds); d1 14:02 → d1 14:17; gold 24 hp 64 xp 25 lvl 4 → gold 24 hp 64 xp 25 lvl 4; present ["grey-green over tan, no longer than a fo*[mon.creyearlingsflat_1]","grey-green over tan, no longer than a fo*[mon.creyearlingsflat_2]"]
**Player's next observation:** —

## Turn 72 (chat 143/144, reply: narrator)
**Player:** I strike down at the sleeping yearling B with my longsword, aiming for its head.
*intent:* Kill yearling B to complete the cull contract

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.creyearlingsflat_2","quote":"I strike down at the sleeping yearling B with my longsword, aiming for its head."}]]
**Engine lines to narrator:** 

**Narrator:** The blade fell true.

It took the yearling square across the neck where the small skull met the spine — the edge going through scale and through the softer grain beneath in one clean stroke, and the head stayed where the body's coils had left it, and the body's coils did not stay anywhere. They whipped. The whole grey-green length of it thrashed once against the mud, twice, the tail lashing wet silt across his bootless shins, and then the rhythm of it broke apart into twitches that ran down the belly and faded, and the flat was quiet again except for the steam.

The head's dark eye was open now and would never close further than it was. Blood blackened the crusted silt under the coil.

Movement — behind him, at the seep.

He turned with the blade still forward, and the second yearling — the one that had hung in the seep's mouth all this time, tasting the air, tasting him perhaps — was out of the water and coming along the mud at him fast, two short surging rushes across the open ground, head low, tongue flickering. It had crossed whatever held it in the water before, and the distance closed and closed, and then it was there — an arm's length, rearing up off its own belly-drag to the height of his knee, mouth opening, the pink of the inside showing.

The longsword came around.

He had it up in time for whatever came next, and the small serpent stood on the warm mud before him with its head drawn back to strike.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t63","phase":"ACTIVE","round":1,"order":["mon.creyearlingsflat_2","mon.creyearlingsflat_1","pc"],"turn_index":2,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"ch… · resource.changed {"id":"pc","resource":"sta","value":61} · entity.status {"id":"mon.creyearlingsflat_2","status":"dead"}
**World events:** scene.awareness {"id":"mon.creyearlingsflat_2","level":"aware"} · scene.awareness {"id":"mon.creyearlingsflat_1","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.creyearlingsflat_2.status.t63","s":"mon.creyearlingsflat_2","p":"status","o":"dead","since":{"turn":63,"minute":2297},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":… · knowledge.gained {"who":"pc","about":"f.mon.creyearlingsflat_2.status.t63","stance":"knows","source":"witnessed","turn":63,"minute":2297} · knowledge.gained {"who":"mon.creyearlingsflat_1","about":"f.mon.creyearlingsflat_2.status.t63","stance":"knows","source":"witnessed","turn":63,"minute":2297} · REJECTED position:world_rule  · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4086,"repaired":false,"deltas":3,"rejected":2}
**Corrections:** ["\"Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut \" is still IN PROGRESS: the engine counts 0 of 1 serpent defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.the_yearling_mudflat_past_the_dead_snags","atName":"the yearling mudflat past the dead snags","focus":null,"missed":[]}
**State:** loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds); d1 14:17 → d1 14:17; gold 24 hp 64 xp 25 lvl 4 → gold 24 hp 64 xp 25 lvl 4; present ["grey-green over tan, no longer than a fo*[mon.creyearlingsflat_1]","grey-green over tan, no longer than a fo*[mon.creyearlingsflat_2 dead]"]
**Player's next observation:** —

## Turn 73 (chat 145/146, reply: narrator)
**Player:** I use Heavy Slash on yearling A before it can strike.
*intent:* Kill the last yearling with a Heavy Slash

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.creyearlingsflat_1","quote":"I use Heavy Slash on yearling A before it can strike."}]]
**Engine lines to narrator:** 

**Narrator:** The Heavy Slash came down through the serpent's strike instead of waiting for it.

The blade took it out of the air, or near enough — the edge caught the yearling behind the head as it rose off its coils and cut clean through, the body's forward lunge ending half-spent with the head tumbling past his boot and the length of it folding sideways into the mud. It kicked twice against the crusted silt, lashing a spray of wet muck across his greaves, and then lay still with the same grey-green stillness as its kin.

The flat gave back its quiet. Steam off the seep, minnows dimpling the shallows, the heron still fishing its far bank like nothing in the world had changed. Blood spread slowly black on the warm mud around both small coils, and the sun came down on all of it, and nothing moved but the reeds.

Only when the quiet had held a long moment did he notice the work was somehow already done on the other side of it — the skins and fangs of both yearlings, clean and ready, gone into the pouch the way such things went without his hands touching them. Two hides with the belly-drag shine still on them, three small curved fangs.

Two dead yearlings in the mud, a sword heavy with the morning's work, and the quest's count still sitting empty at nothing — for these were yearlings, and the contract had asked for a serpent proper, and the mother's kind was what the seal would want. The seep's run lay quiet behind him. Somewhere up the slough, the dye workers' cutting still sounded, thin and steady, like work that never stopped.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":54} · entity.status {"id":"mon.creyearlingsflat_1","status":"dead"} · xp.changed {"id":"pc","xp":205,"amount":180,"reason":"Combat XP (Reed Serpent Yearling B 120, Reed Serpent Yearling A 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":3,"pp":8},"to":{"prof":3,"pp":26},"need":50,"why":"an attack on a foe in enc.t63","key":"fight:enc.t63:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t63","key":"fight:enc.t63:warrior.heavy_slash"} · encounter.ended {"id":"enc.t63","summary":{"defeated":["mon.creyearlingsflat_2","mon.creyearlingsflat_1"],"escaped":[],"xp_awarded":180,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":… · object.created {"object":{"id":"obj.loot.reed_serpent_yearling.skin.f","name":"F-Rank Reed Serpent Yearling Skin","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":6… · object.created {"object":{"id":"obj.loot.reed_serpent_yearling.fang.f","name":"F-Rank Reed Serpent Yearling Fang","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":6…
**World events:** fact.asserted {"fact":{"id":"f.mon.creyearlingsflat_1.status.t64","s":"mon.creyearlingsflat_1","p":"status","o":"dead","since":{"turn":64,"minute":2297},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":… · knowledge.gained {"who":"pc","about":"f.mon.creyearlingsflat_1.status.t64","stance":"knows","source":"witnessed","turn":64,"minute":2297} · memory.recorded {"memory":{"id":"m.enc.t63","turn":64,"minute":2297,"text":"Fight at the yearling mudflat past the dead snags: {pc} (Basic Attack, Heavy Slash) vs the grey-green over tan, no longer than a fo — killed; the grey-green ove… · entity.updated {"id":"mon.creyearlingsflat_2","set":{"looted":"enc.t63"}} · entity.updated {"id":"mon.creyearlingsflat_1","set":{"looted":"enc.t63"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6451,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.the_yearling_mudflat_past_the_dead_snags","atName":"the yearling mudflat past the dead snags","focus":null,"missed":[]}
**State:** loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds); d1 14:17 → d1 14:17; gold 24 hp 64 xp 25 lvl 4 → gold 24 hp 64 xp 205 lvl 4; present ["grey-green over tan, no longer than a fo*[mon.creyearlingsflat_1 dead]","grey-green over tan, no longer than a fo*[mon.creyearlingsflat_2 dead]"]
**Player's next observation:** —

## Turn 74 (chat 147/148, reply: narrator)
**Player:** I head up the slough toward the reed beds where the dye workers cut, looking for a full-grown serpent to fill the cull contract.
*intent:* Continue the serpent cull quest

**Plan:** [[{"seq":1,"type":"go","to":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","quote":"I head up the slough toward the reed beds where the dye workers cut"},{"seq":2,"type":"activity","kind":"search","what":"a full-grown serpent to fill the cull contract","minutes":null,"until":null,"quote":"looking for a full-grown serpent to fill the cull contract"}]]
**Engine lines to narrator:** 1. GOES — to the reed beds of Miller's Slough, where the dye workers cut reeds: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES a full-grown serpent to fill the cull contract for a while at the reed beds of Miller's Slough, where the dye workers cut reeds, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 78) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.
**Conditionals:** [{"seq":2,"kind":"search","condition":"arrive","at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","events":[{"t":"check.recorded","d":{"what":"a full-grown serpent to fill the cull contract","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":78,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","focus":["full","grown","serpent","fill","cull","contra…

**Narrator:** He wiped the blade on the yearling's own hide before sheathing it, took the north bank where Renn had said the ground was firm, and walked up the slough with wet thighs chafing cold against dry cloth.

The way went easy. The dead snags fell behind him, then the flat, then the seep's brown ribbon curving off among the reeds. Twice he crossed yearling track-lines pressed into the silt, fresh enough that water still stood in the prints, but the makers of them were nowhere in sight now, and he did not go looking. The cutting sound grew as he walked — that thin steady rasping he'd heard across the water — until the slough widened and the reed beds opened out before him.

They ran in long worked strips, cut low along the water's edge where the platforms sat on stilts, standing reed high and dark on the far side. The smell of the place reached him first: cut green stems, sap, and under it the sharp mineral bite of the dye works proper somewhere downstream. A half-full basket of reeds sat on the nearest walkway, hook still stuck upright in its contents, though whoever owned it was gone from it.

He came along the bank and searched, and searched honestly — the flat stones, the slideways, the margins where the water narrowed, watching for that grey-green coil and the belly-drag shine the yearlings had shown him.

The slough gave him reeds. The slough gave him mud, and minnows, and the distant rasp of cutters at their work, and a moorhen crying out over the far stand. What it did not give him, on that stretch of bank and in that hour of looking, was anything grown longer than a forearm. Whatever the reed beds held, this search through them found no sign of it: no fresh big slides, no shed skin, no track wider than his thumb.

The reed beds lay quiet around him, the cutting noise steady from somewhere out among the walkways.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"a full-grown serpent to fill the cull contract","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":78,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"realm.duskreach.the_reed_b…
**World events:** moved → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds · time +15 (travel) · time +60 (activity) · memory.recorded {"memory":{"id":"m.t65.m148.ep","turn":65,"minute":2372,"text":"the reed beds of Miller's Slough, where the dye workers cut reeds: {pc}: \"I head up the slough toward the reed beds where the dye workers cut, looking for … · pulse.outcome {"v":2,"turn":65,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7848,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","atName":"the reed beds of Miller's Slough, where the dye workers cut reeds","focus":null,"missed":[]}
**State:** loc.the_yearling_mudflat_past_the_dead_snags (the yearling mudflat past the dead snags < the reed beds of Miller's Slough, where the dye workers cut reeds) → realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach); d1 14:17 → d1 15:32; gold 24 hp 64 xp 205 lvl 4 → gold 24 hp 64 xp 205 lvl 4; present []
**Player's next observation:** —

## Turn 75 (chat 149/150, reply: narrator)
**Player:** I follow the cutting sounds to the old reed cutter's shed and walkway, looking for her and that young reed serpent she mentioned.
*intent:* Find the old reed cutter; handle the serpent under her walkway

**Plan:** [[{"seq":1,"type":"go","to":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end","relation":null,"mark":null,"after":null,"guide":null,"alone":true,"quote":"I follow the cutting sounds to the old reed cutter's shed and walkway, looking for her and that young reed serpent she mentioned."}]]
**Engine lines to narrator:** 1. GOES — to the old reed cutter's low hut on stilts at the walkway's end: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The walkways took him out over the water on old black pilings, boards worn pale down their middles, and the cutting sound resolved as he went: hooks and short sickles at work somewhere among the standing reeds, half a dozen sets of hands by the layer of it. Nobody on the near walks. A heron stood knee-deep between two cut strips with the patience of something paid to wait.

The hut sat at the walkway's end — low, stilted above the mud, reed-thatched, with drying bundles hung under its eaves and a curing rack beside it where a great dark hide stretched on a frame, salt-crusted at the edges. The salt smell reached him before the door did.

The old woman was on the platform outside it, sorting stems into bundles with a bone hook, and she looked up when the boards began to talk under him.

"Back whole, then," she said, and went on sorting. "Heard the fight up the slough this morning. Yearlings, by the noise of it — short work." The hook paused over a stem. "You'll not have filled that seal of yours with them. The Guild counts the beast, not the brood."

She set the hook down in the basket and sat back on her stool, studying him with the flat unhurried look of someone whose day was already full.

"Well. You came by my door instead of selling to the dye-house straight off, so you're no fool twice over. Sit the rail if your legs want it. And tell me what you're carrying before some trader tells you what it's worth."

The curing rack creaked as the wind took the hide's corner. Out among the cut strips, the sickles kept their rhythm.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end · time +15 (travel) · scene.entered {"id":"npc.reed_woman_old","band":null} · entity.updated {"id":"npc.reed_woman_old","set":{"at":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end"}} · memory.recorded {"memory":{"id":"m.t66.m150.ep","turn":66,"minute":2387,"text":"the old reed cutter's low hut on stilts at the walkway's end: {pc}: \"I follow the cutting sounds to the old reed cutter's shed and walkway, looking for her… · pulse.outcome {"v":2,"turn":66,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":28684,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end","atName":"the old reed cutter's low hut on stilts at the walkway's end","focus":null,"missed":[]}
**State:** realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds (the reed beds of Miller's Slough, where the dye workers cut reeds < Duskreach) → loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds); d1 15:32 → d1 15:47; gold 24 hp 64 xp 205 lvl 4 → gold 24 hp 64 xp 205 lvl 4; present ["reed cutter[npc.reed_woman_old]"]
**Player's next observation:** —

## Turn 76 (chat 151/152, reply: narrator)
**Player:** I show her the two yearling skins and three fangs. "You tell me what they're owed — and where that young serpent under your walkway is, I'll deal with it before anyone nets it."
*intent:* Ask her price for loot and offer to take the serpent under her walkway

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The yearling skins were still stiff with morning's mud when he laid them on the platform boards, and the old woman leaned over them without touching, turning one edge with the bone hook.

"Young things," she said. "Soft as that comes to nothing but trouble to cure." Then her eyes came up, and the look in them had changed. "And what walkway would this young serpent be under, lad? It's been dead a day. You skulked it out of my baskets yesterday morning, one stroke, and salted the hide in my crock not three hours past noon. There's its grand-dame on my rack and its mother rotting somewhere back of the seep where you dropped her." The hook tapped the boards. "Old women remember what they've paid for. Two gold for the thief, and you came back and killed the big one besides. There's not a serpent left under this walkway worth netting."

She sat back, and something in her face had eased, as if the question had settled an account in his favor rather than opened one.

"As to what your morning's work is owed — yearling hide is thin work, no better than the little one's, but a dye-house buys any of it for guts and glue if nothing else. Two skins and three fangs, small fangs at that…" She named a price, low, and a second one higher if he'd rather carry them to the wicket and haggle with the buyer there himself, with the risk of the road thrown in.

"That's my telling," she said, picking her stems back up. "Which way you sell is yours. And you're owed a drink of me yet — the basket debt and the trouble, both. If you're staying till the morrow, collect it at the Broken Spear's tap and I'll not hear you went without."

Out on the cut strips the sickles kept their steady rasp, and the sun had moved the platform's shadow half across the drying bundles since he'd come up the walk.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t67.m152.d1.1","s":"npc.reed_woman_old","p":"young_serpent_truth","o":"the young reed serpent under her walkway was already dead a day — skulked from her baskets and killed with one stroke, its hide salt… · REJECTED quest.ready:quest_count  · thread.set {"thread":{"id":"thread.t20.1","text":"The old reed cutter asks Alaric to take the young reed serpent under her walkway, or she will fetch someone with a net","kind":"request","status":"resolved","since":{"turn":20,"minu… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t53.1","text":"The old reed cutter owes Alaric a drink on top of the basket debt, and says old women pay slow when they owe twice","kind":"promise","status":"open","since":{"turn":53,"minute":2007… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t67.m152.d5_4.1","turn":67,"minute":2387,"text":"The old reed cutter laid out what old women remember: the young serpent was his one stroke from her baskets, and with its grand-dame and mother dead she… · fact.asserted {"fact":{"id":"f.t67.m152.d6_5.1","s":"npc.reed_woman_old","p":"prices_the_yearling_skins","o":"offers a low price for the two yearling skins and three small fangs, or a higher one if he carries them to the wicket and ha… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t67.m152.ep","turn":67,"minute":2392,"text":"the old reed cutter's low hut on stilts at the walkway's end: {pc}: \"I show her the two yearl…
**Corrections:** ["\"Cull one serpent at the reed beds of Miller's Slough, where the dye workers cut \" is still IN PROGRESS: the engine counts 0 of 1 serpent defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end","atName":"the old reed cutter's low hut on stilts at the walkway's end","focus":null,"missed":[]}
**State:** loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds); d1 15:47 → d1 15:52; gold 24 hp 64 xp 205 lvl 4 → gold 24 hp 64 xp 205 lvl 4; present ["reed cutter[npc.reed_woman_old]"]
**Player's next observation:** She claims the walkway serpent was already killed by Alaric yesterday and salted at her shed; her cured rack hide is that grand-dame, so the cull contract (0/1) may need a different serpent or a Guild check.

## Turn 77 (chat 153/154, reply: narrator)
**Player:** "Then it's yours at your price," I say, and hand her the two yearling skins and three fangs for the low offer she named. "The big one's already dead and salted on your rack, so I'll fill my seal elsewhere. I'll collect that drink at the Broken Spear's tap tomorrow."
*intent:* Sell the yearling loot to the reed cutter at her named price

**Plan:** [[{"seq":1,"type":"sell","object":"obj.loot.reed_serpent_yearling.skin.f","qty":2,"to":"npc.reed_woman_old","min_gold":null,"price_evidence":null,"quote":"\"Then it's yours at your price,\" I say, and hand her the two yearling skins"},{"seq":2,"type":"sell","object":"obj.loot.reed_serpent_yearling.fang.f","qty":3,"to":"npc.reed_woman_old","min_gold":null,"price_evidence":null,"quote":"and three fangs for the low offer she named"}]]
**Engine lines to narrator:** 1. WANTS TO SELL — 2 F-Rank Reed Serpent Yearling Skin; no price is agreed. / 2. WANTS TO SELL — 3 F-Rank Reed Serpent Yearling Fang; no price is agreed.

**Narrator:** She took her time of it, as she'd promised. The two skins she unrolled across the boards one after the other, pressing a thumb along the thin belly of each, and the three fangs she laid in her palm and tipped back and forth like a woman counting.

"Small," she said. "But clean, and no spoil on either skin. Three gold for the lot, both fangs in." She held the palm out flat. "That's my low telling, same as I said. Say it back if it's yours."

She waited with the fangs still in her hand and the sun warm on the boards, a heron crying somewhere out over the cut strips, the sickles keeping their rasp beyond the standing reeds.

Whatever he answered, she'd said her price.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t154.4","seller":"npc.reed_woman_old","bid":true,"at":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end","status":"open","canon":false,"turn":68,"price_gold":3,"lines":[{"id":"l1","wha…
**World events:** memory.recorded {"memory":{"id":"m.t68.m154.ep","turn":68,"minute":2392,"text":"the old reed cutter's low hut on stilts at the walkway's end: {pc}: \"\"Then it's yours at your price,\" I say, and hand her the two yearling skins and thre… · pulse.outcome {"v":2,"turn":68,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7342,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end","atName":"the old reed cutter's low hut on stilts at the walkway's end","focus":null,"missed":[]}
**State:** loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds); d1 15:52 → d1 15:52; gold 24 hp 64 xp 205 lvl 4 → gold 24 hp 64 xp 205 lvl 4; present ["reed cutter[npc.reed_woman_old]"]
**Player's next observation:** —

## Turn 78 (chat 155/156, reply: narrator)
**Player:** "Three gold, said and yours," I agree, handing over the sale at her named price.
*intent:* Complete the loot sale to the reed cutter

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t154.4","lines":null,"qty":null,"party_words":null,"agreed_gold":3,"price_evidence":{"basis":"total","quote":"Three gold, said and yours"},"quote":"\"Three gold, said and yours,\" I agree, handing over the sale at her named price."}]]
**Engine lines to narrator:** 1. SELLS — F-Rank Reed Serpent Yearling Skin ×2, F-Rank Reed Serpent Yearling Fang ×3 to the reed cutter for 3 gold: the coin is his now, the things are the reed cutter's (the engine booked both).

**Narrator:** She counted the coins out of a pouch at her belt — three flat gold pieces, worn thin at the edges — and laid them on his palm one at a time, pressing each down as it went.

"There," she said. "Sold and said." The skins and fangs vanished into the crock-space behind her stool, the fangs into a basket with a hundred like them. "And the seal's your own business. The dye-house wicket takes stock till the horn, if you're wanting somewhere else to fill it."

The coins went warm in his hand, heavier by three than the two she'd paid him the day before.

He had half turned toward the walk when he saw it, or half of it: below the platform's edge, where the mud of the channel showed between the pilings, the crusted silt was crossed with track lines — narrow, grooved, the press of small bodies, dozens of them, coming out of the standing reeds on the far side and working along the mud toward the walkway's shadow. The prints were fresh enough that water still stood in the deeper ones, and they did not go back.

The old woman followed his look and went still, hook flat on her knee.

"Two days it's been two," she said quietly. "Now that's a line of yearlings under my shelves." She reached down along the platform's skirt and lifted a cut reed stalk from where she kept it, weight in her hand. "Well. They've seen the way in, like I told you. So the question's who deals with them, and whether they'd rather it was done from off my boards or wading."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.loot.reed_serpent_yearling.skin.f","to":{"entity":"npc.reed_woman_old"}} · object.moved {"id":"obj.loot.reed_serpent_yearling.fang.f","to":{"entity":"npc.reed_woman_old"}} · coin pc 3 · transaction.completed {"to":"pc","from":"npc.reed_woman_old","gold":3,"for":"F-Rank Reed Serpent Yearling Skin ×2, F-Rank Reed Serpent Yearling Fang ×3","at":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end","offer":"offer.t154… · offer.closed {"id":"offer.t154.4","status":"accepted"}
**World events:** entity+ mon.creatureyearlings_under_shelves dozens of small bodies leaving fresh tra creature.… · entity.updated {"id":"mon.creatureyearlings_under_shelves","set":{"habitat":null,"life_stage":"young"}} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t58.1","text":"Fresh yearling tracks still water-filled now cross the silt under the reed cutter's shelves — two days of yearlings, and she sees them coming up the channel mud toward her walkway",… · REJECTED fact:anchor_value  · place+ loc.the_dye_house_wicket (site, parent realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds) · place.updated {"id":"loc.the_dye_house_wicket","set":{},"report":{"by":"npc.reed_woman_old","how":"told","where":"takes stock till the horn, a place to sell","turn":69,"minute":2392}} · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t69.m156.d5_3.1","turn":69,"minute":2392,"text":"She counted the three gold into his palm piece by piece, sold and said, and told him the yearlings under her shelves and the wicket that takes stock","w… · memory.recorded {"memory":{"id":"m.t69.m156.ep","turn":69,"minute":2392,"text":"the old reed cutter's low hut on stilts at the walkway's end: {pc}: \"\"Three gold, said and yours,\" I agree, handing over the sale at her named price.\"",… · pulse.outcome {"v":2,"turn":69,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,…
**Turn end:** {"at":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end","atName":"the old reed cutter's low hut on stilts at the walkway's end","focus":null,"missed":[]}
**State:** loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds); d1 15:52 → d1 15:52; gold 24 hp 64 xp 205 lvl 4 → gold 27 hp 64 xp 205 lvl 4; present ["reed cutter[npc.reed_woman_old]"]
**Player's next observation:** —

## Turn 79 (chat 157/158, reply: narrator)
**Player:** I take a grip on my spear and tell her I'll deal with the yearlings from her boards where they show, watching the mud under the walkway for the first to come out of the reeds.
*intent:* Hunt the yearlings from her platform

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"watching the mud under the walkway from her boards for the first yearling to come out of the reeds","minutes":null,"until":null,"quote":"I'll deal with the yearlings from her boards where they show, watching the mud under the walkway for the first to come out of the reeds"}]]
**Engine lines to narrator:** 1. WAITS watching the mud under the walkway from her boards for the first yearling to come out of the reeds for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He found a place where two planks had warped apart, and stood over it with the spear loose in his grip, the mud below in easy reach of a downward thrust. She took her stool a pace back along the boards with the cut reed stalk across her knees, and neither of them spoke for a long stretch after that.

The wait made its own sounds. Water ticking under the walk. The reeds on the far side ticking with it, a little differently. A coot working the channel, then gone. The sun slid the platform's shadow the rest of the way off the mud, and the light came in under the boards and turned the channel water the color of weak tea. Once something moved in the reed line — a small brown thought of movement — and settled.

She shifted her hook once. "They'll not come for bait or blood while the sun sits on the mud," she said, low. "Yearlings want the shadow. You'd do better on that thought than I could tell you."

She was right to say it when she said it. The sun had not yet left the channel, but it was going, and where the walkway's shadow first crept back over the silt the track lines showed plain — narrow grooves, many of them, water still standing in the newest.

And then, quiet as the mud itself, the first one came out of the reeds.

It came half a hand out of the shadowed water where the stand thinned, laid its chin on the silt, and looked along the surface of the mud with flat yellow eyes — a yearling, longer than a forearm, grey-green over tan, and it had found the shade under the walkway the way she'd said they would. Behind it, farther along the reed line, a second nose broke the surface, then a third, and three came on in a loose line, working the same old track toward the boards.

The first stopped directly below the gap between the planks, close enough to touch with a held spear, and lifted its head slowly off the mud to taste the air above it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t70.m158.d2.1","s":"npc.reed_woman_old","p":"knows","o":"yearlings stay off the mud while the sun sits on it and come out to the walkway shadow as it leaves","since":{"turn":70,"minute":2392},"until":nul… · entity+ mon.creyearling1 longer than a forearm, grey-green over t cre.yearl… · scene.entered {"id":"mon.creyearling1","band":null} · entity.updated {"id":"mon.creyearling1","set":{"habitat":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","life_stage":"adult"}} · entity.updated {"id":"mon.creyearling1","set":{"profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":2,"rank":"F","type":"normal","max_hp":24,"atk":10,"def":0,"mdef":1,"init":12,"attack":{"name":"B… · entity+ mon.creyearlings_more_1 noses breaking the surface behind the fi cre.yearl… · scene.entered {"id":"mon.creyearlings_more_1","band":null} · entity+ mon.creyearlings_more_2 noses breaking the surface behind the fi cre.yearl… · scene.entered {"id":"mon.creyearlings_more_2","band":null} · entity+ mon.creyearlings_more_3 noses breaking the surface behind the fi cre.yearl… · scene.entered {"id":"mon.creyearlings_more_3","band":null} · entity.updated {"id":"mon.creyearlings_more_1","set":{"habitat":"realm.duskreach.the_reed_beds_of_millers_slough_where_the_dye_workers_cut_reeds","life_stage":"adult"}} · entity.updated {"id":"mon.creyearlings_more_2","set":{"habitat":"realm.duskreach.the_reed_beds_of_millers_slough_w…
**Turn end:** {"at":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end","atName":"the old reed cutter's low hut on stilts at the walkway's end","focus":null,"missed":[]}
**State:** loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds); d1 15:52 → d1 17:02; gold 27 hp 64 xp 205 lvl 4 → gold 27 hp 64 xp 205 lvl 4; present ["reed cutter[npc.reed_woman_old]","longer than a forearm, grey-green over t*[mon.creyearling1]","noses breaking the surface behind the fi*[mon.creyearlings_more_1]","noses breaking the surface behind the fi*[mon.creyearlings_more_2]","noses breaking the surface behind the fi*[mon.creyearlings_more_3]"]
**Player's next observation:** —

## Turn 80 (chat 159/160, reply: narrator)
**Player:** I thrust my spear down through the gap between the planks, striking at the first yearling's head.
*intent:* Attack the yearling under the walkway

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.creyearling1","quote":"I thrust my spear down through the gap between the planks, striking at the first yearling's head."}]]
**Engine lines to narrator:** 

**Narrator:** The yearling was quicker off the mud than it looked. His thrust came down and it came up, and the two met — small teeth found the meat of his forearm above the glove, a hot shallow raking bite, and then the spearpoint arrived and ended the argument. The point went through the narrow head just behind the yellow eyes and pinned into the silt below, and the body whipped once, twice, and hung slack off the steel in the shallow water.

He pulled it free and up. The yearling came through the gap between the planks trailing mud, longer than a forearm, grey-green gone dull in death.

From behind him the old woman made a short sound, not quite a word.

Along the reed line the other three had stopped. Noses still broke the surface where the shade began, but the loose line had loosened — one had turned its head back the way it came, another hung in the water doing nothing at all, and the third watched the boards with its head high. Whatever the first two had told them going down, the mud under the walkway had gone quiet.

The bite on his forearm bled a little, two small punctures and a tear, stinging where the sweat found it. The rest of him was untouched and the platform was his again.

"There's the first of them," the reed cutter said, hook still across her knees. "And the other three still thinking on it. Sun's near off the mud now — they'll move or they'll lie, and either way it isn't settled."

The yearling's skin and fangs came away into his pouch with the ease of things already his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t71","phase":"ACTIVE","round":2,"order":["mon.creyearling1","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":4,"ra… · resource.changed {"id":"pc","resource":"hp","value":62} · resource.changed {"id":"pc","resource":"sta","value":50} · entity.status {"id":"mon.creyearling1","status":"dead"} · xp.changed {"id":"pc","xp":325,"amount":120,"reason":"Combat XP (Reed Serpent Yearling D 120)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":3,"pp":26},"to":{"prof":3,"pp":44},"need":50,"why":"an attack on a foe in enc.t71","key":"fight:enc.t71:warrior.basic_attack"} · encounter.ended {"id":"enc.t71","summary":{"defeated":["mon.creyearling1"],"escaped":[],"xp_awarded":120,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":3,"pp":26},"to":{"prof":3,"pp":… · object.created {"object":{"id":"obj.loot.reed_serpent_yearling.skin.f.enc_t71","name":"F-Rank Reed Serpent Yearling Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{… · object.created {"object":{"id":"obj.loot.reed_serpent_yearling.fang.f.enc_t71","name":"F-Rank Reed Serpent Yearling Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{…
**World events:** scene.awareness {"id":"mon.creyearling1","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.creyearling1.status.t71","s":"mon.creyearling1","p":"status","o":"dead","since":{"turn":71,"minute":2462},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","en… · knowledge.gained {"who":"pc","about":"f.mon.creyearling1.status.t71","stance":"knows","source":"witnessed","turn":71,"minute":2462} · knowledge.gained {"who":"npc.reed_woman_old","about":"f.mon.creyearling1.status.t71","stance":"knows","source":"witnessed","turn":71,"minute":2462} · knowledge.gained {"who":"mon.creyearlings_more_1","about":"f.mon.creyearling1.status.t71","stance":"knows","source":"witnessed","turn":71,"minute":2462} · knowledge.gained {"who":"mon.creyearlings_more_2","about":"f.mon.creyearling1.status.t71","stance":"knows","source":"witnessed","turn":71,"minute":2462} · knowledge.gained {"who":"mon.creyearlings_more_3","about":"f.mon.creyearling1.status.t71","stance":"knows","source":"witnessed","turn":71,"minute":2462} · entity.updated {"id":"npc.reed_woman_old","set":{"wary":{"turn":71,"minute":2462,"encounter":"enc.t71"}}} · entity.updated {"id":"mon.creyearlings_more_1","set":{"wary":{"turn":71,"minute":2462,"encounter":"enc.t71"}}} · entity.updated {"id":"mon.creyearlings_more_2","set":{"wary":{"turn":71,"minute":2462,"encounter":"enc.t71"}}} · entity.updated {"id":"mon.creyearlings_more_3","set":{"wary":{"turn":71,"minute":2462,"encounter":"enc.t71"}}} · memory…
**Turn end:** {"at":"loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end","atName":"the old reed cutter's low hut on stilts at the walkway's end","focus":null,"missed":[]}
**State:** loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds) → loc.the_old_reed_cutters_low_hut_on_stilts_at_the_walkways_end (the old reed cutter's low hut on stilts at the walkway's end < the reed beds of Miller's Slough, where the dye workers cut reeds); d1 17:02 → d1 17:02; gold 27 hp 64 xp 205 lvl 4 → gold 27 hp 62 xp 325 lvl 4; present ["reed cutter[npc.reed_woman_old]","longer than a forearm, grey-green over t*[mon.creyearling1 dead]","noses breaking the surface behind the fi*[mon.creyearlings_more_1]","noses breaking the surface behind the fi*[mon.creyearlings_more_2]","noses breaking the surface behind the fi*[mon.creyearlings_more_3]"]
**Player's next observation:** —


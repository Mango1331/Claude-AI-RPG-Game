# Digest 20261210-215920Z-nt_e_dungeon_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Warrior as my base class.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Begin character creation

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
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** I pick Heavy Slash and Guard as my two starter skills.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Finish character creation with two legal skills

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
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via mixed):** I travel to Ashbridge and go to the Adventurers' Guild, where I ask: "I'm a new warrior looking for a dungeon suitable for a novice. What contracts or directions can you offer?"
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* Travel to town and ask the Guild about a novice dungeon

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I travel to Ashbridge and go to the Adventurers' Guild"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road into Ashbridge ran down from the ridge with the morning behind it. Traffic thickened near the walls: carts of hides heading for the tannery rows, a drover cursing his geese, two children chasing a hoop past his knees. The air carried something sour and useful — lime pits and smoke from the boiling-houses — and under it the ordinary bread-and-horse smell of a working morning.

The bridge took some of it away. Old stone, worn hoof-worn, the blackened beam set into the parapet like a scar that had been left there on purpose. Men coming off the fields touched it without slowing. One of them looked at Alaric's sword and touched it a second time.

The Guild hall sat two streets up from the bridge, a long, squat building with its doors propped open and the smell of oiled wood and old leather coming out. Inside, a broad room: a plank counter, a big scarred notice board behind it, benches where a pair of tired-looking hunters were eating bread in silence. A clerk with ink on her fingers looked up from a ledger.

"I'm a new warrior looking for a dungeon suitable for a novice," he asked. "What contracts or directions can you offer?"

"New." She looked him over once, taking in the starter armor with a practical eye. "Then you'll want the novice board, such as it is today. Four notices went up this morning — two hunts, a Dungeon clearance, and one other job that's neither fish nor fowl. I can't tell you what they pay until you've read them; the board's there for everyone."

She nodded past him at it. "If it's the Dungeon one you'd like, the clearance, that's what we've had asked for most this season. I'll say no more until you've read it and decide if it's yours."

She turned back to her ledger. "Say the word when you've read one, and we'll see what you want to make of it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.cull_wolf_pack_killing_lambs_on_the_east_pastures","title":"Cull: Wolf Pack Killing Lambs on the East Pastures","kind":"guild_contract","client":"Shepherds of the East Pasture common","giver":null,"… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens, Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard"… · quest.created {"quest":{"id":"quest.cull_one_serpent_at_the_sheepwash_ford_on_the_mill_leat_south_of_ashbridge","title":"Cull one serpent at the Sheepwash Ford on the mill leat south of Ashbridge","kind":"guild_contract","client":"Hil… · quest.created {"quest":{"id":"quest.has_anyone_been_at_the_drovers_boundary_stone_since_the_storm","title":"Has Anyone Been at the Drovers' Boundary Stone Since the Storm?","kind":"guild_contract","client":"Drovers' and Washers' Guild…
**World events:** place+ loc.ashbridge.umland.the_east_pastures_between_the_commons_and_the_moss_grown_hills (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_east_pastures_between_the_commons_and_the_moss_grown_hills","set":{"populations":[{"anchor":"wolf","species":"grey wolf","levels":[4,7]}]}} · place+ loc.ashbridge.umland.the_sheepwash_ford_on_the_mill_leat_south_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_sheepwash_ford_on_the_mill_leat_south_of_ashbridge","set":{"populations":[{"anchor":"serpent","species":"serpent","levels":[1,1]}]}} · place+ loc.ashbridge.umland.drovers_boundary_stone (site, parent loc.ashbridge.umland) · moved → loc.ashbridge.guild_hall · time +15 (travel) · place+ loc.ashbridge.adventurers_guild_hall_ashbridge (site, parent loc.ashbridge) · moved → loc.ashbridge.adventurers_guild_hall_ashbridge · time +15 (travel) · place.updated {"id":"loc.ashbridge.adventurers_guild_hall_ashbridge","set":{"parent":"loc.ashbridge.guild_hall","kind":"interior"}} · entity+ npc.pclerkashbridge guild clerk young woman, ink-stained fingers, work… · scene.entered {"id":"npc.pclerkashbridge","band":null} · entity.updated {"id":"npc.pclerkashbridge","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_pclerkashbridge.occupation.977a0713.t3","s":"npc.pclerkashbridge","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":570},"until":null,"visibility":"public"…
**Turn end:** {"at":"loc.ashbridge.adventurers_guild_hall_ashbridge","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.adventurers_guild_hall_ashbridge (Adventurers' Guild hall, Ashbridge < Adventurers' Guild hall); d0 09:00 → d0 09:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.pclerkashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I go to the notice board and read the Dungeon clearance notice, then bring it to the clerk: "I'd like to take this one — how do I accept it?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Read the dungeon clearance notice and request it as a contract

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I go to the notice board and read the Dungeon clearance notice"},{"seq":2,"type":"quest.accept","quest":"quest.clear_mossback_warrens_level_1","quote":"I'd like to take this one — how do I accept it?"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull: Wolf Pack Killing Lambs on the East Pastures** (4) · counts: grown wolf kind, level 4+, killed in his fights anywhere in Ashbridge countryside · 4 kills total · reported…

**Narrator:** The board was a yard of weathered planks with four notices pinned in a row, the ink still sharp. He read them standing, one at a time, while the two hunters at the benches chewed and a man came in, shook rain off his shoulders, took a glance and went out again without a word.

The wolf cull paid the best, but the numbers beside it did not flatter a man his size — grown wolves, four of them, and the reported ones beyond his level by a fair stretch. The serpent was small work at the Sheepwash Ford. The boundary stone was only a question to be answered. And there in the middle sat the clearance: Mossback Warrens, level 1. The goblin warrens — even a man new to the district had heard the name said over the bridge that morning, in the way people name a thing they've lived beside all their lives. Half a day east, off the old quarry track.

He carried the notice back to the counter. "I'd like to take this one — how do I accept it?"

The clerk took the paper, looked at the title, and looked at him again, longer this time.

"You don't yet." She set the notice down on the counter between them, keeping her hand on it. "Taking a contract is for members. You're not registered — I'd have seen it this morning, when you came in, if you'd said."

She tapped the ledger without opening it. "Registration is twenty gold, one payment, good at every branch. Then you sign the roll, and the same hand that signed can take the notice. Today, if you like — the board holds until the Guild day turns over."

She slid the notice back toward his side of the counter, not into his hand.

"You have the coin, or near it, by the look of you. That's your choice to make, not mine."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.pclerkashbridge","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":4,"lines":[{"id":"strike","what":"Primer of Strik… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_wolf_pack_killing_lambs_on_the_east_pastures","quest.clear_mossback_warrens_level_1","quest.cull_one_serpent_at_the_sheepwash_ford_on_the_mill_leat_south_…
**World events:** place.updated {"id":"loc.ashbridge.umland.the_east_pastures_between_the_commons_and_the_moss_grown_hills","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull: Wolf Pack Killing Lambs on the… · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens, Level 1","turn":4,"minute":570}} · place.updated {"id":"loc.ashbridge.umland.the_sheepwash_ford_on_the_mill_leat_south_of_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull one serpent at the Sheepwash Ford on th… · place.updated {"id":"loc.ashbridge.umland.drovers_boundary_stone","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Has Anyone Been at the Drovers' Boundary Stone Since the Storm?","turn":4,"m… · REJECTED offer:guild_canon_price  · memory.recorded {"memory":{"id":"m.t4.m8.d3.1","turn":4,"minute":570,"text":"The clerk refused to let him take the Mossback Warrens notice, explaining he must first register as a Guild member for twenty gold, then sign the roll.","who":… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":570,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I go to the notice board and read the Dungeon clearance notice, then bring it to the clerk: \"I'd like to take this o… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrat…
**Turn end:** {"at":"loc.ashbridge.adventurers_guild_hall_ashbridge","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.adventurers_guild_hall_ashbridge (Adventurers' Guild hall, Ashbridge < Adventurers' Guild hall) → loc.ashbridge.adventurers_guild_hall_ashbridge (Adventurers' Guild hall, Ashbridge < Adventurers' Guild hall); d0 09:30 → d0 09:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.pclerkashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I put twenty gold on the counter. "Then register me — here's the fee."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay for Guild registration

**Plan (repaired):** [[{"seq":1,"type":"guild.register","quote":"Then register me"},{"seq":2,"type":"pay","to":"npc.pclerkashbridge","amount_gold":20,"for":"registration fee","money":{"quote":"twenty gold"},"recipient_quote":"the clerk","quote":"here's the fee"}],[{"seq":1,"type":"guild.register","quote":"Then register me"},{"seq":2,"type":"pay","to":"npc.pclerkashbridge","amount_gold":20,"for":"registration fee","money":{"quote":"twenty gold"},"recipient_quote":"the clerk","quote":"I put twenty gold on the counter"}]]
**Engine lines to narrator:** 1. REGISTERS — he asks to be registered and pays the fee at once (below). / 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The gold rang on the plank counter, twenty coins in a loose stack, and the clerk counted it with one thumb before it disappeared into a drawer with a drawer's finality.

"Name," she said, pulling the ledger toward her.

He gave it. She wrote it in a careful clerk's hand, turned the ledger around, and put a blunt pencil stub in his reach. "Sign under that. One line, no flourish. The roll is the roll."

The signature dried under her eye while she fetched a squat crystal on a brass stand from a shelf behind her and set it on the counter. "Hand on this. It reads what you are — that's not our doing, it only tells us." Her fingers had gone businesslike, all the coolness of before spent on procedure rather than on him.

His palm touched the crystal and a faint warmth answered, and the stone glowed a low, steady color that meant little and told the truth anyway. She read it, nodded once, and made a mark in the margin of the ledger. "F. That's the measure of you, not the Guild. The Guild's your rank is Novice, and that's a paper matter, not a shoulder matter. You start at the bottom like everyone did."

Then the plate. She drew one from a shallow box — dark steel, palm-sized, cold, the crossed sword and staff over the round shield stamped small and sharp in bronze on green. She turned it over and worked the stamps one by one: his name, Ashbridge, a registry number. On the rim she cut the first notch with a small hook knife, almost without looking.

"Back of the plate has your name and where you're from — from us, that is. Don't lose it. It's you, as far as any branch between here and Blackgate cares, and replacing one is a fuss you don't want."

She pushed the plate across the counter to his side. It sat there, real, heavier than it looked.

"There. You're a member." She reached for the Mossback notice, still lying where she'd left it. "Now. This one — do you want it in your name?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.adventurers_guild_hall_ashbridge","status":"open","canon":true,"turn":5,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","servi… · transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":570},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.pclerkashbridge","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":570} · knowledge.gained {"who":"npc.pclerkashbridge","about":"f.pc.name","stance":"knows","source":"told:pc","turn":5,"minute":570} · fact.asserted {"fact":{"id":"f.t5.m10.d2.1","s":"npc.pclerkashbridge","p":"offers_to_register","o":"Mossback Warrens contract in his name","since":{"turn":5,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":fals… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":570,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I put twenty gold on the counter. \"Then register me — here's the fee.\"\"","who":["pc"],"about":["npc.pclerkashbrid… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1293,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.adventurers_guild_hall_ashbridge","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.adventurers_guild_hall_ashbridge (Adventurers' Guild hall, Ashbridge < Adventurers' Guild hall) → loc.ashbridge.adventurers_guild_hall_ashbridge (Adventurers' Guild hall, Ashbridge < Adventurers' Guild hall); d0 09:30 → d0 09:30; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.pclerkashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via mixed):** "Yes — the Mossback Warrens clearance, in my name please."
*HUD:* {"steps":[{"step":"quest:quest.clear_mossback_warrens_level_1","ok":true}],"looks":null,"problem":null}
*intent:* Accept the dungeon clearance contract now that I'm registered

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.clear_mossback_warrens_level_1","quote":"Yes — the Mossback Warrens clearance, in my name please."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Clear Mossback Warrens, Level 1" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: Level 1 of Mossback Warrens is clear.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (120 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "In your name, then." She pulled the ledger back, dipped her pen, and wrote the contract in beneath his signature — Mossback Warrens, Level 1, his registry number beside it — then drew a long paper slip from a drawer, copied the same details onto it, and pressed the Guild seal into the wax at its foot: sword and staff behind the shield, sunk deep.

The seal carried a faint enchantment, the kind of cheap, reliable magic that keeps a ledger honest. She glanced at it once, satisfied, and held the slip out.

"Signed this morning, active as of now." She waited until he'd taken it before she went on, and her voice had shifted — the same briskness, but aimed differently now, at a member rather than a stranger. "Half a day east, off the old quarry track. The Guild keeps an entry ledger on the Warrens under crown charter, so sign the book when you go in and sign when you come out. If you don't come out, the book tells us where to look. That's not ceremony, that's how they find bodies."

She capped her inkwell. "The contract pays a hundred and twenty gold at this desk or any other, when it's done. You bring the slip back and I check it against the entry ledger, and if the level's clear, you get paid. What you take off your own kills is yours — the Guild doesn't want it."

Behind him, one of the tired hunters at the benches had stopped chewing and was looking at Alaric's back. The clerk noticed it too, and didn't comment.

"Questions about the Warrens themselves, the desk can answer from the records. Otherwise — that's your work now." She glanced at the window, where the morning was climbing. "Light holds till afternoon, if you meant to start today."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.clear_mossback_warrens_level_1","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.adventurers_guild_hall_ashbridge","step":1} · object.created {"object":{"id":"obj.slip.clear_mossback_warrens_level_1","name":"Guild contract slip: Clear Mossback Warrens, Level 1","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests"…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.clear_mossback_warrens_level_1","s":"pc","p":"accepted_contract","o":"Clear Mossback Warrens, Level 1","since":{"turn":6,"minute":570},"until":null,"visibility":"public","importance":0.… · knowledge.gained {"who":"npc.pclerkashbridge","about":"f.pc.accepted.quest.clear_mossback_warrens_level_1","stance":"knows","source":"witnessed","turn":6,"minute":570} · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t6.m12.d4.1","s":"guild.desk","p":"checks_contract_slip","o":"the clerk checks the returned slip against the Warrens entry ledger before paying","since":{"turn":6,"minute":570},"until":null,"visibility":… · scene.awareness {"id":"npc.pclerkashbridge","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":570,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"Yes — the Mossback Warrens clearance, in my name please.\"\"","who":["pc"],"about":["npc.pclerkashbridge"],"witnes… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2976,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.adventurers_guild_hall_ashbridge","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.adventurers_guild_hall_ashbridge (Adventurers' Guild hall, Ashbridge < Adventurers' Guild hall) → loc.ashbridge.adventurers_guild_hall_ashbridge (Adventurers' Guild hall, Ashbridge < Adventurers' Guild hall); d0 09:30 → d0 09:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.pclerkashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** Contract is ACTIVE in my name; entry ledger requires signing in and out.

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** "Before I go — what does the desk record say about the Warrens? Goblins, numbers, anything a first-timer should know?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Gather intel from the clerk before setting out

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Records, then." She reached under the counter and brought up a slim ledger with a cracked leather spine, opened it flat, and ran her finger down a page dense with entries in different hands.

"Mossback. A moss-grown hill, half a day east, off the old quarry track. Goblins dug it — tunnels into the hillside, low and branching, with a crude palisade out front. The charter ledger's kept by the boundary, like I said." Her finger stopped. "Entries from the last few years hold for the upper level: goblin scouts, quick and chatty, and warriors under them — heavier, better armed, they hold the galleries. A shaman sits deeper down. That's level two and past, and not your problem on this contract, but shamans don't stay put like soldiers, so mind your ears down there."

She turned the page. "Numbers are never firm with goblins. The hill holds dozens when it holds them at all, and they move, fight each other, drift off. The last party in —" she read the date, "— late spring, cleared the upper galleries and stopped there. Big party, five of them, all Proven. You'll be fewer."

She closed the ledger and pushed it aside.

"What a first-timer should know." She counted it off on her fingers, businesslike. "Tunnels favor the small. A goblin in a low burrow comes at you shin-height and fast, so don't fight for the middle of a passage — make them come to where you can swing. They take salt and metal for their trouble; they'll trade, rob, or run, depending. And they tally. You'll see marks cut in the stone — counting their dead, counting days, we don't know which. Marks in a tunnel mean someone made them, and lately."

Behind him the hunter's chair scraped. The clerk glanced up, then back. "Anything else, or off you go?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":570,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"Before I go — what does the desk record say about the Warrens? Goblins, numbers, anything a first-timer should kno… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1671,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.adventurers_guild_hall_ashbridge","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.adventurers_guild_hall_ashbridge (Adventurers' Guild hall, Ashbridge < Adventurers' Guild hall) → loc.ashbridge.adventurers_guild_hall_ashbridge (Adventurers' Guild hall, Ashbridge < Adventurers' Guild hall); d0 09:30 → d0 09:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.pclerkashbridge home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** "That's all — off I go." I head out of the guild and take the old quarry track east toward the Mossback Warrens.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to the dungeon

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"out of the guild"},"relation":"exit","quote":"I head out of the guild"},{"seq":2,"type":"go","to":"loc.mossback_warrens","quote":"take the old quarry track east toward the Mossback Warrens"}]]
**Engine lines to narrator:** 1. GOES — out into Ashbridge: show where he actually gets – out of where he is, into Ashbridge or a place of it out in the open; he goes into no other building in this reply. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to Mossback Warrens: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The Guild hall gave him up through its side door and the morning took him: cart ruts gone to mud-slick polish, the smell of woodsmoke off a tannery row, a woman haggling over rabbits outside the Stringers' Row. Ashbridge thinned at its east gate where the wall's shadow still lay cold across the road, and the guard there leaned on his spear and took in the sword at Alaric's hip with a glance that asked a question and accepted the answer without words.

Beyond the gate the land opened. The quarry track ran east through hedged fields, then wilder ground — gorse, gullies, the long dry whisper of wind through moor grass. Somewhere behind, the city's smith hammers kept a faint pulse for the first hour and then gave out, and after that there was only his boots and a kestrel hanging on the wind.

Midway, where the track crossed a stony ford, a red sheepdog came down off a knoll to see him. It trotted alongside for a quarter mile, ears up, breath loud, then lost interest at some smell in the grass and turned back toward its own concerns somewhere west. A shepherd's figure stood on the far hill and watched him pass without waving.

The track worsened as it climbed. Old quarry cuts showed first as shallow scars in the hillside, then as a worked hollow choked with bramble, and off it a narrower path — hardly more than a goblin-wide fault in the moss — bent up toward a low green hill that didn't look like a hill until he was close enough to see the work in it: branches lashed into a crude palisade, sunk into the earth of the slope, a gap for a mouth with the dark showing behind it.

A post stood beside the path at the foot of the hill, a weathered box nailed to it, and a leather-bound ledger inside, spine cracked like the clerk's. The last line in it was dated late spring, five names, a line drawn under them. The pages before it held dozens more, some blotted, one with a dark stain gone stiff.

Inside the palisade, the hill breathed cool air out of the dark. Water dripped somewhere below. The first tally marks were cut into the stone just inside the mouth, many rows of them, fresh enough to pale wood-bright against the old.

The ledger waited for his name going in.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t16.warrens_ledger","name":"Warrens ledger","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.mossback_warrens"},"marks":[],"for_quests":[],"source":{"turn":8,"how… · dungeon.booked {"id":"loc.mossback_warrens","to":645}
**World events:** dungeon.established {"dungeon":{"id":"loc.mossback_warrens","name":"Mossback Warrens","since":{"turn":8,"minute":570},"seed":"31025|loc.mossback_warrens","gate":{"names":["warren mouth","palisade gate","palisade","mossy hill"],"text":"the p… · entity.updated {"id":"npc.pclerkashbridge","set":{"at":"loc.ashbridge.adventurers_guild_hall_ashbridge"}} · moved → loc.ashbridge · time +15 (travel) · moved → loc.mossback_warrens · place.updated {"id":"loc.mossback_warrens","set":{"visited":{"turn":8,"minute":585}}} · place.updated {"id":"loc.mossback_warrens","set":{"known":"visited","visited":{"turn":8,"minute":585}}} · time +60 (travel) · REJECTED creature.new:world_rule  · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t8.m16.d6_2.1","s":"loc.mossback_warrens","p":"mouth_marked","o":"fresh tally marks cut into the stone just inside the palisade mouth","since":{"turn":8,"minute":645},"until":null,"visibility":"public","… · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":645,"text":"Mossback Warrens: {pc}: \"\"That's all — off I go.\" I head out of the guild and take the old quarry track east toward the Mossback Warrens.\"","who":["pc"],"ab… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"reje… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms"…
**Turn end:** {"at":"loc.mossback_warrens","atName":"Mossback Warrens","focus":null,"missed":[]}
**State:** loc.ashbridge.adventurers_guild_hall_ashbridge (Adventurers' Guild hall, Ashbridge < Adventurers' Guild hall) → loc.mossback_warrens (Mossback Warrens < Duskreach); d0 09:30 → d0 10:45; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I sign the entry ledger at the post, then take my sword and step through the gap in the palisade into the Warrens.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Sign in and enter the dungeon

**Plan:** [[{"seq":1,"type":"other","what":"signing the entry ledger at the post","quote":"I sign the entry ledger at the post"},{"seq":2,"type":"go","to":{"new":"on"},"quote":"take my sword and step through the gap in the palisade into the Warrens"}]]
**Engine lines to narrator:** 1. DOES — "I sign the entry ledger at the post": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. GOES — on into part 1 of level 1 of Mossback Warrens (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). Respect a stated stop outside. If he crosses, end the walk in this section. Leave the next movement and any answer to Alaric.

**Narrator:** The pen at the post was a stub of goose quill on a string, and the ledger's ruled lines wanted name, Guild rank and date. He gave all three. The entry sat under those five spring names like a sixth beginning.

Then the mouth took him.

Daylight lasted a dozen paces, then bent away behind and the dark had its own temperature — cool, wet, smelling of earth and animal musk and something sour underneath, old smoke maybe, or dung. His boots found the floor by feel: packed dirt, then flat stones set into it, uneven, polished along one edge by small feet. Water dripped somewhere ahead, patient as a clock. He turned once to mark the grey square of the entrance and kept it in the corner of his eye as he went.

The tunnel walked him forward at a stoop — ceiling low, walls close enough that his shoulders brushed them — and the tally marks gave way to other signs. A shallow niche in the wall held three smooth pebbles and a bird skull, arranged with a deliberateness that raised the hair on his neck. Further on, a snare of twisted hair and sinew hung at knee height across a narrower stretch; he stepped over it and it swayed, ticking against stone. Grooves in the floor here ran deep and parallel, dragged by something hauled.

The passage bent left, then opened.

A low chamber, wide as a cottage, ceiling dark above the reach of the grey light at his back. He saw it all in the second it took them to see him: heaps of straw and hide, a firepit of ash and small bones, a row of reed baskets against the far wall — and three shapes rising out of the straw, quick as spilled cats.

Goblins. Wiry, knee-high and lean, skin the grey-green of wet bark. One grabbed a short stone-tipped spear off the floor where it had slept beside it. The second snatched up a wooden cudgel and swung up onto a straw heap, putting itself above his eyeline. The third — the smallest — scrambled behind the firepit, hissed once, and held its ground there with a pair of human-sized shears in its hand, garden shears by the look of them, old and rusted.

Three voices chattered over each other, high and fast, words that weren't words — calls, maybe, or warnings, or the goblin equivalent of an argument about who had t…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.mossback_warrens","to":660}
**World events:** place+ loc.mossback_warrens.l1_s1 (interior, parent loc.mossback_warrens) · moved → loc.mossback_warrens.l1_s1 · place.updated {"id":"loc.mossback_warrens.l1_s1","set":{"visited":{"turn":9,"minute":645}}} · time +15 (travel) · entity+ mon.mossback_warrens_c1_l1_e1_1 wiry, knee-high, grey-green as wet bark; mossback_… · scene.entered {"id":"mon.mossback_warrens_c1_l1_e1_1","band":null} · entity+ mon.mossback_warrens_c1_l1_e1_2 wiry, knee-high, grey-green as wet bark; mossback_… · scene.entered {"id":"mon.mossback_warrens_c1_l1_e1_2","band":null} · entity+ mon.mossback_warrens_c1_l1_e1_3 wiry, knee-high, grey-green as wet bark; mossback_… · scene.entered {"id":"mon.mossback_warrens_c1_l1_e1_3","band":null} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"habitat":"loc.mossback_warrens","life_stage":"adult"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"habitat":"loc.mossback_warrens","life_stage":"adult"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_3","set":{"habitat":"loc.mossback_warrens","life_stage":"adult"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"group":"mossback_warrens_c1_l1_e1"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"group":"mossback_warrens_c1_l1_e1"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_3","set":{"group":"mossback_warrens_c1_l1_e1"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"level":1,"type":"normal","slot":{"dungeon":"loc.mossbac…
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens (Mossback Warrens < Duskreach) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 10:45 → d0 11:00; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["wiry, knee-high, grey-green as wet bark;*[mon.mossback_warrens_c1_l1_e1_1]","wiry, knee-high, grey-green as wet bark;*[mon.mossback_warrens_c1_l1_e1_2]","wiry, knee-high, grey-green as wet bark;*[mon.mossback_warrens_c1_l1_e1_3]"]
**Player's next observation:** Earlier attempt failed because it wasn't a listed HUD key.


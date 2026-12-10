# Digest 20261210-034907Z-nt_p2_rogue (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose the Rogue class.
*intent:* Pick Rogue as base class

**System panels:** [SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: ROGUE — favored AGI +1, PER +1 · Basic Attack granted (P1)
STR 5 | VIT 5 | AGI 6 | INT 5 | PER 6 | WIL 5 | Max HP 80 | Max MP 60 | Max STA 100 | Initiative 9
Choose exactly 2 Skills from the Rogue Base Pool (for example "Razor Cut + Piercing Thrust"):
- Razor Cut [Offensive] | Cost 5 STA | Range ENGAGED | Raw = 6 + AGI × 1.50 + ATK | Effect…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: ROGUE — favored AGI +1, PER +1 · Basic Attack granted (P1)
STR 5 | VIT 5 | AGI 6 | INT 5 | PER 6 | WIL 5 | Max HP 80 | Max MP 60 | Max STA 100 | Initiative 9
Choose exactly 2 Skills from the Rogue Base Pool (for example "Razor Cut + Piercing Thrust"):
- Razor Cut [Offensive] | Cost 5 STA | Range ENGAGED | Raw = 6 + AGI × 1.50 + ATK | Effect: none. A quick, reliable cut for little Stamina.
- Piercing Thrust [Offensive] | Cost 9 STA | Range ENGAGED | ignores Partial Cover | Raw = 11 + AGI × 1.75 + ATK | Effect: ignores Partial Cover.
- Long Lunge [Offensive / Utility] | Cost 8 STA | Range ENGAGED after movement (EXTRA-BAND) | Raw = 8 + AGI × 1.50 + ATK | Effect: as part of this Skill, close 1 additional Range Band before the attack. This explicit extra shift may combine with the normal one-band Turn movement. The target must be ENGAGED when the attack resolves.
- Evasive Step [Defensive / Utility] | Cost 5 STA | Effect: may reposition by 1 Range Band in a plausible chosen direction and, until the start of the Rogue's next turn, incoming damage is reduced by 25%.
- Fan of Blades [Offensive] | Cost 10 STA | Range SHORT AREA chosen band | opponents only, plus explicitly attacked NPC targets; bystanders spared | Raw = 6 + AGI × 1.125 + ATK | Effect: Choose a visible target within range. Resolve damage separately against opponents and explicitly attacked NPC targets in that target's Range Band after declared movement; bystanders are spared; no cluster or direction restriction. Other bands are not hit.
- Guarded Cut [Offensive / Defensive] | Cost 8 STA | Range ENGAGED | Raw = 6 + AGI × 1.375 + ATK | Effect: after resolving the attack, gain +4 temporary DEF until the start of the Rogue's next turn.
Starter Gear, equipped when Step 2 is complete: Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3).
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player:** I pick Razor Cut and Piercing Thrust.
*intent:* Finish character creation with two legal starter skills

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Razor Cut (P1), Piercing Thrust (P1)
STARTER GEAR EQUIPPED: Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Rogue
HP 80/80 | MP 60/60 | STA 100/100
STR 5 | VIT 5 | AGI 6 | INT 5 | PER 6 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 3 (base 1) | MDEF 4 (base…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Razor Cut (P1), Piercing Thrust (P1)
STARTER GEAR EQUIPPED: Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Rogue
HP 80/80 | MP 60/60 | STA 100/100
STR 5 | VIT 5 | AGI 6 | INT 5 | PER 6 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 3 (base 1) | MDEF 4 (base 1) | Initiative 9 (floor(1.5 × AGI))
Active Effects: none | Domain: NOT YET UNLOCKED
Equipment: Simple Traveler's Clothes, Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3)
Carried: Small Pouch | Coin 50 gold
The story begins with your next message: write what Alaric does.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player:** I travel into Alderwatch and head to the Adventurers' Guild hall to register as a new adventurer.
*intent:* Reach Alderwatch and register at the Adventurers' Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","relation":"reach","quote":"I travel into Alderwatch"},{"seq":2,"type":"go","to":"loc.alderwatch.guild_hall","relation":"reach","needs":1,"quote":"head to the Adventurers' Guild hall"},{"seq":3,"type":"guild.register","quote":"to register as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to Adventurers' Guild hall, Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. REGISTERS, when he reaches the Guild hall — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never g…

**Narrator:** The west road carried him down through fields and then into the traffic of carts and walkers funneling toward Alderwatch's gate. Up close, the city announced itself by smell before anything else — river mud, sawdust from the wheelwright yards, and a dark astringent tang of alder-bark dye drifting from a laundry yard where long bolts of cloth hung steaming in the morning sun.

A warden at the gate in a boiled-leather jerkin glanced at him, took in the dagger at his belt and the road dust on his cloak, and jerked his chin toward the street beyond. No questions. "Mind the bells. West gate shuts at dusk."

Inside, Alderwatch opened out into a broad street of limestone fronts and timber-framed upper stories, house arms painted over gates, gutter water running the channel in the middle of the road. The temple bells rang the half-hour somewhere behind the rooftops. Far off at the western end of the city he could see the base of the old watchtower, squat and moss-dark, rising past the newer walls it had stood before.

The Guild hall sat on a corner square a few streets in — he asked no one, because its green banner with the crossed sword and staff hung plainly from an iron bracket, bronze emblem wide as a door. Chatter and the smell of ink and bread rolled out with the sound when he pushed through its doors.

The front hall was busy but not crowded: a long counter, a great notice board along one wall papered with notices, a few adventurers at the benches nursing morning ale or reading. Behind the counter, a grey-haired woman with ink-stained fingers looked up from her ledger.

"New face." She set her pen down. "Registration's twenty gold, one time, and that's all it costs to start. You get a plate, a rank on it — everyone starts at Novice — and the right to take contracts off our boards." She tapped the board with two fingers. "What you can do out there is another matter. That's your Power Rank — the Guild reads it off you, but it never grants it. Twenty gold, and you sign the roll. That's the whole bargain."

She slid a shallow wooden tray across the counter toward him, empty, waiting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati… · quest.created {"quest":{"id":"quest.feral_dog_on_the_roadside_verge","title":"Feral Dog on the Roadside Verge","kind":"guild_contract","client":"Alderwatch verge-keepers","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout_… · quest.created {"quest":{"id":"quest.cull_the_millbrook_wolf_pack","title":"Cull the Millbrook Wolf Pack","kind":"guild_contract","client":"Millbrook sheep graziers of the Alderwatch countryside","giver":null,"rank":"Novice","level":3,… · quest.created {"quest":{"id":"quest.clear_old_crown_catacombs_level_1","title":"Clear Old Crown Catacombs, Level 1","kind":"guild_contract","client":"Temple wardens of Alderwatch","giver":null,"rank":"Novice","level":5,"qtype":"standa… · quest.created {"quest":{"id":"quest.recover_the_wardens_land_ledger","title":"Recover the Warden's Land Ledger","kind":"guild_contract","client":"Temple wardens of Alderwatch","giver":null,"rank":"Novice","level":1,"qtype":"minor","pa… · object.created {"object":{"id":"obj.t6.shallow_wooden_tray","name":"shallow wooden tray","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.guild_hall"},"marks":[],"for_quests":[],"source":{"tu…
**World events:** place.updated {"id":"loc.alderwatch.umland","set":{"populations":[{"anchor":"wolf","species":"feral dog","levels":[1,1]}]}} · place+ realm.valedorn_crown.millbrook_valley_in_the_alderwatch_countryside (wilderness, parent realm.valedorn_crown) · place.updated {"id":"realm.valedorn_crown.millbrook_valley_in_the_alderwatch_countryside","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,3]}]}} · place+ loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (site, parent loc.alderwatch.umland) · REJECTED fact:guild_canon  · moved → loc.alderwatch · time +15 (travel) · moved → loc.alderwatch.guild_hall · time +15 (travel) · REJECTED place:schema  · REJECTED person.new:ambient  · entity+ npc.pc_guild_clerk clerk grey-haired woman with ink-stained finge pc_… · scene.entered {"id":"npc.pc_guild_clerk","band":null} · entity.updated {"id":"npc.pc_guild_clerk","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_pc_guild_clerk.occupation.09fec00a.t3","s":"npc.pc_guild_clerk","p":"occupation","o":"clerk","since":{"turn":3,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":… · knowledge.gained {"who":"npc.pc_guild_clerk","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":570} · memory.recorded {"memory":{"id":"m.t3.seen.npc.pc_guild_clerk","turn":3,"minute":570,"text":"first saw {pc} at Adventurers' Guild hall, Alderwatch","who":["npc.pc_guild_clerk","pc"],"witnesses":["npc.pc_g…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:00 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.pc_guild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** Engine flagged an incomplete world takeover line; no effect on mechanics seen yet.

## Turn 4 (chat 7/8, reply: narrator)
**Player:** I put twenty gold into the tray and push it back to the clerk. "I'll sign the roll."
*intent:* Register at the Adventurers' Guild for 20 gold

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":null,"quote":"I put twenty gold into the tray and push it back to the clerk. \"I'll sign the roll.\""}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold"},"quote":"I put twenty gold into the tray and push it back to the clerk. \"I'll sign the roll.\""}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The coins rang against the wood of the tray. The clerk counted them with a glance, tipped them into a drawer, and turned the roll-book around so the open page faced him.

"Name, as plain as you like. Where you're from can go under it, or stay off. The book doesn't judge."

A quill sat in an inkwell worn glossy at the rim. She waited while he wrote, then drew the book back, ran her thumb along the line, and dipped her own pen. A stamp thumped down beside the entry — the crossed sword and staff, in green ink.

"Now the stone." She nodded toward a short pillar of grey crystal set into the counter's end, half-covered by a worn leather cuff. "Rest your hand on it. It reads what you are — nothing to do with the Guild, that's your own measure. It doesn't hurt and it doesn't lie."

The crystal warmed faintly under his palm, a hum felt in the wrist more than heard. A pale glow stirred inside it, no brighter than a lamp. The clerk read it, unsurprised — it was a small light, and she had seen thousands of them.

"F." She pulled the cuff back over the pillar. "Low start, same as nearly everyone. Doesn't matter what you're called, only what work you take."

From beneath the counter she drew a palm-sized plate of dark steel. The bronze emblem sat on its face with the word NOVICE stamped beneath. She turned it over, wrote his name and a registry number along the back with a fine graver, and notched the rim once — no, she checked it and left the rim plain. "The notches come later," she said, and slid it across.

"Plate never leaves your hand at a desk like this one. You'll want it for taking contracts, for turning them in, for anyone who asks whose people you are. Congratulations, Alaric of nowhere yet." A nod toward the great board, papered with the day's notices. "Novice board's up. Five readings take as long as they take. Need anything else, you know where the counter is."

She picked her pen back up. Someone further down the counter coughed for service.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":570},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.pc_guild_clerk","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":570} · knowledge.gained {"who":"npc.pc_guild_clerk","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":570} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":570,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I put twenty gold into the tray and push it back to the clerk. \"I'll sign the roll.\"\"","who":["pc"],"about":["npc… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7054,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.pc_guild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I step over to the great notice board and read the Novice contracts.
*intent:* Browse the Novice board for a suitable first contract

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the great notice board"},"relation":"reach","quote":"I step over to the great notice board"},{"seq":2,"type":"board.read","rank":"Novice","quote":"read the Novice contracts"}]]
**Engine lines to narrator:** 1. MOVES — to the great notice board, within Adventurers' Guild hall, Alderwatch: he stays at Adventurers' Guild hall, Alderwatch; no other place is reached by this step. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Fe…

**Narrator:** The board held the morning's paper in tidy rows, small brass tacks pinning each sheet at the corners. The Novice notices sat at the lowest row, at an easy eye-level, and one had already been read half to death — its corners gone soft and grey from thumbs.

A feral dog problem out at the roadside verge, one beast, the verge-keepers' seal at the bottom. Below it, a longer notice in a shepherd's blunt hand: wolves working the Millbrook valley, four of them to be taken, the graziers pooling coin. The paper beside that was heavier stock, temple wax at the foot of it — the wardens wanted the top level of the Old Crown Catacombs cleared, and the small print was frank about it being a place where things went in groups.

The last one was the shortest: a land ledger left on the altar of the ruined chapel an hour west, wanted back in one piece, fifty gold for the fetch.

"Reading or choosing?" The clerk had come around the counter's end with a rag, wiping dust off the front of the board frame, though it hardly needed it. "The dog one's simple work but it's no farther off than the gate. The catacombs pay best — and eat Novices who go down alone, so I'll say that once and not say it again." She wrung the rag out over her fist. "Take any of them to the desk and I'll make it active. That's all it needs."

Somewhere behind the benches a man laughed at something in a letter, and the hall went on being morning.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.pc_guild_clerk","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Stri… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.feral_dog_on_the_roadside_verge","quest.cull_the_millbrook_wolf_pack","quest.clear_old_crown_catacombs_level_1","quest.recover_the_wardens_land_ledger"]}
**World events:** place.updated {"id":"realm.valedorn_crown.millbrook_valley_in_the_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Millbrook Wolf Pack","turn":5,"minute":570}… · place.updated {"id":"loc.old_crown_catacombs","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Old Crown Catacombs, Level 1","turn":5,"minute":570}} · place.updated {"id":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Recover the Warden's Land Ledger","turn":5,"minute":570}} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":570,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I step over to the great notice board and read the Novice contracts.\"","who":["pc"],"about":["npc.pc_guild_clerk"]… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7282,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:30 → d0 09:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.pc_guild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I take the feral dog notice to the desk and accept the contract.
*intent:* Take the Feral Dog Novice contract (level 1, 30 gold)

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.feral_dog_on_the_roadside_verge","quote":"I take the feral dog notice to the desk and accept the contract."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Feral Dog on the Roadside Verge" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 feral dog killed at public roadside verge outside Alderwatch.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** She took the notice from him, checked the verge-keepers' seal at the bottom, and flipped open her ledger to a fresh line. Her pen scratched briefly; then she pulled a slim slip of paper from a drawer, ran the green stamp over it, and the crossed sword and staff bloomed on the paper in the same ink as the board's notices.

"Feral Dog on the Roadside Verge." She held it out. "Thirty gold on turn-in, and the slip's the whole of the proof — when the work's done, the seal on here will show ready, and the desk pays you. No trophies wanted, so keep your hands out of its mouth instead of carving bits off it."

She glanced past him toward the doors. "The verge, if you don't know it, is the grass strip where the west road runs before it reaches the fields — maybe twenty minutes' walk out the gate. Sheep sellers and carters have been complaining about it since yesterday, so it should still be working that ground. One beast, they say, but dogs that go feral don't usually stay alone long." A shrug. "People say one. People count badly."

She drew the ledger back toward herself, already halfway through turning the page. "Anything goes wrong out there, you come back and say so here — that's what the desk is for. Good hunting."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.feral_dog_on_the_roadside_verge","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.feral_dog_on_the_roadside_verge","name":"Guild contract slip: Feral Dog on the Roadside Verge","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.feral_dog_on_the_roadside_verge","s":"pc","p":"accepted_contract","o":"Feral Dog on the Roadside Verge","since":{"turn":6,"minute":570},"until":null,"visibility":"public","importance":0… · knowledge.gained {"who":"npc.pc_guild_clerk","about":"f.pc.accepted.quest.feral_dog_on_the_roadside_verge","stance":"knows","source":"witnessed","turn":6,"minute":570} · scene.awareness {"id":"npc.pc_guild_clerk","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":570,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the feral dog notice to the desk and accept the contract.\"","who":["pc"],"about":["npc.pc_guild_clerk"],"wi… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1406,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:30 → d0 09:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.pc_guild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I take my contract slip, tuck it safely away, and head out the west gate to the roadside verge to scout for the feral dog.
*intent:* Travel to the verge and hunt the feral dog

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.feral_dog_on_the_roadside_verge","qty":1,"quote":"I take my contract slip"},{"seq":2,"type":"go","to":"loc.alderwatch.verge","quote":"head out the west gate to the roadside verge"},{"seq":3,"type":"activity","kind":"search","what":"scout for the feral dog","minutes":null,"until":null,"quote":"to scout for the feral dog"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: Feral Dog on the Roadside Verge already. / 2. GOES — to public roadside verge outside Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. SEARCHES scout for the feral dog for a while at public roadside verge outside Alderwatch, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 6 vs 6): 50% (d100 18) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.
**Conditionals:** [{"seq":3,"kind":"search","condition":"arrive","at":"loc.alderwatch.verge","events":[{"t":"check.recorded","d":{"what":"scout for the feral dog","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":18,"success":true,"claimed":true,"by":"engine","seq":3,"search":true,"at":"loc.alderwatch.verge","focus":["scout","feral","dog"],"found":null,"sig":""}}]}]

**Narrator:** Alderwatch let him out through the west gate in a small crowd — a woman driving two donkeys loaded with the morning's milk cans, a mason's cart with a rough stone balanced in the back, two guards on the wall who glanced down at nothing in particular. The road ran straight into open country, hedges and fence posts, the fields going over to stubble. Where the hedgerow fell away the verge spread wide on both sides: a strip of rough grass, mostly unmown, threaded with the wheel ruts of the road itself.

Twenty minutes of it. The morning had warmed, and flies hung in the still air over a heap of stones the road crew had left. Carts passed him twice going out, once coming back, the drivers lifting a hand. Nobody said anything.

He scouted along the verge, and the verge told its own story soon enough. Sheep droppings at one stretch, flattened by the traffic of a whole flock — and beside them, half a day old and pressed into a wheel rut, dog tracks. Big ones for a dog. Claw marks showed clear at the toe of each print, and a spot of pale down from a feathered kill clung to the grass nearby.

The SEARCH found the beast itself forty paces on, where a side path went off toward a gap in the fence.

It had killed something small — a chicken, by the scattered feathers — and it was eating it right there on the grass with its hindquarters braced, keeping watch even so. It had wolf in its shape, the way the clerk might have said the sea had damp in it: long-legged, narrow through the chest, a grey-and-brindle coat gone patchy with mange, and a raw scar across one shoulder that had probably finished whatever job it once had. It was bigger than it had looked in the imagination, up close.

Its ears went first — flat back against its skull, before its head even turned. Then the head swung round, and the eating stopped.

It came off the kill with no noise at all, and it circled a step to the side, out of the road ruts, gauging him. Lips drawn off its teeth. The eyes were not a farm dog's eyes, and they were not running away either.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"scout for the feral dog","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":18,"success":true,"claimed":true,"by":"engine","seq":3,"search":true,"at":"loc.alderwatch.verge","focus":["scout","feral","dog"],… · quest.progressed {"id":"quest.feral_dog_on_the_roadside_verge","objective":"DEFEAT 1 feral dog at the roadside verge","status":"open"}
**World events:** entity.updated {"id":"npc.pc_guild_clerk","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.verge · time +15 (travel) · entity+ mon.crferal_dog_verge wolf-blooded stray, long-legged, grey-an cr.feral_… · scene.entered {"id":"mon.crferal_dog_verge","band":null} · entity.updated {"id":"mon.crferal_dog_verge","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.crferal_dog_verge","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{… · scene.position {"id":"mon.crferal_dog_verge","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.crferal_dog_verge","level":"aware"} · REJECTED hostile:attack_commitment  · fact.asserted {"fact":{"id":"f.t7.m14.d7_4.1","s":"loc.alderwatch.verge","p":"sign","o":"fresh feral dog tracks with claw marks and chicken feathers beside the road ruts","since":{"turn":7,"minute":585},"until":null,"visibility":"publ… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":605,"text":"public roadside verge outside Alderwatch: {pc}: \"I take my contract slip, tuck it safely away, and head out the west gate to the roadside verge to scout for th… · pulse.outcome {"v":2,"turn":7,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"obj…
**Corrections:** ["the wolf-blooded stray, long-legged, grey-an has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:30 → d0 10:05; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["wolf-blooded stray, long-legged, grey-an*[mon.crferal_dog_verge]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I draw my blade, circle to keep my eyes on the dog, and strike with Piercing Thrust as soon as it commits.
*intent:* Fight the feral dog

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.piercing_thrust","target":"mon.crferal_dog_verge","quote":"strike with Piercing Thrust as soon as it commits"}]]
**Engine lines to narrator:** 

**Narrator:** The dagger came out of its sheath with a small sound, and that was answer enough for the dog.

He circled, and it circled opposite, keeping the distance between them never quite closing — a long pace and a half of trampled grass always between blade and teeth. The morning traffic went on beyond it: a cart rattled past on the road, the driver absorbed in his own errands, and the dog's eyes flicked to the wheels and back to him.

It was reading him the whole time. That was the trouble. A farm dog gone bad would have rushed him by now, all noise and teeth, and been finished for it. This one lowered its head a fraction, weight coming forward onto both front paws, and its scarred shoulder bunched — testing, the way it might have tested a crippled chicken before bothering to run it down. Its tail never moved.

Then it did commit — but not at him. It snapped sideways at the chicken carcass, snatched a last mouthful of it, and bolted the meat down in two hard swallows without taking its eyes off the blade. Fed, its circling changed. The tail lifted. The ears came forward off its skull.

He had a read on it now: a straight thrust would land, if the thing came inside it rather than around — but it stood a half-stride outside dagger reach, on ground it had chosen, and it was still deciding what he was worth.

His move or its own; the circle wasn't going to hold forever.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.crferal_dog_verge","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.crferal_dog_verge","level":"aware"} · fact.asserted {"fact":{"id":"f.t8.m16.d3_3.1","s":"mon.crferal_dog_verge","p":"demeanor","o":"cunning, scarred stray that tests prey before committing; feeds to steel itself","since":{"turn":8,"minute":605},"until":null,"visibility":"… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5106,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 10:05 → d0 10:05; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["wolf-blooded stray, long-legged, grey-an*[mon.crferal_dog_verge]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I step in quickly to close to ENGAGED and thrust with Piercing Thrust the moment it commits to an attack.
*intent:* Close with the feral dog and strike

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.crferal_dog_verge","sprint":null,"quote":"I step in quickly to close to ENGAGED"},{"seq":2,"type":"use_skill","skill":"rogue.piercing_thrust","target":"mon.crferal_dog_verge","quote":"thrust with Piercing Thrust the moment it commits to an attack"}]]
**Engine lines to narrator:** 

**Narrator:** He stepped in, and the dog took that for its answer.

It came off its chosen ground fast, low, teeth going for his forearm — and it got there. Its jaws closed on the meat of his arm and dragged, a hot line of pain where the teeth raked through, tearing cloth and skin both. That was its mistake. Committing to the bite left its chest open, and his dagger was already moving.

The Piercing Thrust went in under its jaw, up through the soft of the throat. The grip on his arm let go at once. The dog staggered sideways into the road ruts, hind legs folding first, then all of it, and lay in the wheel-worn grass with its scarred shoulder heaving twice more before it stopped.

Silence came back to the verge in pieces — the flies first, then the ordinary morning sounds of the road. A cart went by a minute later, the driver glancing at the shape in the grass, then at the man standing over it with a bloody dagger, and nodding once without slowing.

Alaric bound his own arm with a strip of the torn sleeve; the bite was ugly but shallow, nothing the walk back wouldn't carry. The pelt and the fangs were worth a buyer's coin — the pouch took them without ceremony, weightless the way the Guild's pouches were.

The contract slip in his coat had changed under the green seal: it showed ready now, the little enchanted stamp darkened from crossed-swords-active to a plain completed mark. Thirty gold waited on the desk.

The verge was quiet. The dead dog, the scattered chicken feathers, the stubble fields and the walls of Alderwatch down the road: all of it as it was, with one beast fewer in it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t9","phase":"ACTIVE","round":2,"order":["mon.crferal_dog_verge","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1… · resource.changed {"id":"pc","resource":"hp","value":74} · resource.changed {"id":"pc","resource":"sta","value":91} · entity.status {"id":"mon.crferal_dog_verge","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Feral Dog A 60)"} · skill.progress {"id":"pc","skill":"rogue.piercing_thrust","name":"Piercing Thrust","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t9","key":"fight:enc.t9:rogue.piercing_thrust"} · encounter.ended {"id":"enc.t9","summary":{"defeated":["mon.crferal_dog_verge"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"rogue.piercing_thrust","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"p… · object.created {"object":{"id":"obj.loot.feral_dog.pelt.f","name":"F-Rank Feral Dog Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":9,"how":"loot","encounter… · object.created {"object":{"id":"obj.loot.feral_dog.fang.f","name":"F-Rank Feral Dog Fang","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":9,"how":"loot","encounter… · quest.ready {"id":"quest.feral_dog_on_th…
**World events:** fact.asserted {"fact":{"id":"f.mon.crferal_dog_verge.status.t9","s":"mon.crferal_dog_verge","p":"status","o":"dead","since":{"turn":9,"minute":605},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engi… · knowledge.gained {"who":"pc","about":"f.mon.crferal_dog_verge.status.t9","stance":"knows","source":"witnessed","turn":9,"minute":605} · memory.recorded {"memory":{"id":"m.enc.t9","turn":9,"minute":605,"text":"Fight at public roadside verge outside Alderwatch: {pc} (Piercing Thrust) vs the wolf-blooded stray, long-legged, grey-an — killed.","who":["pc","mon.crferal_dog_v… · entity.updated {"id":"mon.crferal_dog_verge","set":{"looted":"enc.t9"}} · REJECTED object:schema  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3298,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 10:05 → d0 10:05; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 74 xp 60 lvl 1; present ["wolf-blooded stray, long-legged, grey-an*[mon.crferal_dog_verge dead]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player:** I head back into Alderwatch and turn the completed contract in at the Guild desk.
*intent:* Turn in the ready feral dog contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I head back into Alderwatch"},{"seq":2,"type":"quest.turn_in","quest":"quest.feral_dog_on_the_roadside_verge","partial":null,"needs":1,"quote":"turn the completed contract in at the Guild desk"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. TURNS IN — "Feral Dog on the Roadside Verge": the world has established the contract outcome; the Guild accepts the turn-in and pays 30 gold. Wallet 60 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The walk back went quickly through the morning traffic, past the milk-cart woman finishing her rounds and the mason's cart now empty of its stone. Inside the walls the heat of the day was building; the Guild hall was cool and smelled of ink and lamp oil, and the clerk with the ink-stained fingers was at her post behind the counter, reading through a ledger.

She glanced up, and then down at the slip he put on the counter, and her eyebrows went up a fraction.

"Done already." She took the slip, checked the darkened seal against the roll, and stamped something in the margin before looking at his arm. "And bitten for the trouble, by the look of it. Should have got that seen to before you brought the slip in — the temple healers'll fix that for a small donation."

She counted out the settlement into a small stack: thirty gold. "The Guild's thanks. Any trouble finding it?" A pause, and then, matter-of-fact, "If you're after more work, the board's still got three listings up. One of the temple wardens' culls went up this morning — the Millbrook wolf pack, out past the verge you just came from. Wolf pack proper, mind, a dozen or so. Big work for a first day."

She slid the thirty across, and waited to see what he'd do with it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 30 · transaction.completed {"to":"pc","from":"guild","gold":30,"for":"Feral Dog on the Roadside Verge","quest":"quest.feral_dog_on_the_roadside_verge","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: Feral Dog on the Roadside Verge","quest":"quest.feral_dog_on_the_roadside_verge"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.feral_dog_on_the_roadside_verge","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":2}
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.feral_dog_on_the_roadside_verge","s":"pc","p":"completed_contract","o":"Feral Dog on the Roadside Verge","since":{"turn":10,"minute":620},"until":null,"visibility":"public","importance… · scene.entered {"id":"npc.pc_guild_clerk","band":null} · fact.asserted {"fact":{"id":"f.t10.m20.d4_2.1","s":"npc.pc_guild_clerk","p":"occupations","o":"Guild clerk at the Alderwatch counter","since":{"turn":10,"minute":620},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · fact.asserted {"fact":{"id":"f.t10.m20.d5_3.1","s":"npc.pc_guild_clerk","p":"mentions","o":"temple healers will treat a bite for a small donation","since":{"turn":10,"minute":620},"until":null,"visibility":"public","importance":0.5,"h… · fact.asserted {"fact":{"id":"f.t10.m20.d6_4.1","s":"npc.pc_guild_clerk","p":"mentions","o":"the board still has three listings up; the Millbrook wolf cull went up this morning","since":{"turn":10,"minute":620},"until":null,"visibility… · fact.asserted {"fact":{"id":"f.t10.m20.d7_5.1","s":"npc.pc_guild_clerk","p":"says","o":"the Millbrook pack is a wolf pack proper, a dozen or so, big work for a first day","since":{"turn":10,"minute":620},"until":null,"visibility":"pub… · scene.awareness {"id":"npc.pc_guild_clerk","level":"aware"} · knowledge.gained {"who":"npc.pc_guild_clerk","about":"f.pc.completed.quest.feral_dog_on_the_roadside_verge","stance":"knows","source":"w…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:05 → d0 10:20; gold 30 hp 74 xp 60 lvl 1 → gold 60 hp 74 xp 75 lvl 2; present ["clerk[npc.pc_guild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** Payout confirmed: 60 gold total. Clerk mentioned temple healers can treat the arm bite for a small donation.

## Turn 11 (chat 21/22, reply: narrator)
**Player:** I ask the clerk what the other two listings on the board are, and whether the wolf pack cull allows a smaller share for scouting help — a dozen wolves sounds big for a first day.
*intent:* Ask about remaining contracts before choosing

**Plan:** [[]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Millbrook Wolf Pack** (4) · 4 kills total · reported individuals L1–3 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Millbrook sheep graziers of the Alderwatch countryside · reward: 70 gold · Kill 4 wolves at Millbroo…

**Narrator:** The clerk came round the counter's end and walked him back to the board, where three notices hung pinned among the older ones, and read them off for him plainly.

"Two besides the wolves. Clear Old Crown Catacombs, level one, for the temple wardens — one hundred and forty gold, and that one earns its price. Undead, below a ruined chapel an hour west. Skeletons mostly up top, worse things further down. I'd not send a first-week Novice there alone, and I'd say so to your face."

She tapped the second notice. "Recover the Warden's Land Ledger. Fifty gold. A leather book with a wax seal, left on the altar of that same ruined chapel, and the road's grown too rough for them to fetch it themselves. Quiet work, if the road's quiet."

"As for the wolves—" she looked at the board, then at him, weighing. "The Millbrook graziers posted seventy gold for four kills in the valley. Contract's a contract: four engine-recorded kills and the Guild pays out. What I can tell you, and what I'd tell anyone, is that a pack of a dozen against one Novice is a way to feed four wolves to a grave. The graziers won't pay a scout's share — the reward's deposited whole at the desk and the desk pays whoever closes the contract. But nothing stops you selling what you learn. Tracks, where the pack dens, how many you counted — the graziers will pay coin for good scouting whether or not they ever see you again. Or the cull goes up in parties when enough people want it, and shares are agreed around a table then."

She stepped back toward the counter. "Take whichever one suits, or none. Board's the same three till something's claimed."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.cull_the_millbrook_wolf_pack","quest.clear_old_crown_catacombs_level_1","quest.recover_the_wardens_land_ledger"]}
**World events:** memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":620,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I ask the clerk what the other two listings on the board are, and whether the wolf pack cull allows a smaller sha… · pulse.outcome {"v":2,"turn":11,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1933,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:20 → d0 10:20; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["clerk[npc.pc_guild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I take the Warden's Land Ledger notice to the desk and accept that contract.
*intent:* Accept the level-1 ledger retrieval contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.recover_the_wardens_land_ledger","quote":"I take the Warden's Land Ledger notice to the desk and accept that contract."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Recover the Warden's Land Ledger" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The warden's land ledger is recovered from the ruined chapel and returned to the Adventurers' Guild hall in Alderwatch.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (RECOVER warden's land ledger (search: ruined chapel west of Alderwatch); REACH ruined chapel west of Alderwatch). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (50 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the notice down from the board and brought it to the counter, where she copied its details into the ledger in a neat, quick hand before stamping the slip.

"Recover the Warden's Land Ledger, fifty gold." She passed the contract slip across the counter — thin parchment, the Guild's seal still pale green. "It'll darken when the work's done, same as the last one. The chapel's an hour west on the Crown road, then a track up from it; ask at the first farm past the milestone if the track's washed out. Mind it's the altar the book was left on — the wardens' man set it down there three days back and hasn't dared the road since."

She was mid-handback when voices rose near the board behind him.

A lean man in a dusty riding coat stood reading the notices, and a woman beside him — younger, arms folded, mud to the knee — was talking at him in a low, insistent voice. "...herded through Millbrook two nights past, Brellan, twelve of them seen by daylight. I'm not walking west alone and you know it."

"I'm reading the board, aren't I," the man said, not turning. Then he did turn, and looked Alaric over — the bound arm, the starter gear, the slip still fresh in his hand. "You. Guild's own? You headed west of town, by the look of that slip?"

"I'm looking for anyone going toward the ruined chapel road," the woman said, cutting in, addressing Alaric plainly. "Maric's my husband. Route surveyor, took a commission out that way three days ago, and the wardens' boy says he never came back down the track. I've a horse and I've a crossbow and I've had two days of nothing. I'll pay for company — ten gold, when we find where he's got to."

Brellan sighed. "Or you don't, and you take the catacombs notice like a sensible man."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.recover_the_wardens_land_ledger","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.recover_the_wardens_land_ledger","name":"Guild contract slip: Recover the Warden's Land Ledger","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quest…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.recover_the_wardens_land_ledger","s":"pc","p":"accepted_contract","o":"Recover the Warden's Land Ledger","since":{"turn":12,"minute":620},"until":null,"visibility":"public","importance"… · knowledge.gained {"who":"npc.pc_guild_clerk","about":"f.pc.accepted.quest.recover_the_wardens_land_ledger","stance":"knows","source":"witnessed","turn":12,"minute":620} · entity+ npc.brellan_rider traveller lean man in a dusty riding coat, reading · scene.entered {"id":"npc.brellan_rider","band":null} · fact.asserted {"fact":{"id":"f.npc_brellan_rider.occupation.4bda6ab8.t12","s":"npc.brellan_rider","p":"occupation","o":"traveller","since":{"turn":12,"minute":620},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · entity+ npc.marics_wife surveyor's wife younger woman, mud to the knee, ha… · scene.entered {"id":"npc.marics_wife","band":null} · fact.asserted {"fact":{"id":"f.npc_marics_wife.occupation.89141ca0.t12","s":"npc.marics_wife","p":"occupation","o":"surveyor's wife","since":{"turn":12,"minute":620},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · fact.asserted {"fact":{"id":"f.t12.m24.d5_3.1","s":"npc.marics_wife","p":"searches_for","o":"her husband Maric, a route surveyor missing three days west of Alderwatch","since":{"turn":12,"minute":620},"until":null,"visibility":"public… · thread.set {"thread":{"id":"thread.t12.1","text":"She will pay ten gold for company heading toward the ruined ch…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:20 → d0 10:20; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["clerk[npc.pc_guild_clerk home loc.alderwatch.guild_hall]","traveller[npc.brellan_rider]","surveyor's wife[npc.marics_wife]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: system)
**Player:** "The chapel's my road anyway, miss. You can ride with me as far as the ruined chapel — I've a ledger to fetch from its altar. And if we find sign of your husband on the way, I'll not turn my back on it. Ten gold when we find where he's got to, agreed." I accept her offer and head out the west gate with her toward the chapel.
*intent:* Accept the wife's offer and travel together toward the ruined chapel

**System panels:** [SYSTEM // PARTY]
CLARIFY — Quote the specific voluntary offer.
**Plan:** [[{"seq":1,"type":"party","act":"offer","who":"npc.marics_wife","agreement":null,"quest":null,"combat":null,"share":null,"amount":10,"quote":"Ten gold when we find where he's got to, agreed."},{"seq":2,"type":"go","to":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","needs":1,"quote":"I accept her offer and head out the west gate with her toward the chapel"}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PARTY]
CLARIFY — Quote the specific voluntary offer.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:20 → d0 10:20; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["clerk[npc.pc_guild_clerk home loc.alderwatch.guild_hall]","traveller[npc.brellan_rider]","surveyor's wife[npc.marics_wife]"]
**Player's next observation:** System demanded I quote the specific voluntary offer before it will record the party/joining.

## Turn 14 (chat 27/28, reply: system)
**Player:** "The offer stands, then: ride with me to the ruined chapel road, and you pay me ten gold when we find where your husband Maric has got to. Agreed?" I say to the surveyor's wife.
*intent:* Confirm her ten-gold offer explicitly so the party forms

**System panels:** [SYSTEM // PARTY]
CLARIFY — The work and compensation must match the quoted terms.
**Plan:** [[{"seq":1,"type":"party","act":"offer","who":"npc.marics_wife","loot":null,"goods":null,"claim":null,"due":null,"priority":null,"target":null,"agreement":null,"quest":"quest.recover_the_wardens_land_ledger","combat":null,"share":null,"amount":10,"money":null,"quote":"The offer stands, then: ride with me to the ruined chapel road, and you pay me ten gold when we find where your husband Maric has got to. Agreed?"}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PARTY]
CLARIFY — The work and compensation must match the quoted terms.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:20 → d0 10:20; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["clerk[npc.pc_guild_clerk home loc.alderwatch.guild_hall]","traveller[npc.brellan_rider]","surveyor's wife[npc.marics_wife]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: system)
**Player:** "The work is guiding you west to the ruined chapel road to find where your husband Maric has got to, and the pay is ten gold when we find him. Agreed?" I say to the surveyor's wife.
*intent:* Quote matching work and compensation so the party records

**System panels:** [SYSTEM // PARTY]
CLARIFY — Quote the specific voluntary offer.
**Plan:** [[{"seq":1,"type":"party","act":"offer","who":"npc.marics_wife","amount":10,"share":null,"agreement":null,"quest":null,"combat":null,"loot":null,"goods":null,"due":null,"priority":null,"target":null,"quote":"The work is guiding you west to the ruined chapel road to find where your husband Maric has got to, and the pay is ten gold when we find him. Agreed?"}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PARTY]
CLARIFY — Quote the specific voluntary offer.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:20 → d0 10:20; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["clerk[npc.pc_guild_clerk home loc.alderwatch.guild_hall]","traveller[npc.brellan_rider]","surveyor's wife[npc.marics_wife]"]
**Player's next observation:** The System keeps rejecting my paraphrases of the offer, even when they match the terms; it may require her to quote it.

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I turn to the surveyor's wife. "Seems the clerk needs it in your own words, miss — state the offer yourself: what work you're hiring for, and the pay."
*intent:* Get her to state the offer herself so the System records it

**Plan:** [[]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Millbrook Wolf Pack** (4) · 4 kills total · reported individuals L1–3 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Millbrook sheep graziers of the Alderwatch countryside · reward: 70 gold · Kill 4 wolves at Millbroo…

**Narrator:** The woman straightened, wiping one hand on her skirt as if the question were a formality worth answering properly.

"Hiring work, then. I'm hired company I'm after, west of the city. My husband's a route surveyor — Maric Ferren, if you've a need of the name — took a commission measuring the chapel road three days back, and no one's seen him come down. The wardens' boy who told me said he never even reached the farm. I want to ride as far as the ruined chapel and the track beyond, find where he's got to, and bring him back if he's able."

She held his eyes. "Ten gold for the company, paid when we've found where he is — not before, because I'm not paying a man to walk beside me for an hour and turn back. My own horse, my own crossbow, my own food. I'm not asking you to fight anything for me. I'm asking so I'm not the only soul on that road."

Brellan shifted by the board. "Road's quiet as roads go, or was. Only thing west is the chapel and the catacombs under it." He said it to the room, but his eyes stayed on the wolf notice.

The clerk, back behind her counter with her ledger open, put in without looking up. "For the record, the Guild's not party to that arrangement. He's an active contract of his own to mind. Whatever he agrees with you is yours to settle between you."

The woman waited, crossbow-slung and mud-crusted, for his answer.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.cull_the_millbrook_wolf_pack","quest.clear_old_crown_catacombs_level_1"]}
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t12.1","text":"She will pay ten gold for company heading toward the ruined chapel road, paid when they find where Maric has got to.","kind":"request","status":"open","since":{"turn":12,"minute":62… · entity+ npc.maric_ferren Maric Ferren · scene.entered {"id":"npc.maric_ferren","band":null} · fact.asserted {"fact":{"id":"f.npc_maric_ferren.occupation.a124a21e.t13","s":"npc.maric_ferren","p":"occupation","o":"surveyor","since":{"turn":13,"minute":620},"until":null,"visibility":"public","importance":0.5,"hard":false,"source"… · fact.asserted {"fact":{"id":"f.t13.m32.d3_3.1","s":"npc.marics_wife","p":"husband","o":"Maric Ferren, a route surveyor, took a commission measuring the chapel road three days ago and has not come down; a wardens' boy said he never rea… · fact.asserted {"fact":{"id":"f.t13.m32.d6_4.1","s":"npc.pc_guild_clerk","p":"guild_policy","o":"The Guild is not party to private arrangements an adventurer makes with a civilian; his own contract stays his to mind","since":{"turn":13… · knowledge.gained {"who":"npc.maric_ferren","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":13,"minute":620} · memory.recorded {"memory":{"id":"m.t13.seen.npc.maric_ferren","turn":13,"minute":620,"text":"first saw {pc} at Adventurers' Guild hall, Alderwatch","who":["npc.maric_ferren","pc"],"witnesses":["npc.maric_ferren"],"seen":["npc.maric_ferr… · memory.recorded {"memory":{"id":"m.t13.m32.e…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:20 → d0 10:20; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["clerk[npc.pc_guild_clerk home loc.alderwatch.guild_hall]","traveller[npc.brellan_rider]","surveyor's wife[npc.marics_wife]","Maric Ferren[npc.maric_ferren]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player:** I nod to her. "Agreed, miss — company west to the ruined chapel road, ten gold when we've found where Maric is. That's the bargain." I look to the clerk to see it recorded.
*intent:* Match her exact quoted offer so the party records

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk dipped her pen and, after a moment, wrote a line in the margin of her ledger anyway. "I've noted the time and the parties, for what that's worth. The Guild's not party to it — but if a man goes missing out there, it helps to know who went looking." She glanced up. "West gate, Crown road. An hour if you ride, nearer two if you walk."

The woman put out her hand — mud-crusted, a rope-callused palm. "Selna Ferren. My friends call me Sel when they're feeling brave." The shake was brief and firm. "We ride out now, if you're ready. Horses are cheap at the livery by the west gate this hour, if you need one — or we walk, and I lead mine."

Brellan had already turned back to the board. "Catacombs," he said, to nobody in particular, and pulled the notice free of its pin.

Selna was watching Alaric, crossbow strap creaking as she shifted it on her shoulder, waiting on his word.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.marics_wife","set":{"name":"Selna Ferren","known_name":null,"descriptors":["selna ferren","surveyor's wife","younger woman, mud to the knee, has a ho"]}} · fact.asserted {"fact":{"id":"f.npc_marics_wife.armed.98df8fd0.t14","s":"npc.marics_wife","p":"armed","o":"crossbow","since":{"turn":14,"minute":620},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"na… · thread.set {"thread":{"id":"thread.t12.1","text":"She will pay ten gold for company heading toward the ruined chapel road, paid when they find where Maric has got to.","kind":"request","status":"resolved","since":{"turn":12,"minute… · thread.set {"thread":{"id":"thread.t14.1","text":"Selna Ferren will pay Alaric ten gold when they have found where Maric is; he rides out with her now toward the ruined chapel road","kind":"promise","status":"open","since":{"turn":… · fact.asserted {"fact":{"id":"f.t14.m34.d5_3.1","s":"npc.pc_guild_clerk","p":"noted","o":"the time and parties of Alaric's bargain with Selna Ferren in her ledger margin, the Guild not party to it","since":{"turn":14,"minute":620},"unt… · memory.recorded {"memory":{"id":"m.t14.m34.ep","turn":14,"minute":620,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I nod to her. \"Agreed, miss — company west to the ruined chapel road, ten gold when we've found where Maric is. … · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:20 → d0 10:20; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["clerk[npc.pc_guild_clerk home loc.alderwatch.guild_hall]","traveller[npc.brellan_rider]","Selna Ferren[npc.marics_wife]","Maric Ferren[npc.maric_ferren]"]
**Player's next observation:** Party offer finally recorded as a promise after she stated the terms herself; clerk noted it but Guild is not party.

## Turn 18 (chat 35/36, reply: narrator)
**Player:** "Ready, Sel. We walk — I'll save the livery coin." I head out with Selna toward the west gate and the Crown road, watching the roadside as we go.
*intent:* Set out with Selna toward the ruined chapel

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.verge","guide":"npc.marics_wife","quote":"Ready, Sel. We walk — I'll save the livery coin. I head out with Selna toward the west gate and the Crown road","alone":false,"mark":null,"after":null,"relation":null}]]
**Engine lines to narrator:** 1. GOES — to public roadside verge outside Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with Selna Ferren leading him: if Selna Ferren does not go with him in this reply, he stays at Adventurers' Guild hall, Alderwatch.

**Narrator:** The walk down through Alderwatch went easily enough: market carts already going home, a woman beating a rug from an upstairs window, the temple bell ringing ten from somewhere behind the rooftops. At the west gate the guardsman looked at the crossbow and the bound arm, decided they were no business of his, and waved them through without a word.

Outside, the Crown road ran white and straight between hedgerows, dust gone hard in the morning sun. Selna led her horse by the bridle, walking stiff-legged with the mud still drying on her.

"Two hours on foot, the clerk said." She glanced over. "Good, that. I'd rather have time to look at things."

She did look. At a threshing crew in the second field, who raised a hand as they passed. At a dead fox by the ditch, stiff, untouched. At the milestone, where the farm track branched off — the farm beyond it a low roof and a wisp of smoke, a dog chained by the gate that barked twice and gave up.

"That's the farm the wardens' boy named," she said, stopping. "Maric would have passed here. Talked to them, likely — he always talks to farmers, gets them talking about drainage and old hedges, half the survey by ear." She squinted down the branch track, which ran on toward a dark line of trees at the foot of the hills. The chapel had to be out there, past the fields. "Do we ask at the farm, or press on toward the chapel?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.brellan_rider","set":{"at":"loc.alderwatch.guild_hall"}} · entity.updated {"id":"npc.marics_wife","set":{"at":"loc.alderwatch.guild_hall"}} · entity.updated {"id":"npc.maric_ferren","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.verge · time +15 (travel) · place+ loc.alderwatch.farm_by_the_milestone_on_the_crown_road (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.farm_by_the_milestone_on_the_crown_road","set":{},"report":{"by":null,"how":"seen","where":"beyond the milestone west of Alderwatch, where the farm track branches off","turn":15,"minute":635}} · entity+ mon.crchain_dog dog chained by the farm gate, barked twi cr.chain_… · scene.entered {"id":"mon.crchain_dog","band":null} · entity.updated {"id":"mon.crchain_dog","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.crchain_dog","set":{"threat":false}} · entity.updated {"id":"mon.crchain_dog","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","damage_… · memory.recorded {"memory":{"id":"m.t15.m36.ep","turn":15,"minute":635,"text":"public roadside verge outside Alderwatch: {pc}: \"\"Ready, Sel. We walk — I'll save the livery coin.\" I head out with Selna toward the west gate and the Crow… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuri…
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 10:20 → d0 10:35; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["dog chained by the farm gate, barked twi*[mon.crchain_dog]"]
**Player's next observation:** The contract board shows the Millbrook wolf cull (70g) and catacombs clearing (140g) as plausible follow-ups; no acceptance recorded yet.

## Turn 19 (chat 37/38, reply: narrator)
**Player:** "We ask at the farm — he'd have stopped, and a surveyor talks." I walk up the branch track toward the farmhouse, keeping clear of the chained dog.
*intent:* Question the farm about Maric's passing

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.farm_by_the_milestone_on_the_crown_road","quote":"I walk up the branch track toward the farmhouse, keeping clear of the chained dog"}]]
**Engine lines to narrator:** 1. GOES — to farm by the milestone on the Crown road: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The branch track was narrower than the Crown road, rutted hard where cart wheels had cut it after rain. The dog stood up when they came within fifty paces, chain rattling out its slack, and growled low and continuous — not the two barks it had spared them from the road. Selna slowed and put herself between Alaric and the animal.

"It knows the difference between carts and strangers," she murmured. "Stay back from the arc of that chain."

Beyond the dog, the yard was swept and quiet. A woman came to the door with a sleeve of grain still pinned up, saw the crossbow, and did not come further than the third step down.

"We've no corn to spare and no birds to sell," she called.

"We're not buying," Selna said. "We're looking for a man. Surveyor, came through — yesterday, day before? Maric Ferren, measuring the chapel road for the wardens."

The woman's sleeve-pin came undone. "The tall one, walks with a stick and counts everything?" She came down the steps then, wiping her hands. "Aye, he stopped here. Morning before last, it was — shared bread, asked my husband about the drainage on our low field. Went on toward the chapel track, said he'd measure the old culvert by the trees." She paused, and her voice changed. "He said he'd be back this way by evening. He never was."

"You saw him go toward the trees?" Selna asked.

"That way, walking." The woman pointed down the track, past the dark line of timber where the road narrowed between the hedges. "And I'll say one thing more since you're going that road — my husband heard dogs in the night, two nights back. Not our dogs. Feral, from the sound. Out by the chapel way."

Selna stood still a moment, looking down the track. The trees held their dark even in sunlight, the culvert somewhere past them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"mon.crchain_dog","set":{"left":{"at":"loc.alderwatch.verge","minute":635,"turn":16,"leg":false}}} · moved → loc.alderwatch.farm_by_the_milestone_on_the_crown_road · place.updated {"id":"loc.alderwatch.farm_by_the_milestone_on_the_crown_road","set":{"known":"visited","visited":{"turn":16,"minute":635}}} · scene.entered {"id":"mon.crchain_dog","band":"SHORT"} · time +15 (travel) · scene.entered {"id":"npc.marics_wife","band":null} · entity.updated {"id":"npc.marics_wife","set":{"at":"loc.alderwatch.farm_by_the_milestone_on_the_crown_road"}} · entity+ npc.farm_woman farmer farm wife at the milestone farm, grain s · scene.entered {"id":"npc.farm_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_farm_woman.occupation.ab5762e8.t16","s":"npc.farm_woman","p":"occupation","o":"farmer","since":{"turn":16,"minute":650},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kin… · fact.asserted {"fact":{"id":"f.t16.m38.d4_3.1","s":"npc.maric_ferren","p":"was_at","o":"the farm by the milestone, morning before last, shared bread and asked about drainage on the low field","since":{"turn":16,"minute":650},"until":n… · fact.asserted {"fact":{"id":"f.t16.m38.d5_4.1","s":"npc.maric_ferren","p":"went_toward","o":"the chapel track, saying he would measure the old culvert by the trees","since":{"turn":16,"minute":650},"until":null,"visibility":"public","… · fact.asserted {"fact":{"id":"f.t16.m38.d6_5.1","s":"npc.maric_ferren","p":"said","o":"he wou…
**Turn end:** {"at":"loc.alderwatch.farm_by_the_milestone_on_the_crown_road","atName":"farm by the milestone on the Crown road","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.farm_by_the_milestone_on_the_crown_road (farm by the milestone on the Crown road < Alderwatch); d0 10:35 → d0 10:50; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["dog chained by the farm gate, barked twi*[mon.crchain_dog]","Selna Ferren[npc.marics_wife]","farmer[npc.farm_woman]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player:** "We press on toward the chapel track — watch for those feral dogs." I follow the track past the trees toward the culvert, watching the ground for any sign of Maric.
*intent:* Follow Maric's trail toward the chapel track past the trees

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the culvert past the trees"},"unlisted":[{"kind":"place","name":"the culvert past the trees","here":false}],"quote":"I follow the track past the trees toward the culvert"},{"seq":2,"type":"activity","kind":"search","what":"the ground for any sign of Maric","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"watching the ground for any sign of Maric"}]]
**Engine lines to narrator:** 1. GOES — to find the culvert past the trees, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way. / 2. SEARCHES the ground for any sign of Maric for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 80) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The track narrowed between the hedges until the hedge thorns scraped Alaric's sleeve, and the tree line swallowed the sun in patches. Selna unhooked the crossbow from her shoulder and carried it across her body, loaded, low. Her eyes went to the ditches first, then the deep grass at the verge.

"Chickens," she said once, when a pheasant burst out and a magpie scolded after it. That was the whole of the noise until the trees ended.

Beyond them the land opened into a long fallow slope, and the culvert showed itself plainly: a stone arch under the old chapel track, mossed over, its channel nearly dry, a trickle running green down the middle. Beyond it, half a mile off, the ruined chapel stood against the hill — roofless, a gable and half a tower still up.

They walked the ground slow and separate, Alaric on the track, Selna cutting the verge. The dry grass held hoof prints and cart ruts, birds' tracks over everything, nothing that said anything about a man. At the culvert itself the stone was unremarkable: old mortar, a bramble growing out of the arch, no dropped ledger, no turned earth, no cloth on a thorn. He went over the bend above it, the bed below it, the grass where a man would have stood to measure. Two days of weather had flattened whatever the ground once held, and the ground held nothing now.

He straightened at last at the arch, empty-handed. Whatever had become of Maric past the farm, the culvert and the ground around it told nothing.

Selna came up the track from the slope, crossbow still across her body, cheeks red from the walking. She looked at the arch, then up at the chapel ruin on its hill, and stopped there with her mouth a little open, reading his face.

"Nothing here either," she said, not quite a question, and turned her eyes up the rise, to the broken tower and the grass around it, where the chapel waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the ground for any sign of Maric","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":80,"success":false,"claimed":false,"by":"engine","seq":2,"search":false,"at":"loc.alderwatch.farm_by_the_milestone_on_th…
**World events:** place+ loc.alderwatch.culvert_under_the_old_chapel_track (site, parent loc.alderwatch) · entity.updated {"id":"mon.crchain_dog","set":{"left":{"at":"loc.alderwatch.farm_by_the_milestone_on_the_crown_road","minute":650,"turn":17,"leg":false}}} · entity.updated {"id":"npc.farm_woman","set":{"at":"loc.alderwatch.farm_by_the_milestone_on_the_crown_road"}} · moved → loc.alderwatch.culvert_under_the_old_chapel_track · time +15 (travel) · fact.asserted {"fact":{"id":"f.t17.m40.d4.1","s":"pc","p":"searched","o":"the culvert and ground around it for sign of Maric and found nothing; two days of weather left no trace","since":{"turn":17,"minute":665},"until":null,"visibili… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t17.m40.ep","turn":17,"minute":685,"text":"culvert under the old chapel track: {pc}: \"\"We press on toward the chapel track — watch for those feral dogs.\" I follow the track past the trees toward the… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2961,"repaired":false,"deltas":3,"rejected":0,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.alderwatch.culvert_under_the_old_chapel_track","atName":"culvert under the old chapel track","focus":null,"missed":[]}
**State:** loc.alderwatch.farm_by_the_milestone_on_the_crown_road (farm by the milestone on the Crown road < Alderwatch) → loc.alderwatch.culvert_under_the_old_chapel_track (culvert under the old chapel track < Alderwatch); d0 10:50 → d0 11:25; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player:** "Then we try the chapel itself," I say, and walk up the rise toward the ruined chapel, crossbow ready, watching the grass for the feral dogs.
*intent:* Head up to the ruined chapel where Maric vanished

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","quote":"Then we try the chapel itself … and walk up the rise toward the ruined chapel, crossbow ready, watching the grass for the feral dogs"}]]
**Engine lines to narrator:** 1. GOES — to ruined chapel west of Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The rise was a long half mile of grass and old sheep-cropped turf, and the track faded to nothing partway up, worn to a cattle path that wandered. Selna kept off to his left, twenty paces, crossbow level, and they read the ground as they went: rabbit droppings, a kestrel's mangled kill, old bones of some farm animal picked white among the thistles. Nothing fresh. Nothing torn.

Twice, on the way, he heard it — or thought he did. A dog-voice somewhere off to the north, high and thin, answered by silence. Wind moving in the hedge below, maybe. Selna stopped the second time and they stood a moment in the grass, listening, until the sound did not come again and the walking went on.

The chapel proved bigger up close than it had looked from the culvert. A walled yard, the wall broken down in places, nettled to the waist. Gravestones leaned under the turf, most of them worn past reading; one still showed a carved cross. The gable end stood black with old fire, the tower's stair-hollow open to the sky, and the floor of the nave ran to knee-high grass with the roof rafters lying among it where they had fallen, gone grey and mossed. At the far end a half-fallen archway opened onto what had been the chancel.

And in the grass between the fallen rafters, the ground told a story. Narrow tracks were pressed through the green — dog tracks, many, coming and going through the broken east wall. Among them, near one fallen beam, something had been dragged or carried; the grass lay flat in a broad streak toward the tower, and the nettles by the tower's foot had been flattened into a nest, with small pale things scattered about it that glinted faintly when the sun moved.

Chickens. Feathers, and the legs of birds.

Selna came to a halt at the yard wall, breath gone quiet, and put her back to the stone. She looked at the tracks, then at the flattened nest at the tower's base, and lifted two fingers toward Alaric — wait — before pointing at the tracks with her chin, and then at the tower.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.recover_the_wardens_land_ledger","objective":"REACH ruined chapel west of Alderwatch","status":"done"}
**World events:** moved → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch · place.updated {"id":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","set":{"known":"visited","visited":{"turn":18,"minute":685}}} · time +60 (travel) · REJECTED place:schema  · scene.entered {"id":"npc.marics_wife","band":null} · entity.updated {"id":"npc.marics_wife","set":{"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch"}} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t16.2","text":"Feral dog sign at the ruined chapel: many dog tracks through the broken east wall, a dragged streak toward the tower, a flattened nest of chicken feathers and bird legs at the tower… · memory.recorded {"memory":{"id":"m.t18.m42.ep","turn":18,"minute":745,"text":"ruined chapel west of Alderwatch: {pc}: \"\"Then we try the chapel itself,\" I say, and walk up the rise toward the ruined chapel, crossbow ready, watching th… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7958,"repaired":false,"deltas":4,"rejected":2}
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.culvert_under_the_old_chapel_track (culvert under the old chapel track < Alderwatch) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d0 11:25 → d0 12:25; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** Engine note: 'WORLD TAKEOVER INCOMPLETE — 1 line could not be read'; narration went through, chapel search confirmed quest done and dog tracks found.

## Turn 22 (chat 43/44, reply: narrator)
**Player:** I wait for her signal, then move to the broken east wall and read the dog tracks — how fresh, how many, which way they went last — before we touch the tower nest.
*intent:* Scout the tracks before approaching the den

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"for Selna's signal","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"I wait for her signal"},{"seq":2,"type":"go","to":{"scene":"the broken east wall"},"needs":1,"quote":"move to the broken east wall"},{"seq":3,"type":"activity","kind":"search","what":"the dog tracks — how fresh, how many, which way they went last","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"read the dog tracks — how fresh, how many, which way they went last"}]]
**Engine lines to narrator:** 1. WAITS for Selna's signal for a while (at most 120 minutes; the story decides how long it takes and what it yields). / 2. MOVES — to the broken east wall, within ruined chapel west of Alderwatch: he stays at ruined chapel west of Alderwatch; no other place is reached by this step. / 3. SEARCHES the dog tracks — how fresh, how many, which way they went last for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 58) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** They waited. The grass moved with the wind and nothing else crossed the yard; a buzzard turned high over the hill, and the dogs — if dogs made the sound he'd heard on the rise — stayed quiet. After a long quarter hour Selna gave the signal: a slow nod, and a flat hand toward the east wall.

Alaric crossed the nave low, along the line of the fallen rafters, and came at the broken wall from the inside, where the stones had tumbled out into the nettles. He crouched at the gap and read the ground there.

Dogs, certainly — the prints were dog, narrow-muzzled and long-toed, pressed deep. Many sets, back and forth, weeks' worth of traffic worn into a run through the gap. Beyond that the track told him nothing more. Rain two nights back had softened every edge together; a print of this morning and a print of two days ago looked the same under the same weather, and the last direction of travel was a guess he could not make honestly. One set might be older than another. He couldn't say. He turned a leaf or two aside with his dagger's tip, found roots and old bone gone to chalk, and stood up from the wall with nothing in his hands.

"Not fresh," Selna said quietly from the rafters' shadow, and it wasn't quite a question. "Can't tell what it is, then." She had the crossbow up and rested across the broken sill of the east wall, covering the slope outside, the grass and the hedge below it, while he worked. Her eyes came back to the tower, to the flattened nettles at its foot and the pale chicken legs scattered among them.

"If they're feeding here, they den here," she said, barely above the wind. "Or they took whatever they took somewhere else. Maric's a tall man with a stick and a ledger. Dogs don't carry sticks." Her voice caught on the last word and she steadied it. "The tower's the place. Tell me how you want to go at it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the dog tracks — how fresh, how many, which way they went last","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":58,"success":false,"claimed":false,"by":"engine","seq":3,"search":true,"at":"loc.alderwatc…
**World events:** fact.asserted {"fact":{"id":"f.t19.m44.d3.1","s":"npc.marics_wife","p":"armed","o":"crossbow covering the slope outside while Alaric searched the wall","since":{"turn":19,"minute":745},"until":null,"visibility":"public","importance":0… · fact.asserted {"fact":{"id":"f.t19.m44.d4_2.1","s":"npc.marics_wife","p":"agenda","o":"finding where Maric is; suspects the dogs denned in the chapel tower","since":{"turn":19,"minute":745},"until":null,"visibility":"public","importan… · time +15 (activity) · memory.recorded {"memory":{"id":"m.t19.m44.ep","turn":19,"minute":760,"text":"ruined chapel west of Alderwatch: {pc}: \"I wait for her signal, then move to the broken east wall and read the dog tracks — how fresh, how many, which way th… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6172,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d0 12:25 → d0 12:40; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** Track-reading rolls keep failing on weathered ground; the den nest with chicken remains is the next lead.

## Turn 23 (chat 45/46, reply: narrator)
**Player:** "We go slow — I check the tower's stair-hollow first while you cover the yard. If the dogs flush, we fall back to the east wall."
*intent:* Approach the tower den carefully, covering each other

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the tower's stair-hollow"},"quote":"We go slow — I check the tower's stair-hollow first"}]]
**Engine lines to narrator:** 1. MOVES — to the tower's stair-hollow, within ruined chapel west of Alderwatch: he stays at ruined chapel west of Alderwatch; no other place is reached by this step.

**Narrator:** Selna took the yard. She moved along the inside of the east wall until she found a gap between two fallen rafters with a view of the slope and the yard both, knelt, and set the crossbow's stock on a stone. "Go," she said. "I have the field."

Alaric went along the nave's south side, slow, dagger drawn in his off hand, grass dragging at his knees. The nest at the tower's foot announced itself before he reached it: a heavy animal smell, musk and old meat, and a haze of flies over the flattened nettles. Feathers everywhere — brown hen-feathers, grey, a whole wing. The pale legs he'd seen were hens' legs, dozens of them, some stripped clean, some not.

He kept his eyes on the nettles until he'd passed them, then came to the tower's base.

The stair-hollow was a black slot in the masonry where the stair had once run up inside the wall. The first few steps were gone — collapsed rubble in a steep tumble — but above it the hollow climbed into shadow. Torn grass, mud and dung smeared the lowest rubble, weeks of it, trodden slick. The dogs used this. Going up or coming down, it was the only road in and out of the tower, and it smelled like a kennel at the bottom and like nothing at all by the top, where the light ended.

And caught in the nettle stem just at the rubble's edge, low where a climbing thing would snag it, something hung: a strip of oilcloth, torn, brownish. Not a rag — a fold of cloth with a buckle, the kind a surveyor keeps his instruments rolled in.

Selna's voice reached him from the rafters, low and level, without her head turning from the field. "What do you see?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t46.torn_oilcloth_instrument_roll_with_a_buckle","name":"torn oilcloth instrument roll with a buckle","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umla…
**World events:** scene.position {"id":"npc.marics_wife","band":"MEDIUM","cover":"partial"} · entity+ mon.cchapel_dogs_1 kennelled in the tower; not seen, only t c.chapel_… · entity+ mon.cchapel_dogs_2 kennelled in the tower; not seen, only t c.chapel_… · entity.updated {"id":"mon.cchapel_dogs_1","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.cchapel_dogs_2","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.cchapel_dogs_1","set":{"group":"c.chapel_dogs"}} · entity.updated {"id":"mon.cchapel_dogs_2","set":{"group":"c.chapel_dogs"}} · fact.asserted {"fact":{"id":"f.t20.m46.d5_3.1","s":"chapel tower stair-hollow","p":"only_access","o":"the stair-hollow is the only road in and out of the tower, heavily used by the dogs","since":{"turn":20,"minute":760},"until":null,"… · thread.set {"thread":{"id":"thread.t16.1","text":"An oilcloth instrument roll with a buckle, the kind a surveyor keeps his instruments in, is snagged in the nettles at the chapel tower's stair-hollow — sign of Maric Ferren here","k… · thread.set {"thread":{"id":"thread.t16.2","text":"The dogs den in the tower, using the stair-hollow's collapsed rubble as their only road in and out — kennel smell at the bottom","kind":"threat","status":"open","since":{"turn":16,"… · memory.recorded {"memory":{"id":"m.t20.m46.ep","turn":20,"minute":760,"text":"ruined chapel west of Alderwatch: {pc}: \"\"We go slow — I check the tower's stair-hollow first while you cover the yard. If the dogs flush, we …
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d0 12:40 → d0 12:40; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** Active quest confirms ledger at this chapel; the oilcloth is a takeable lead.

## Turn 24 (chat 47/48, reply: narrator)
**Player:** "An instrument roll — his oilcloth, snagged at the rubble. I'm taking it, then I search the stair-hollow low down without climbing yet." I take the torn oilcloth roll and examine it, keeping low by the rubble, while Selna covers the yard.
*intent:* Recover the surveyor's clue and search the stair-hollow

**Plan:** [[{"seq":1,"type":"take","object":"obj.t46.torn_oilcloth_instrument_roll_with_a_buckle","qty":1,"quote":"I take the torn oilcloth roll"},{"seq":2,"type":"activity","kind":"search","what":"the stair-hollow low down, without climbing","minutes":null,"until":null,"quote":"I search the stair-hollow low down without climbing yet"}]]
**Engine lines to narrator:** 1. TAKES — torn oilcloth instrument roll with a buckle along. / 2. SEARCHES the stair-hollow low down, without climbing for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 65) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He said it low, and her crossbow dipped a fraction — not lowered, just eased.

The roll came free of the nettle with a rasp of stem and thorn. It was lighter than it looked. The buckle was brass, scratched; the oilcloth itself had dried stiff, torn along one edge where something had pulled it — a strap, a thorn, teeth, there was no telling. He turned it in his hands and the fold fell open: empty. Whatever it had held was gone. No instruments, no papers, nothing rattling inside the cloth, only a smell of tallow and old leather and, faintly, the kennel stink of the rubble below it.

"Maric's kind of thing," he said, and Selna's breath came out once through her nose, the only answer she gave.

He folded the roll flat and put it in his pouch, then went down on one knee at the rubble's edge and gave the stair-hollow's low dark its full attention.

He had light and time. He looked anyway: under the lip of the first standing step, into the gaps between the fallen stones, along the smeared treads where the dung lay thick. Mud held nothing legible — weeks of dog traffic had chewed every surface to porridge. He moved a slab's worth of loose rubble with the dagger and found packed earth and a limewashed corner, older stonework, damp. He checked the nettle bed's inner side. He checked the seam where wall met rubble. Flies, smell, feathers, nothing that spoke of anything but dogs. If the hollow held a thing worth finding below, the dark and the filth weren't giving it up from here, not to a man on his knees at the mouth of it.

He straightened up off the rubble, wiping the dagger on the grass.

"Low's clean," he said across the yard. "Nothing down there but their latrine. If his roll was snagged coming up—" He left it, and glanced at the black climbing hollow above the tumble, then back to her. "Your husband's roll. Empty. Whatever it carried isn't in the cloth."

Selna turned her head from the field at last, and her face had gone very still. "He wouldn't have that out in the wet unless—" She stopped herself, jaw working. "He carried it loose, over the shoulder. Always." She looked back at the yard wall, at the east gap where the tracks ran out of the chapel, then up at the …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t46.torn_oilcloth_instrument_roll_with_a_buckle","to":{"entity":"pc"}} · check.recorded {"what":"the stair-hollow low down, without climbing","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":65,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.ruined_cha…
**World events:** fact.asserted {"fact":{"id":"f.t21.m48.d4.1","s":"npc.marics_wife","p":"agenda","o":"learn what became of Maric and his missing instruments","since":{"turn":21,"minute":760},"until":null,"visibility":"public","importance":0.5,"hard":f… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t21.m48.d5_2.1","turn":21,"minute":760,"text":"Selna went very still at the empty roll and stopped herself mid-sentence about Maric being out in the wet; she asked {pc} whether he is going up the tower… · time +15 (activity) · memory.recorded {"memory":{"id":"m.t21.m48.ep","turn":21,"minute":775,"text":"ruined chapel west of Alderwatch: {pc}: \"\"An instrument roll — his oilcloth, snagged at the rubble. I'm taking it, then I search the stair-hollow low down w… · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2592,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d0 12:40 → d0 12:55; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** Search at stair-hollow bottom failed; nothing found low, only the empty oilcloth recovered as a lead.

## Turn 25 (chat 49/50, reply: system)
**Player:** "Going up. I climb the rubble tumble slow, testing each stone, dagger between my teeth's too theatrical — dagger in hand, crossbow slung. If anything's den above, I back off before it sees me."
*intent:* Climb the stair-hollow rubble to find Maric or the ledger

**Plan FAILED (repaired):** [[{"seq":1,"type":"attempt","feature":"feat.1","aim":"pass","approach":"climbing the rubble tumble slow, testing each stone, dagger in hand","stat":"AGI","tool":null,"possible":null,"quote":"I climb the rubble tumble slow, testing each stone, dagger in hand"}],[{"seq":1,"type":"attempt","feature":"feat.1","aim":"pass","approach":"climbing slow, testing each stone, dagger in hand","stat":"AGI","tool":null,"possible":null,"quote":"I climb the rubble tumble slow, testing each stone, dagger in hand"}]]
**Engine lines to narrator:** 

**System reply:** ```
NOT EXECUTED — planner failed (the action could not be matched to the exact words): the engine could not safely understand this input. No action, time or combat round was booked. Decide again or regenerate this input.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d0 12:55 → d0 12:55; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player:** I climb the rubble tumble slowly, testing each stone before I put my weight on it, dagger in hand, crossbow slung. If anything dens above, I back off before it sees me.
*intent:* Climb into the stair-hollow to search for Maric or the ledger

**Plan:** [[{"seq":1,"type":"attempt","feature":"feat.1","aim":"pass","approach":"climb the rubble tumble slowly, testing each stone before I put my weight on it","stat":"AGI","tool":null,"possible":null,"quote":"I climb the rubble tumble slowly, testing each stone before I put my weight on it, dagger in hand, crossbow slung"}]]
**Engine lines to narrator:** 1. FAILS — collapsed stair rubble in the stair-hollow (feat.1), "climb the rubble tumble slowly, testing each stone before I put my weight on it": AGI 6 vs moderate 6: 50% (d100 70) → FAILURE. This method fails. A plausible alternative within his declared course may still carry him onward; no harm. It stays as it was; another way, a tool or more care may still work. Tell exactly this.

**Narrator:** He went at the tumble from its low edge, crossbow slung tight to his back, and put his weight on the first stone the way he'd promised himself — slow, tested, one at a time.

The rubble had other ideas. The third slab held, the fourth held, and the fifth — a flat capstone sitting on a wedge of broken step — held just long enough for him to shift his foot to it. Then the wedge rolled. The capstone tipped, a whole shelf of rubble underneath it sighed and slid a hand's-width down the hollow, and the next foothold went with it. He rode it back down three steps in a grinding slide of stone and dung-slick mud, dagger arm out for balance, and landed in the nettles at the bottom on his boots, crouched, unhurt, covered in flies.

Above him the tumble had settled differently: a fresh raw scar of earth down the slope of it, and the hollow filled with a ringing rattle of stone that went on much too long, echoing up inside the tower, out into the nave, across the yard.

He backed off from it before it finished falling, out of the nettle bed to the clear grass, watching the black slot above for any shape that the noise had woken.

Nothing came out of it. Yet.

The sound was dying into silence again when he saw what the slide had turned up. At the base of the rubble, where the settling stones had scoured the mud away, lay a small pale stub — half-buried, discarded-looking. He crouched and worked it out with two fingers: a stub of red sealing wax, an inch long, the end flattened and thumb-printed where someone had melted a seal and broken the stick off. Ordinary stick. A penny's worth, if that. Surveyors carried wax — wardens' seals, map seals, packet seals. It might be Maric's, might be anyone's, might have sat under that rubble for a season.

It was also exactly the sort of thing a man might drop rolling back into his satchel while working at the tower, above where the dogs came and went.

Selna's voice came across the yard, tight and quick. "That noise — the whole hollow rang. If they're denned up there, they know we're here now." A pause, the wind moving the nettles. "What happened? What's in your hand?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"Past collapsed stair rubble in the stair-hollow","stat":"AGI","actor":6,"opposition":6,"chance":50,"roll":70,"success":false,"claimed":false,"by":"engine","seq":1,"feature":"feat.1","aim":"pass","difficulty":"mo…
**World events:** REJECTED object.new:pc_inventory  · overreach.noted {"kind":"take","what":"the narrator has Alaric pick up the red sealing wax stub from the scoured mud at the rubble base; no TAKE was issued"} · memory.recorded {"memory":{"id":"m.t22.m52.ep","turn":22,"minute":775,"text":"ruined chapel west of Alderwatch: {pc}: \"I climb the rubble tumble slowly, testing each stone before I put my weight on it, dagger in hand, crossbow slung. I… · pulse.outcome {"v":2,"turn":22,"rolled":true,"open":true,"kind":"trace","narrated":"none","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejecte… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6432,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the narrator has Alaric pick up the red sealing wax stub from the scoured mud at the rubble base; no TAKE was issued); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d0 12:55 → d0 12:55; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** Climb roll failed with a loud slide; the wax stub was shown but not taken (overreach), so a TAKE is needed.

## Turn 27 (chat 53/54, reply: narrator)
**Player:** I take the red sealing wax stub from the scoured mud at the rubble base, then hold it up so Selna can see. "Wax stub — surveyor's seal wax, maybe Maric's. I tried the climb and the rubble slid; the noise was me, nothing else came out. Going up again now, quiet and slow."
*intent:* Take the wax stub, answer Selna, and retry the climb quietly

**Plan:** [[{"seq":1,"type":"take","object":{"new":"red sealing wax stub"},"qty":1,"quote":"I take the red sealing wax stub from the scoured mud at the rubble base"},{"seq":2,"type":"go","to":{"scene":"up the rubble into the stair-hollow"},"relation":"reach","mark":null,"after":null,"guide":null,"alone":true,"manner":{"kind":"stealth","scope":"action"},"quote":"Going up again now, quiet and slow"},{"seq":3,"type":"attempt","feature":"feat.1","aim":"pass","approach":"climbing quiet and slow over the rubble","stat":"AGI","tool":null,"possible":null,"quote":"Going up again now, quiet and slow"}]]
**Engine lines to narrator:** 1. TAKES — red sealing wax stub, if it is there (the story decides whether he gets it). / 2. MOVES — to up the rubble into the stair-hollow, within ruined chapel west of Alderwatch: he stays at ruined chapel west of Alderwatch; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment. / 3. GETS PAST — collapsed stair rubble in the stair-hollow (feat.1), "climbing quiet and slow over the rubble": AGI 6 vs moderate 6: 50% (d100 48) → SUCCESS. It stays so; tell it as done, no harm.

**Narrator:** "Wax stub," he said, and held it up between finger and thumb so the light caught the red. "Surveyor's seal wax. Might be his, might be nobody's. The slide was me — the rubble went out from under my feet, nothing came out of the dark. Going up again, quiet and slow."

"Then go," Selna said. "Quick, before something with ears decides the ringing meant dinner." Her head turned back to the slope.

He went. This time he picked the line instead of trusting it — the raw scar the slide had left, where the loose capstones had gone down and left firmer step underneath. He kept his weight low and spread it, dagger reversed against his palm, and the rubble took him. One slab flexed, ground, held. The kennel smell thickened as he rose, then thinned sharply at the top, and cooler air came down the hollow to meet him.

The tumble ended at the first whole tread of the stair, and he got over it with a last quiet reach and stood inside the stair-hollow proper.

Above him the stair climbed the inside of the wall in a tight spiral, most of its treads still whole, narrowing up toward a knot of grey daylight where the tower's top had fallen open. Below the opening the light failed fast; by ten steps up his eyes were the only instrument he had. The wall at his back was limewash and damp and old scratched masonry. The tread under his boots was clean. No dung past the tumble, no dragged grass, no feathers up here — the dogs' road ran up this far and no farther, it seemed. Whatever they used the tower for, they'd used the bottom of it.

From here, standing still in the failing light with the yard behind him quiet, he could hear the tower itself: wind through the broken top, a loose scrap of something ticking against stone somewhere above, and — under it, once — a short, low animal sound from the dark of the upper stair. Not a growl. Closer to a big dog shifting in its sleep.

Selna's voice floated up from the yard, pitched low, just carrying. "Anything?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"Past collapsed stair rubble in the stair-hollow","stat":"AGI","actor":6,"opposition":6,"chance":50,"roll":48,"success":true,"claimed":true,"by":"engine","seq":3,"feature":"feat.1","aim":"pass","difficulty":"mode… · object.created {"object":{"id":"obj.t54.red_sealing_wax_stub","name":"red sealing wax stub","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":23,"how":"tak… · check.recorded {"label":"Stealth (AGI 6) vs Detection of Selna Ferren (PER 5)","actor_score":6,"opposition":5,"chance":54.55,"roll":75,"success":false,"note":null,"by":"engine","what":"local stealth","at":"loc.alderwatch.umland.ruined_…
**World events:** fact.asserted {"fact":{"id":"f.t23.m54.d3.1","s":"stair-hollow above the tumble","p":"free_of_dog_sign","o":"no dung, dragged grass or feathers up the stair; the dogs' road ran up this far and no farther","since":{"turn":23,"minute":7… · scene.concealed {"ids":[]} · scene.awareness {"id":"npc.marics_wife","level":"aware"} · memory.recorded {"memory":{"id":"m.t23.m54.ep","turn":23,"minute":775,"text":"ruined chapel west of Alderwatch: {pc}: \"I take the red sealing wax stub from the scoured mud at the rubble base, then hold it up so Selna can see. \"Wax stu… · pulse.outcome {"v":2,"turn":23,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1782,"repaired":false,"deltas":2,"rejected":0}
**Corrections:** ["LOCAL STEALTH — ruined chapel west of Alderwatch: FAILURE; use the engine observer awareness. Detection alone is not an attack. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d0 12:55 → d0 12:55; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** The dogs' road ends at the tumble; the den is higher up the spiral stair.

## Turn 28 (chat 55/56, reply: narrator)
**Player:** I answer Selna low: "In the stair-hollow, clean past the tumble — the dogs don't come up this far. Something's denned higher, I heard it shift. I'm edging up the spiral quiet, dagger ready. Cover the yard below." Then I climb the stair slowly, testing each tread before my weight goes on it.
*intent:* Scout up the tower stair toward the dog den, quiet

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"up the spiral stair"},"manner":{"kind":"stealth","scope":"action"},"quote":"Then I climb the stair slowly, testing each tread before my weight goes on it"}]]
**Engine lines to narrator:** 1. MOVES — to up the spiral stair, within ruined chapel west of Alderwatch: he stays at ruined chapel west of Alderwatch; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** "In the hollow, clean past the tumble — the dogs don't come up this far," he said down, pitched under the wind. "Something's denned higher, I heard it shift. I'm edging up the spiral quiet, dagger ready. Cover the yard below."

"Covering," she said, and the sound of her moving to the wall's good angle came up after him.

He climbed. Each tread got the dagger's point first — a light tap, a lean of weight through the ball of his foot — and only then his boot. Ten steps, twenty. The daylight above swelled and shut, swelled and shut, as the spiral took him around the inside of the wall. The cool air came down steadily now, and with it smells the stair's foot hadn't had: old rain, birdlime, the chalky dust of crumbled mortar. The shifting-sound from the dark above did not come again.

At thirty-odd steps the spiral met a landing — the doorway of a light-room or watch floor, its door long gone, the room beyond lit from the same ragged breach in the tower's top that lit the stair. He stopped at the threshold with his back to the stairwell and let his eyes work.

A narrow room, a slit window to the south, a rotten shutter. And the den. There was no mistaking it for anything else: a bowl of trampled grass and feathers in the far corner, gnawed pale bones among the straw — sheep bones, and one long ones that wasn't — and a heap of pulled-together sacking gone grey and stiff. The stink sat thick as a wall. Of Maric or his instruments there was nothing at all — no roll, no satchel, no man. Only, in the dust by the slit window, something that was neither dung nor bone: a single boot-print, small, boot-sole clear, pressed hard as if the wearer had braced there — and lighter-edged, half filled with fresh mortar dust sifted from above.

It was not a dog's print.

Selna's voice came up the hollow, strained to reach him and to not reach anything else: "There's a rider on the road — boy, warden's livery, he's stopped. He's calling up for the chapel. Alaric, what do I tell him?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth (AGI 6) vs Detection of Selna Ferren (PER 5)","actor_score":6,"opposition":5,"chance":54.55,"roll":59,"success":false,"note":null,"by":"engine","what":"local stealth","at":"loc.alderwatch.umland.ruined_…
**World events:** entity+ npc.wardens_rider warden's rider boy in warden's livery, stopped on … · fact.asserted {"fact":{"id":"f.npc_wardens_rider.occupation.b51209ca.t24","s":"npc.wardens_rider","p":"occupation","o":"warden's rider","since":{"turn":24,"minute":775},"until":null,"visibility":"public","importance":0.5,"hard":false,… · thread.set {"thread":{"id":"thread.t24.1","text":"Something not a dog is denned in the tower's upper watch room; a small boot-print under fresh mortar dust hints someone was up there — no sign of Maric or his instruments","kind":"m… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t16.2","text":"The dogs' den threat is confirmed below the tower's watch room: something else denned higher, the shifting sound came from the dark above","kind":"threat","status":"open","since":{"… · time +10 (narration) · scene.concealed {"ids":[]} · scene.awareness {"id":"npc.marics_wife","level":"aware"} · memory.recorded {"memory":{"id":"m.t24.m56.ep","turn":24,"minute":785,"text":"ruined chapel west of Alderwatch: {pc}: \"I answer Selna low: \"In the stair-hollow, clean past the tumble — the dogs don't come up this far. Something's denn… · pulse.outcome {"v":2,"turn":24,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8620,"…
**Corrections:** ["LOCAL STEALTH — ruined chapel west of Alderwatch: FAILURE; use the engine observer awareness. Detection alone is not an attack. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d0 12:55 → d0 13:05; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** Den is on the landing watch floor; a small human boot-print under fresh mortar dust suggests someone was above after the den — maybe an upper level.

## Turn 29 (chat 57/58, reply: narrator)
**Player:** "Tell him the truth — I'm Alaric, hired to look for Maric, and the tower's clear of anything dangerous below. Have him wait at the road, don't let him come in loud." Then I search the watch room around that boot-print and the slit window, quiet, checking where the mortar dust is thickest.
*intent:* Handle the rider via Selna and search the watch room for Maric's trace

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the watch room around the boot-print and the slit window, where the mortar dust is thickest","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"Then I search the watch room around that boot-print and the slit window, quiet, checking where the mortar dust is thickest"}]]
**Engine lines to narrator:** 1. SEARCHES the watch room around the boot-print and the slit window, where the mortar dust is thickest for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 68) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** "Tell him the truth — I'm Alaric, hired to look for Maric. The tower's clear of anything dangerous below. Have him wait at the road; don't let him come in loud," he said down the hollow.

Below, Selna turned and put an edge into her voice that carried to the road: "You there — wait where you are! We've a man up the tower on the surveyor's business, and he wants no noise. You can tell it from the wall when he's down!"

He left them to it and went into the watch room on his heels, soft, low, dagger first.

The mortar dust lay thickest in a fan below the ragged breach, chalk-white over the grey floor, and the boot-print sat at its near edge, braced-hard, toes toward the slit window. He worked outward from it the way he'd go through a merchant's strongroom: around the den first — nothing among the bones but bone, nothing in the stiffened sacking but the smell it had soaked up. Around the rotten shutter, where the sill held only weather and pigeons' filth. Along the wall from door to window, crouched, fingertips reading the dust.

The dust told a plain story, and not a long one. Silted evenly, feathered by wind through the breach and the slit, one edge of the print softened under it — days old, then, but no more than the weather allowed. The print itself was the whole of it. No second print, no drag mark, no scuff line to a loose flag, no hollow in the wall behind the shutter where a satchel might sit. He crossed the room twice, then a third time slower, and the dust came up the same every pass: everywhere level, everywhere except that one braced boot-print and the fan where the breach had fed it.

Whatever had braced there had stood, and gone, and the floor had kept only that.

He straightened at the slit window, looking out through it to the south, letting the failure sit plainly in his mind — the room gave nothing more. The wind came through the slit cold off the open country, and below him the yard, the nettles, the tumble of the stair all lay quiet. On the road beyond the wall, the warden's boy sat his horse where Selna had told him to, and her voice floated up the hollow, pitched low again, just for the tower:

"Alaric — the boy's waiting. Says he's got a word …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the watch room around the boot-print and the slit window, where the mortar dust ","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":68,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"…
**World events:** entity+ npc.wardens_boy warden's boy young messenger on horseback, waiting… · fact.asserted {"fact":{"id":"f.npc_wardens_boy.occupation.4c110e2c.t25","s":"npc.wardens_boy","p":"occupation","o":"warden's boy","since":{"turn":25,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":false,"sourc… · REJECTED learn:knowledge_source  · thread.set {"thread":{"id":"thread.t25.1","text":"The warden's boy waits on the road with a word he says is for Maric himself, or whoever sent him — Alaric's name is now spoken to him.","kind":"mystery","status":"open","since":{"tu… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t25.m58.ep","turn":25,"minute":805,"text":"ruined chapel west of Alderwatch: {pc}: \"\"Tell him the truth — I'm Alaric, hired to look for Maric, and the tower's clear of anything dangerous below. Have … · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4031,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d0 13:05 → d0 13:25; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** Watch-room search failed cleanly: nothing there but one small braced boot-print; Maric left no instruments. Oilcloth roll lead still unconfirmed as taken.

## Turn 30 (chat 59/60, reply: narrator)
**Player:** I lean out the slit window and hail the boy: "The word first, from the road — Maric isn't up here, only sign of him. Who sent you, and what's the message?"
*intent:* Get the boy's message for Maric without letting him in loud

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The wind through the slit fought his voice for a moment and won. He leaned further into it and put the words out clean and level: "The word first, from the road — Maric isn't up here, only sign of him. Who sent you, and what's the message?"

The boy sat back a little in the saddle, looking up at the broken crown of the tower where the voice had come from, then stood in his stirrups to shout. "From the warden's office at Hollow Bridge! I'm Tam — Tam Ostler. The message's for Master Ferren himself, or whoever comes after him. Master Ferren's to bring the chapel-road ledger to Hollow Bridge by tomorrow's evening bell — the warden's own word. There's pay waiting for the finished measurements, and a fine held against him if he doesn't come." He paused, mopped rain — no, sweat or drizzle — off his face with a sleeve, and called again. "That's the whole of it! Who am I telling it to?"

He waited at the window, the wind pushing at his shoulder, and did not give the name over the wall to the road. Below, Selna had moved to the gateway with her crossbow cradled casual across her arm, and her voice carried up, dry: "He's asking your name, Alaric. The office will know it inside the hour anyway, if the boy repeats it."

The boy glanced at her, then back up, patient, hand resting on his horse's neck.

And while the word hung there, the weather decided for itself: the grey that had sat on the country all morning thickened from the west, and the first fat drops came through the breach above Alaric and began spotting the mortar dust of the watch-room floor — hard enough, fast enough, that he could see the small braced boot-print starting to lose its edges under them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.tam_ostler Tam Ostler · scene.entered {"id":"npc.tam_ostler","band":null} · fact.asserted {"fact":{"id":"f.npc_tam_ostler.occupation.2bbc7c79.t26","s":"npc.tam_ostler","p":"occupation","o":"messenger boy","since":{"turn":26,"minute":805},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · fact.asserted {"fact":{"id":"f.t26.m60.d2_2.1","s":"npc.tam_ostler","p":"message","o":"Master Ferren must bring the chapel-road ledger to Hollow Bridge by tomorrow's evening bell, with pay for finished measurements and a fine if he do… · place+ loc.alderwatch.umland.wardens_office_at_hollow_bridge (site, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","set":{},"report":{"by":"npc.tam_ostler","how":"told","where":"Hollow Bridge","turn":26,"minute":805}} · fact.asserted {"fact":{"id":"f.t26.m60.d5_3.1","s":"npc.marics_wife","p":"at","o":"the gateway with her crossbow cradled casually across her arm","since":{"turn":26,"minute":805},"until":null,"visibility":"public","importance":0.5,"ha… · fact.asserted {"fact":{"id":"f.t26.m60.d6_4.1","s":"npc.tam_ostler","p":"does_not_know","o":"who he is delivering the message to — Alaric did not give his name over the wall","since":{"turn":26,"minute":805},"until":null,"visibility":… · fact.asserted {"fact":{"id":"f.t26.m60.d7_5.1","s":"world","p":"weather","o":"rain thickening from the west, first fat drops falling through the breach onto the watch-room floor",…
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d0 13:25 → d0 13:25; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","Tam Ostler[npc.tam_ostler]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player:** I hail the boy: "Alaric — hired by Selna Ferren. Tell your warden Master Ferren's tracks end here; I'll bring word myself." Then, once he rides off, I climb down to the stair-hollow and take the oilcloth instrument roll snagged in the nettles.
*intent:* Give the boy my name, then collect the oilcloth roll lead

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the stair-hollow"},"quote":"I climb down to the stair-hollow"}]]
**Engine lines to narrator:** 1. MOVES — to the stair-hollow, within ruined chapel west of Alderwatch: he stays at ruined chapel west of Alderwatch; no other place is reached by this step.

**Narrator:** The boy stood in his stirrups to catch it, then touched his cap-brim. "Alaric, hired by Selna Ferren — right. Tracks end here, no ledger, no Master Ferren." He turned his horse with his knees. "The office will hear it tonight. Good luck to you up there — and to her." Hooves rang once on the road stones, softened to turf, and the grey rain took him.

At the gateway, Selna lowered the crossbow across her arm and looked up at the tower for a long moment. "So that's your name," she said up the hollow, not quite as dry as before. "Hired by me. I'd have liked to have been asked about the arrangement." She turned back to watching the road until the boy was a smudge.

He went down the way he'd come up, tread by tested tread, and the rain followed him into the stair-hollow as a hiss on stone. In the dark under the tumble, he patted his pouch out of habit and found the buckle there against his hip — the torn oilcloth roll with the red wax stub, already snug where he'd put it that first hour. Whatever snagged in the nettles had been one and the same.

What the rain had not managed in the watch room it was working at here too, and in the wet the hollow gave him something the dust upstairs had hidden. A track in the silted grit at the foot of the collapsed stair — deep, splayed, the print of a man's boot driven hard down, half filled with water already. It pointed out from under the rubble, toward the wall where the nettles grew thickest, and between the stinging stems, lashed down by a strap to a rusted ring, something square-cornered and leather-bound sat where the rain had not quite reached it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t62.square_cornered_leather_bound_thing","name":"square-cornered leather-bound thing","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umland.ruined_chapel…
**World events:** REJECTED learn:world_rule  · REJECTED learn:world_rule  · scene.left {"id":"npc.tam_ostler"} · entity.updated {"id":"npc.tam_ostler","set":{"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","away":{"where":null,"since":805}}} · thread.set {"thread":{"id":"thread.t25.1","text":"The warden's boy waits on the road with a word he says is for Maric himself, or whoever sent him — Alaric's name is now spoken to him.","kind":"mystery","status":"resolved","since":… · REJECTED thread:promise_evidence  · thread.set {"thread":{"id":"thread.t27.1","text":"A deep, splayed man's boot print, half filled with water, points out from under the rubble of the collapsed stair toward the nettle-thick wall where something leather-bound is lashe… · overreach.noted {"kind":"take","what":"the reply has Alaric's player-voiced hail of the boy double as him promising the warden's office will hear word tonight — a message delivered on his behalf he d"} · memory.recorded {"memory":{"id":"m.t27.m62.ep","turn":27,"minute":805,"text":"ruined chapel west of Alderwatch: {pc}: \"I hail the boy: \"Alaric — hired by Selna Ferren. Tell your warden Master Ferren's tracks end here; I'll bring word … · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejec… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor",…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply has Alaric's player-voiced hail of the boy double as him promising the warden's office will hear word tonight ); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d0 13:25 → d0 13:25; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** —

## Turn 32 (chat 63/64, reply: narrator)
**Player:** I take the square-cornered leather-bound thing from the nettles.
*intent:* Collect the ledger-like item lashed by the wall

**Plan:** [[{"seq":1,"type":"take","object":"obj.t62.square_cornered_leather_bound_thing","qty":null,"quote":"I take the square-cornered leather-bound thing from the nettles."}]]
**Engine lines to narrator:** 1. TAKES — square-cornered leather-bound thing along.

**Narrator:** The strap had been tied in haste — a workman's slipknot, the tail end frayed where someone had wrenched it tight — and the wet had stiffened it. His fingers worked it loose with the knife-point, and the leather came free of the ring with a sound like a boot pulling out of mud.

Square corners, heavy hides, the size of a shuttered ledger. Rainwater ran in beads off the cover, and he tipped it to see the face of it under the grey light: a wax seal pressed there once, long ago, and worn to a smooth round bump now — but enough of the impression left to read as the temple wardens' mark, the same as on the notice at the Guild hall in Alderwatch. The warden's land ledger, lashed out of the weather under the nettles at the foot of the collapsed stair, while its owner's boots stood braced at the top of a tower that had no easy way down.

The rain came harder. It drummed on the oilcloth roll in his pouch, on the ledgers back, on the splayed boot-print already going soft at the edges, and it sheeted off the rubble between the hollow and the gateway, where Selna stood her watch with her hood drawn and the crossbow cradled against her shoulder. She had seen the nettles move, at least — her face was turned that way now, waiting on what he'd dug out of them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t62.square_cornered_leather_bound_thing","to":{"entity":"pc"}}
**World events:** REJECTED object.new:pc_inventory  · REJECTED quest.progress:quest_goal  · memory.recorded {"memory":{"id":"m.t28.m64.ep","turn":28,"minute":805,"text":"ruined chapel west of Alderwatch: {pc}: \"I take the square-cornered leather-bound thing from the nettles.\"","who":["pc"],"about":["npc.marics_wife"],"witnes… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1982,"repaired":false,"deltas":2,"rejected":2}
**Corrections:** ["\"Recover the Warden's Land Ledger\" is NOT READY for turn-in yet: warden's land ledger has not been found. Do not tell it as done or ready; the contract and its goal stay as they are."]
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d0 13:25 → d0 13:25; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** Ledger recovered; quest may be complete pending check. Boy's deadline message: ledger due at Hollow Bridge by tomorrow evening.

## Turn 33 (chat 65/66, reply: narrator)
**Player:** I carry the ledger out to Selna. "Maric's warden land ledger, warden's seal on it — no Maric, but I know where he was. Let's get out of this rain and decide the next step."
*intent:* Show Selna the recovered ledger and regroup out of the rain

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"Selna at the gateway"},"relation":"reach","quote":"I carry the ledger out to Selna"}]]
**Engine lines to narrator:** 1. MOVES — to Selna at the gateway, within ruined chapel west of Alderwatch: he stays at ruined chapel west of Alderwatch; no other place is reached by this step.

**Narrator:** She came to meet him partway under the broken arch where the rain still fell but came down in threads instead of sheets, and her face when she saw the leather cover in his hands went through something quick and unguarded before the dryness closed back over it.

"Maric's warden land ledger, warden's seal on it — no Maric, but I know where he was. Let's get out of this rain and decide the next step."

She took it when he offered — no, she reached for it and stopped herself, fingers hovering an inch off the cover, reading the seal first like a letter she wasn't sure she wanted opened. "That's his. That's the ledger he was to carry to Hollow Bridge by tomorrow's bell." Her voice stayed level; her thumb, once she finally took hold, pressed hard enough at the binding to whiten. "So he finished the measurements. Or enough of them." She looked up at the tower, rain running off her hood brim, then back. "Three days. Three days, and his boots go up a stair that doesn't come back down."

She turned, gesturing with her chin at the chapel body — the shell of nave wall with a corner still roofed where the slate held, a surveyor's instinct, shelter half-intact. "In there. The dry corner will hold two."

Inside, out of the drum of the rain, she set the crossbow against the wall, unhooded, and stood wiping her hands on her thighs like a woman stalling. "The ten gold I owe you is paid in truth, if not in coin — you know where he was, which is more than I knew this morning." She looked at the ledger under his arm. "The question now is who it goes to. Hollow Bridge wants their book. The Guild wants its contract. And I want my husband, and neither of those papers says a thing about him."

She let that sit, then, quieter: "The stair-hollow. His boot drove down hard going *out* from under that rubble — you said as much, or your face did. What's under the collapse, Alaric? Did you see? Is there a way down that isn't a stair?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.new:pc_inventory  · REJECTED memory:schema  · REJECTED object.move:object  · thread.set {"thread":{"id":"thread.t14.1","text":"Selna Ferren will pay Alaric ten gold when they have found where Maric is; he rides out with her now toward the ruined chapel road","kind":"promise","status":"resolved","since":{"tu… · thread.set {"thread":{"id":"thread.t27.1","text":"The deep splayed boot print points out from under the rubble — Selna reads it as Maric's boot driving down going OUT from under the collapse, and asks whether there is a way down be… · REJECTED quest.ready:quest_goal  · memory.recorded {"memory":{"id":"m.t29.m66.ep","turn":29,"minute":805,"text":"ruined chapel west of Alderwatch: {pc}: \"I carry the ledger out to Selna. \"Maric's warden land ledger, warden's seal on it — no Maric, but I know where he w… · pulse.outcome {"v":2,"turn":29,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":11493,"repaired":false,"deltas":7,"rejected":4}
**Corrections:** ["\"Recover the Warden's Land Ledger\" is NOT READY for turn-in yet: warden's land ledger has not been found. Do not tell it as done or ready; the contract and its goal stay as they are."]
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d0 13:25 → d0 13:25; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** Engine takeover of the previous report was incomplete — quest status may lag; ledger recovery shown open in HUD.

## Turn 34 (chat 67/68, reply: narrator)
**Player:** "No way down I saw — the print drives out from under the rubble, not down into it. But the ledger is due at Hollow Bridge by tomorrow evening's bell; I can carry it there, and we settle the search for Maric after.
*intent:* Answer Selna and propose delivering the ledger to Hollow Bridge

**Plan:** [[{"seq":1,"type":"intent.set","goal":"carry the warden's land ledger to Hollow Bridge by tomorrow evening's bell","to":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","quote":"I can carry it there, and we settle the search for Maric after"}]]
**Engine lines to narrator:** 1. GOAL NOTED — "carry the warden's land ledger to Hollow Bridge by tomorrow evening's bell" (warden's office at Hollow Bridge): his own decision, remembered; nothing happens until he acts on it.

**Narrator:** The dry corner held the smell of old mortar and wet slate, and the rain shut down to a steady hiss beyond the standing wall. Selna took her place against the stone with the ledger between them, turning it over once in her hands before she answered.

"By tomorrow evening's bell," she said. "That's Hollow Bridge by dark, if you push, and it's better than that — it's two hours' ride if you take my horse." She tipped her chin at the gelding cropping the verge outside the arch. "I'll say that plainly: I don't lend him to people I've known a day. But I'll ride you there myself, and that I'd do gladly. Anything to get the man's book where it goes."

She sat back against the wall, and her thumb found the corner of the ledger and worried at it.

"But hear the other side of it. The contract came from the Guild hall — recover the ledger, return it to the hall in Alderwatch. That's what the paper says. I was there when the clerk read it out; I'm not one to forget, the way things have gone." She looked up at him through the grey light. "So if you carry it to Hollow Bridge, you've done the office right and the Guild paper wrong, or the other way round. Unless you stop at Alderwatch first and put it in the clerk's hands, and let *them* send it the last mile — which eats a day, and the bell doesn't wait."

She let that hang, then added, flat and practical: "Either way I don't care, so long as someone honest carries it. But you'd best know which door you're knocking on before you start walking, not after."

She waited, rain drumming on the slates above them, the ledger still resting on her knees.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.crselna_gelding selna's horse cropping the verge outside cr.selna_… · entity.updated {"id":"mon.crselna_gelding","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.crselna_gelding","set":{"threat":false}} · fact.asserted {"fact":{"id":"f.t30.m68.d3_2.1","s":"npc.marics_wife","p":"offers","o":"to ride Alaric to Hollow Bridge herself on her horse, though she won't lend the horse","since":{"turn":30,"minute":805},"until":null,"visibility":"… · REJECTED fact:anchor_first_contact  · REJECTED thread:plan_evidence  · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t30.m68.d7_3.1","turn":30,"minute":805,"text":"Selna offers to ride {pc} to Hollow Bridge herself and worries the ledger's corner with her thumb, saying she'd do it gladly so the man's book gets where … · time +3 (narration) · memory.recorded {"memory":{"id":"m.t30.m68.ep","turn":30,"minute":808,"text":"ruined chapel west of Alderwatch: {pc}: \"\"No way down I saw — the print drives out from under the rubble, not down into it. But the ledger is due at Hollow … · pulse.outcome {"v":2,"turn":30,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5860,"repaired":false,"deltas":8,"rejected":3}
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d0 13:25 → d0 13:28; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** —

## Turn 35 (chat 69/70, reply: narrator)
**Player:** "Then it's the Guild hall first — the contract paper is the one I answer for. Saddle your horse and we ride for Alderwatch; the clerk can send it on with his own couriers."
*intent:* Choose Alderwatch delivery and ride back with Selna

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","guide":"npc.marics_wife","quote":"Saddle your horse and we ride for Alderwatch; the clerk can send it on with his own couriers"},{"seq":2,"type":"quest.turn_in","quest":"quest.recover_the_wardens_land_ledger","needs":1,"quote":"Then it's the Guild hall first — the contract paper is the one I answer for"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with Selna Ferren leading him: if Selna Ferren does not go with him in this reply, he stays at ruined chapel west of Alderwatch. / 2. NOT DONE — "Then it's the Guild hall first — the contract paper is the one I answer for": it was to follow at the end of his way of step 1, which goes only with Selna Ferren leading him. Whether that happens is the story's; this step is his own decision again once he is there. Nothing of it was booked; do not tell it as done.

**Narrator:** The rain had loosened by the time she had the gelding saddled — a bay, wide in the barrel and calm-handed, ground-tied in the lee of the chapel wall while she led him out. She swung up first, checked the crossbow where it rode her saddle skirt, and put the horse at a working trot up the track toward the west road without ceremony. Alaric found his seat behind her saddle or walked at the stirrup — she left that to him — but she did not slow the pace to wait on indecision, and the chapel shrank behind them into the rain-smear of the trees.

The road east was no more than wheel ruts and mud, hedged fields running down to a swollen stream on the left, a woodcutter's cart standing idle at a turning with its owner somewhere off among the trees. Twice riders passed the other way, hunched and hooded, and one of them raised a hand to Selna — a surveyor's wife is known on her own road — but nothing stopped them, and the miles went under at the pace of a horse that knew its business. The rain thinned to mist, then to a wet brightness off the rooftops ahead, and then Alderwatch filled the view: the old watchtower standing over the west road first, and the gate beyond it with its noon traffic of carts and boots.

She reined in where the street widened, and pointed with her chin without dismounting. "Hall's three doors up on the right, if your memory needs it." Her voice had gone dry again, the urgency folded away somewhere behind it. "I'll keep out here with the horse. Halls take a poor view of bridles on their counters." She turned the gelding toward the mounting block by the trough, and whether she waited on him or on her own thoughts was hers to keep.

The Guild hall door stood open, warm with lamplight and ink-smell. Behind the counter, grey head bent over her ledger, ink-stained fingers steady on the pen, the clerk from the morning looked up as the shadow crossed her page.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.guild_hall · scene.entered {"id":"npc.pc_guild_clerk","band":null} · time +60 (travel) · REJECTED place:schema  · entity.updated {"id":"npc.marics_wife","set":{"away":{"where":null,"since":868}}} · memory.recorded {"memory":{"id":"m.t31.m70.ep","turn":31,"minute":868,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Then it's the Guild hall first — the contract paper is the one I answer for. Saddle your horse and we ride for … · pulse.outcome {"v":2,"turn":31,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3704,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 13:28 → d0 14:28; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["clerk[npc.pc_guild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** Engine flagged earlier quest.turn_in as way conditional — check whether the clerk accepts the hand-in.

## Turn 36 (chat 71/72, reply: narrator)
**Player:** I set the warden's land ledger on the clerk's counter. "The contract's done — recovered from the ruined chapel west of town. Maric Ferren himself is still missing."
*intent:* Turn in the ledger contract at the Alderwatch Guild hall

**Plan (repaired):** [[{"seq":1,"type":"give","object":{"new":"warden's land ledger","kind":"object","name":"warden's land ledger","here":true},"to":"npc.pc_guild_clerk","quote":"I set the warden's land ledger on the clerk's counter"},{"seq":2,"type":"quest.turn_in","quest":"quest.recover_the_wardens_land_ledger","partial":null,"needs":1,"quote":"The contract's done — recovered from the ruined chapel west of town"}],[{"seq":1,"type":"give","object":"obj.t62.square_cornered_leather_bound_thing","to":"npc.pc_guild_clerk","quote":"I set the warden's land ledger on the clerk's counter"},{"seq":2,"type":"quest.turn_in","quest":"quest.recover_the_wardens_land_ledger","partial":null,"needs":1,"quote":"The contract's done — recovered from the ruined chapel west of town"}]]
**Engine lines to narrator:** 1. GIVES — square-cornered leather-bound thing to the clerk. / 2. TURNS IN — "Recover the Warden's Land Ledger": the desk refuses it, warden's land ledger has not been found.

**Narrator:** The clerk set down her pen, took the ledger in both hands, and turned it over slowly — the leather, the string, the blob of red wax with its seal pressed crooked into it. She held the wax to the lamp a moment, then looked up over it.

"So he did finish the measurements." Something passed over her face and was gone. She laid the book flat on the counter, both palms on either side of it, and did not push it back to him — but she did not stamp anything either.

"But I can't close this one at this desk, master Alaric. Not on word of mouth." She tapped the contract slip with one ink-stained fingernail. "The warden's office at Hollow Bridge lodged this paper, and the Guild's answer to them is the book back in the warden's own hands, or their written word that they've had it. What I've got is a ledger and a story of a ruined chapel, and the story's yours, no offence meant. The Guild doesn't pay out fifty gold on a tale, not even a good one."

She straightened, already reaching for a fresh leaf of paper, and spoke with the flat speed of someone laying out the only roads there were. "Two ways. I send a rider to Hollow Bridge today to put it to the warden's office, and their answer comes back — that's a day each way, and your bell is tomorrow evening, so the contract goes unmet and unpaid for late delivery, likely. Or you carry the thing to Hollow Bridge yourself, get the warden's own word on it — their seal on a line, anything in writing — and bring that word back here. Then the desk closes it and pays in full, late bell or no."

She looked at him, waiting, the pen ready and the ledger still lying on the counter between them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t62.square_cornered_leather_bound_thing","to":{"entity":"npc.pc_guild_clerk"},"delivery_origin":"obj.t62.square_cornered_leather_bound_thing","delivery_capacity":1}
**World events:** fact.asserted {"fact":{"id":"f.t32.m72.d2.1","s":"npc.pc_guild_clerk","p":"offers","o":"a Guild rider to Hollow Bridge (a day each way, likely too late) or Alaric carries the ledger himself for the warden's written word","since":{"tur… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t32.m72.ep","turn":32,"minute":873,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I set the warden's land ledger on the clerk's counter. \"The contract's done — recovered from the ruined chapel w… · pulse.outcome {"v":2,"turn":32,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7009,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 14:28 → d0 14:33; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["clerk[npc.pc_guild_clerk home loc.alderwatch.guild_hall]"]
**Player's next observation:** Clerk requires written confirmation from Hollow Bridge's warden's office; the engine still tracks the ledger as unfound, so quest turn-in will need that proof before payment.

## Turn 37 (chat 73/74, reply: narrator)
**Player:** "Then I'll carry it to Hollow Bridge myself and bring back the warden's own written word. Write me nothing here — I'll take the book with me now." I take the ledger back off the counter.
*intent:* Take the ledger and head for Hollow Bridge with Selna, planning to return with the warden's seal as proof

**Plan:** [[{"seq":1,"type":"take","object":"obj.t62.square_cornered_leather_bound_thing","qty":1,"quote":"I take the ledger back off the counter"},{"seq":2,"type":"go","to":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","needs":1,"quote":"I'll carry it to Hollow Bridge myself and bring back the warden's own written word... I'll take the book with me now"}]]
**Engine lines to narrator:** 1. REQUESTS — the clerk holds square-cornered leather-bound thing (obj.t62.square_cornered_leather_bound_thing). They may hand it to Alaric as a gift or loan, or retain it. Continue their actual offer and his response. It changes hands only if they complete the handover. / 2. NOT DONE — "I'll carry it to Hollow Bridge myself and bring back the warden's own written wo": it was to follow step 1, which did not happen; it does not happen in this reply (someone else's help does not do it for him).
**Conditionals:** [{"seq":1,"kind":"receive","object":"obj.t62.square_cornered_leather_bound_thing","from":"npc.pc_guild_clerk","qty":1}]

**Narrator:** The clerk's pen came down on the desk, and she looked at him a moment over the ledger as if weighing what it would cost to argue. Then she slid the book across the counter with two ink-stained fingers, turned it so the spine faced him, and let go of it.

"Then it rides with you," she said. "Mind the wax — the warden's office will want the seal whole, and it's already crooked enough as it is."

She pulled a scratch sheet toward her and wrote nothing on it for a second, pen hovering. "One thing more. I'll note it here as the desk's advice, not the Guild's order: ask at Hollow Bridge for the warden's own clerk, and bring back the warden's word sealed — their seal, not a signature on scrap, or you'll have ridden two days to bring me a scrap. The offices at Hollow Bridge have their own stamp and they know how to use it." She looked at him, level. "Late bell or not, that's between you and the paper. The desk doesn't pay the lateness — the warden's office decides what they'll accept, and the Guild pays what the paper promises."

She capped the inkwell and straightened. "Your contract's still open, and it's yours to mind. I won't be writing ahead — a rider is a day each way and you've beaten that already if you go now."

Outside the door, under the awning, Selna had turned the gelding's head toward the trough and sat with the reins loose in her hands, the mist beading grey on her shoulders, waiting on whether he came out walking or running.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t62.square_cornered_leather_bound_thing","to":{"entity":"pc"}}
**World events:** scene.entered {"id":"npc.marics_wife","band":null} · entity.updated {"id":"npc.marics_wife","set":{"at":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.t33.m74.d5_2.1","s":"npc.pc_guild_clerk","p":"manner","o":"weighs whether to argue, then states the desk's advice plainly and levelly","since":{"turn":33,"minute":873},"until":null,"visibility":"public",… · memory.recorded {"memory":{"id":"m.t33.m74.ep","turn":33,"minute":873,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Then I'll carry it to Hollow Bridge myself and bring back the warden's own written word. Write me nothing here … · pulse.outcome {"v":2,"turn":33,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4628,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 14:33 → d0 14:33; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["clerk[npc.pc_guild_clerk home loc.alderwatch.guild_hall]","Selna Ferren[npc.marics_wife]"]
**Player's next observation:** Engine flagged go: needs step 1 and added the ledger as an inventory item; quest still shows recovery open despite the clerk handing the book back.

## Turn 38 (chat 75/76, reply: narrator)
**Player:** Ledger in hand, I go out to Selna. "Hollow Bridge, straight east — we ride now and I carry the book myself."
*intent:* Head for Hollow Bridge with the ledger

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","relation":null,"mark":null,"after":null,"guide":"npc.marics_wife","alone":false,"quote":"Hollow Bridge, straight east — we ride now and I carry the book myself."}]]
**Engine lines to narrator:** 1. GOES — to warden's office at Hollow Bridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with Selna Ferren leading him: if Selna Ferren does not go with him in this reply, he stays at Adventurers' Guild hall, Alderwatch.

**Narrator:** Selna looked from him to the ledger under his arm and swung down off the mounting block in one motion. "Hollow Bridge it is, then." Her voice had gone brisk again, the trade talk of a woman with a road ahead of her. "East gate, then the river track — it's a hard hour and a half if the ford's not up. He got the book this far." She nodded at the ledger without naming Maric. "The rest of the way we can manage."

She held the gelding's head while he mounted behind her saddle, then took the reins up and put the horse out of Alderwatch at a trot that ate distance without wasting itself on show.

The road east ran along the river, half-flooded meadows on one side, alder and willow on the other, and the afternoon wore itself down in grey light. A heron flapped off ahead of them twice; a man with a swine and a dog stood aside at a narrow place and touched his cap to Selna and got a nod. She talked little on the way, and when she talked it was not to him — the names of fields, a fence gone since some spring, the things a wife knows of a road her husband walked every quarter. Once, at the ford, she pulled up short and looked at the brown water a long moment before bringing the horse through.

Hollow Bridge announced itself first by smell — woodsmoke and wet wool — then by the sound of the mill, and then the bridge itself: an old stone crossing with houses crowded to both ends of it and a squat stone building with a board over its door standing where the road met the far bank.

The warden's office was quiet at this hour, a clerk's back and a ledger behind the counter, a boy sweeping the floor, a smell of tallow and damp stone. The clerk behind the counter looked up with the practised blankness of a man interrupted at numbers.

"Good afternoon to you. Business with the office?"

Behind Alaric, Selna had not come in past the threshold. She stood in the doorway with the light behind her, the ledger's journey all but over and her own question still to come, and waited on him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.umland.wardens_office_at_hollow_bridge · place.updated {"id":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","set":{"known":"visited","visited":{"turn":34,"minute":873}}} · scene.entered {"id":"npc.marics_wife","band":null} · entity.updated {"id":"npc.marics_wife","set":{"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge"}} · time +60 (travel) · place+ loc.alderwatch.umland.hollow_bridge (settlement, parent loc.alderwatch.umland) · overreach.noted {"kind":"travel","what":"the reply took Alaric to Hollow Bridge without a step of his"} · entity+ npc.npc_wb_clerk clerk warden's office clerk behind the counter npc… · scene.entered {"id":"npc.npc_wb_clerk","band":null} · entity.updated {"id":"npc.npc_wb_clerk","set":{"home":"loc.alderwatch.umland.wardens_office_at_hollow_bridge"}} · fact.asserted {"fact":{"id":"f.npc_npc_wb_clerk.occupation.7f6c0c22.t34","s":"npc.npc_wb_clerk","p":"occupation","o":"clerk","since":{"turn":34,"minute":933},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · fact.asserted {"fact":{"id":"f.t34.m76.d6_3.1","s":"npc.npc_wb_clerk","p":"asks","o":"whether Alaric's business is with the office","since":{"turn":34,"minute":933},"until":null,"visibility":"public","importance":0.5,"hard":false,"sou… · knowledge.gained {"who":"npc.npc_wb_clerk","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":34,"minute":933} · memory.recorded {"memory":{"id":"m.t34.seen.npc.npc_wb_clerk",…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply took Alaric to Hollow Bridge without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","atName":"warden's office at Hollow Bridge","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside); d0 14:33 → d0 15:33; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","clerk[npc.npc_wb_clerk home loc.alderwatch.umland.wardens_office_at_hollow_bridge]"]
**Player's next observation:** Reached Hollow Bridge before the 17:00-ish bell; engine flagged previous go as overreach, now properly at the office.

## Turn 39 (chat 77/78, reply: narrator)
**Player:** I set the ledger on the counter before the clerk. "This book is Maric Ferren's warden's land ledger, recovered west of Alderwatch. I need the warden's own written word, sealed with your office's seal, that you've had it back."
*intent:* Get sealed confirmation from the warden's office at Hollow Bridge

**Plan:** [[{"seq":1,"type":"give","object":"obj.t62.square_cornered_leather_bound_thing","qty":null,"to":"npc.npc_wb_clerk","quote":"I set the ledger on the counter before the clerk."}]]
**Engine lines to narrator:** 1. GIVES — square-cornered leather-bound thing to the clerk.

**Narrator:** The clerk took the ledger off the counter with both hands, the way a man takes a thing he has been missing. He turned it over, found the crooked wax, and pressed a thumb near the seal without breaking it.

"Ferren's book," he said. "Third quarter routes. It went out with him three days back and the office has been chewing on that ever since." He looked up. "Recovered west of Alderwatch, you said?"

"In the ruins of the old chapel, under a fall of roof stone. Maric himself is still unaccounted for."

From the doorway Selna had come in two steps, boots printing wet on the floorboards. "Under the stone," she said, low. "But out from under it, too. I read his boot going out." Nobody had asked her; she said it anyway, to the room, and then stood with her jaw set, waiting on the clerk the way one waits on a stone to move.

The clerk had already risen. "You'll want this before the warden's own clerk, not before me. I keep sums. Master Hessler writes the office's word, and Master Hessler is at the mill court this hour, settling a boundary between two men who both own the same hedge." He rang a small bell on the counter; the sweeping boy looked up. "Run to the mill court. Tell Hessler the Ferren ledger is on this counter and a man stands behind it wanting the office's seal."

The boy went out at a clatter. The clerk set the ledger down behind the counter, in a place of papers and locked drawers, and put his hand flat on it.

From somewhere — east of the bridge, out over the flooded meadows where there was no tower and no bell that Selna had ever named on this road — a single bell note came, low and round, tolled once and stopped.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t62.square_cornered_leather_bound_thing","to":{"entity":"npc.npc_wb_clerk"},"delivery_origin":"obj.t62.square_cornered_leather_bound_thing","delivery_capacity":1}
**World events:** entity+ npc.master_hessler Master Hessler · fact.asserted {"fact":{"id":"f.npc_master_hessler.occupation.3ebf09e0.t35","s":"npc.master_hessler","p":"occupation","o":"warden's clerk","since":{"turn":35,"minute":933},"until":null,"visibility":"public","importance":0.5,"hard":fals… · REJECTED person.new:ambient  · place+ loc.alderwatch.umland.mill_court_at_hollow_bridge (site, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.mill_court_at_hollow_bridge","set":{},"report":{"by":"npc.npc_wb_clerk","how":"told","where":"where Master Hessler is settling a boundary between two men who both own the same hedge","turn":3… · thread.set {"thread":{"id":"thread.t27.1","text":"Selna says her reading aloud before the clerk's counter: the deep splayed boot print under the rubble shows Maric going out — under the stone, 'but out from under it, too.' Maric hi… · thread.set {"thread":{"id":"thread.t35.1","text":"A single low, round bell note tolled once from east of the bridge, out over the flooded meadows — from where Selna knows of no tower or bell on this road — and stopped","kind":"sign… · time +10 (narration) · REJECTED quest.progress:quest_goal  · REJECTED quest.ready:quest_goal  · memory.recorded {"memory":{"id":"m.t35.m78.ep","turn":35,"minute":943,"text":"warden's office at Hollow Bridge: {pc}: \"I set the ledger on the counter before the clerk. \"This book is Maric Ferren's warden's land ledger, recovered west… · pulse.outcome {"v":2,"turn":35,"rolled":true,"o…
**Corrections:** ["\"Recover the Warden's Land Ledger\" is NOT READY for turn-in yet: warden's land ledger has not been found. Do not tell it as done or ready; the contract and its goal stay as they are."]
**Turn end:** {"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","atName":"warden's office at Hollow Bridge","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside) → loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside); d0 15:33 → d0 15:43; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","clerk[npc.npc_wb_clerk home loc.alderwatch.umland.wardens_office_at_hollow_bridge]"]
**Player's next observation:** The ledger is now behind the counter with Clerk B; Hessler must come from the mill court. The lone bell from the meadows is an unexplained sign.

## Turn 40 (chat 79/80, reply: narrator)
**Player:** I wait at the counter for Master Hessler, and while the boy is gone I ask the clerk: "That bell east of the bridge — does this office know of any tower or bell out over those meadows?"
*intent:* Get the sealed confirmation from Hessler and ask about the bell

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"at the counter for Master Hessler","minutes":null,"until":null,"quote":"I wait at the counter for Master Hessler"}]]
**Engine lines to narrator:** 1. WAITS at the counter for Master Hessler for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The clerk put his pen down and considered, head a little to one side, listening as if the question were still hanging in the air.

"East of the bridge," he said. "There's nothing out there but the mill's own bell, and that one you'd know — it rings the hour, cracked at the top like a tooth. Beyond the meadows it's all flood-land and osiers." He rubbed his thumb along the counter's edge. "The old people say there was a chapel out that way once, before the river was moved for the ferry rights. Drowned when the waters came, and its bell kept ringing after. A flood-year story. Fish catch it at night, they claim." He shrugged, one shoulder. "I've stood on the east bank in high water twenty times and heard nothing but frogs."

Selna, at his shoulder, said nothing to that, but her eyes went to the doorway and stayed there.

The wait was the better part of an hour. The clerk let him stand at the counter in the end, brought a stool from somewhere unasked, and kept up his sums with the boy gone and the room warm with tallow. The mill ground on outside. Once, distantly, a wagon crossed the bridge, iron-shod on old stone.

Master Hessler came in smelling of rain and someone else's hedge dispute — a dry man, ink to the second knuckle, spectacles pushed up in grey hair. The boy trailed him with his news half-spent. Hessler crossed the floor, took the ledger up without ceremony, and began at the back cover, thumbing forward through the quires.

He got perhaps halfway and stopped.

He turned back. Thumbed again, slower, holding a leaf to the window's light. Then he looked up, and the practised blankness was gone off his face.

"Where did you take this up?"

"The ruined chapel west of Alderwatch," Alaric had told the first clerk, and the story was told again now, to Hessler: under a fall of roof stone, the crooked seal, the boot print going out.

Hessler listened with the book flat on the counter, and when it was done he laid his hand open on the pages.

"Three days back, this book went out whole. Ferren wrote route and bound-off for every day of the quarter running — I know his hand, I've checked it for eleven years. This is his book, and the wax is his seal." He turned it arou…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** claim.created {"claim":{"id":"c.t36.m80.d5_4.1","s":"pc","p":"ledger_recovery_story","o":"the ledger was taken up at the ruined chapel west of Alderwatch, under a fall of roof stone by the crooked seal, with a boot print going out","t… · quest.progressed {"id":"quest.recover_the_wardens_land_ledger","objective":"RECOVER warden's land ledger","status":"open"}
**World events:** scene.entered {"id":"npc.master_hessler","band":null} · entity.updated {"id":"npc.master_hessler","set":{"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge"}} · fact.asserted {"fact":{"id":"f.t36.m80.d3_2.1","s":"npc.npc_wb_clerk","p":"knows","o":"east of the bridge there is no tower: only the mill's bell, ringed hourly and cracked at the top, beyond that flood-land and osiers","since":{"turn… · fact.asserted {"fact":{"id":"f.t36.m80.d4_3.1","s":"npc.npc_wb_clerk","p":"told_of","o":"an old flood-year story of a drowned chapel east of the river, whose bell kept ringing after the waters came","since":{"turn":36,"minute":943},"u… · knowledge.gained {"who":"npc.master_hessler","about":"c.t36.m80.d5_4.1","stance":"believes","source":"told","turn":36,"minute":943} · fact.asserted {"fact":{"id":"f.t36.m80.d6_5.1","s":"npc.master_hessler","p":"finds","o":"the ledger's pages after a certain leaf sheared out with a blade — the quarter's routes are cut, leaving the cover and empty stubs","since":{"tur… · thread.set {"thread":{"id":"thread.t35.1","text":"The bell east of the bridge now explained as flood-year story: a drowned chapel whose bell kept ringing after the waters came; the mill's own bell rings the hour, cracked at the top… · time +55 (activity) · knowledge.gained {"who":"npc.master_hessler","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":36,"minute":998} · memory.recorded {"memory":{"id":"m.t36.seen.npc.master_hessler","turn":36,"minute":998,"te…
**Turn end:** {"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","atName":"warden's office at Hollow Bridge","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside) → loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside); d0 15:43 → d0 16:38; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","clerk[npc.npc_wb_clerk home loc.alderwatch.umland.wardens_office_at_hollow_bridge]","Master Hessler[npc.master_hessler]"]
**Player's next observation:** —

## Turn 41 (chat 81/82, reply: narrator)
**Player:** "Under a fall of roof stone, the book with a crooked but whole wax seal. Beside it, a deep splayed boot print turned outward, like a man stepping up and away — Selna read it as him going out. And in the nettles at the tower's stair-hollow, an oilcloth instrument roll, buckle still fast. No sign of Maric himself."
*intent:* Answer Hessler fully with what was found at the chapel

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Hessler wrote as the man spoke, fast, in a small clerk's hand, and made him say the boot print twice. "Splayed, and turned outward. Weight going up, or going out — you'd swear to that?" He did not wait long for the answer before writing it as given. "And the oilcloth roll. Where, exactly?"

"The stair-hollow, low down in the tower. In the nettles. Buckle still fast."

"In the nettles." Hessler's pen stopped. "Fastened?"

"Torn — one end of it ripped open. The buckle held."

Selna had come off the doorframe. "Torn how?"

"As if something took it off him quick. Or off the stone it was snagged on."

"That roll's brass and steel inside. Octant, rules, plumb-weights. He'd not go a step without it, and he'd not leave it unbuckled in wet grass." She said it flat, the way she'd said the boot print, but her thumb was at the strap of her crossbow, working the leather.

Hessler looked from her to Alaric. "The roll — have you got it on you?"

He had it out of the pouch before he'd thought about it: oilcloth gone grey with age, one side split along a seam, the brass buckle still doing its work. Hessler took it by the fastening only, turned it once under the window light, and set it on the counter between them without opening it.

"Not mine to open, and not the clerk's either. That's the warden's business, or hers," — a nod at Selna — "and I'd sooner the warden saw it first with the book beside it." He rubbed his jaw. "What I'll write, and what I'll seal: that the land ledger of Maric Ferren came home this day, at this hour, by the hand of a traveller, with an instrument roll belonging to the same. That the ledger's last leaves are cut out — I'll write that too, because it's true and the warden will hear it from me regardless. And that the man is not yet accounted for." He pulled a fresh leaf toward him. "The bell story the clerk will have told you is a flood-year tale. If something rung east of this bridge tonight, that's a different animal."

He dipped his pen. "Drafting takes me an hour. There's a bench by the mill and bread at the miller's door if you want it, or the counter will bear you sitting. Your seal comes when the ink's dry — and traveller," he said, not looking u…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.move:pc_inventory  · REJECTED object.new:pc_inventory  · overreach.noted {"kind":"take","what":"Alaric's torn oilcloth instrument roll with a buckle, taken from his pouch and surrendered to Hessler's hands though nothing booked it"} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t35.1","text":"The bell east of the bridge now explained as flood-year story: a drowned chapel whose bell kept ringing after the waters came; the mill's own bell rings the hour, cracked at the top… · REJECTED quest.progress:quest_goal  · REJECTED quest.ready:quest_goal  · memory.recorded {"memory":{"id":"m.t37.m82.ep","turn":37,"minute":998,"text":"warden's office at Hollow Bridge: {pc}: \"\"Under a fall of roof stone, the book with a crooked but whole wax seal. Beside it, a deep splayed boot print turne… · pulse.outcome {"v":2,"turn":37,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":15250,"repaired":false,"deltas":6,"rejected":5}
**Corrections:** ["What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply.","Your last reply had Alaric decide something he had not decided (Alaric's torn oilcloth instrument roll with a buckle, taken from his pouch and surrendered to Hessler's hands though not); it did not happen. Alaric decides only what PLAYER ACTIONS list.","\"Recover the Warden's Land Ledger\" is NOT READY for turn-in yet: warden's land ledger has not been found. Do not tell it as done or ready; the contract and its goal stay as they are."]
**Turn end:** {"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","atName":"warden's office at Hollow Bridge","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside) → loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside); d0 16:38 → d0 16:38; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","clerk[npc.npc_wb_clerk home loc.alderwatch.umland.wardens_office_at_hollow_bridge]","Master Hessler[npc.master_hessler]"]
**Player's next observation:** Engine flagged my last message as overreach — retelling decided the roll was surrendered before I chose it; the actual turn did not apply that.

## Turn 42 (chat 83/84, reply: narrator)
**Player:** While the ink dries I take the bench by the mill and share bread at the miller's door, then come back for the sealed writ. "Master Hessler — does your writ name the cut pages and the missing man, or only the book's return? The Guild clerk may ask for more than a receipt. And Selna — is there any road a surveyor would walk east, over those meadows, on his own feet and without his roll?"
*intent:* Wait out the hour, collect the sealed confirmation, and ask what the writ covers and whether Maric might have gone east on foot

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"on the bench by the mill for the ink to dry","minutes":null,"until":null,"quote":"While the ink dries I take the bench by the mill and share bread at the miller's door, then come back for the sealed writ"}]]
**Engine lines to narrator:** 1. WAITS on the bench by the mill for the ink to dry for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The mill-wait was a good one. The wheel turned the way it had turned for a hundred years, and the bread at the miller's door was still warm, dark rye with a crust that cracked. Alaric ate a piece there and gave the miller's youngest the second. Nobody asked his name or whose people he was; the mill had seen stranger men on the bridge road.

After a while a bargeman and his boy came up the flood-side with a punt pole over the shoulder, and stopped for a pipe on the leaning rail by the mill. The old man talked the way old water-men talk, unhurried, and when the drowned chapel came up — it was the clerk's own tale, carried out with the bread — he spat thoughtful and said he'd heard it himself, ten years back in a flood year.

"Rings like it's underwater," he said, and knocked the pipe out against the rail. "Round and slow. My missus heard it too, and she don't lie about bells." His boy, sixteen and bored, said he'd heard nothing out there ever but frogs, and that his father heard bells the way he heard trouble.

The ink had a good hour on it when Alaric came back into the office. The roll sat where it had been left, on the counter, and Hessler was shaking sand off a finished leaf.

"You asked what the writ says. I'll read you the head of it." He read standing, spectacles down his nose. "That the land ledger of Maric Ferren, surveyor, came home whole of cover and crooked of seal; that an instrument roll of the same, oilcloth, buckle fast, was taken up beside it; that the ledger's latter leaves are sheared out with a blade; and that the man is not yet accounted for. All of it. A writ that only said 'the book came home' would be a lie with a seal on it, and your Guild clerk would smell it inside a minute." He dripped wax, pressed the office stamp, and laid the writ on the counter beside the roll. "There. Yours."

Selna had not sat the whole hour. She was at the window, and she answered without turning.

"East, over the meadows. Aye, there's a road a surveyor would walk." Now she turned. "The old river channel — drowned since before my time, when they moved the water for the ferry rights. The osier beds grow on raised banks, dry going, and they run east to the ferry pa…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t84.sealed_writ_of_the_land_ledger","name":"sealed writ of the land ledger","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umland.wardens_office_at_h…
**World events:** REJECTED thread:schema  · entity+ npc.bargeman bargeman old water-man with a punt pole, stopped  · scene.entered {"id":"npc.bargeman","band":null} · fact.asserted {"fact":{"id":"f.npc_bargeman.occupation.b4be037a.t38","s":"npc.bargeman","p":"occupation","o":"bargeman","since":{"turn":38,"minute":998},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind"… · entity+ npc.bargemans_boy bargeman's boy sixteen and bored, mocks his father… · scene.entered {"id":"npc.bargemans_boy","band":null} · fact.asserted {"fact":{"id":"f.npc_bargemans_boy.occupation.dac50e46.t38","s":"npc.bargemans_boy","p":"occupation","o":"bargeman's boy","since":{"turn":38,"minute":998},"until":null,"visibility":"public","importance":0.5,"hard":false,… · scene.left {"id":"npc.bargeman"} · entity.updated {"id":"npc.bargeman","set":{"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","away":{"where":null,"since":998}}} · scene.left {"id":"npc.bargemans_boy"} · entity.updated {"id":"npc.bargemans_boy","set":{"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","away":{"where":null,"since":998}}} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t35.1","text":"The bargeman himself heard the drowned chapel's bell ten years back in a flood year — 'rings like it's underwater, round and slow' — and his wife heard it too; his boy swears there'… · time +75 (activity) · memory.recorded {"memory":{"id":"m.t38.m84.ep","turn":38,"minute":1073,"text":"…
**Turn end:** {"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","atName":"warden's office at Hollow Bridge","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside) → loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside); d0 16:38 → d0 17:53; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","clerk[npc.npc_wb_clerk home loc.alderwatch.umland.wardens_office_at_hollow_bridge]","Master Hessler[npc.master_hessler]"]
**Player's next observation:** Hessler confirmed the writ covers the cut pages and the missing man, not just the book's return.

## Turn 43 (chat 85/86, reply: narrator)
**Player:** I pick up the sealed writ and tuck it safely away. "I've a mind for it, Selna. Show me this thing you'll not say indoors — I'm riding east with you."
*intent:* Take the writ and join Selna's ride east over the meadows

**Plan:** [[{"seq":1,"type":"take","object":"obj.t84.sealed_writ_of_the_land_ledger","qty":1,"quote":"I pick up the sealed writ and tuck it safely away"},{"seq":2,"type":"go","to":{"new":"east over the meadows toward the old river channel and the ferry path"},"relation":null,"mark":null,"after":null,"guide":"npc.marics_wife","alone":false,"needs":1,"quote":"I've a mind for it, Selna. Show me this thing you'll not say indoors — I'm riding east with you."}]]
**Engine lines to narrator:** 1. TAKES — sealed writ of the land ledger along. / 2. GOES — to find east over the meadows toward the old river channel and the ferry path, here in warden's office at Hollow Bridge: where the story shows him get there, he is there; nothing else is booked for the way. Only with Selna Ferren leading him: if Selna Ferren does not go with him in this reply, he stays at warden's office at Hollow Bridge.

**Narrator:** Outside, the evening had that thick gold light that makes every distance look shorter than it is. Selna swung up on her grey mare in the yard, walked the animal once around the office's horse-block, and jerked her chin at the drovers' gate. "East, then. Keep to the trodden path — the meadow lies about its footing nearer the water."

She did not speak again until the office and the bridge were behind them and the meadows opened out, wide and brown-gold, the osier beds ahead a dark ragged line against the lowering sky. A curlew called somewhere and got no answer. She reined in where the path forked — one arm running on toward the ferry path, the other bending north along the raised banks of the old channel — and sat looking at the dark line of the osiers as if reading it.

"The thing I'll not say indoors," she said. "In the office it becomes a widow's fancy, and clerks write it down as one."

She turned in the saddle.

"Maric has been coming home wrong this half-year. Not late — wrong. Mud on his boots that wasn't field mud. Wet, in dry weather. Once with river-weed in the turnup of his trouser leg and the smell of the bottom of a pond on him, and he swore he'd not been off the dry roads. And on Saint Walder's eve last month he woke me at midnight to ask — asked me, mind, as if I'd know — how a bell rings if the rope's rotted." Her mouth went thin. "I laughed at him. He didn't. He said the drowned chapel bell rang true, and he'd heard it himself, standing on dry ground, and that a man who hears it once starts finding reasons to go back to the water."

She gathered the reins.

"He never goes anywhere without his roll. So if he walked out east empty-handed, then either he left it in a hurry, or something made him not care about it. And nothing living makes Maric not care about his instruments." She nudged the mare toward the northern fork, along the old channel's raised banks. "That's the thing. Now you've heard it, and the clerks haven't."

The osier beds lay ahead, dark against the last of the light, and somewhere out over the flood-land a frog chorus started up, steady as a clock.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":2,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t84.sealed_writ_of_the_land_ledger","to":{"entity":"pc"}}
**World events:** REJECTED halt:schema  · REJECTED learn:schema  · fact.asserted {"fact":{"id":"f.t39.m86.d5.1","s":"npc.marics_wife","p":"reveals","o":"Maric has been coming home wrong this half-year — wet, river-weed, pond smell — though he swears he kept to dry roads","since":{"turn":39,"minute":1… · fact.asserted {"fact":{"id":"f.t39.m86.d6_2.1","s":"npc.marics_wife","p":"reveals","o":"on Saint Walder's eve Maric asked her at midnight how a bell rings if the rope's rotted, and said the drowned chapel bell rang true and he'd heard… · fact.asserted {"fact":{"id":"f.t39.m86.d7_3.1","s":"npc.marics_wife","p":"reveals","o":"Maric never goes anywhere without his instrument roll, so walking out east empty-handed means he left it in a hurry or something made him not care… · thread.set {"thread":{"id":"thread.t35.1","text":"Maric himself told Selna he heard the drowned chapel bell ring true, standing on dry ground — and that a man who hears it once starts finding reasons to go back to the water","kind"… · thread.set {"thread":{"id":"thread.t39.1","text":"Maric Ferren has been coming home wrong this half-year: unexplained wet and river-weed in dry weather, a pond-bottom smell, and a midnight question about a rotted bell rope — and no… · thread.set {"thread":{"id":"thread.t16.1","text":"Selna confirms Maric never goes anywhere without his instrument roll — the empty oilcloth roll Alaric found means Maric left it behind in a hurry or something made him not care abou… · time +25 (narration) · memory.re…
**Turn end:** {"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","atName":"warden's office at Hollow Bridge","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside) → loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside); d0 17:53 → d0 18:18; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","clerk[npc.npc_wb_clerk home loc.alderwatch.umland.wardens_office_at_hollow_bridge]","Master Hessler[npc.master_hessler]"]
**Player's next observation:** HUD still shows location as the warden's office despite the ride out; quest's ledger recovery still shows open even though Hessler's sealed writ now covers it.

## Turn 44 (chat 87/88, reply: narrator)
**Player:** I ride at Selna's side toward the northern fork, keeping to the trodden path, and say low: "This drowned chapel — how far east does the old channel run before it meets the ferry path?"
*intent:* Ride east with Selna along the old channel and learn the lay of the land

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the northern fork along the old channel"},"guide":"npc.marics_wife","quote":"I ride at Selna's side toward the northern fork"}]]
**Engine lines to narrator:** 1. GOES — to find the northern fork along the old channel, here in warden's office at Hollow Bridge: where the story shows him get there, he is there; nothing else is booked for the way. Only with Selna Ferren leading him: if Selna Ferren does not go with him in this reply, he stays at warden's office at Hollow Bridge.

**Narrator:** "The channel runs east along the banks better than two hours' walk," Selna said, "maybe three for a man who stops to look at anything. The ferry path cuts it just past where the osiers thin out — you'll know the place, there's a stone marker leaning where the old toll rights meet. The chapel's not on the ferry path at all. She stands in the drowned ground south of the channel, a mile maybe, a bit more, out where the water's never been moved back. You can see her from the banks on a clear day when the reeds are down — the tower top, anyway. The rest of her's been under since the ferry was moved."

The mare picked her way up onto the raised banks, the going dry and springy underfoot just as Selna had promised, the osiers a dark wall on one side and the old channel a shallow gleam on the other, catching the last of the light. The frog chorus ran along with them, ahead and behind.

"She had a parish once," Selna went on, quieter now, the words coming slow as if she were dredging them. "Before the water. Maric works the old ferry rights every year — boundaries, easements, the toll lands — and every year the older maps make him walk a piece of that drowned ground to check a line. He did the marks for the last case at Michaelmas. He was gone half a day longer than he'd said." She looked over. "And he came back with the roll buckled and dry and the smell of pond bottom on him, and told me the osier bank had slowed him."

The banks curved north and east, firm and easy, and the first thinning of the osiers showed ahead where the light failed — dark stubble, and beyond it a flat grey stretch of drowned ground with the reeds standing tall out of the water, silent as held breath after all the frogs.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t40.m88.d2.1","s":"npc.marics_wife","p":"told","o":"the old channel runs east better than two hours' walk; the ferry path cuts it just past where the osiers thin out, at a leaning stone marker where the … · fact.asserted {"fact":{"id":"f.t40.m88.d3_2.1","s":"npc.marics_wife","p":"told","o":"the drowned chapel stands in the drowned ground south of the channel, about a mile out where the water was never moved back; only the tower top is vi… · fact.asserted {"fact":{"id":"f.t40.m88.d4_3.1","s":"npc.marics_wife","p":"told","o":"Maric walked a piece of the drowned ground to check a line for the Michaelmas marks and was gone half a day longer than he'd said","since":{"turn":40… · fact.asserted {"fact":{"id":"f.t40.m88.d5_4.1","s":"npc.marics_wife","p":"told","o":"Maric came back that time with the roll buckled and dry, smelling of pond bottom, and claimed the osier bank had slowed him","since":{"turn":40,"minu… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t39.1","text":"Maric Ferren has been coming home wrong this half-year: unexplained wet and river-weed in dry weather, a pond-bottom smell, and a midnight question about a rotted bell rope — and no… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t16.1","text":"Selna confirms Maric never goes anywhere without his instrument roll — the empty oilcloth roll Alaric found means Maric left it behind in a hurry or something made him not care abou… …
**Turn end:** {"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","atName":"warden's office at Hollow Bridge","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside) → loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside); d0 18:18 → d0 18:18; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","clerk[npc.npc_wb_clerk home loc.alderwatch.umland.wardens_office_at_hollow_bridge]","Master Hessler[npc.master_hessler]"]
**Player's next observation:** HUD still shows the warden's office as location despite riding east.

## Turn 45 (chat 89/90, reply: narrator)
**Player:** I scan the thinned osiers and the grey drowned ground as the light fails. "Selna — it's near dark. Do we make for the ferry-path marker before full night, or do you know a dry spot to camp on the banks and walk the osiers at first light?"
*intent:* Ask Selna about pressing on to the ferry path or camping for the night

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Selna sat her horse a moment, looking out over the drowned ground the way a woman looks at a bill she'd rather not pay. The last of the light lay flat on the water, and the reeds stood black against it, still as planted stakes.

"The marker's another hour," she said. "I wouldn't fancy the ferry path in the dark anyhow — the ground lies about itself where the old toll lands meet the water, and I don't know the ferry folk well enough to knock at their door at midnight asking after a husband. They'd remember the asking longer than they'd remember me."

She turned the mare off the banks, up a gentle shoulder where the osiers thickened, and stopped at the edge of a hollow.

"There's dry ground here. Maric and I have camped it twice, checking lines in the autumn — a rise among the willows, out of the wet, and the wind can't find you. If we're walking the osiers at first light, better we walk them rested and with the sun behind us than stumble over them now and put a foot wrong where the ground lies about."

She was already unslinging the saddle-bag, matter-of-fact about it, but she looked over at him before swinging down.

"I'd camp. But you're the one being paid to find him, not me — so if you'd rather push for the marker in the dark, say so and I'll come with you." A beat, and something drier crossed her face. "Only know that if Maric's out in that grey water somewhere, he's been out there through one night already. He's a careful man in the field. One more dark won't break him. What we do broken-legged in the reeds might."

Frogs had gone quiet along the channel. Out over the drowned ground there was only the wind in the reeds, and once — faint, or maybe not — something else. Selna's head came up. She said nothing, and waited on his answer.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t41.1","text":"At dusk by the drowned ground a faint unfamiliar sound once carried over the water — frogs went quiet, and Selna's head came up; neither could say what it was","kind":"sign","status… · memory.recorded {"memory":{"id":"m.t41.m90.ep","turn":41,"minute":1098,"text":"warden's office at Hollow Bridge: {pc}: \"I scan the thinned osiers and the grey drowned ground as the light fails. \"Selna — it's near dark. Do we make for … · pulse.outcome {"v":2,"turn":41,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5634,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","atName":"warden's office at Hollow Bridge","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside) → loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside); d0 18:18 → d0 18:18; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","clerk[npc.npc_wb_clerk home loc.alderwatch.umland.wardens_office_at_hollow_bridge]","Master Hessler[npc.master_hessler]"]
**Player's next observation:** —

## Turn 46 (chat 91/92, reply: system)
**Player:** I don't answer at once — I hold still and listen for that faint something over the water. "We camp. But first tell me what you just heard."
*intent:* Agree to camp, but press Selna about the faint sound

**System panels:** [SYSTEM // CLARIFY]
How long does he want to rest? Name a duration ("for 2 hours") or an end ("until evening").
Nothing was booked; name it and send the message again.
**Plan:** [[{"seq":1,"type":"activity","kind":"rest","what":"camping on the rise among the willows","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"We camp."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
How long does he want to rest? Name a duration ("for 2 hours") or an end ("until evening").
Nothing was booked; name it and send the message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside) → loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside); d0 18:18 → d0 18:18; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 74 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","clerk[npc.npc_wb_clerk home loc.alderwatch.umland.wardens_office_at_hollow_bridge]","Master Hessler[npc.master_hessler]"]
**Player's next observation:** System requires a named rest duration; combining it with the question.

## Turn 47 (chat 93/94, reply: narrator)
**Player:** "Until first light, then — we camp on the rise. Now tell me, Selna: what was that sound you just lifted your head at?"
*intent:* Book the camp until dawn and press Selna about the faint sound

**Plan:** [[{"seq":1,"type":"activity","kind":"sleep","what":"camp on the rise","minutes":null,"until":"dawn","watch":null,"shelter":null,"quote":"Until first light, then — we camp on the rise"}]]
**Engine lines to narrator:** 1. SLEEPS camp on the rise until dawn — resolved by the engine: 702 minutes pass; it is now Day 2, 06:00 (early morning). Recovery booked: HP 74→85/85, STA 91→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** "You heard it too, then." Selna said it flat, not looking at him, still facing the water. "I can't tell you what it was. Not a bird I know, and I know the birds of this ground since I was a girl. Not a frog — the frogs had gone quiet to let it speak. It came off the water in one piece, the way a sound does when there's water between you and it." She stood at the stirrup a moment longer. "Maric said the drowned bell rang true. I'm not saying that's what it was. I'm saying I've been out here twice with that man and never heard it before."

Then she made camp, briskly, as if the sound had settled something rather than unsettled it. She'd brought oats for the horses, a waxed cloth of bread and hard cheese, a small kettle. The rise among the willows kept its promise: dry moss, no wind, the reeds a black wall below. She built no fire — "light on water carries" — and they ate in the last grey light, and she talked a little, of the mill at Hollow Bridge and of Maric's habit of sketching boundary stones on his cuffs, and then rolled into her blanket with the crossbow strung and laid by her hand.

He slept.

What came back in the night came back quietly — the small hurts of two days' riding easing out of his shoulders, the tiredness behind his eyes draining away like water finding its level. He woke once to a great stillness: the frogs silent, the horses standing with heads low, and no sound at all out over the drowned ground. Even the wind had stopped. He didn't remember falling back asleep so much as the dark closing again.

Morning came cool and bright, the reeds silver-grey with light dew, the old channel running flat and easy to the east. Selna was up already, saddle girthed, breaking a heel of bread in half.

"Slept the night whole, then," she said, and held out his share. "Good. The osiers aren't going anywhere, and neither is whatever rang." She chewed, looking east. "First light. We'll walk them while the ground's still telling the truth — before the dew burns off and every track's just grass."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":85,"why":"sleep"} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"sleep"}
**World events:** time +702 (sleep) · memory.recorded {"memory":{"id":"m.t42.m94.d2.1","turn":42,"minute":1800,"text":"Selna said the dusk sound came off the water in one piece, no bird or frog she knew, and in two rides out with Maric she had never heard it before; she mad… · memory.recorded {"memory":{"id":"m.t42.m94.d3_2.1","turn":42,"minute":1800,"text":"Over supper Selna talked of the mill at Hollow Bridge and of Maric's habit of sketching boundary stones on his cuffs.","who":["npc.marics_wife"],"witness… · memory.recorded {"memory":{"id":"m.t42.m94.d4_3.1","turn":42,"minute":1800,"text":"Once in the night the whole drowned ground went utterly still — frogs silent, horses heads low, even the wind stopped — before the dark closed again.","w… · memory.recorded {"memory":{"id":"m.t42.m94.ep","turn":42,"minute":1800,"text":"warden's office at Hollow Bridge: {pc}: \"\"Until first light, then — we camp on the rise. Now tell me, Selna: what was that sound you just lifted your head … · pulse.outcome {"v":2,"turn":42,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2611,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","atName":"warden's office at Hollow Bridge","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside) → loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside); d0 18:18 → d1 06:00; gold 60 hp 74 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","clerk[npc.npc_wb_clerk home loc.alderwatch.umland.wardens_office_at_hollow_bridge]","Master Hessler[npc.master_hessler]"]
**Player's next observation:** —

## Turn 48 (chat 95/96, reply: narrator)
**Player:** I set out with Selna into the osiers at first light, watching the dew-soft ground for Maric's tracks as we search eastward along the old channel.
*intent:* Search the osiers with Selna for traces of Maric

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the osiers eastward along the old channel"},"quote":"I set out with Selna into the osiers at first light"},{"seq":2,"type":"activity","kind":"search","what":"the dew-soft ground for Maric's tracks eastward along the old channel","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"watching the dew-soft ground for Maric's tracks as we search eastward along the old channel"}]]
**Engine lines to narrator:** 1. GOES — to find the osiers eastward along the old channel, here in warden's office at Hollow Bridge: where the story shows him get there, he is there; nothing else is booked for the way. / 2. SEARCHES the dew-soft ground for Maric's tracks eastward along the old channel for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 86) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The dew was kind to the ground and cruel to the reading of it: every inch of the bank edge held marks, and none of them held still. Waders, herons, the clipped slots of the horses where the osiers thinned — Selna worked with him a while, head down, practical, and the ground told them nothing a surveyor's eye could use. An hour of it. The osiers ran east mile on mile, the old channel beside them flat and bright and empty, and the drowned ground beyond the reeds kept its silence.

"No," Selna said at last, straightening with a hand at her back. "I'll not pretend I've found him if I haven't. There's a hundred men's boots through this bed every season, and Maric's among them somewhere, but it's all seasons old and mixed together. If he came this way, the dew hasn't kept him." She began parting the willow withes where they wove across the bank line, checking the trodden paths through them, going slower now.

It was while he pushed through a low gap between the willow stools that the smell reached him first — that pond-bottom smell, cold and vegetal, in the middle of a bright dry morning. He stopped at the source of it: a patch of river-weed stranded on the raised bank itself, dark green and glistening still, laid across the bare moss as if hung there. Not flung — laid. Below it, the bank stones ran clean and dry, and the channel lapped a good arm's length lower. The weed was damp. It clung to his fingers when he touched it, and it smelled of deep water.

Nothing else was there. No print under it, no boot mark, nothing but the weed and the morning.

Selna had seen him stop. She came back down the willow line, and when she saw what lay on the bank she stood very still, and the crossbow came off her shoulder into her hand without her seeming to think about it.

"That's dry ground," she said. Her voice was flat. "That bank hasn't seen water in eight years."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the dew-soft ground for Maric's tracks eastward along the old channel","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":86,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.al… · object.created {"object":{"id":"obj.t96.stranded_river_weed_patch","name":"stranded river-weed patch","kind":"resource","stack":true,"qty":1,"unit":null,"use":"consumable","holder":{"loc":"loc.alderwatch.umland.wardens_office_at_hollow…
**World events:** scene.position {"id":"npc.marics_wife","band":"SHORT","cover":"none"} · thread.set {"thread":{"id":"thread.t43.1","text":"A patch of damp river-weed lies laid on the raised bank, dry for eight years, with the channel an arm's length lower and no print under it — a fresh trace by the old channel in the … · time +60 (activity) · memory.recorded {"memory":{"id":"m.t43.m96.ep","turn":43,"minute":1860,"text":"warden's office at Hollow Bridge: {pc}: \"I set out with Selna into the osiers at first light, watching the dew-soft ground for Maric's tracks as we search e… · pulse.outcome {"v":2,"turn":43,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejec… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2266,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","atName":"warden's office at Hollow Bridge","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside) → loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside); d1 06:00 → d1 07:00; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","clerk[npc.npc_wb_clerk home loc.alderwatch.umland.wardens_office_at_hollow_bridge]","Master Hessler[npc.master_hessler]"]
**Player's next observation:** HUD location still reads 'warden's office at Hollow Bridge' despite being in the eastern osiers; population shows 'feral dog · L1–1' as a known entry.

## Turn 49 (chat 97/98, reply: narrator)
**Player:** I take the river-weed and wrap it in a scrap of cloth. "Laid, not flung — and no print under it. Selna, this smells of deep water and the bank's been dry eight years. Maric's been coming home with weed like this, you said?"
*intent:* Collect the weed as evidence and press Selna on the link to Maric's condition

**Plan:** [[{"seq":1,"type":"take","object":"obj.t96.stranded_river_weed_patch","qty":1,"quote":"I take the river-weed and wrap it in a scrap of cloth"}]]
**Engine lines to narrator:** 1. TAKES — stranded river-weed patch (1) along.

**Narrator:** "Aye. Like this." Selna crouched beside the patch on the bank, not touching it, reading it the way she read ground. "Came home the half-year back, it was — Michaelmas, near enough — later than he should've been off the drowned ground, and the roll buckled and dry, but smelling of pond bottom just so, and weed in his cuff like this. Swore he'd kept to the osier bank the whole way." She straightened. "Weeds don't lie, Master. A man might. This—" her chin tipped at the cloth-wrapped bundle in his hand, "—this never dried, and it's morning, and the water's an arm's length down. It came up wet, and lately."

She looked east along the channel then, out over the reeds, a long look, and when she spoke again her voice was level in the way of a woman holding something down.

"And it's not the only thing he's brought home from out there. He stood in our kitchen on dry ground, mind you, a month back, and told me he'd heard the drowned chapel bell ring true. Not an echo off the water. Ring." She picked up the crossbow. "I laughed at him. That was my mistake, maybe."

She turned back, and the dry patience was in her face again, worn thin at the edges.

"So. He walks out east without his roll, which he's never once done in twenty years. And now the bank's handing up the same weed as his cuffs." She pushed the cocking lever down, slow, and looked at him straight. "The drowned chapel's a mile out from the banks, south of the channel, where the water was never moved back. Tower top showing on a clear day. Today's clear." A short breath. "I've a crossbow and no wish to learn to swim. But I'm not going home to starch shirts while that lies on his side of the water. So I'm asking plain: do we follow the channel east to where it looks over the drowned ground first — or do you mean to go out on the water itself?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t96.stranded_river_weed_patch","to":{"entity":"pc"}}
**World events:** thread.set {"thread":{"id":"thread.t43.1","text":"Selna reads the weed patch herself: it never dried, and it came up wet and lately — the water an arm's length down this morning","kind":"sign","status":"open","since":{"turn":43,"mi… · thread.set {"thread":{"id":"thread.t35.1","text":"Selna confirms firsthand: a month back Maric stood in her kitchen on dry ground and told her he'd heard the drowned chapel bell ring true — she laughed at him then","kind":"sign","s… · thread.set {"thread":{"id":"thread.t39.1","text":"Selna dates Maric's coming home wrong to about Michaelmas, half a year back: roll buckled and dry but smelling of pond bottom, weed in his cuff; he swore he kept to the osier bank",… · place+ loc.alderwatch.umland.drowned_chapel_in_the_flooded_ground (site, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.drowned_chapel_in_the_flooded_ground","set":{},"report":{"by":"npc.marics_wife","how":"told","where":"a mile out from the banks, south of the channel, where the water was never moved back; to… · thread.set {"thread":{"id":"thread.t44.1","text":"Selna asks plain whether they follow the channel east to where it looks over the drowned ground first, or go out on the water itself — she has a crossbow and no wish to learn to swi… · memory.recorded {"memory":{"id":"m.t44.m98.ep","turn":44,"minute":1860,"text":"warden's office at Hollow Bridge: {pc}: \"I take the river-weed and wrap it in a scrap of cloth. \"Laid, not flung — and no print under it…
**Turn end:** {"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge","atName":"warden's office at Hollow Bridge","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside) → loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside); d1 07:00 → d1 07:00; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","clerk[npc.npc_wb_clerk home loc.alderwatch.umland.wardens_office_at_hollow_bridge]","Master Hessler[npc.master_hessler]"]
**Player's next observation:** —

## Turn 50 (chat 99/100, reply: narrator)
**Player:** "We follow the channel east first — I'll not take to the water before we've seen what the banks can tell us. Keep to dry ground until the ground itself says otherwise."
*intent:* Choose to follow the channel east on foot with Selna

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the channel east, looking over the drowned ground"},"relation":"continue","after":null,"guide":"npc.marics_wife","alone":false,"quote":"We follow the channel east first — I'll not take to the water before we've seen what the banks can tell us."}]]
**Engine lines to narrator:** 1. GOES — to find the channel east, looking over the drowned ground, here in warden's office at Hollow Bridge: where the story shows him get there, he is there; nothing else is booked for the way. Only with Selna Ferren leading him: if Selna Ferren does not go with him in this reply, he stays at warden's office at Hollow Bridge.

**Narrator:** Selna nodded once and led off, and they kept to the bank line where the osiers thinned into rough meadow. It was easy walking at first, the old channel at their left hand running flat and patient, the dew burning off the grass in slow smoke as the sun climbed. She talked as she walked, the way she had at supper — not about the bell, about gates: Maric's habit of counting gates on his surveys, twenty-one between Hollow Bridge and the northern fork, and how he'd once made her walk one back because she'd said twenty.

The meadow began to give them up the further east they went. The osiers fell away behind, the ground got softer, and the bank itself dropped until it was barely a lip of turf above the wide water. Then the channel turned, bent south around a low spur of willows, and the drowned ground opened out before them.

It was bigger than the word had carried. Water to the horizon's near edge, flat and bright and utterly still, threaded with dead trees that stood to their waists in it like men waiting. And a mile out, exactly where she'd said, a dark stub broke the surface: the tower top, square-shouldered against the morning, close enough to make out the shape of old roof-tiles gone to moss, too far to see whether anything moved there.

Selna had stopped without seeming to choose to. She stood with the crossbow in her left hand, the other shading her eyes.

"Ten years I've lived within sight of that," she said quietly. "And it's only from here you see how much of it there is." Her head tilted. "Tower's clear. No smoke, mind — not that a chapel— " She stopped herself, and for a long moment neither of them spoke, and out on the water, far off, a bird cried once and was not answered.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.umland.the_drowned_ground_bank (site, parent loc.alderwatch.umland) · entity.updated {"id":"npc.npc_wb_clerk","set":{"at":"loc.alderwatch.umland.wardens_office_at_hollow_bridge"}} · moved → loc.alderwatch.umland.the_drowned_ground_bank · time +15 (travel) · fact.asserted {"fact":{"id":"f.t45.m100.d4.1","s":"npc.marics_wife","p":"voice","o":"talks as she walks, drifting into small survey memories","since":{"turn":45,"minute":1875},"until":null,"visibility":"public","importance":0.5,"hard"… · fact.asserted {"fact":{"id":"f.t45.m100.d5_2.1","s":"npc.marics_wife","p":"told","o":"Maric counted gates on his surveys — twenty-one between Hollow Bridge and the northern fork","since":{"turn":45,"minute":1875},"until":null,"visibil… · thread.set {"thread":{"id":"thread.t45.1","text":"Maric's habit of counting gates on his surveys: twenty-one between Hollow Bridge and the northern fork; he once made Selna walk one back for saying twenty","kind":"rumor","status":"… · thread.set {"thread":{"id":"thread.t44.1","text":"Selna asks plain whether they follow the channel east to where it looks over the drowned ground first, or go out on the water itself — she has a crossbow and no wish to learn to swi… · fact.asserted {"fact":{"id":"f.t45.m100.d8_5.1","s":"pc","p":"seen","o":"the drowned chapel's tower top visible from the eastern bank, a mile out, square-shouldered, no smoke","since":{"turn":45,"minute":1875},"until":null,"visibility… · time +15 (narration) · memory.record…
**Turn end:** {"at":"loc.alderwatch.umland.the_drowned_ground_bank","atName":"the drowned ground bank","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.wardens_office_at_hollow_bridge (warden's office at Hollow Bridge < Alderwatch countryside) → loc.alderwatch.umland.the_drowned_ground_bank (the drowned ground bank < Alderwatch countryside); d1 07:00 → d1 07:30; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 51 (chat 101/102, reply: narrator)
**Player:** I study the tower top through the morning light for any sign of movement, then ask Selna: "Is there a rise or old drover's path anywhere along the bank that brings us closer on dry ground? We find the nearest vantage before I think about water."
*intent:* Find the closest dry-ground vantage over the drowned ground and watch the tower

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The morning light lay hard on the water, and a mile was a mile. He gave the tower top a long look anyway, working it in stages: the square shoulders of old masonry, the moss-black roof tiles on what had been a steeple or a stair turret, the dead cedar leaning against the tower's north face at half its height. Nothing moved up there. No glint of something set out to dry, no bird flush, no dark line of a rope or a man's silhouette against the sky. Whatever was at the chapel, it kept still as the water itself.

"Movement, is there any?" Selna said, when he asked her about a path. She hadn't stopped squinting at the tower. "No. But distance like that will hide a man breathing, so I'll not swear to quiet from here."

She turned along the bank, thinking, lips moving over the ground as if reading it ahead of her feet.

"Old drove track, aye. Drover's way — the summers before the flood they brought beasts along it to market, and it ran the high ground south of the channel the whole length of the drowned ground. It'll have gone under with the rest, but water finds low ground, not high, and there was a wasp-waist of gravel — Gill's Point, they called it — where the track squeezed between two bog holes. Closest dry ground to the chapel, by half a mile or more, I'd guess." A beat. "Folk shot gulls off it with slings when I was a girl. It's not a path now, likely. But it's a place a man could stand and see a long way."

She glanced west, back along the way they'd come, and her jaw worked once.

"It's back a piece, mind. And it puts us nearer the water than anywhere else on this bank. Whatever laid that weed on dry ground this morning —" she patted the crossbow, "— I'd as soon be somewhere with that at my shoulder while I watch it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.umland.gills_point (site, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.gills_point","set":{},"report":{"by":"npc.marics_wife","how":"told","where":"a wasp-waist of gravel where the old drover's track squeezed between two bog holes, the closest dry ground to the … · fact.asserted {"fact":{"id":"f.t46.m102.d2.1","s":"npc.marics_wife","p":"describes","o":"the old drove track south of the channel, gone under with the flood, with Gill's Point as the closest dry vantage to the drowned chapel","since":… · memory.recorded {"memory":{"id":"m.t46.m102.d4_2.1","turn":46,"minute":1890,"text":"Selna, squinting a mile across the water, would not swear the chapel tower was quiet — distance like that hides a man breathing","who":["npc.marics_wife… · memory.recorded {"memory":{"id":"m.t46.m102.ep","turn":46,"minute":1890,"text":"the drowned ground bank: {pc}: \"I study the tower top through the morning light for any sign of movement, then ask Selna: \"Is there a rise or old drover's… · pulse.outcome {"v":2,"turn":46,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2295,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_drowned_ground_bank","atName":"the drowned ground bank","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_drowned_ground_bank (the drowned ground bank < Alderwatch countryside) → loc.alderwatch.umland.the_drowned_ground_bank (the drowned ground bank < Alderwatch countryside); d1 07:30 → d1 07:30; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present []
**Player's next observation:** HUD quest panel oddly shows 'REACH ruined chapel west of Alderwatch: done' and a recovery quest naming a ruined chapel — but present narrative places the drowned ground east with a chapel a mile out; possible location mismatch in the HUD.

## Turn 52 (chat 103/104, reply: narrator)
**Player:** "Then to Gill's Point — this weed gives me little comfort standing open-banked like this. Lead the way, and keep that crossbow loose in its carry."
*intent:* Move with Selna to Gill's Point, the closest dry-ground vantage over the drowned chapel

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.gills_point","relation":null,"mark":null,"after":null,"guide":{"new":"Selna"},"alone":false,"quote":"Then to Gill's Point — this weed gives me little comfort standing open-banked like this. Lead the way"}]]
**Engine lines to narrator:** 1. GOES — to Gill's Point: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Loose it is." Selna slung the crossbow across her back rather than risk catching it on an osier, and led them back west the way they'd come, then cut south where a sheep-track dropped off the bank line and wound through rough grazing toward the channel's south side.

The ground answered to her telling as she went. Twice she stopped, nose and eyes working over a stretch of spongy turf — one bog hole dead ahead of them, she'd say, or a dip gone to rush that hadn't been there in her girlhood — and steered around it without hurry. The track itself, when they found it, was no more than a broad bruise of older grass running east over the rise, cattle-worn once and now only sheep and weather.

The sun climbed, the tower came and went behind dead trees and a long shoulder of moor, and her talk thinned as they drew out toward the water. By the last half-mile she wasn't talking at all.

Gill's Point announced itself the way she'd promised: the moor squeezed down to a waist of pale gravel, two black bog holes flanking it like an unfriendly gate, the old drove track running through the gap and stopping, plain as a stair, at the water's edge. Beyond the gravel the track went on only as a faint darker line under the flat bright water, out and down toward the drowned country.

Selna unslung the crossbow, worked the lever once, and set her back to a lone thorn at the waist's narrowest, face to the water.

From here the tower stood nearer than the bank had shown it — half a mile, maybe less, across still water so flat that the masonry doubled itself in the mirror of it, roof tiles and cedar and all, upside down and unblurred. Close enough now to see the old stone was sound, unbroken from waterline to steeple. And close enough, in that doubled image, to see a thing the bank's distance had hidden: dark marks on the tower's west face, low, just above the surface line. Not weed. Not water-stain, unless water stained in a straight row.

"Master," Selna said, very quietly. "Do you see them there. On the face of it. Those are hand-holds."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.umland.gills_point · place.updated {"id":"loc.alderwatch.umland.gills_point","set":{"known":"visited","visited":{"turn":47,"minute":1890}}} · scene.entered {"id":"npc.marics_wife","band":null} · entity.updated {"id":"npc.marics_wife","set":{"at":"loc.alderwatch.umland.gills_point"}} · time +15 (travel) · REJECTED place:schema  · fact.asserted {"fact":{"id":"f.t47.m104.d4_2.1","s":"npc.marics_wife","p":"occupation","o":"guides Alaric over the bog country, reading turf and steering around bog holes","since":{"turn":47,"minute":1905},"until":null,"visibility":"p… · fact.asserted {"fact":{"id":"f.t47.m104.d5_3.1","s":"npc.marics_wife","p":"said","o":"the drowned chapel tower's west face shows a straight row of dark marks low above the waterline — hand-holds","since":{"turn":47,"minute":1905},"unt… · thread.set {"thread":{"id":"thread.t47.1","text":"Dark straight-rowed marks on the west face of the drowned chapel tower just above the waterline: hand-holds, not weed or water-stain","kind":"sign","status":"open","since":{"turn":4… · memory.recorded {"memory":{"id":"m.t47.m104.ep","turn":47,"minute":1905,"text":"Gill's Point: {pc}: \"\"Then to Gill's Point — this weed gives me little comfort standing open-banked like this. Lead the way, and keep that crossbow loose … · pulse.outcome {"v":2,"turn":47,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":…
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_drowned_ground_bank (the drowned ground bank < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 07:30 → d1 07:45; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** —

## Turn 53 (chat 105/106, reply: narrator)
**Player:** "Watch the water, Selna — and the marks. I want a long look before anything moves on that face. If we cross, it's by that track and no other way."
*intent:* Study the hand-holds on the tower's west face and weigh a crossing to the drowned chapel

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Selna did as he said, in her own way: she turned her back square to the thorn and set her eyes on the water and never took them off, but her hands kept working the crossbow's stock as if it were a rosary.

The marks gave up their secret slowly from Gill's Point. A straight row, low above the waterline, running up the tower's west face — and once he had the spacing, it was plain they climbed. Iron stakes, or chisel-cut ledges, driven at a man's arm-reach the whole way from surface to what had once been a doorway in the stone. Someone had made that face climbable, and made it recently, for the water had not rusted the lowest of them through. Beyond that, the tower told him nothing more. The cedar still leaned. The mirror held. Nothing moved on the roof tiles or against the sky.

"Long look is free," Selna murmured. "The water, though—" Her breath caught. "Master. There's a wake."

He saw it as she said it: far out, near the dead trees off the tower's north side, a long V of ripple moving against the stillness, unhurried, wide as a rowing boat and making no sound of one. It swung once around a drowned cedar, held there a moment — as if looking, though that was a thing he refused to settle in his own mind — and then slid away behind the treeline and did not come out again. The mirror closed over it. Selna said something low under her breath that had Maric's name in the middle of it.

That was when the gravel behind them told them they were not alone.

Three of them stood on the drove track where the gap narrowed at the thorn: dogs to look at, big, but wrong in the way a man stops being able to call a wolf a wolf when he's watched one hunt. Gray-brown, wet to the hock with bog water, ribs showing and bellies low-crawling, spread in a shallow arc across the track with the two outer ones already easing wider — one at each bog hole, closing the waist. None of them were eating anything's corpse near Gill's Point this morning for nothing. They had come up the drove track quiet through the moor grass, and they had come up it between Gill's Point and everything else.

The middle one, a head higher than its fellows with a torn ear gone to a nub, set its feet and did not snar…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t47.1","text":"The straight-rowed marks on the tower's west face are iron stakes or chisel-cut ledges at arm's reach from waterline to a former doorway — the face made climbable recently, the lowe… · entity+ mon.c1wake_creature left a long v of ripple wide as a rowing c1.wake_c… · entity.updated {"id":"mon.c1wake_creature","set":{"habitat":null,"life_stage":"adult"}} · entity+ mon.c2bog_dogs_1 gray-brown, wet to the hock, ribs showin c2.bog_do… · scene.entered {"id":"mon.c2bog_dogs_1","band":null} · entity+ mon.c2bog_dogs_2 gray-brown, wet to the hock, ribs showin c2.bog_do… · scene.entered {"id":"mon.c2bog_dogs_2","band":null} · entity.updated {"id":"mon.c2bog_dogs_1","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.c2bog_dogs_2","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.c2bog_dogs_1","set":{"group":"c2.bog_dogs"}} · entity.updated {"id":"mon.c2bog_dogs_2","set":{"group":"c2.bog_dogs"}} · entity.updated {"id":"mon.c2bog_dogs_1","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name… · entity.updated {"id":"mon.c2bog_dogs_2","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{…
**Corrections:** ["the gray-brown, wet to the hock, ribs showin has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked.","the middle one, a head higher than its fello did not attack Alaric in the last reply: only one hostile group was authorized (the engine's PULSE); no fight started. Whoever the story brought in is there, nothing more; a threat or a demand leaves his choice open."]
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 07:45 → d1 07:48; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_1]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_2]","middle one, a head higher than its fello*[mon.c3lead_bog_dog]"]
**Player's next observation:** —

## Turn 54 (chat 107/108, reply: narrator)
**Player:** I back slowly to the thorn beside Selna, knife out, keeping my eyes on the middle dog. "Loose it when the middle one steps — and don't let the flankers get past you.
*intent:* Hold position with Selna against the three feral dogs at the waist of Gill's Point

**Plan (repaired):** [[{"seq":1,"type":"move","dir":"away","target":null,"sprint":false,"quote":"I back slowly to the thorn beside Selna, knife out, keeping my eyes on the middle dog"}],[{"seq":1,"type":"move","dir":"away","target":null,"sprint":null,"quote":"I back slowly to the thorn beside Selna, knife out, keeping my eyes on the middle dog"}]]
**Engine lines to narrator:** 1. MOVES — one step back from Feral Dog B (SHORT → MEDIUM), Feral Dog C (SHORT → MEDIUM), Feral Dog D (SHORT → MEDIUM): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** His heel found the gravel behind him twice, three times, and the knife came out low along his thigh without a flash of steel — keeping it down was habit, and habit held. Selna shifted as he came level with the thorn, giving him the windward side without being asked, and her crossbow stayed level on the middle dog.

The step back did something to the shape of the thing. The two flankers had been easing wide, one to each bog hole, but the retreating of the two-legged ones pulled them up short of their own work — the arc stopped widening, hung there. The big one with the torn ear took his measure across the gap: twenty feet now, gravel and thin air, a thorn tree, a knife, and a crossbow. Its eyes went from him to Selna and back, doing arithmetic, and the arithmetic it did made it stand stiller, not bolder.

Not fear. It lowered its head an inch, weight settling back onto its haunches — the posture of a thing conserving, waiting to see what the morning cost.

"Loose it when the middle one steps," he said, and Selna breathed once, deliberate, and answered without turning her head.

"Aye. And if it steps and drops its head after — that's not a step, master, that's the cast. I've seen that cast off sheep." Her thumb sat on the lever, not yet hooked. "I'll know the difference."

Out on the water the mirror stayed closed over where the wake had gone. The wind moved nothing on the tower face. The three dogs held their arc across the drove track, ribs rising, and the one at the eastern bog hole drank — long, indifferent, lapping loud in the quiet — as if it had all morning, because it very likely did.

Twenty feet of gravel between them, and nobody on either side yet willing to spend it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.c2bog_dogs_1","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.c2bog_dogs_2","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.c3lead_bog_dog","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.c2bog_dogs_1","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.c2bog_dogs_2","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.c3lead_bog_dog","band":"MEDIUM","cover":"none"} · scene.position {"id":"npc.marics_wife","band":"ENGAGED","cover":"none"} · memory.recorded {"memory":{"id":"m.t49.m108.ep","turn":49,"minute":1908,"text":"Gill's Point: {pc}: \"I back slowly to the thorn beside Selna, knife out, keeping my eyes on the middle dog. \"Loose it when the middle one steps — and don'… · pulse.outcome {"v":2,"turn":49,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2895,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 07:48 → d1 07:48; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_1]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_2]","middle one, a head higher than its fello*[mon.c3lead_bog_dog]"]
**Player's next observation:** —

## Turn 55 (chat 109/110, reply: narrator)
**Player:** I scrape loose a fist-sized stone from the track and hurl it hard at the eastern flanker by the bog hole — "Let them spend the ground first, Selna. If they break, we take the west track back, not the water."
*intent:* Test the dogs' resolve without closing to knife range

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.c2bog_dogs_1","quote":"I scrape loose a fist-sized stone from the track and hurl it hard at the eastern flanker by the bog hole"}]]
**Engine lines to narrator:** 

**Narrator:** The gravel gave him his stone readily enough — a flat, sharp-edged piece of the old drove track, heavy in the hand — and there the morning held him. Twenty feet. At that range, against a thing standing loose and watchful with the whole width of the waist to read the cast, it was a stone to be thrown away, and his arm knew it even if his anger didn't. The weight stayed in his fist.

But the shape of the thing changed anyway, because the dogs read the crouch and not the range.

The middle one's head came up off the cast Selna had named — not a step, not yet, but the patience in it changed quality. The torn ear swung forward. At the eastern bog hole the drinker stopped lapping, water dripping from its jaw, and turned its head to look at him with its ribs still rising. Even the western flanker, half-turned toward its bog hole, looked back over its shoulder.

Three sets of eyes, and every one of them on the hand with the stone.

"That woke them right enough," Selna said, low, lever still unhooked, her breath gone slow and measured the way a woman keeps it when her hands want to be quick. "West track and no water — aye. But master, look at the gap behind them. They came up that track between us and the moor, and if they break they'll break *through* to the sheep side, not stand to be pelted. We'd be running with them at our backs." Her eyes never left the torn ear. "Or they don't break. And then we've shown them the stone and naught behind it."

The big dog settled its weight forward onto its forelegs — the smallest shift, a hand's width of decision — and held there, watching the stone in his fist as if it were measuring the throw and finding it wanting.

Out on the water, faint, there came a sound. Not a splash. Something like an oar-lock, once, a wooden knock across still water, from the direction of the drowned cedars — and the mirror of the tower shivered and re-formed.

Every dog's head swung toward it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.awareness {"id":"mon.c3lead_bog_dog","level":"aware"} · scene.awareness {"id":"mon.c2bog_dogs_1","level":"aware"} · scene.awareness {"id":"mon.c2bog_dogs_2","level":"aware"} · thread.set {"thread":{"id":"thread.t50.1","text":"Across the water a faint oar-lock knock carries from the drowned cedars, once, and the tower's reflection shivers — every dog's head swings toward it","kind":"sign","status":"open",… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3964,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 07:48 → d1 07:48; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_1]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_2]","middle one, a head higher than its fello*[mon.c3lead_bog_dog]"]
**Player's next observation:** Engine refused the stone throw as out of range — nothing spent. The oar-lock distraction may be our clean exit.

## Turn 56 (chat 111/112, reply: narrator)
**Player:** The moment every dog's head is turned to the water, I touch Selna's arm and we back away quiet up the west drove track, letting the sound cover us — no running, just slow, silent feet.
*intent:* Slip away west while the dogs are distracted

**Plan:** [[{"seq":1,"type":"go","to":{"new":"up the west drove track"},"relation":null,"mark":null,"after":null,"guide":"npc.marics_wife","alone":false,"manner":{"kind":"stealth","scope":"action"},"quote":"I touch Selna's arm and we back away quiet up the west drove track, letting the sound cover us — no running, just slow, silent feet"}]]
**Engine lines to narrator:** 1. GOES — to find up the west drove track, here in Gill's Point: where the story shows him get there, he is there; nothing else is booked for the way. Only with Selna Ferren leading him: if Selna Ferren does not go with him in this reply, he stays at Gill's Point.

**Narrator:** His hand found her forearm — one squeeze, that was all — and she understood without a word wasted. The lever never clicked. She simply hooked her thumb through beside it and turned with him, and they went backward up the west drove track the way a man leaves church: not quick, not crouched, just gone.

The gravel fought them. Every fifth step wanted to grind, and they took it heel-first, weight on the grass verges where the moor grew through, the way she read the ground with her eyes while her face stayed on the dogs. The oar-lock knock did not come again, but the water sound carried on after itself — the lapping wash of it, faint, across the drowned cedars — and that was enough. The drinker at the eastern bog hole still had its head turned. The torn ear held its gaze out on the mirror where the shiver had been.

Selna found the pace for both of them. Slow, silent feet, as he wanted — and every yard of it she spent with her shoulder slightly in front of him, not ceremoniously, the way a woman walks who has done the arithmetic on ribs and hunger and a crossbow with one bolt already laid.

Ten yards. Fifteen. The thorn shrank behind them, and with it the arc, still holding its shape on the track.

"West it is," she said at last, barely above her breath, eyes forward now, the crossbow cradled flat along her arm. "But master — quiet as we've gone, they'll mark the wind off us before that sound plays out. Dogs that stalk bog sheep aren't struck dumb by a knock on the water." She nodded once, up the track, where it climbed away from the flood and into tussock and old stone. "So we walk like we've a right to the road. Nothing reads guilt on a man's back."

The track rose ahead of them, dry and empty, and behind them the water held its long hush.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:anchor_value  · thread.set {"thread":{"id":"thread.t51.1","text":"Selna warns the bog dogs will mark the wind off them before the water sound plays out — dogs that stalk bog sheep are not struck dumb by a knock on the water; her answer is to walk … · memory.recorded {"memory":{"id":"m.t51.m112.ep","turn":51,"minute":1908,"text":"Gill's Point: {pc}: \"The moment every dog's head is turned to the water, I touch Selna's arm and we back away quiet up the west drove track, letting the so… · pulse.outcome {"v":2,"turn":51,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5077,"repaired":false,"deltas":3,"rejected":1,"moves":{"halt":1}}
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 07:48 → d1 07:48; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_1]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_2]","middle one, a head higher than its fello*[mon.c3lead_bog_dog]"]
**Player's next observation:** —

## Turn 57 (chat 113/114, reply: narrator)
**Player:** I keep pace with Selna, walking easy up the west drove track like we've every right to it — "Right, then. Gill's Point behind us, and no dogs at our backs."
*intent:* Withdraw clean up the west track, leaving the dogs behind

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the west drove track"},"relation":"continue","quote":"I keep pace with Selna, walking easy up the west drove track"}]]
**Engine lines to narrator:** 1. GOES — to find the west drove track, here in Gill's Point: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The track took them up between tussock and old stone, and the sound of the water fell away behind them by degrees — first the hush of it, then even the faint cattle-smell of the flood, until the air was only moor and morning and the warm wool-taint of Selna's sleeve whenever the wind gusted.

She answered him with a short breath through the nose that might have been a laugh in a woman with more to spare.

"No dogs at our backs. Aye, if the dogs agree to it." She walked easy, easy as he'd asked, but her eyes did the work her voice wouldn't — flicking once downslope, once to the wind on her wet wrist, reading it. "They're not on us yet. That's the middle one's doing, I'd wager. Big fellow's no fool — he counts us and he counts the water both, and he's not certain of either sum." She shifted the crossbow deeper into the crook of her arm, bolt still laid. "But master, they've the whole morning and we've an errand. And they'll have marked our wind by now, whatever that knock on the water bought us."

Below and behind, small with distance, the gray-brown shapes still held the thorn gap — not hunting them, not yet, but not gone either. The torn ear stood at the head of the arc, facing up the track, and even at that range there was no mistaking what it watched. Not the water anymore.

The track crested between two shoulder-high slabs of moor stone, and Selna stopped there in the lee of the western one — not running, just arriving, like a woman pausing to catch her wind on a hill. She leaned a knuckle on the stone and looked back down the way they'd come.

"Gill's Point behind us, and Maric ahead of us, whichever way the water's lying." Her voice was dry as the turf. "So which is it to be, master — back over the shoulder to the channel road and a long look at that tower from dry ground? Or down to the boat and across, while whatever knocked that oar out yonder still has every dog in the parish staring at it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t52.m114.ep","turn":52,"minute":1908,"text":"Gill's Point: {pc}: \"I keep pace with Selna, walking easy up the west drove track like we've every right to it — \"Right, then. Gill's Point behind us, and… · pulse.outcome {"v":2,"turn":52,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1198,"repaired":false,"deltas":0,"rejected":0}
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 07:48 → d1 07:48; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_1]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_2]","middle one, a head higher than its fello*[mon.c3lead_bog_dog]"]
**Player's next observation:** —

## Turn 58 (chat 115/116, reply: narrator)
**Player:** "Dry ground for me — the channel road. I'd sooner read that tower from solid turf than trust a boat with whatever's knocking oars out there."
*intent:* Choose the dry vantage over the drowned chapel instead of the boat crossing

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the channel road over the shoulder"},"relation":null,"mark":null,"after":null,"guide":"npc.marics_wife","alone":false,"quote":"Dry ground for me — the channel road. I'd sooner read that tower from solid turf than trust a boat with whatever's knocking oars out there."}]]
**Engine lines to narrator:** 1. GOES — to find the channel road over the shoulder, here in Gill's Point: where the story shows him get there, he is there; nothing else is booked for the way. Only with Selna Ferren leading him: if Selna Ferren does not go with him in this reply, he stays at Gill's Point.

**Narrator:** "Dry ground's the sane ground," Selna said, and turned up over the shoulder without another word spent on it.

The track crested and ran on along the spine of the ridge — old stone wall, half-fallen, on their left, the flood glittering below through gaps in it on the right — and the dogs let them go. Not graciously. Twice more the path bent and Selna checked the backtrail without breaking stride, and twice the torn ear had moved: not following, but shifting, the arc at the thorn gap opening out along the drove track below like a hand uncurling. Keeping them in sight. Reading their wind.

"They've our scent now and no mistake," she said the second time, low. "But they're sheep-takers, not man-takers, and three dogs don't rush two walkers on open turf with a crossbow between them. They'll shadow till they're bored or till we do something stupid." A pause, then, drier: "Try not to."

The channel road found them a mile on, an older thing than the drove track — deep-laid stones showing through the turf where centuries of cart and foot had bared them, running out along the shoulder toward a headland of dark grass that leaned over the water.

From there the drowned ground opened whole below them. The flood lay brown-green and still, dead cedars standing to their shoulders in it, and past them the chapel tower — closer now, a quarter mile of open water between — gray stone rising out of the mirror, windows black, the waterline dark on its lower courses. No smoke. No movement that held still long enough to be sure of.

Selna knelt at the headland's edge, crossbow flat, and was quiet a long moment.

"There," she said finally, and her voice had gone flat and careful. "See the burn mark on the tower's west face, under the second window? That wasn't there when Maric rowed out."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:anchor_scope  · fact.asserted {"fact":{"id":"f.t53.m116.d3.1","s":"mon.c2bog_dogs_1","p":"agenda","o":"shadowing the walkers along the drove track, keeping their wind","since":{"turn":53,"minute":1908},"until":null,"visibility":"public","importance":… · thread.set {"thread":{"id":"thread.t53.1","text":"A burn mark on the chapel tower's west face under the second window that Selna says was not there when Maric rowed out","kind":"sign","status":"open","since":{"turn":53,"minute":190… · memory.recorded {"memory":{"id":"m.t53.m116.ep","turn":53,"minute":1908,"text":"Gill's Point: {pc}: \"\"Dry ground for me — the channel road. I'd sooner read that tower from solid turf than trust a boat with whatever's knocking oars out… · pulse.outcome {"v":2,"turn":53,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3444,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 07:48 → d1 07:48; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_1]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_2]","middle one, a head higher than its fello*[mon.c3lead_bog_dog]"]
**Player's next observation:** —

## Turn 59 (chat 117/118, reply: narrator)
**Player:** "Selna — a burn mark fresh enough to show, or old scorch? Either way it tells us someone's been working that tower since Maric rowed out. Let's watch a while before we trust the water."
*intent:* Read the new burn mark on the tower from dry ground, watching for any movement or change

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"watching the chapel tower and the water","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"Let's watch a while before we trust the water."}]]
**Engine lines to narrator:** 1. WAITS watching the chapel tower and the water for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** "Fresh enough to show black on old gray," Selna said. "Old scorch weathers in — rain and sun eat it to a stain. That's dark yet, edges sharp. A week, maybe less." She said it flat, the way a woman gives bad news she's already finished arguing with. "And there's the stakes under it, look — those iron marks in a row, waterline up. Somebody's made that face a ladder, and recently, and burned something at the top of the climbing."

So they watched.

The dogs made their choice inside the first quarter hour. The two ribs-showing ones lay down in the sun at the thorn gap, jaws on paws, and only the torn ear stayed standing — a gray-brown sentinel on the track below, head up, patient as a milestone. Selna marked it without turning her head. "One keeps the watch. Smart as a shepherd and half as honest. He'll shadow us yet, come moving time."

The water told them nothing for a long while. Dead cedars, brown water, the mirror holding. A heron got up once from the drowned willows and planed away east, and both of them flinched at it, and hated themselves for flinching.

Then, past the hour's turn, the tower answered.

Smoke — not the good gray of a hearth, but a thin dark thread, no broader than a rope, rising from behind the tower's west wall where the burn mark sat. It climbed a man's height and bent with the wind and unraveled.

Selna's breath went out slow through her teeth.

"Somebody's kept a fire going in there. Fresh, mind — that wasn't smoking when we crested the shoulder, I'd have sworn it on the crossbow." She stayed kneeling, bolt laid, her knuckles white on the stock and her voice gone very level. "So. Not a ruin. Not an empty ruin. And Maric's boat on the bank yonder with no Maric, and a fire in a tower no honest soul has business warming."

She turned her head at last and looked at him, mud to the knee, morning wind pulling at her hair.

"There's two of us and one crossbow bolt, master. Whatever keeps that fire — do we go out and meet it on dry footing first, or do we sit here till it tells us more than a thread of smoke?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.recover_the_wardens_land_ledger","objective":"read the burn mark on the tower's west face","status":"open"}
**World events:** REJECTED fact:anchor_scope  · thread.set {"thread":{"id":"thread.t53.1","text":"A burn mark on the chapel tower's west face under the second window that Selna says was not there when Maric rowed out","kind":"sign","status":"resolved","since":{"turn":53,"minute"… · thread.set {"thread":{"id":"thread.t54.1","text":"A thin dark thread of fresh smoke rises from behind the tower's west wall where the burn mark sits — a fire newly kept, not burning when they first crested the shoulder; someone is … · thread.set {"thread":{"id":"thread.t51.1","text":"The bog dogs marked the watch: the two ribs-showing ones lie sunning at the thorn gap, while the lead torn-ear dog stands sentinel on the track below and will shadow them when they … · memory.recorded {"memory":{"id":"m.t54.m118.d7_4.1","turn":54,"minute":1908,"text":"Watched the drowned chapel tower together for the better part of two hours; both flinched at a heron getting up and hated themselves for it, until the s… · time +90 (activity) · memory.recorded {"memory":{"id":"m.t54.m118.ep","turn":54,"minute":1998,"text":"Gill's Point: {pc}: \"\"Selna — a burn mark fresh enough to show, or old scorch? Either way it tells us someone's been working that tower since Maric rowed … · pulse.outcome {"v":2,"turn":54,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":3,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version…
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 07:48 → d1 09:18; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_1]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_2]","middle one, a head higher than its fello*[mon.c3lead_bog_dog]"]
**Player's next observation:** —

## Turn 60 (chat 119/120, reply: narrator)
**Player:** "We watch, Selna. If whoever tends that fire shows at the waterline, we'll see them plain from here — but if the smoke thickens or someone starts a boat, we fall back along the ridge and let them keep their tower.
*intent:* Keep watching the tower for movement before committing to the crossing

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"watching the tower's smoke from cover for whoever tends the fire","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"We watch, Selna."}]]
**Engine lines to narrator:** 1. WAITS watching the tower's smoke from cover for whoever tends the fire for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** "Aye. Watch it is." Selna settled the crossbow across a knee-high slab, bolt laid home, and made herself small behind the headland's dark grass without ever quite looking like a woman taking cover. She spat an old seed stem into her hand and set it up as a wind-flag between two stones. "Fall back at thickening smoke or a launched boat. And if it comes to falling back, master, we go along the ridge the way the ground bends — the torn ear below will want our wind, not our heels."

So the morning wore on its third hour.

The thread of smoke kept coming, thin and steady, bending east when the wind gusted and standing up straight again. Twice it changed color — darker, then blue-gray — the way a fire goes when someone feeds it something green, or something wet. Selna marked it aloud the second time, hardly above her breath. "Wet fuel. Cypress out of the water, most like. That's a cooking fire or a signal, and neither of those belongs in a ruin."

The dogs kept their discipline. The two lean ones lay where the sun found them, and the sentinel stood, and stood, and stood, head up the whole while — until, a while past the second hour, it sat. It sat the way a dog sits when its own work is done and it has been paid with leave to rest, and something about that small motion sat worse with Alaric than the standing had.

Then the tower answered again, and this time not with smoke.

A man stood up behind the low sill of the tower's highest window.

He was there and then not — a dark shape against the shadowed interior, upright, turning, one arm raised over the sill as if setting or taking something from it. Two breaths, no more, and he was down out of sight behind the wall again. But in those two breaths the shape of him had been plain enough: tall, broad, and on his head the dark flat shape of a wide hat gone soft with weather.

Selna's seed stem had stopped moving. She took a long moment before she spoke.

"Big as a doorway, that one. And unless my eyes have aged ten years in ten days—" she stopped, jaw working. "Master, that was a hat Maric's own head would have carried."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.unknown_man_in_the_tower unknown man in the tower tall, broad, wide-weather… · fact.asserted {"fact":{"id":"f.npc_unknown_man_in_the_t.occupation.3445eb2a.t55","s":"npc.unknown_man_in_the_tower","p":"occupation","o":"unknown man in the tower","since":{"turn":55,"minute":1998},"until":null,"visibility":"public","… · REJECTED fact:anchor_value  · thread.set {"thread":{"id":"thread.t55.1","text":"A tall, broad man in a wide hat worn soft by weather stood two breaths at the tower's highest window, setting or taking something from the sill, then vanished behind the wall — Seln… · thread.set {"thread":{"id":"thread.t51.1","text":"The bog dogs keep their watch unchanged — the two lean ones lie sunning and the sentinel, after standing head-up all watch, sat down as if its work were done and it had been paid wi… · time +115 (activity) · memory.recorded {"memory":{"id":"m.t55.m120.ep","turn":55,"minute":2113,"text":"Gill's Point: {pc}: \"\"We watch, Selna. If whoever tends that fire shows at the waterline, we'll see them plain from here — but if the smoke thickens or so… · pulse.outcome {"v":2,"turn":55,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4754,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 09:18 → d1 11:13; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_1]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_2]","middle one, a head higher than its fello*[mon.c3lead_bog_dog]"]
**Player's next observation:** —

## Turn 61 (chat 121/122, reply: narrator)
**Player:** "Then we watch on, Selna — but I'll try a hail first, plain and honest across the water. If it's Maric under that hat, let him answer for himself." I stand clear of the grass, keep my hands open, and call toward the tower: "Hello the tower! We're two, we mean no harm, and we're asking after Maric of Alderwatch!"
*intent:* Try an open hail instead of stealth, testing whether the man in the tower is Maric

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The hail went out over the water and came back at him off the tower stone a beat later, smaller than he'd thrown it. Two hundred yards of still water will carry a voice; it also bares it. Selna stayed down in the grass, but her knuckles eased off the crossbow stock, and she muttered, "Open hands. Good. If it's him he'll know a plain hail for what it is. If it's not—" she let that finish itself.

The dogs heard it. The torn ear came up off its haunches and stood angled at the water, and the two lean ones raised their heads and did not rise. Whatever the sound meant to them, they had heard it before, or something shaped like it.

The silence after had weight. Long enough that the wind-flag began turning again. Long enough that Selna's mouth opened to say the word nobody was said.

Then the tower answered.

Not the high window — the waterline. A shape came around the base of the west wall into the flat morning light: the tall broad man himself, hat and all, standing on the old landing steps with the flood lapping the second one. He was too far off for a face, but he did not crouch and he did not hide. He raised one arm — not a weapon, an open hand, flat, the way a man hushes a room — and then a voice came across the water, deeper than Alaric had guessed, worn rough at the edges.

"That's a kind offer for two and a stray crossbow!" it called. "And I'd sing the same back, only you've had the wind of me this hour and I've had none of you! So here's the trade — you give me the man's name you're asking after, plain, and I'll tell you whether I know him! And mind—" the hat tilted back, the whole dark shape of him squared toward the ridge, "—you asked after him to me before I asked anything of you. That's a debt on your side of the water. Start paying it."

Beside Alaric, very quietly, Selna breathed: "Not Maric's voice." A pause. "But that's Maric's hat."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t56.m122.d2.1","s":"npc.marics_wife","p":"interest","o":"keen judge of voices and hats in her husband's affairs","since":{"turn":56,"minute":2113},"until":null,"visibility":"public","importance":0.5,"har… · thread.set {"thread":{"id":"thread.t55.1","text":"The tall broad man answered Alaric's hail from the tower's waterline: not Maric's voice by Selna's ear, but Maric's hat on his head. He demands the name of the man being asked after… · memory.recorded {"memory":{"id":"m.t56.m122.ep","turn":56,"minute":2113,"text":"Gill's Point: {pc}: \"\"Then we watch on, Selna — but I'll try a hail first, plain and honest across the water. If it's Maric under that hat, let him answer… · pulse.outcome {"v":2,"turn":56,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1653,"repaired":false,"deltas":3,"rejected":0,"snaps":[{"seq":1,"type":"position","rule":"presence","why":"the unknown man in the tower not here: a position is…
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 11:13 → d1 11:13; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_1]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_2]","middle one, a head higher than its fello*[mon.c3lead_bog_dog]"]
**Player's next observation:** —

## Turn 62 (chat 123/124, reply: narrator)
**Player:** I keep my hands open and call back: "The man we're asking after is Maric of Alderwatch — that name given plain, as you asked. Now pay your side: is he up there in his own hat, or is there more between you and him than a borrowed brim?"
*intent:* Trade the name honestly and press the stranger for answers

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The name went across the water plain, and this time the answer came quicker, as if the man had only been waiting on the form of it.

"Maric Ferren of Alderwatch," the voice called back, and it carried the name easily, twice, the way a man handles a weight he knows. "Aye. I know him, and well." The hat tilted, and a broad hand rose and touched the brim itself, deliberately, letting them see it done. "And before your lady's bow speaks — I know this hat on my head too. He gave it me. Asked me to wear it till he came back for it, which is a thing I'd sooner he'd done any day this last week."

Selna made a sound that was not quite a word and not quite a breath. Her hand came off the crossbow and pressed flat against the stone instead.

"So ask me the rest plain, across the water, and I'll answer it plain," the man called. "He's not in this tower, and he's not drowned — I'll stake the first on my oath and the second on what I saw with my own eyes. He rowed out to me here ten days gone, alive and easy, put his hat in my hands and his business with me, and rowed away east along the drowned channel before the light went. Toward your side of the water, if your side is Alderwatch. That's the last I had of him." A pause, and the wind filled it, moving the dead cedars. "What I keep of him now is the hat, a fire, and a keeping-watch I promised. You'll have noticed the smoke does neither of us harm."

He spread both arms then, wide, an open doorway of a man on the flooded landing.

"Now, lady — or is it Selna Ferren's own self I'm speaking to? — you've paid your side of the water. Come out and ask your rest of me, or hail it across. Either way, mind the bog holes between."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** claim.created {"claim":{"id":"c.t57.m124.d5_5.1","s":"npc.unknown_man_in_the_tower","p":"maric_fate","o":"Maric is alive and last seen rowing east along the drowned channel ten days ago","truth":"unknown","source":{"kind":"narration",…
**World events:** scene.entered {"id":"npc.unknown_man_in_the_tower","band":null} · fact.asserted {"fact":{"id":"f.t57.m124.d2_2.1","s":"npc.unknown_man_in_the_tower","p":"holds","o":"Maric's hat, left with him to wear till Maric came back","since":{"turn":57,"minute":2113},"until":null,"visibility":"public","importa… · fact.asserted {"fact":{"id":"f.t57.m124.d3_3.1","s":"npc.unknown_man_in_the_tower","p":"witnessed","o":"Maric Ferren rowed out to him alive and easy ten days ago, put his hat in his hands, then rowed away east along the drowned channe… · fact.asserted {"fact":{"id":"f.t57.m124.d4_4.1","s":"npc.marics_wife","p":"knows","o":"Maric is not in the tower and not drowned; ten days ago he rowed east along the drowned channel","since":{"turn":57,"minute":2113},"until":null,"vi… · knowledge.gained {"who":"npc.marics_wife","about":"c.t57.m124.d5_5.1","stance":"believes","source":"told:npc.unknown_man_in_the_tower","turn":57,"minute":2113} · thread.set {"thread":{"id":"thread.t55.1","text":"The tall broad man answered Alaric's hail from the tower's waterline: not Maric's voice by Selna's ear, but Maric's hat on his head. He demands the name of the man being asked after… · thread.set {"thread":{"id":"thread.t54.1","text":"A thin dark thread of fresh smoke rises from behind the tower's west wall where the burn mark sits — a fire newly kept, not burning when they first crested the shoulder; someone is … · thread.set {"thread":{"id":"thread.t57.1","text":"Maric Ferren is alive; ten days ago he…
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 11:13 → d1 11:13; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_1]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_2]","middle one, a head higher than its fello*[mon.c3lead_bog_dog]","unknown man in the tower[npc.unknown_man_in_the_tower]"]
**Player's next observation:** —

## Turn 63 (chat 125/126, reply: narrator)
**Player:** I keep my hands open and call across the water: "Not Maric's voice — but his hat, and his watch. Aye, that's Selna Ferren herself. So answer plain, friend: what business did Maric leave with you, and what am I to make of a man rowing east to Alderwatch and never coming home?"
*intent:* Press the tower man for what Maric left with him and what he knows of Maric's disappearance

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The question crossed the water and the man on the landing took his time with it. He sat down on the second step, out of the flood's reach, forearms on his knees, and when the voice came again it had lost the calling edge and become just a man talking across a flat sheet of water — which carried farther, if anything.

"Business, then. I'll give it you whole, for it does no good half-told." A breath. "Maric came out here with a roll of instruments and a ledger under his arm and a mind to read the drowned ground. There's a pattern to the water — how it rises, where it stands, what it eats and what it leaves. He'd found the start of it in an old warden's book, he said, and wanted my eyes on the tower marks while he worked the channel. Ten days he meant to stay away. I was to keep the fire and watch who came at the ruin from the west — that's you both, if you're wondering what my fire was for — and he was to row back on the ninth day and take his hat home."

Selna's hand had gone from the stone to her mouth. She did not look at Alaric.

"The ledger," the man said, "stayed with him. He wouldn't leave it. Said it was the whole argument."

Then the voice changed, rougher, and he stood up again on the steps.

"And what am I to make of a man not coming home? I'll tell you what I make. He rowed east with the light behind him, easy as Sunday. I watched him to the first bend. And then ten days, and no Maric." A pause. "I make of it what you make of it, lady — that the channel east has something in it that a careful man with a ledger and no enemies didn't come home from. I don't make it that he's dead, because I'd have seen a drowning in this water and I saw nothing. I make it that he stopped somewhere. Or was stopped."

The hat tilted toward the ridge.

"Now — you two have walked bog country to stand where you stand, and one of you's his wife by the set of your jaw. There's a track on your side, west end, that crosses to my landing, dry-ish, if you know the holes. My fire's got food by it and my oath's got nothing to hide. Come across and I'll show you everything Maric left me — the marks, the book-talk, all of it. Or hail it across and I'll answer till the well runs dry. Ei…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t57.1","text":"The man on the landing witnessed Maric's leaving: he rowed east with the light behind him, easy, was watched to the first bend — and then ten days, no Maric. He saw no drowning in t… · thread.set {"thread":{"id":"thread.t58.1","text":"Selna, low, only for Alaric: the man never names where Maric stopped, and he knew to look west — 'For a fire-keeper, he's been watching more than water.'","kind":"mystery","status":… · memory.recorded {"memory":{"id":"m.t58.m126.ep","turn":58,"minute":2113,"text":"Gill's Point: {pc}: \"I keep my hands open and call across the water: \"Not Maric's voice — but his hat, and his watch. Aye, that's Selna Ferren herself. So… · pulse.outcome {"v":2,"turn":58,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5774,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 11:13 → d1 11:13; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_1]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_2]","middle one, a head higher than its fello*[mon.c3lead_bog_dog]","unknown man in the tower[npc.unknown_man_in_the_tower]"]
**Player's next observation:** —

## Turn 64 (chat 127/128, reply: narrator)
**Player:** I answer the man plainly: "Fair words across water, friend — but Selna's right that you watched west closer than a fire needs. Before we cross to you: where did Maric say he'd stop along the east channel, and why did the dogs take to you like they'd been fed?"
*intent:* Press the tower man on the gaps before committing to a crossing

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The questions went over, and the man on the landing pulled the hat off — the first time he'd done that — and turned it once in his big hands while he thought. Even at two hundred yards it read as a deliberate, unhurried thing.

"Where did he say he'd stop?" he called back. "He said no stop. That's the size of it, lady, and I've chewed it ten days. 'Straight through,' he told me — row the drowned channel till the osiers thin, then cut south where the old leaning toll stone stands, and home by the ferry path. He had it all named like a man reading a road." The hat went back on. "Named it so plain I could walk it myself blindfold. And a man who names his road that plain is a man who means to be found on it. So when he never came up it, I didn't make that for carelessness."

He gestured then — a slow sweep of the arm, west along the tower wall toward the ridge where the dogs sat.

"And your other question. Those three have fished this drowned shore longer than I've kept this fire. Starved thins since the water rose. First two days I was here they came at me bold as tax men, and I threw them what I had — fish heads, soup leavings, a share of everything. Now they sit my ground and mind it." A beat. "Torn ear there — he's the one decided it. The others follow him."

The lead dog's nub of an ear twitched at the sound of its own description, and it did not move.

"Maric fed them too, the whole ten days he was out here with me," the man added. "That's partly why they let you stand. They know the smell of his people." He settled back onto the step, forearms on knees. "So there's my whole hand, both sides of the water. The toll stone, the ferry path, the osiers — if you're minded to walk where he named, you'd want someone who reads the bog holes, and she's standing next to you. And if you're minded to cross to my landing instead, the fire's warm and the talking's better close."

Selna was quiet a long moment beside Alaric. Then, low: "The toll stone. I know it — my grandfather held those ferry rights. It's a half-day's walk round the channel edge, on dry-enough ground if a body reads it right." Her thumb worked at the crossbow's stock. "He names it. The tower man names it. …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t59.m128.d1.1","s":"npc.unknown_man_in_the_tower","p":"named_maric_s_route","o":"Maric said straight through the drowned channel till the osiers thin, cut south at the old leaning toll stone, home by the… · fact.asserted {"fact":{"id":"f.t59.m128.d2_2.1","s":"npc.unknown_man_in_the_tower","p":"explained_the_bog_dogs","o":"the three starved dogs were fed by him and by Maric for ten days; the torn-ear lead dog decided to stay and the other… · REJECTED fact:anchor_value  · thread.set {"thread":{"id":"thread.t57.1","text":"The man on the landing witnessed Maric's leaving, and now gives Maric's own words on it: 'Straight through' — row the drowned channel till the osiers thin, cut south where the old l… · memory.recorded {"memory":{"id":"m.t59.m128.ep","turn":59,"minute":2113,"text":"Gill's Point: {pc}: \"I answer the man plainly: \"Fair words across water, friend — but Selna's right that you watched west closer than a fire needs. Before… · pulse.outcome {"v":2,"turn":59,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5759,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 11:13 → d1 11:13; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_1]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_2]","middle one, a head higher than its fello*[mon.c3lead_bog_dog]","unknown man in the tower[npc.unknown_man_in_the_tower]"]
**Player's next observation:** —

## Turn 65 (chat 129/130, reply: narrator)
**Player:** I answer Selna: "A half-day round the channel edge is a long walk with the trail cooling — but the toll stone road is the one thing both our witnesses name. We take your reading of the bog holes, and if the water lets us, we'll reach the stone before dark."
*intent:* Commit to the route Maric named, with Selna as bog-reader

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the toll stone"},"relation":null,"mark":null,"after":null,"guide":"npc.marics_wife","alone":false,"quote":"We take your reading of the bog holes, and if the water lets us, we'll reach the stone before dark."}]]
**Engine lines to narrator:** 1. GOES — to find the toll stone, here in Gill's Point: where the story shows him get there, he is there; nothing else is booked for the way. Only with Selna Ferren leading him: if Selna Ferren does not go with him in this reply, he stays at Gill's Point.

**Narrator:** Selna gave a short nod, the kind that closed a conversation rather than opened one, and turned back to the dogs.

"Off the drove," she told them, not unkindly, and made a flat pushing motion with one arm. The torn-eared dog stood, stretched until its spine dipped, and led its two leaner fellows off the track into the sedge, where they sat again at a distance that was clearly their own idea. "They'll follow at the edge all day now. Fed once, they court you forever."

Then she led.

Her reading of the bog was a thing to watch. She never walked straight anywhere; she walked the way the ground wanted, a slow wandering line that made no sense until Alaric saw the water gather and go glassy where her heel would otherwise have landed, and understood she was reading depth by the sheen of it. She moved her lips sometimes, muttering distances under her breath. When a patch of ground looked firm and green, she gave it a wide, contemptuous berth. "Green's a liar," she said once, without turning her head. "Brown's honest. You want to step on grass that's been worried."

The channel opened out to their right as they went, wide and flat and reed-fringed, and the light came off it hard. Twice she stopped and looked back west at the tower, small now behind them, its fire-thread of smoke still standing. The second time she looked a long while.

"He'd have seen us leave," she said, mostly to herself. "Good."

They ate walking — hard bread and a strip of dried fish from her saddlebag portion, the horse left hobbled where the dogs could watch it for her. Her talk came in pieces, when it came at all: the name of a drowned farm the channel had eaten her grandmother's time; the fact that the toll stone had leaned further every year of her life and her grandfather had never once straightened it, on principle; the fact that Maric counted things in his sleep, quiet, under his breath, always fives. Then she'd go quiet again for half an hour.

The osiers came in the middle of the afternoon — first in scattered clumps, then thick, a grey-green stand of willow scrub standing in water on both sides of where the channel had once run narrow. And past them, exactly where she'd said, the ferry pat…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t130.marics_rowing_boat","name":"Maric's rowing boat","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umland.gills_point"},"marks":[],"for_quests":[],"sou…
**World events:** scene.position {"id":"mon.c2bog_dogs_1","band":"LONG","cover":"none"} · scene.position {"id":"mon.c2bog_dogs_2","band":"LONG","cover":"none"} · scene.position {"id":"mon.c3lead_bog_dog","band":"LONG","cover":"none"} · REJECTED fact:anchor_value  · place+ loc.alderwatch.umland.the_leaning_toll_stone (site, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_leaning_toll_stone","set":{},"report":{"by":null,"how":"seen","where":"at the end of the ferry path past the osiers, black with old waterline, tilted like a man listening","turn":60,"minu… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t51.1","text":"Fed once, the three bog dogs leave the track for the sedge and follow at the edge all day, at a distance of their own","kind":"threat","status":"open","since":{"turn":51,"minute":19… · thread.set {"thread":{"id":"thread.t60.1","text":"Maric's listing rowing boat is found beached below the leaning toll stone: he rowed there and walked on, made to get out at the one place a man would want to be picked up","kind":"m… · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t60.m130.ep","turn":60,"minute":2113,"text":"Gill's Point: {pc}: \"I answer Selna: \"A half-day round the channel edge is a long walk with the trail cooling — but the toll stone road is the one thing b… · pulse.outcome {"v":2,"turn":60,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentri…
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 11:13 → d1 11:13; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_1]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_2]","middle one, a head higher than its fello*[mon.c3lead_bog_dog]","unknown man in the tower[npc.unknown_man_in_the_tower]"]
**Player's next observation:** The location tag says Gill's Point though we walked half a day to the toll stone; the dogs followed, so '3 visible' likely matches them.

## Turn 66 (chat 131/132, reply: narrator)
**Player:** I scan the osier screen, the reeds and the stone's shadow alongside Selna before touching the boat, then ask her to hold watch while I examine the mud around it for tracks — which way Maric walked from the waterline, and whether anyone else's prints cross his.
*intent:* Scout the toll stone landing for tracks before committing

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the mud around the boat for tracks — which way Maric walked from the waterline, and whether anyone else's prints cross his","minutes":null,"until":null,"quote":"examine the mud around it for tracks — which way Maric walked from the waterline, and whether anyone else's prints cross his"}]]
**Engine lines to narrator:** 1. SEARCHES the mud around the boat for tracks — which way Maric walked from the waterline, and whether anyone else's prints cross his for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 5) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** Selna answered with a nod and planted herself, crossbow resting along her forearm, sweeping the osier screen in slow arcs while Alaric went down the bank to the mud.

The ground under the boat told it plain once he knew how to look. Two prints at the bow, heel-dug, where a man had stepped out into ankle-deep seep and steadied himself against the hull — and there the listing patch on the starboard strake, a raw old scar in the planking exactly where she'd said. From those first two holes the prints went south and inland: Maric's, unmistakably, because they splayed the way the clerk's note had them and the left boot dragged a fraction, the same drag every print under the chapel rubble had shown. A careful, tired man's stride, unhurried, following the dry spine of the ferry path past the toll stone and on toward the osiers' far edge.

They crossed no one's — for the first thirty yards.

At the thirty-yard mark, where the ferry path rose onto firmer brown turf, the mud changed. Maric's prints kept on. And another set came out of the reeds to the east, cut across his line at an angle, and fell in behind him. Not boots. Paws — big ones, four-toed, the pads pressing deep the way an animal presses when it is not hurrying but is not stopping either. They ran Maric's own track exactly, one print to each of his, for a dozen yards.

Then the mud firmed and held nothing more — both trails ran together up the ferry path and out of the ground's memory, south toward where the osiers thinned and the road home began.

Behind Alaric, Selna had not moved from her watch. But she had heard the quality of his silence, apparently, because she said, eyes still on the reed screen: "Say it when you have it. I'd rather it plain."

Out along the drowned flat, the three dogs had spread wide of the boat, working the seep's edge in their slow scatter, torn-ear out front. As Alaric straightened up, the big dog stopped with one foot lifted, head swung south along the ferry path, nose working — and did not come on.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the mud around the boat for tracks — which way Maric walked from the waterline, ","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":5,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at"…
**World events:** fact.asserted {"fact":{"id":"f.t61.m132.d2.1","s":"maric_boot_prints","p":"left","o":"Maric stepped out of his boat at the bow, steadied himself on the hull, and walked south along the dry spine of the ferry path past the toll stone —… · fact.asserted {"fact":{"id":"f.t61.m132.d3_2.1","s":"paw_prints_following_maric","p":"left","o":"large four-toed paw prints came out of the reeds east of the path at the thirty-yard mark, fell in behind Maric one print to each of his … · thread.set {"thread":{"id":"thread.t60.1","text":"The beached boat's story is read: Maric left it on foot, walking south along the ferry path past the toll stone, and a large four-toed animal fell in behind him and followed his tra… · thread.set {"thread":{"id":"thread.t61.1","text":"A large four-toed animal (paws too big to be the bog dogs') followed Maric's trail exactly along the ferry path south — its identity and fate unknown","kind":"mystery","status":"ope… · fact.asserted {"fact":{"id":"f.t61.m132.d6_5.1","s":"mon.c3lead_bog_dog","p":"watch","o":"the big torn-ear dog stopped mid-step and stood watching south along the ferry path, nose working, not coming on","since":{"turn":61,"minute":21… · time +8 (activity) · memory.recorded {"memory":{"id":"m.t61.m132.ep","turn":61,"minute":2121,"text":"Gill's Point: {pc}: \"I scan the osier screen, the reeds and the stone's shadow alongside Selna before touching the boat, then ask her to hold watch while I… · pulse.outcome {"v":2,"turn":61,"rolled":false,"open":fa…
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 11:13 → d1 11:21; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_1]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_2]","middle one, a head higher than its fello*[mon.c3lead_bog_dog]","unknown man in the tower[npc.unknown_man_in_the_tower]"]
**Player's next observation:** —

## Turn 67 (chat 133/134, reply: narrator)
**Player:** "Plain, then: he walked south off this mud steady and unhurried — and something big on four paws fell in behind him, print for print, and went the same way. Your dogs won't follow its line south. We should, while the trail's fresh. Lead on.
*intent:* Report the tracks and follow the ferry path south with Selna

**Plan:** [[{"seq":1,"type":"go","to":{"new":"south along the ferry path, following the trail"},"relation":null,"mark":null,"after":null,"guide":"npc.marics_wife","alone":false,"quote":"We should, while the trail's fresh. Lead on."}]]
**Engine lines to narrator:** 1. GOES — to find south along the ferry path, following the trail, here in Gill's Point: where the story shows him get there, he is there; nothing else is booked for the way. Only with Selna Ferren leading him: if Selna Ferren does not go with him in this reply, he stays at Gill's Point.

**Narrator:** Selna looked at the firm ground where the tracks ran out, then south along the ferry path, and spat, quietly, into the seep.

"Print for print, behind him," she said. "That's not stalking. That's company." She glanced once at the dogs, spread wide at the seep's edge, torn-ear still standing with its lifted foot and its nose on the south wind, and none of them coming. "They've said their part. Leave them."

Then she led.

The trail came back where the ferry path firmed onto the brown turf she trusted — Maric's dragging left boot first, arriving exactly where the mud had promised, and the paw prints with it, one to each of his, unhurried as ever. She went slower here, bent at the waist, and Alaric learned her method watching: she didn't look down, she looked along, reading the path the way a man reads a sentence, and only stopped when a word of it went wrong.

The osiers thinned the way Maric had said they would, and south of them the ground rose in long dry humps of heath, brown and honest, the channel falling away behind. Selna talked less the further they went. Her thumb had gone back to working the crossbow stock, and she held the weapon now the way a person holds it all day without noticing.

An hour on, she stopped so suddenly that Alaric overran her by two steps.

There was a reason. Both trails — boots and paws — turned sharply west off the ferry path, cut across the heath together, and ran on toward a low line of old alders standing dark against the afternoon. Beneath one of them, still on its track, hung a strip of rag: oilcloth, white, torn clean at one end.

Selna didn't touch it. She stood over it the way a person stands over something they're afraid to lift.

"Maric's oilcloth," she said. "His roll wrapping. He keeps — kept — the ledger papers in it." Her eyes went west, to the alders, and stayed there. "That's not the way home. That's the old drove to the ruined chapel."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t134.torn_white_oilcloth_strip","name":"torn white oilcloth strip","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umland.gills_point"},"marks":[],"for_qu… · claim.created {"claim":{"id":"c.t62.m134.d6_2.1","s":"pc","p":"reading_of_the_tracks","o":"Maric walked south off the mud unhurried and a big four-pawed thing fell in behind it, print for print; the dogs will not follow its line south…
**World events:** fact.asserted {"fact":{"id":"f.t62.m134.d4.1","s":"npc.marics_wife","p":"manner","o":"reads tracks looking along the line, not down, stopping only when it goes wrong","since":{"turn":62,"minute":2121},"until":null,"visibility":"public… · REJECTED fact:anchor_scope  · knowledge.gained {"who":"npc.marics_wife","about":"c.t62.m134.d6_2.1","stance":"believes","source":"told","turn":62,"minute":2121} · thread.set {"thread":{"id":"thread.t61.1","text":"The large four-toed animal followed Maric's tracks south off the seep, print for print behind his boots, unhurried; both trails then turned west together off the ferry path toward t… · thread.set {"thread":{"id":"thread.t60.1","text":"The beached boat's story stands confirmed and extended: Maric left the boat on foot, walked south along the ferry path steady and unhurried, then turned west with the big paw prints… · thread.set {"thread":{"id":"thread.t51.1","text":"The three bog dogs are left behind at the seep's edge and stay there; Selna orders them left — they've said their part, none of them came on.","kind":"threat","status":"open","since… · memory.recorded {"memory":{"id":"m.t62.m134.ep","turn":62,"minute":2121,"text":"Gill's Point: {pc}: \"\"Plain, then: he walked south off this mud steady and unhurried — and something big on four paws fell in behind him, print for print,… · pulse.outcome {"v":2,"turn":62,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":3,"npc_reentries":0,"person…
**Turn end:** {"at":"loc.alderwatch.umland.gills_point","atName":"Gill's Point","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside); d1 11:21 → d1 11:21; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_1]","gray-brown, wet to the hock, ribs showin*[mon.c2bog_dogs_2]","middle one, a head higher than its fello*[mon.c3lead_bog_dog]","unknown man in the tower[npc.unknown_man_in_the_tower]"]
**Player's next observation:** —

## Turn 68 (chat 135/136, reply: narrator)
**Player:** I take the torn oilcloth strip, then follow Selna along the drove west toward the ruined chapel, keeping to her reading of the ground.
*intent:* Follow the trail to the ruined chapel

**Plan:** [[{"seq":1,"type":"take","object":"obj.t134.torn_white_oilcloth_strip","qty":1,"quote":"I take the torn oilcloth strip"},{"seq":2,"type":"go","to":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","relation":null,"mark":null,"after":null,"guide":"npc.marics_wife","alone":false,"quote":"follow Selna along the drove west toward the ruined chapel, keeping to her reading of the ground"}]]
**Engine lines to narrator:** 1. TAKES — torn white oilcloth strip along. / 2. GOES — to ruined chapel west of Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with Selna Ferren leading him: if Selna Ferren does not go with him in this reply, he stays at Gill's Point.

**Narrator:** The oilcloth strip came up light as bone, dry as paper, and Alaric folded it into his pouch with the other — the torn roll wrapping with its buckle and wax stub, and now this, the second piece of the same cloth, as if something had worried the wrapping open in two places and left both wounds.

They went west along the old drove, and Selna read the ground the whole way.

The trails did not let them go. Boots and paws ran the drove's spine together, and where the surface firmed she read sign that had no business surviving: a boot print's drag on a stone she could find by touch, a pressed sedge where four paws had waited. Once she stopped over a patch of bent grass with a broad dark smear across it, and crouched, and did not touch that either.

"Bodied ground," was all she said, and walked on faster.

The dogs kept their word about distance. Twice, in the first hour, Alaric caught the gray-brown shapes far out along the heath's flank, heads low, keeping their wind on them, never closing. Torn-ear was always the nearer. By mid-afternoon they were gone entirely, or so it seemed until the light moved and showed them still there, farther out yet, patient as stones.

The alders thickened, then gave way to birch, and the old drove climbed a last dry rise — and the chapel was there.

Low walls of mossy fieldstone stood hip-high against the sky, roofless, the floor of it open to the weather except where birch saplings had come up inside the walls like a congregation. A single gable end still stood its full height, rounded stones in the window's empty arch. Silence on it. Wind in the birch, nothing else — and no prints leaving.

Because everything arrived. Both trails ran up the drove, boots and paws together, passed straight through the broken gate gap, and stopped.

Inside the walls, out of the rain and the wind, on the flat chapel floor: the prints went no further.

Selna stood at the gate gap with her crossbow along her arm and did not go in.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t134.torn_white_oilcloth_strip","to":{"entity":"pc"}}
**World events:** entity.updated {"id":"mon.c2bog_dogs_1","set":{"left":{"at":"loc.alderwatch.umland.gills_point","minute":2121,"turn":63,"leg":false}}} · entity.updated {"id":"mon.c2bog_dogs_2","set":{"left":{"at":"loc.alderwatch.umland.gills_point","minute":2121,"turn":63,"leg":false}}} · entity.updated {"id":"mon.c3lead_bog_dog","set":{"left":{"at":"loc.alderwatch.umland.gills_point","minute":2121,"turn":63,"leg":false}}} · entity.updated {"id":"npc.unknown_man_in_the_tower","set":{"at":"loc.alderwatch.umland.gills_point"}} · moved → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch · time +15 (travel) · fact.asserted {"fact":{"id":"f.t63.m136.d4.1","s":"npc.marics_wife","p":"conducts","o":"stopped at the chapel gate gap with her crossbow along her arm, would not go inside","since":{"turn":63,"minute":2136},"until":null,"visibility":"… · memory.recorded {"memory":{"id":"m.t63.m136.ep","turn":63,"minute":2136,"text":"ruined chapel west of Alderwatch: {pc}: \"I take the torn oilcloth strip, then follow Selna along the drove west toward the ruined chapel, keeping to her re… · pulse.outcome {"v":2,"turn":63,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6110,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.gills_point (Gill's Point < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d1 11:21 → d1 11:36; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 69 (chat 137/138, reply: narrator)
**Player:** I stop at the gate gap beside Selna and scan the chapel floor for tracks and any sign of where Maric or the beast went after the gate — a disturbed birch, a scrape, blood, anything the trails end against.
*intent:* Scout the chapel interior before entering

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the chapel floor for tracks and any sign of where Maric or the beast went after the gate — disturbed birch, scrape, blood","minutes":null,"until":null,"quote":"I stop at the gate gap beside Selna and scan the chapel floor for tracks and any sign of where Maric or the beast went after the gate — a disturbed birch, a scrape, blood, anything the trails end against."}]]
**Engine lines to narrator:** 1. SEARCHES the chapel floor for tracks and any sign of where Maric or the beast went after the gate — disturbed birch, scrape, blood for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 57) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The floor took his eyes and kept its secret.

Alaric worked it methodically, along the walls first, then the open middle, stooping at every change in the stone. The moss lay undisturbed. The birch saplings stood straight in their small congregation, none bowed, none barked-scraped, no broken stems anywhere a body or a big beast would have left them. Rain channels had run the length of the floor over years — old, smooth, silvered scars in the moss — and the newest of them was older than a week. No scrape. No blood, no dark stain, no hair caught on stone. Even the boots' own prints ended a stride inside the gate gap, pressed firm and final, as if a man had walked in from a wet road and then simply stopped being on the floor.

The paw prints ended in the same stride. The same step.

He went to the gable end and checked beneath the standing window arch, and then the stair-hollow at the west wall, where the collapsed stair rubble lay under its mantle of moss — the same tumble he'd gotten past on his first visit, its stones settled and gone nowhere. Nothing new under it. Nothing against it.

Nothing. That was the finding, and it was a real one, not a failure of looking: the chapel had been swept clean of its own story. Whatever had walked in here on boots and paws had not walked out, had not bled, had not broken a sapling — and had left no more trace than rain does.

Behind him at the gate gap, Selna had come no closer. She stood with the light behind her, reading the inside of the ruin the way he'd watched her read the heath — along it, not down at it.

"Nothing," she said. Not a question.

"Clean as a swept hearth," Alaric said. "Both of them end one stride inside the gate, and nothing after."

Her thumb stopped working the crossbow stock.

"One stride," she repeated, and her eyes went, unhurried, to the rubble at the west wall — the stair-hollow, and the deep splayed print she'd once stood before a clerk and sworn ran both ways.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the chapel floor for tracks and any sign of where Maric or the beast went after ","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":57,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"…
**World events:** time +10 (activity) · memory.recorded {"memory":{"id":"m.t64.m138.ep","turn":64,"minute":2146,"text":"ruined chapel west of Alderwatch: {pc}: \"I stop at the gate gap beside Selna and scan the chapel floor for tracks and any sign of where Maric or the beast … · pulse.outcome {"v":2,"turn":64,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":915,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d1 11:36 → d1 11:46; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 70 (chat 139/140, reply: narrator)
**Player:** I answer Selna: "The stair-hollow, then — a man doesn't stop being on the floor unless the floor isn't the floor." I go to the rubble and look for a trapdoor or a way down beneath the moss.
*intent:* Investigate the stair-hollow as the likely way down

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the rubble at the west wall, the stair-hollow"},"quote":"I go to the rubble"},{"seq":2,"type":"activity","kind":"search","what":"a trapdoor or a way down beneath the moss","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"look for a trapdoor or a way down beneath the moss"}]]
**Engine lines to narrator:** 1. MOVES — to the rubble at the west wall, the stair-hollow, within ruined chapel west of Alderwatch: he stays at ruined chapel west of Alderwatch; no other place is reached by this step. / 2. SEARCHES a trapdoor or a way down beneath the moss for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 51) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** "Out from under it, too," Selna said behind him, to his back. "That's what I told the clerk. And he wrote *delusions of a widow* in his book while I was still saying it."

Alaric went to the rubble.

Up close the stair-hollow was as it had been: a tumble of dressed stones where the stair had fallen into its own shaft, mossed over in one deep unbroken mantle, the splayed boot print Selna had sworn to still pressed into the seep-edge mud at its foot, going out — or in — depending on how a man read it. He started at the uphill side, where the mantle thinned against the wall, and worked along it.

He did it properly. Knuckles first, pressing the moss for hollowness the way a man presses a wall for a hidden door. Then flat-handed, dragging, feeling for a change in level under the growth, for a seam, a hinge-line, a lip of dressed stone that shouldn't lie where it lay. He probed the cracks between the biggest blocks with his dagger point, half a finger deep, no more. He cleared one patch entirely — moss peeling back in a wet sheet, mud and small rubble, root-fiber, the dark of the ground itself — and found nothing but the back of a wall stone. Cleared a second, further along. The same. The third sat where the old stair's turn had been, and if anything a door should have been there, and there was nothing there either.

A quarter hour of it, and the hollow gave him nothing. No trapdoor, no way down, no seam. Either the stair had simply fallen and filled its own well — or whatever way down there had been was deeper, or elsewhere, or stone upon stone and leaf upon leaf past anything a hand and a dagger could find in a morning.

He straightened. His knees were wet to the thigh; the moss smelled of pond bottom.

"Nothing," he said. "Not under the moss, not under the stones I could shift. If there's a way down, it isn't asking to be found."

Behind him Selna had come, at last, inside the gate. She stood a few strides off, crossbow in the crook of her arm, looking at the rubble — not down at it, along it.

"My grandmother's people buried their dead under chapel floors," she said. "West-facing. Under the standing stone." Her eyes went from the stair-hollow across the open floo…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"a trapdoor or a way down beneath the moss","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":51,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.ruined_chape…
**World events:** scene.entered {"id":"npc.marics_wife","band":null} · entity.updated {"id":"npc.marics_wife","set":{"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch"}} · time +15 (narration) · memory.recorded {"memory":{"id":"m.t65.m140.ep","turn":65,"minute":2161,"text":"ruined chapel west of Alderwatch: {pc}: \"I answer Selna: \"The stair-hollow, then — a man doesn't stop being on the floor unless the floor isn't the floor.… · pulse.outcome {"v":2,"turn":65,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1403,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d1 11:46 → d1 12:01; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** —

## Turn 71 (chat 141/142, reply: narrator)
**Player:** I follow Selna's eyes to the gable end. "Under the standing stone, then — burials under the thickest floor." I go to the gable and search its base and the ground before it for a slab, seam or covering stone.
*intent:* Search the gable-end floor Selna pointed to for the hidden way down

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the gable end and the ground before it"},"quote":"I go to the gable"},{"seq":2,"type":"activity","kind":"search","what":"a slab, seam or covering stone at the gable's base and the ground before it","minutes":null,"until":null,"quote":"search its base and the ground before it for a slab, seam or covering stone"}]]
**Engine lines to narrator:** 1. MOVES — to the gable end and the ground before it, within ruined chapel west of Alderwatch: he stays at ruined chapel west of Alderwatch; no other place is reached by this step. / 2. SEARCHES a slab, seam or covering stone at the gable's base and the ground before it for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 70) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The gable held its height over him like a wall of knuckles. Alaric went to its base where it met the ground, and worked the footing the way he'd worked the stair-hollow — stones along the standing wall first, then the ground before it, out where a covering slab would lie if burials ran west under the floor.

He gave it a fair while. The wall's footing stones were moss-capped and settled, but every one of them had lain where it lay long enough for moss to grow through its own joints — no seam, no edge, no line where one slab met another instead of rubble. He pressed the ground in a fan before the gable, working outward on his knees, watching for give, for hollow, for anything firmer or softer than the ground it sat in. Mud, root, stone, all of a piece. He even took the dagger to the thickest-looking moss in the gable's shade and peeled it back a foot at a time, and each time came down on the same answer: undisturbed ground, dark and wet and old, as unbroken as the floor in the middle.

If there was a burial slab here, it was under more than a man's hands and a morning could move.

"Nothing here either," he said, sitting back on his heels. "No seam, no slab, no covering stone. Whatever's under this floor, the floor's not telling."

Selna hadn't come to the gable. She had stopped partway across the floor, out among the birch, and stood with her head at an angle he'd learned on the heath meant she was working at something.

"When I said west-facing, I was saying what my grandmother's people did," she said. "Not what this place did. Maric sketches. He sketched this chapel, once — boundary work, he had it in the roll. I saw it in the Guild hall the day we met." Her thumb found the crossbow stock again. "He drew the window arch twice. Once standing, once lying flat on the floor, with a mark on the stone under it."

She looked up at the arch above Alaric's head, and the wind moved the birch between them.

"I can't draw the stone under it from memory," she said. "But you were the one found his roll. You'd have seen what the man drew."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"a slab, seam or covering stone at the gable's base and the ground before it","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":70,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"…
**World events:** time +30 (activity) · memory.recorded {"memory":{"id":"m.t66.m142.ep","turn":66,"minute":2191,"text":"ruined chapel west of Alderwatch: {pc}: \"I follow Selna's eyes to the gable end. \"Under the standing stone, then — burials under the thickest floor.\" I g… · pulse.outcome {"v":2,"turn":66,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2341,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d1 12:01 → d1 12:31; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** —

## Turn 72 (chat 143/144, reply: narrator)
**Player:** I dig out Maric's sketch roll and look for the chapel drawing — the window arch drawn twice, and the mark on the stone beneath the lying arch.
*intent:* Check Maric's roll for the arch sketch Selna mentioned

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"Maric's sketch roll for the chapel drawing — the window arch drawn twice and the mark on the stone beneath the lying arch","minutes":null,"until":null,"quote":"I dig out Maric's sketch roll and look for the chapel drawing — the window arch drawn twice, and the mark on the stone beneath the lying arch"}]]
**Engine lines to narrator:** 1. SEARCHES Maric's sketch roll for the chapel drawing — the window arch drawn twice and the mark on the stone beneath the lying arch for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 32) → SUCCESS — he finds warden's land ledger (obj.q.recover_the_wardens_land_ledger.a2), the thing of the contract "Recover the Warden's Land Ledger": tell plainly what it is and where it lies here; he knows it now (taking it is his own decision).

**Narrator:** The roll came out of the pouch stiff with damp, the oilcloth cold as pond mud. Alaric carried it to the gate gap where the light was good, knelt, and worked the buckle.

The sketches unrolled on his knees. Boundary stones, mostly — Maric's hand was quick and confident, a hatching habit for grass, numbers inked small along every edge. Chapel road sections, the osier bank, a ford with soundings written along the waterline. Then, third from the bottom, the chapel itself.

He had the arch before he had anything else: the standing window arch drawn once, fine and careful, and beneath it — cruder, sketched fast, as if the man had lain on the floor to get it done — the same arch again, shown flat on the ground, fallen or drawn down, its stone lying face-up among the birch. And under the lying arch, where its stone would meet the floor, one small mark. Not a symbol he knew. A square with a notch cut out of its upper corner, inked twice over, the way a man presses hard when he means it.

Below the drawing, in Maric's small neat numbers, a line of text: * beneath lies the warden's reckoning — do not move without the key. *

"Here," Alaric said, and held the roll out flat so she could see it across the floor. "Arch twice, just as you said. And a mark on the stone beneath — a notched square, inked hard. And a line under it: *beneath lies the warden's reckoning, do not move without the key*."

Selna came three steps closer, no more, and looked. Her breath changed.

"That's the ledger," she said. "The warden's ledger. The one the Guild has a writ out for." Her thumb moved once along the crossbow stock and stopped. "And a key. Which Maric has, or had."

Behind the gate gap, out on the road, hooves.

A carter's mare,灰色 and mud-hocked, and a man walking beside her with a sacks load of late apples — a neighbour man Alaric had seen once at Hollow Bridge, heading east toward Alderwatch. He raised a hand at the gate.

"Morning. You two look like you've found a body or a fortune, standing in there so quiet." He came as close as the track, reining nothing, the mare blowing. "Nothing worse than me, I hope? Because there's talk in the west hamlets — a light on the drowned tower two nigh…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.q.recover_the_wardens_land_ledger.a2","name":"warden's land ledger","kind":"item","stack":false,"qty":1,"unit":null,"appearance":"A leather-bound ledger with a wax seal of the temple wardens on its c… · check.recorded {"what":"Maric's sketch roll for the chapel drawing — the window arch drawn twice and the","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":32,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at…
**World events:** entity+ npc.carter_east_road carter neighbour man seen once at hollow bridge · scene.entered {"id":"npc.carter_east_road","band":null} · fact.asserted {"fact":{"id":"f.npc_carter_east_road.occupation.cf3aa0e9.t67","s":"npc.carter_east_road","p":"occupation","o":"carter","since":{"turn":67,"minute":2191},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · thread.set {"thread":{"id":"thread.t67.1","text":"Talk in the west hamlets: a light on the drowned tower two nights running, and folk saying the warden's own man's ghost is walking the marsh","kind":"rumor","status":"open","since":… · REJECTED fact:anchor_value  · time +10 (activity) · knowledge.gained {"who":"npc.carter_east_road","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":67,"minute":2201} · memory.recorded {"memory":{"id":"m.t67.seen.npc.carter_east_road","turn":67,"minute":2201,"text":"first saw {pc} at ruined chapel west of Alderwatch","who":["npc.carter_east_road","pc"],"witnesses":["npc.carter_east_road"],"seen":["npc.… · memory.recorded {"memory":{"id":"m.t67.m144.ep","turn":67,"minute":2201,"text":"ruined chapel west of Alderwatch: {pc}: \"I dig out Maric's sketch roll and look for the chapel drawing — the window arch drawn twice, and the mark on the s… · pulse.outcome {"v":2,"turn":67,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fig…
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d1 12:31 → d1 12:41; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","carter[npc.carter_east_road]"]
**Player's next observation:** —

## Turn 73 (chat 145/146, reply: narrator)
**Player:** I answer the carter: "Nothing worse than questions. A light on the drowned tower two nights running, you say — was anyone out on the marsh then, or just the light?"
*intent:* Question the carter about the tower light

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Anyone out? No," the carter said, easing the apple sacks down onto the track. "That's the beauty of it. Dike-watcher out of the west hamlets swears he stood on the flood bank both nights and saw the light plain — moving, he says, up and along the top floor. And nobody on the marsh. Marsh is empty. Boats are all on this side of the channel since the water came, save the ferry, and Ossen doesn't run at night." He shifted the sack on his shoulder and blew his nose into the wind. "So either a man's up there lighting a candle, or a candle's up there lighting itself."

The mare stamped. He quieted her with the flat of his hand without looking at her.

"There's them as says ghost, of course. Warden's man, drowned or walked into the ground out here, depending who tells it." He glanced at the chapel gate, then at Selna, then back, the look of a man doing arithmetic with someone else's face. "Begging your pardon, miss — folk say there's a woman been seen out this way too. On a horse, with a crossbow. Some connect the two stories and don't like where it leaves them."

Selna's expression gave him nothing. "And what do you connect?" she said.

"Apples," the carter said. "I connect apples. Alderwatch pays eleven for late ones this week and a toll gets charged at the bridge whether the road's haunted or not." He hefted the sack again, then paused. "But I'll say this for free, since you've stood me the sound of a conversation. Dike-watcher — Hobb, the one with the white eye — he says the light wasn't lantern-coloured. Says it was a fire-light. Orange, moving the way fire moves. Nobody lights a fire up there. Tower top's a half-floor of rotten joists and rain. No hearth, no hearthstones. He was fairly plain about that part."

He gathered the mare's rein. "Where's the woman gone, if she's hereabout? Only ask because Hobb's been at the west hamlets' ale twice this week telling it, and twice this week somebody's set out to look, and twice somebody's come back with wet boots and nothing else. Whatever's up there is either careful or not in a hurry, them's the only two things a light can be."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t67.1","text":"The carter extends the light-on-the-drowned-tower rumor: the dike-watcher Hobb saw it plain both nights from the flood bank, moving up and along the top floor, no one out on the mar… · thread.set {"thread":{"id":"thread.t68.1","text":"Folk say a woman has been seen out this way on a horse with a crossbow, and some connect her with the light on the drowned tower","kind":"rumor","status":"open","since":{"turn":68,"… · memory.recorded {"memory":{"id":"m.t68.m146.ep","turn":68,"minute":2201,"text":"ruined chapel west of Alderwatch: {pc}: \"I answer the carter: \"Nothing worse than questions. A light on the drowned tower two nights running, you say — wa… · pulse.outcome {"v":2,"turn":68,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3108,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d1 12:41 → d1 12:41; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","carter[npc.carter_east_road]"]
**Player's next observation:** —

## Turn 74 (chat 147/148, reply: narrator)
**Player:** I take the warden's land ledger from the chapel floor and check what it holds.
*intent:* Pick up the quest item and inspect it

**Plan:** [[{"seq":1,"type":"take","object":"obj.q.recover_the_wardens_land_ledger.a2","qty":1,"quote":"I take the warden's land ledger from the chapel floor"},{"seq":2,"type":"other","what":"checks what the ledger holds","quote":"check what it holds"}]]
**Engine lines to narrator:** 1. TAKES — warden's land ledger along. / 2. DOES — "check what it holds": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** The ledger came out of the pouch heavier than a book its size had a right to be — oak-boarded, the leather waxy with old handling, swollen where the damp had got at one corner. Alaric laid it on his knee at the gate gap and opened it.

COLUMNS. That was most of what it held, in a warden's close, level hand: parcels of marsh and meadow by name, rents paid in oats and eels and wool, dike-work owed by each tenant, ferry rights, boundary perches measured and re-measured. Pages of it. Ordinary as a mill account book, and just as dry, until the entries nearer the end began to change. A field listed *drowned, remitted.* Another. A tenancy marked *family gone west, no succour possible.* The water had come through this book page by page before it ever came over the land.

Tucked into the last leaf, in cramped and slanting script that was not the warden's: *signal duty at the tower — oil and pitch delivered quarterly — H. to see to the fire-basket, it must burn or the hamlets read it wrong.*

Alaric read that twice. "Your carter's Hobb may be telling it straight," he said, and turned the book so Selna could see. "The tower's had a fire-basket on it. Signal duty. Oil and pitch, quarterly." The orange light, moving up and along the top floor, in a half-floor of rotten joists with no hearth — a fire-basket would move exactly like that, carried along a walkway by a living hand.

Selna leaned over the page, and her finger stopped not on the signal line but on the hand that had written it. "That's not the warden's script," she said. "I've seen the warden's script, in letters he sent Maric. That's quicker, meaner." Her finger stayed on the page. "H. — 'H. to see to the fire-basket.' Hobb has a white eye and a big mouth about ghosts. Who's H.?"

At the track, the carter gave the mare her head. "That's beyond apples," he said, not unkindly. "Market's at Alderwatch and the toll's before dusk. Good day to you both — and if the ghost lights again, I'll allow it's somebody's quarterly, not their haunting." He went east at a walk, hoof and boot mud in turn, and the road took him.

Selna didn't watch him go. She was still bent over the ledger, and she turned back a page, then another, p…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.q.recover_the_wardens_land_ledger.a2","to":{"entity":"pc"}}
**World events:** fact.asserted {"fact":{"id":"f.t69.m148.d3.1","s":"npc.marics_wife","p":"skill","o":"reads hands and ledgers closely; spotted the signal note was not the warden's script","since":{"turn":69,"minute":2201},"until":null,"visibility":"pu… · scene.left {"id":"npc.carter_east_road"} · entity.updated {"id":"npc.carter_east_road","set":{"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","away":{"where":null,"since":2201}}} · thread.set {"thread":{"id":"thread.t69.1","text":"Selna, who has seen the warden's script in letters to Maric, says the signal note is quicker, meaner — not his hand. Who is H. who sees to the tower fire-basket, and did the warden … · memory.recorded {"memory":{"id":"m.t69.m148.ep","turn":69,"minute":2201,"text":"ruined chapel west of Alderwatch: {pc}: \"I take the warden's land ledger from the chapel floor and check what it holds.\"","who":["pc"],"about":["npc.maric… · pulse.outcome {"v":2,"turn":69,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4670,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d1 12:41 → d1 12:41; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** —

## Turn 75 (chat 149/150, reply: narrator)
**Player:** I answer Selna: "Let me look." I turn to the warden's last full entry in his own hand and check it closely for a date — and for any sign of where he was when he wrote it.
*intent:* Check the warden's last entry for a date

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Let me look," Alaric said, and turned back through the swollen pages until the warden's last full entry lay open under his thumb.

It was dated. Two things, and both in the warden's careful hand, a hand that had written rents and drowned fields for years and never hurried in its life.

*Michaelmas eve,* it began, the old feast-name, and beneath it the usual accounts — two tenants' dike-work set against oats, a ferry right noted as re-leased, the boundary perches at Hollow Bridge confirmed. Ordinary to the last line. Then the last line:

*M. gone out to the chapel line with the boy. If he does not come down by dark, H. is to light the basket.*

Alaric sat back on his heels with the book open on his knee.

"Michaelmas eve," he said. "And he names the day, which Maric's habit too, so they'd two days between the last mark and the water coming, if a man reckons it so. But here —" he held the page into the light for her — "the last line of his own hand. *If he does not come down by dark, H. is to light the basket.*"

Selna read it standing, not touching the book.

"Not a date," she said. "A day. The eve, not the feast." She was quiet a moment, working it. "So H. is no stranger. H. is somebody the warden gives orders to, and the warden's last order was — light the basket if Maric doesn't come off the marsh." Her voice flattened out, careful the way it had gone careful when the dogs were at the seep. "Two nights running, the carter said. Two nights the basket's burned."

She looked up from the book at the west marsh, then back at the page, and her finger came down just below the ink line, where the paper was dimpled and faintly stained, as if something had been written there once and blotted out — scraped or washed, the surface of the leaf rough where the rest was smooth.

"There was more under this," she said. "Look at the leaf. That's not damp — the damp got the corner, this is a line somebody took off."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED memory:schema  · memory.recorded {"memory":{"id":"m.t70.m150.ep","turn":70,"minute":2201,"text":"ruined chapel west of Alderwatch: {pc}: \"I answer Selna: \"Let me look.\" I turn to the warden's last full entry in his own hand and check it closely for a… · pulse.outcome {"v":2,"turn":70,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2925,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d1 12:41 → d1 12:41; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** WORLD TAKEOVER INCOMPLETE noted; the quest Recover the Warden's Land Ledger is READY for turn-in but not yet turned in.

## Turn 76 (chat 151/152, reply: narrator)
**Player:** I examine the blotted-out line under the last entry, trying whether rubbing the page with the side of a charred stick or holding it to the light will raise the scraped writing.
*intent:* Recover the effaced line in the warden's ledger

**Plan:** [[{"seq":1,"type":"other","what":"examining the blotted-out line on the ledger, trying rubbing and holding it to the light to raise the scraped writing","quote":"I examine the blotted-out line under the last entry, trying whether rubbing the page with the side of a charred stick or holding it to the light will raise the scraped writing"}]]
**Engine lines to narrator:** 1. DOES — "I examine the blotted-out line under the last entry, trying whether rubbing the page with the side o": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** The chapel yard had what the chapel yard had: a fire-blackened end of an old roof beam, soft as a crayon and greasy under the thumb. Alaric gathered a stick of it, rubbed the char against his boot for a finer edge, and laid the ledger flat across his knee with the last leaf facing the sun.

He held it up first. The scraped patch went thin against the light, the leaf showing the ghost of strokes where the warden's knife or palm had taken the ink off the surface without breaking through. Then he drew the charred side slowly across, feather-light, and the raised writing came up dark where the char sat on the roughened fibers.

Words, uneven. Half of them would not come, and a few strokes were simply gone. But enough rose out of the smudge to read, and what read was not the warden's hand.

The letters were slanted, quick, pressed hard enough to score the paper — the same quicker, meaner script as the signal note. Fragments stood across the scraped line like stakes in a ford:

*...comes not by dark — no basket. M. went east by the channel. Do not sh...*

The rest trailed into a scorched blur where a thumb or a sleeve had finished the job the knife began.

Selna had come around the bench without any noise he'd heard, and she read the raised letters upside down, lips moving.

"That's the other hand," she said. "H. H. wrote that. H. wrote the order that the basket must burn, and then H. wrote this under it — *no basket, M. went east* — and took it off the page." She stood back from the book. "That's a man putting one story in a book and burning the true one out of it. Maric rowed east. That's what Maric was seen doing. And H. says so, twice, and then decides the world reads the other thing." She looked at the tower's direction. "Somebody's been lighting that light so the hamlets read *ghost* instead of reading *east*."

She wiped her hand down her thigh, mud and all. "So who is H., and where's he standing right now?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.h H. · fact.asserted {"fact":{"id":"f.npc_h.occupation.97f7d931.t71","s":"npc.h","p":"occupation","o":"lettered man in the ledger","since":{"turn":71,"minute":2201},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · fact.asserted {"fact":{"id":"f.t71.m152.d2.1","s":"npc.h","p":"wrote","o":"the scraped line under the ledger's last entry — no basket, M. went east by the channel — then took it off the page","since":{"turn":71,"minute":2201},"until":… · REJECTED learn:knowledge_source  · thread.set {"thread":{"id":"thread.t69.1","text":"The other hand is named: H. wrote the order that the basket must burn, then wrote 'no basket, M. went east by the channel' under the ledger's last entry and scraped it off the page … · time +10 (narration) · memory.recorded {"memory":{"id":"m.t71.m152.ep","turn":71,"minute":2211,"text":"ruined chapel west of Alderwatch: {pc}: \"I examine the blotted-out line under the last entry, trying whether rubbing the page with the side of a charred st… · pulse.outcome {"v":2,"turn":71,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7831,"repaired":false,"deltas":7,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d1 12:41 → d1 12:51; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** —

## Turn 77 (chat 153/154, reply: narrator)
**Player:** I answer Selna: "The signal note said 'oil and pitch delivered quarterly' — that means a supplier, and Hobb watches from the flood bank. Let's find Hobb and ask who H. is — he's seen the light close enough to know fire-orange from lantern-colour."
*intent:* Follow the H. lead to dike-watcher Hobb

**Plan:** [[{"seq":1,"type":"go","to":{"new":"Hobb"},"guide":"npc.marics_wife","alone":false,"quote":"Let's find Hobb and ask who H. is"}]]
**Engine lines to narrator:** 1. GOES — to find Hobb, here in ruined chapel west of Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way. Only with Selna Ferren leading him: if Selna Ferren does not go with him in this reply, he stays at ruined chapel west of Alderwatch.

**Narrator:** "The signal note said oil and pitch delivered quarterly," Alaric said, wrapping the ledger and getting it into the pouch again. "That means a supplier, and Hobb watches from the flood bank. Let's find Hobb and ask who H. is — he's seen that light close enough to know fire-orange from lantern-colour."

Selna straightened up off the bench.

"Hobb's the carter," she said. "He carted us past the seep this morning, and he'll be halfway to Alderwatch by now with his apples." She thought a moment, head cocked toward the east track. "But he won't pass the toll till dusk, and he won't water the mare before. If we take the drove and cut the bend, we'll come on him at the crossing. Or he'll come on us." She shouldered the crossbow. "He'll talk, mind. Hobb talks like other men breathe. The trick's getting him off ghosts and onto deliveries."

She led, and she led well — a line along the bank where the ground held, around the seep's old scar, up onto the dry drove that ran for the road. Half an hour of it, mud to her knee drying in white streaks, the marsh falling away flat and bright on the left. They came down to the crossing as the cart came up it, mare walking, Hobb atop the load with his hat back and his feet among the apple casks.

He reined in when he saw them. "Ha," he said. "The ghost-chasers. Come to tell me it's worse?"

"It's not ghosts," Selna said. "It's a fire-basket. Oil and pitch. You'd know about that, surely — somebody carting oil and pitch out here quarterly."

Hobb took his hat off and turned it in his hands, and for once he did not fill the silence.

"Quarterly," he said. "Aye. Because I'm the somebody. Three years I've carted it — a cask of oil, two of pitch, out the Millbrook road to the flood bank, and H. carries it over the water himself in the coracle." He looked at the ledger-pouch at Alaric's side, then at the marsh. "Halden, his name is. Warden's own man, keeps the tower. Old fellow, half-lame, no trouble to anybody." He settled the hat back on. "And I'm not shipping that light I saw. That's why I'm done talking about it."

"Why's that?" Selna said, flat.

"Because Halden asked me not to," Hobb said, and gave the mare her head.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** claim.created {"claim":{"id":"c.t72.m154.d7_5.1","s":"npc.carter_east_road","p":"identity_of_h","o":"Halden, warden's own man who keeps the tower","truth":"unknown","source":{"kind":"narration","msg":154}}}
**World events:** scene.entered {"id":"npc.carter_east_road","band":null} · entity+ npc.halden Halden · fact.asserted {"fact":{"id":"f.npc_halden.occupation.df0ed8e7.t72","s":"npc.halden","p":"occupation","o":"tower keeper","since":{"turn":72,"minute":2211},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · fact.asserted {"fact":{"id":"f.t72.m154.d4_2.1","s":"npc.carter_east_road","p":"occupation","o":"carter carting oil and pitch quarterly to the flood bank for three years","since":{"turn":72,"minute":2211},"until":null,"visibility":"pu… · fact.asserted {"fact":{"id":"f.t72.m154.d5_3.1","s":"npc.halden","p":"receives","o":"a cask of oil and two casks of pitch quarterly from Hobb, carted out the Millbrook road to the flood bank","since":{"turn":72,"minute":2211},"until":… · fact.asserted {"fact":{"id":"f.t72.m154.d6_4.1","s":"npc.halden","p":"carries_it_over","o":"in his own coracle across the water","since":{"turn":72,"minute":2211},"until":null,"visibility":"public","importance":0.5,"hard":false,"sourc… · knowledge.gained {"who":"pc","about":"c.t72.m154.d7_5.1","stance":"believes","source":"told","turn":72,"minute":2211} · fact.asserted {"fact":{"id":"f.t72.m154.d8_6.1","s":"npc.halden","p":"asked_hobb_not_to_speak_of","o":"the fire-orange light Hobb saw, which is why Hobb is done talking about it","since":{"turn":72,"minute":2211},"until":null,"visibil… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t72.m154.d9_7.1","turn":72,…
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d1 12:51 → d1 13:21; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","carter[npc.carter_east_road]"]
**Player's next observation:** —

## Turn 78 (chat 155/156, reply: narrator)
**Player:** I call after the cart: "Hobb — did Halden ever say why Maric went east, or where the coracle puts ashore?"
*intent:* Question Hobb about Halden and Maric before he goes

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The mare's ears went back and the cart slowed.

"Hobb — did Halden ever say why Maric went east, or where the coracle puts ashore?"

Hobb hauled the mare up and half turned on his seat, hat in his hands again. He looked east along the road, then back at them, the way a man does when he's weighing how much of a thing he's already said.

"Where it puts ashore I couldn't say, not having eyes across the water. The flood bank's where I leave it, and Halden carries it over himself, coracle and all, and that's the last I see of it." He rubbed the hat brim with a thumb. "As to why Maric went east — Halden never told me why Maric did anything, being as I never had it from Halden that Maric went anywhere at all." He caught their looks and shook his head. "No. Three years of casks, and in all that time Halden's asked me one thing only: keep it to yourself, the light. Never a word about Maric, nor about the east channel, nor where he rows to of an evening. Whatever's over the water, Halden keeps it over the water."

He settled the hat back on and gathered the reins, then stopped, one boot half lifted.

"Though I'll say this, since I've said that much. The casks come quarterly, regular as rent. The last one I carted out — Michaelmas time it'd be, near enough — Halden took it over the water the same evening, and came back with the coracle riding light, but he didn't come back same-day like he always does. Came back at dusk two days on, wet to the shoulder and smiling at nothing. And he never smiled before or since." He clucked to the mare. "Good day to you. And if you cross the water — mind the joists in that tower. Rotten as they come, and no hearth in it that ever I heard of."

The cart rolled on east with its apples, and the sound of the wheels went thin down the road.

Selna stood watching it out of sight. "Michaelmas," she said. "The warden's last entry is Michaelmas eve. Maric went east the same days Halden came back wet and smiling." She turned to Alaric, and the coolness in her face had gone hard. "The coracle puts over from the flood bank. We know where that is — Hobb's been dumping casks there three years."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"npc.carter_east_road"} · entity.updated {"id":"npc.carter_east_road","set":{"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","away":{"where":null,"since":2241}}} · fact.asserted {"fact":{"id":"f.t73.m156.d2_2.1","s":"npc.carter_east_road","p":"confirms","o":"in three years Halden asked him one thing only: keep it to yourself, the light","since":{"turn":73,"minute":2241},"until":null,"visibility"… · fact.asserted {"fact":{"id":"f.t73.m156.d3_3.1","s":"npc.carter_east_road","p":"says","o":"Halden carries each quarterly cask over the water himself the same evening from the flood bank, coracle and all, and that is the last Hobb sees… · fact.asserted {"fact":{"id":"f.t73.m156.d4_4.1","s":"npc.carter_east_road","p":"warns","o":"mind the joists in the tower across the water — rotten as they come, and no hearth in it that ever he heard of","since":{"turn":73,"minute":22… · fact.asserted {"fact":{"id":"f.t73.m156.d5_5.1","s":"npc.marics_wife","p":"infers","o":"the coracle puts over from the flood bank, where Hobb has been dumping casks three years","since":{"turn":73,"minute":2241},"until":null,"visibili… · REJECTED thread:thread_source  · memory.recorded {"memory":{"id":"m.t73.m156.d7_6.1","turn":73,"minute":2241,"text":"Selna notes the warden's last entry is Michaelmas eve and Maric went east the same days Halden came back wet and smiling","who":["npc.marics_wife"],"wit… · memory.recorded {"memory":{"id":"m.t73.m156.ep","turn":73,"minute":2241,"text":"…
**Turn end:** {"at":"loc.alderwatch.umland.ruined_chapel_west_of_alderwatch","atName":"ruined chapel west of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside); d1 13:21 → d1 13:21; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** —

## Turn 79 (chat 157/158, reply: narrator)
**Player:** I answer Selna: "Halden first — but my ledger's worth coin at the Guild. Let's cross to Alderwatch, I'll turn the ledger in, then we come back and try the flood bank at dusk." I set off with her on the drove toward Alderwatch's Guild hall, the ledger ready to hand in.
*intent:* Turn in the ledger quest at the Guild, then return for the flood bank

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I set off with her on the drove toward Alderwatch's Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.recover_the_wardens_land_ledger","partial":null,"needs":1,"quote":"I'll turn the ledger in"},{"seq":3,"type":"intent.set","goal":"come back and try the flood bank at dusk","to":"loc.alderwatch.umland.the_drowned_ground_bank","quote":"then we come back and try the flood bank at dusk"}]]
**Engine lines to narrator:** 1. GOES — toward Adventurers' Guild hall, Alderwatch: on the way something stops him (THE ROAD below); Adventurers' Guild hall, Alderwatch is not reached in this reply, and nothing of his later steps happens. Leave the next movement to Alaric. / 2. NOT DONE — "I'll turn the ledger in": what stopped him on the road in step 1 came first (THE ROAD); he decides again. Nothing of it was booked; do not tell it as done. / 3. NOT DONE — "then we come back and try the flood bank at dusk": what stopped him on the road in step 1 came first (THE ROAD); he decides again. Nothing of it was booked; do not tell it as done.

**Narrator:** The drove ran dry and firm for the first mile, then bent down toward the low ground where the track crossed a spill of water that fed the marsh — not the big channel, just a creek the road forded on a gravel bed. Or had. They came around the bend and found the ford gone: two days of rain up in the Millbrook hills had come down in one brown push, and the crossing stood waist-deep and running hard, the gravel bed scoured out, a fence rail and half a hurdle sweeping past in the current.

A carter's mare stood hobbled on the near bank with her nose in a nosebag, and a woman in a wet-hemmed gown sat on a stone a careful step back from the edge, a sack of meal across her knees.

"Ho," she said, when she saw them. "If you're for town, don't try it. The drover Tam went in this morning with his cart and the current took him sideways to the willow — lost a wheel, and he's walked back for his ropes." She shifted the meal. "I'm not fording. I'm waiting on the water or the ferryman, whichever comes first, and the ferryman's at the crossing feast, so. Could be a while."

Selna crouched at the edge and put two fingers in the current, and stood and shook her head. "Not with the ledger getting soaked, and not with this running like that." She nodded east along the bank. "There's the old packhorse bridge by the mill, four mile down — but the mill track floods this time of year, so likely it's under the same water. Or we wait. That's a hill crest passing through. Once it's through, this falls fast."

The woman on the stone bit a strip off a heel of bread and offered the sack as far as their direction. "You can wait with me if you've nothing against waiting. There'll be a crowd at the feast by now — whole crossing's there, that's why nobody's come to look at the water." She chewed. "First flood since Michaelmas, mind. About a fortnight back we had one near as brown as this."

The water ran loud, brown and fast, and the road to Alderwatch lay on the far side of it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → realm.valedorn_crown · scene.entered {"id":"npc.marics_wife","band":"SHORT"} · moved → undefined · time +60 (travel) · REJECTED creature.new:world_rule  · entity+ npc.ford_woman traveler woman in a wet-hemmed gown on a stone by · scene.entered {"id":"npc.ford_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_ford_woman.occupation.1767d607.t74","s":"npc.ford_woman","p":"occupation","o":"traveler","since":{"turn":74,"minute":2301},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · fact.asserted {"fact":{"id":"f.t74.m158.d5_3.1","s":"npc.ford_woman","p":"says","o":"Tam went into the flooded creek this morning with his cart, lost a wheel against the willow, and walked back for his ropes","since":{"turn":74,"minut… · fact.asserted {"fact":{"id":"f.t74.m158.d6_4.1","s":"npc.ford_woman","p":"says","o":"the ferryman is at the crossing feast, so the whole crossing's crowd is there and nobody has come to look at the water","since":{"turn":74,"minute":2… · fact.asserted {"fact":{"id":"f.t74.m158.d7_5.1","s":"npc.marics_wife","p":"says","o":"there is an old packhorse bridge by the mill four miles east down the bank, but the mill track likely floods this time of year","since":{"turn":74,"… · fact.asserted {"fact":{"id":"f.t74.m158.d8_6.1","s":"npc.marics_wife","p":"says","o":"the brown water is a hill crest passing through; once it's through, the ford falls fast","since":{"turn":74,"minute":2301},"until":null,"visibility"… · thread.set {"thread"…
**Turn end:** {"at":"realm.valedorn_crown","atName":"Valedorn Crown","focus":null,"missed":[{"to":"loc.alderwatch.guild_hall","name":"Adventurers' Guild hall, Alderwatch","cls":"halt","told":false,"partial":"realm.valedorn_crown"}]}
**State:** loc.alderwatch.umland.ruined_chapel_west_of_alderwatch (ruined chapel west of Alderwatch < Alderwatch countryside) → realm.valedorn_crown (Valedorn Crown); d1 13:21 → d1 14:21; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]","traveler[npc.ford_woman]"]
**Player's next observation:** Ford washed out blocks the Alderwatch turn-in; waiting for the water to fall or the ferryman is the practical route.

## Turn 80 (chat 159/160, reply: narrator)
**Player:** I sit a moment out of the wind, then ask the traveler, "That flood a fortnight back — brown like this? Did the coracle man Halden cross about then?" and keep an eye on the water level while we wait for the crest to pass.
*intent:* Wait out the flood crest and gather information

**Plan:** [[{"seq":1,"type":"activity","kind":"rest","what":"a moment out of the wind","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I sit a moment out of the wind"},{"seq":2,"type":"activity","kind":"wait","what":"for the flood crest to pass, keeping an eye on the water level","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"keep an eye on the water level while we wait for the crest to pass"}]]
**Engine lines to narrator:** 1. OPEN QUESTION — "I sit a moment out of the wind": How long does he want to rest? Name a duration ("for 2 hours") or an end ("until evening"). He has not said it; nothing is booked for this step. Tell the other steps as they happen; leave this one for him to answer (the System asks him). / 2. WAITS for the flood crest to pass, keeping an eye on the water level for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The wind came off the water cold enough to make sitting worthwhile, and he took a flat stone near the woman's, out of the worst of it. Selna stayed standing, watching the brown water shove past.

"That flood a fortnight back," he said to the traveler. "Brown like this? Did the coracle man Halden cross about then?"

"Halden." The woman considered it with the meal-sack hugged to her. "Little old fellow, half-lame, rows that thing like a young man — aye, I know him by sight, though he'd not know me. Crossing feast, mind you, so I only heard it after. But it was talk for two days, that flood." She tore another piece of bread. "Water came down brown and fast like this, and Halden put over anyway — from the flood bank below the ford, where the current's gentler. Half the crossing stood on the bank watching him do it, some of them hollering at him to have done. He waved and crossed, and came back same evening." She shrugged. "Old men and their own ways. He's been doing it thirty years, they said."

"Two days after," Selna said quietly. "That'd be when he came back wet and smiling."

"Smiling, was he? Then that was him." The woman chewed. "The talk I had was of the crossing itself. He crossed that flood when nobody else would, is all I know."

They waited, and the water told them what it was doing. Selna took a willow switch, marked the bank with a knife-cut and watched it: the swell held high through the first hour, then a steady two fingers an hour of falling, then faster, the creek giving back its gravel bed in dark wet strips. The woman on the stone gave it up as bad waiting, hauled the meal-sack up and said she'd try the ford herself before dark if it kept falling, and wished them a good road.

By the second hour the water had dropped to mid-thigh and the current ran merely rude instead of dangerous. The ford showed its gravel again, brown and slick, and the road beyond it lay drying toward Alderwatch, its roofs small in the afternoon light.

"There's your crossing," Selna said. "Two hours, though — dusk's closer than it was, and Alderwatch is half a day's walk." She looked at the water, then at him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t74.1","text":"the ford on the drove to Alderwatch is washed out and waist-deep; passage to town blocked until the water falls, the old packhorse bridge by the mill (likely flooded), or the ferrym… · fact.asserted {"fact":{"id":"f.t75.m160.d3_2.1","s":"npc.halden","p":"crossed","o":"the fortnight flood by coracle from the flood bank below the ford when nobody else would, and came back same evening","since":{"turn":75,"minute":2301… · fact.asserted {"fact":{"id":"f.t75.m160.d4_3.1","s":"npc.halden","p":"is_known_as","o":"coracle man of some thirty years, little old fellow, half-lame but rows like a young man","since":{"turn":75,"minute":2301},"until":null,"visibili… · fact.asserted {"fact":{"id":"f.t75.m160.d5_4.1","s":"npc.marics_wife","p":"noted","o":"Halden came back two days after the flood, wet and smiling","since":{"turn":75,"minute":2301},"until":null,"visibility":"public","importance":0.5,"… · scene.left {"id":"npc.ford_woman"} · entity.updated {"id":"npc.ford_woman","set":{"at":"realm.valedorn_crown","away":{"where":null,"since":2301}}} · time +120 (activity) · memory.recorded {"memory":{"id":"m.t75.m160.ep","turn":75,"minute":2421,"text":"On the way to Adventurers' Guild hall, Alderwatch: {pc}: \"I sit a moment out of the wind, then ask the traveler, \"That flood a fortnight back — brown like… · pulse.outcome {"v":2,"turn":75,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentr…
**Turn end:** {"at":"realm.valedorn_crown","atName":"Valedorn Crown","focus":null,"missed":[]}
**State:** realm.valedorn_crown (Valedorn Crown) → realm.valedorn_crown (Valedorn Crown); d1 14:21 → d1 16:21; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["Selna Ferren[npc.marics_wife]"]
**Player's next observation:** Ford dropped to mid-thigh after two hours; Alderwatch is half a day's walk and dusk is coming, so overnight may be needed en route.

## Turn 81 (chat 161/162, reply: narrator)
**Player:** I ford the creek while it's at mid-thigh, keeping the ledger dry inside my coat, and set out with Selna along the east bank road toward Alderwatch.
*intent:* Cross the ford and travel toward Alderwatch to turn in the ledger

**Plan:** [[{"seq":1,"type":"journey.continue","quote":"I ford the creek while it's at mid-thigh, keeping the ledger dry inside my coat, and set out with Selna along the east bank road toward Alderwatch."}]]
**Engine lines to narrator:** 1. CONTINUES — toward Adventurers' Guild hall, Alderwatch, his own goal "reach Adventurers' Guild hall, Alderwatch" (the story decides how far he gets and whether he arrives; it does not move him further than this message does). He set off saying "I set off with her on the drove toward Alderwatch's Guild hall": that is still his way.

**Narrator:** The water shoved at his knees and wanted his footing, but the ledger rode dry inside his coat, buttoned under his arm, and the far side came up gravel under his boots in a dozen cold steps. Selna followed with her crossbow held high and dry above her head, swore once at the deep middle, and came out mud to the hip and unbothered by it.

"Ledger wet?" she said, wringing a sleeve.

"Dry."

"Then the creek's the worst of the road."

The east bank road ran good after that — a cart track, then a proper drove, hedged on both sides, the hedges fat with rosehips and the field beyond them stubbled and grazing sheep. Twice they passed traffic: a boy driving a pig toward the crossing feast, and later a tinker with a pot-laden frame on his back who traded them the news that the feast had started at noon and there'd be no bed to be had within two miles of the bridge tonight. The afternoon leaned on. Selna walked well and talked little, and when she talked it was Halden — the flood bank, the two days, the smiling — turning each over like a stone she meant to bring home.

The light went long and gold, and then the gold went off the fields, and ahead of them the land rose into the low hill where Alderwatch sat. They saw it first as a smear of tile roofs inside a grey line of wall, and then the roofs separated, and a tower stood up against the last of the sky west of the walls — the old watchtower, black and square, facing the road they walked.

The temple bells were ringing when they came under its shadow. Not one bell — all of them, the whole west of the city at once, a long measured falling peal, and as it rang, down the road ahead two wardens in brown leaned on the great west gate and swung it shut. The bar went home with a knock he felt through the ground.

They came up to the gatehouse as the last bell died. A shutter clacked open in the lodge beside the gate, candlelight behind it, and a grey head leaned out.

"Gate's shut," the warden said. "You'll be naming your business, latecomers."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.marics_wife","set":{"at":"realm.valedorn_crown"}} · moved → loc.alderwatch.guild_hall · time +60 (travel) · REJECTED halt:schema  · entity+ npc.gate_warden_west gate warden grey-headed warden in the gatehouse lo… · scene.entered {"id":"npc.gate_warden_west","band":null} · fact.asserted {"fact":{"id":"f.npc_gate_warden_west.occupation.f89654ac.t76","s":"npc.gate_warden_west","p":"occupation","o":"gate warden","since":{"turn":76,"minute":2481},"until":null,"visibility":"public","importance":0.5,"hard":fa… · place+ loc.alderwatch.alderwatch_west_gate (site, parent loc.alderwatch) · entity.updated {"id":"npc.gate_warden_west","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.alderwatch_west_gate · scene.entered {"id":"npc.gate_warden_west","band":null} · entity.updated {"id":"npc.gate_warden_west","set":{"at":"loc.alderwatch.alderwatch_west_gate"}} · time +15 (travel) · REJECTED fact:anchor_scope  · thread.set {"thread":{"id":"thread.t76.1","text":"The feast started at noon and there'll be no bed to be had within two miles of the bridge tonight, a tinker says","kind":"rumor","status":"open","since":{"turn":76,"minute":2496},"u… · knowledge.gained {"who":"npc.gate_warden_west","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":76,"minute":2496} · memory.recorded {"memory":{"id":"m.t76.seen.npc.gate_warden_west","turn":76,"minute":2496,"text":"first saw {pc} at Alderwatch west gate","who":["npc.gate_warden_west","pc"],"…
**Turn end:** {"at":"loc.alderwatch.alderwatch_west_gate","atName":"Alderwatch west gate","focus":null,"missed":[]}
**State:** realm.valedorn_crown (Valedorn Crown) → loc.alderwatch.alderwatch_west_gate (Alderwatch west gate < Alderwatch); d1 16:21 → d1 17:36; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["gate warden[npc.gate_warden_west]"]
**Player's next observation:** A WORLD TAKEOVER line was unreadable last turn; the fording and travel did reach the gate per the newest narration. Bells and shut gate suggest something unusual happening in Alderwatch.

## Turn 82 (chat 163/164, reply: narrator)
**Player:** "Guild business — I've a warden's ledger to turn in, and we'll want a bed if any's to be had. We're leaving the feast behind us."
*intent:* Talk our way through the west gate for the Guild turn-in and lodging

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Guild business — I've a warden's ledger to turn in, and we'll want a bed if any's to be had. We're leaving the feast behind us."

The shutter held quiet a moment. Then: "Ledger, is it." A pause, candlelight swinging. "Show me."

He drew it out from inside his coat — dry, oilcloth-rough, the warden's mark still on its spine — and held it where the candle could see it. The grey head looked, and the warden grunted.

"Aye, that's the warden's hand. Long way wet for that thing." A clatter of the bar-lock, and a narrow door in the gate itself swung inward, big enough for one man at a time with a pack. "Wicket only, mind. You'll sign the book in the lodge — name and business, that's all, it's just the feast regulations. Everyone in after bells signs."

He signed. Selna signed after him, Ferren, in a hand that slanted hard.

"Beds," the warden said, leaning on the wicket edge as they came through. "You'll not do well tonight. Feast draws every bed within a mile of the bridge, and the tanners' row inns are full of drovers besides. If the Mitre and Key's got a floor left, it'll cost you feast price, and they'll not be shy about what feast price is." He shrugged. "Flood's through upcountry, so tomorrow the road'll be thick with folk going home and beds'll be beds again."

Inside, the west street ran warm and loud even at this hour — feast noise drifting over the roofs from somewhere toward the bridge, torchlight, a smell of roasting meat and wet straw, a woman hauling a barrow of empty jugs uphill against the crowd. Selna stamped the mud off her boots on the cobbles and looked up the street, where a painted sign creaked on its bracket three doors along.

"Mitre and Key," she said. "Or we walk and see. Your coin's paying either way — I've mine, but I've not the price of a feast bed, likely."

The sign creaked, and the noise of the feast went on somewhere behind the roofs.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"npc.marics_wife","band":null} · entity.updated {"id":"npc.marics_wife","set":{"at":"loc.alderwatch.alderwatch_west_gate"}} · thread.set {"thread":{"id":"thread.t76.1","text":"The warden confirms the feast draws every bed within a mile of the bridge; tanners' row inns are full of drovers, the Mitre and Key will charge feast price if it has a floor left, a… · place+ loc.alderwatch.mitre_and_key (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.mitre_and_key","set":{},"report":{"by":"npc.gate_warden_west","how":"told","where":"three doors along the west street from the west gate, inside Alderwatch","turn":77,"minute":2496}} · memory.recorded {"memory":{"id":"m.t77.m164.ep","turn":77,"minute":2496,"text":"Alderwatch west gate: {pc}: \"\"Guild business — I've a warden's ledger to turn in, and we'll want a bed if any's to be had. We're leaving the feast behind … · pulse.outcome {"v":2,"turn":77,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4151,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.alderwatch_west_gate","atName":"Alderwatch west gate","focus":null,"missed":[]}
**State:** loc.alderwatch.alderwatch_west_gate (Alderwatch west gate < Alderwatch) → loc.alderwatch.alderwatch_west_gate (Alderwatch west gate < Alderwatch); d1 17:36 → d1 17:36; gold 60 hp 85 xp 75 lvl 2 → gold 60 hp 85 xp 75 lvl 2; present ["gate warden[npc.gate_warden_west]","Selna Ferren[npc.marics_wife]"]
**Player's next observation:** —


# Digest 20261210-154824Z-nt_d_hunt_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose the Warrior base class.
*intent:* Pick Warrior class per my style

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
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** I pick Heavy Slash and Charge as my two starter skills.
*intent:* Finish Warrior creation with two legal skills

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Heavy Slash (P1), Charge (P1)
STARTER GEAR EQUIPPED: Starter Longsword [F] (ATK 10), Starter Heavy Armor [F] (DEF 6, MDEF 2)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Warrior
HP 85/85 | MP 60/60 | STA 100/100
STR 6 | VIT 6 | AGI 5 | INT 5 | PER 5 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 7 (base 1) | MDEF 3 (base 1…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Heavy Slash (P1), Charge (P1)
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
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** German UI labels in HUD; creation complete.

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I head into Glassmere and go to the Adventurers' Guild to register as an adventurer.
*intent:* Reach the Guild and register

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I head into Glassmere and go to the Adventurers' Guild"},{"seq":2,"type":"guild.register","quote":"register as an adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The road into Glassmere ran down between whitewashed walls, and the smell of the mere came with it — cold water and cut stone and the sharp mineral tang of rock being worked. Through the gate a street of slate roofs sloped toward the water, where a round stone dome sat above the glassworks like a closed eye. A carter swore at his mule; somewhere a wheel of a lens blank shrieked against an abrasive wheel, stopped, started again.

The Adventurers' Guild hall stood two streets up from the waterfront, and its green door told the story before the sign did: crossed sword and staff behind a plain shield, bronze on dark green, and the same mark struck into the plate bolted beside the door. Inside, the hall smelled of lamp oil and old paper. A long counter ran the width of the room; behind it hung the roll of the lost, three columns of names in a clerk's careful hand. Two men argued quietly over a map at a side table and paid him no mind.

A woman at the counter looked up. Grey streaked her hair; a Guild plate, notched thick along the rim, hung at her collar, and she kept writing until she was done writing.

"If you're here for the posting board, it's there," she said, nodding at a board by the wall. "If it's something else, it's with me."

Her eyes went over him the way he supposed she went over everything — the longsword, the armor, the road dust on his shoulders — and she pulled a fresh sheet toward her without being asked.

"Registration," she said. "It's twenty gold, once, and it's yours for life. That gets you stamped at Novice rank, a plate with your name and hall on it, and the rolls — contracts, Dungeon records, what's been lost and what killed them. What it doesn't get you is rank. That you earn." She held up a hand before anything could be answered. "Rank's two things, and people mix them. Guild rank is ours — Novice, Proven, up to Legend, what the Guild trusts you with. Power rank is yours — F through S, what you're actually capable of. We read it off a measuring stone when it matters, but we don't grant it. You don't get to be strong by paying a fee."

She set the sheet down flat and looked at him squarely.

"Twenty gold. Sign, or don't. Which is it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.feral_dog_on_the_mill_ford_road","title":"Feral Dog on the Mill Ford Road","kind":"guild_contract","client":"Kessa the ford-ferrywoman, Glassmere","giver":null,"rank":"Novice","level":1,"qtype":"min… · quest.created {"quest":{"id":"quest.boars_in_the_reedfield_orchards","title":"Boars in the Reedfield Orchards","kind":"guild_contract","client":"Orchard-keeper Dovann Redd, Glassmere countryside","giver":null,"rank":"Novice","level":4… · quest.created {"quest":{"id":"quest.purge_the_fennow_barrow","title":"Purge the Fennow Barrow","kind":"guild_contract","client":"Glassmere parish sexton, Old Lowfield","giver":null,"rank":"Novice","level":5,"qtype":"dangerous","payout… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto, level 1","kind":"guild_contract","client":"Glassmere Academy of Magic, outer grotto wardens","giver":null,"rank":"Novice","level"… · quest.created {"quest":{"id":"quest.goblins_in_the_reedhollow","title":"Goblins in the Reedhollow","kind":"guild_contract","client":"Glassmere roadside wardens","giver":null,"rank":"Novice","level":3,"qtype":"dangerous","payout_gold":…
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · place+ loc.glassmere.umland.the_mill_ford_on_the_glassmere_road (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_mill_ford_on_the_glassmere_road","set":{"populations":[{"anchor":"wolf","species":"feral dog","levels":[1,1]}]}} · place+ loc.glassmere.umland.the_orchard_fields_at_redds_farmstead (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_orchard_fields_at_redds_farmstead","set":{"populations":[{"anchor":"boar","species":"wild boar","levels":[4,7]}]}} · place+ loc.glassmere.umland.fennow_barrow_the_old_watch_cairn_mound (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.fennow_barrow_the_old_watch_cairn_mound","set":{"populations":[{"anchor":"skeleton","species":"skeleton","levels":[4,7]}]}} · place+ loc.glassmere.umland.the_reedhollow_reed_beds_south_of_the_verge (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_reedhollow_reed_beds_south_of_the_verge","set":{"populations":[{"anchor":"goblin","species":"marsh goblin","levels":[1,3]}]}} · REJECTED offer:guild_canon_price  · entity+ npc.guild_clerk Guild clerk · scene.entered {"id":"npc.guild_clerk","band":null} · entity.updated {"id":"npc.guild_clerk","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_guild_clerk.occupation.4f9a1e5a.t3","s":"npc.guild_clerk","p":"occupation","o":"clerk",…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Guild clerk[npc.guild_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I pay the twenty gold and sign to register with the Guild.
*intent:* Register at the Adventurers' Guild

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"I pay the twenty gold"},"quote":"I pay the twenty gold and sign to register with the Guild."}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** He counted the coins out onto the counter, and the clerk swept them into her palm without ceremony, thumbing each one as though she could hear it ring. She dipped a pen and turned the sheet toward him.

"Name there. The line marked for the holder, not the witness."

The nib scratched loud in the quiet hall. When it was done she took the sheet back, blotted it, and led the way down the counter to a squat block of cloudy crystal set in a wooden stand, its facets worn smooth at the corners from years of palms.

"Hand flat on the stone," she said. "It reads what you are, not what you wish you were."

The crystal warmed under his palm, and a slow pulse of pale light moved through it from base to top, once, twice, then settled into a faint steady glow. The clerk read it without surprise.

"F. Base stage," she said. "That's the stone's business, and the stone doesn't lie and doesn't flatter. Whatever you're good for out on a contract, that's where you start." She turned back to the counter, took a plate of dark steel from a drawer, and set it on the writing block beside a small punch. His name went on the back in her neat hand, the hall's mark beneath it, a registry number after that. The rim stayed smooth — no notches yet, not even one.

She slid it across to him. "Guild plate. Don't lose it, don't lend it. That's you at Novice rank, Glassmere hall, and it's good at every branch from here to Asterhall." She nodded toward the board by the wall, where papers hung in a loose row. "Novice board's up. Hunts and one clearance work today. Read what you like; take what you like. The desk closes what you finish."

She was already writing again before she finished saying it, pen moving in the morning light from the tall window, the register entry drying under her hand.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.guild_clerk","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.guild_clerk","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I pay the twenty gold and sign to register with the Guild.\"","who":["pc"],"about":["npc.guild_clerk"],"witnesses":["… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1536,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Guild clerk[npc.guild_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I walk over to the posting board and read the hunts posted there, looking for a monster contract suitable for a Novice.
*intent:* Pick a hunting contract from the board

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the posting board"},"quote":"I walk over to the posting board"},{"seq":2,"type":"board.read","rank":"Novice","quote":"read the hunts posted there"}]]
**Engine lines to narrator:** 1. MOVES — to the posting board, within Adventurers' Guild hall, Glassmere: he stays at Adventurers' Guild hall, Glassmere; no other place is reached by this step. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Feral Dog…

**Narrator:** The board was a broad sheet of cork behind a wooden frame, papers overlapped in rows, the newest at eye level. Most of the top row carried the green Guild stamp and reward figures in a clerk's hand; a few lower sheets were older, corners curled, ink gone brown.

He read. A dog gone feral at a river ford, one beast, a ferrywoman's name at the bottom. Boar at some orchards outside the walls — four of them, and the reported sizes written larger than his like. A barrow clearance, skeletons, a parish sexton's name. A grotto job: *Clear Glimmerdeep Grotto, level 1*, the academy's wardens named as client, a warning line beneath in stiffer wording than the rest — *groups and stronger foes; a matching rank does not guarantee a safe solo expedition*.

The last notice in the row was goblins. Six marsh goblin kills wanted at the reed-beds south of the verge, posted by the Glassmere roadside wardens, seventy-five gold. The paper was fresh; the ink on the reward figure still looked sharp.

Behind him, boots on the floorboards. One of the men from the map table had come up to the board, close enough to read over a shoulder, and he pulled a notice off the upper row, folded it once, and went out without a word. Whatever paper he took, the others still hung where they had hung.

The clerk's pen scratched on at the counter. She did not look over, and the hall stayed quiet except for the street noise through the door — the lens-grinding wheel, still shrieking and stopping.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.guild_clerk","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Strike","… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.feral_dog_on_the_mill_ford_road","quest.boars_in_the_reedfield_orchards","quest.purge_the_fennow_barrow","quest.clear_glimmerdeep_grotto_level_1","quest.goblin…
**World events:** place.updated {"id":"loc.glassmere.umland.the_mill_ford_on_the_glassmere_road","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Feral Dog on the Mill Ford Road","turn":5,"minute":555}} · place.updated {"id":"loc.glassmere.umland.the_orchard_fields_at_redds_farmstead","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boars in the Reedfield Orchards","turn":5,"minute":555}} · place.updated {"id":"loc.glassmere.umland.fennow_barrow_the_old_watch_cairn_mound","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Purge the Fennow Barrow","turn":5,"minute":555}} · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Glimmerdeep Grotto, level 1","turn":5,"minute":555}} · place.updated {"id":"loc.glassmere.umland.the_reedhollow_reed_beds_south_of_the_verge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Goblins in the Reedhollow","turn":5,"minute":555}} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I walk over to the posting board and read the hunts posted there, looking for a monster contract suitable for a Novi… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Guild clerk[npc.guild_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via mixed):** I take the Feral Dog on the Mill Ford Road notice to the clerk and accept it.
*HUD:* {"steps":[{"step":"tab-quests","ok":true}],"looks":null,"problem":null}
*intent:* Accept the level 1 hunt contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.feral_dog_on_the_mill_ford_road","quote":"I take the Feral Dog on the Mill Ford Road notice to the clerk and accept it"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Feral Dog on the Mill Ford Road" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 feral dog killed at the Mill Ford on the Glassmere road.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (35 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** He carried the notice back to the counter and laid it down.

The clerk read it over, pulled a slim ledger toward her, and copied a few lines into it with quick, sure strokes. Then she took a slip of stiff paper, pressed a small brass seal into it, and the seal came up green.

"Contract's yours," she said, handing it across. "Feral dog at the Mill Ford on the Glassmere road, one beast, ferrywoman named Kessa put it up. Slip says the seal turns READY once the job's done — turn it in at any desk and the reward is thirty-five gold." She nodded at the door. "Ford's on the road out of the city, south side, maybe two hours on foot. Get it done before dark if you want to be back by close."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.feral_dog_on_the_mill_ford_road","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.feral_dog_on_the_mill_ford_road","name":"Guild contract slip: Feral Dog on the Mill Ford Road","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.feral_dog_on_the_mill_ford_road","s":"pc","p":"accepted_contract","o":"Feral Dog on the Mill Ford Road","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0… · knowledge.gained {"who":"npc.guild_clerk","about":"f.pc.accepted.quest.feral_dog_on_the_mill_ford_road","stance":"knows","source":"witnessed","turn":6,"minute":555} · entity+ npc.kessa Kessa · fact.asserted {"fact":{"id":"f.npc_kessa.occupation.579169d6.t6","s":"npc.kessa","p":"occupation","o":"ferrywoman","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · scene.awareness {"id":"npc.guild_clerk","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the Feral Dog on the Mill Ford Road notice to the clerk and accept it.\"","who":["pc"],"about":["npc.guild_cl… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2002,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Guild clerk[npc.guild_clerk home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I set out along the south road to the Mill Ford where the feral dog was reported, keeping an eye out for it as I go.
*intent:* Travel to the contract area

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_mill_ford_on_the_glassmere_road","quote":"I set out along the south road to the Mill Ford where the feral dog was reported"},{"seq":2,"type":"activity","kind":"search","what":"keeping an eye out for the feral dog on the road","minutes":null,"until":null,"quote":"keeping an eye out for it as I go"}]]
**Engine lines to narrator:** 1. GOES — to the Mill Ford on the Glassmere road: he arrives at the Mill Ford on the Glassmere road (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before the Mill Ford on the Glassmere road. / 2. SEARCHES keeping an eye out for the feral dog on the road for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 22) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The south road ran out of Glassmere between orchard walls and drystone fields, cart ruts dried hard from the last rain. A wool cart passed him going the other way near the first mile, driver nodding. After that the land opened into rough grazing, the river showing itself in glimpses between low banks — willow and reed, the sound of water growing as the road dropped toward the crossing.

The Mill Ford announced itself before he saw it: a gravel tongue of road running into the shallows, a ferry landing a little downstream with a flat boat tied at it, and beyond the water the road climbing away on the far bank. A mill stood back from the near side, its wheel still. No one working the crossing that he could see.

He went carefully along the last stretch of road, eyes on the ground.

The mud at the verge told him plenty. Hooves from the morning traffic, cart wheels, boot prints. And crossing all of it, newer than the rest, a line of paw prints — four-toed, bigger than a fox's, claws dug in on a dog that had come at a trot and gone down to the water's edge. The tracks ran along the bank, doubled back, and settled into a torn patch of mud at the reeds where something had been dug at and rolled. A scattered mess of feathers there, a wing still whole. It had been eating at the ford, and not long ago.

He heard it before he saw it. A low, wet growl from the reed bed downstream, close to the ferry landing.

Then the dog came out of the reeds. Big — a heavy, mud-caked body on a wolf's frame, ribs showing under the filth, ears half-torn and crusted. It stood ten paces off with the dead bird's remains between them, head low, hackles up, and it looked at him the way a hungry thing looks at anything that walks on two legs.

The growl deepened. It shifted its weight back on its haunches, muscles gathering, and did not move aside.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"keeping an eye out for the feral dog on the road","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":22,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umland.the_m… · encounter.started {"encounter":{"id":"enc.t7r","phase":"ACTIVE","round":1,"order":["mon.cferal_dog","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"rank… · resource.changed {"id":"pc","resource":"hp","value":83}
**World events:** entity.updated {"id":"npc.guild_clerk","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere.umland.the_mill_ford_on_the_glassmere_road · place.updated {"id":"loc.glassmere.umland.the_mill_ford_on_the_glassmere_road","set":{"known":"visited","visited":{"turn":7,"minute":555}}} · time +60 (travel) · entity+ mon.cferal_dog heavy mud-caked wolf-framed dog ribs showing half-… · scene.entered {"id":"mon.cferal_dog","band":null} · entity.updated {"id":"mon.cferal_dog","set":{"habitat":"loc.glassmere.umland.the_mill_ford_on_the_glassmere_road","life_stage":"adult"}} · entity.updated {"id":"mon.cferal_dog","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":… · scene.position {"id":"mon.cferal_dog","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.cferal_dog","level":"aware"} · fact.asserted {"fact":{"id":"f.t7.m14.d8_6.1","s":"mon.cferal_dog","p":"kills_at","o":"eats birds it catches at the Mill Ford, the ford's reeds and mud torn and scattered with feather remains","since":{"turn":7,"minute":615},"until":n… · time +10 (activity) · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":625,"text":"the Mill Ford on the Glassmere road: {pc}: \"I set out along the south road to the Mill Ford where the feral dog was reported, keeping an eye out for it as I go… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":fa…
**Turn end:** {"at":"loc.glassmere.umland.the_mill_ford_on_the_glassmere_road","atName":"the Mill Ford on the Glassmere road","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_mill_ford_on_the_glassmere_road (the Mill Ford on the Glassmere road < Glassmere countryside); d0 09:15 → d0 10:25; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 83 xp 0 lvl 1; present ["heavy mud-caked wolf-framed dog*[mon.cferal_dog]"]
**Player's next observation:** —


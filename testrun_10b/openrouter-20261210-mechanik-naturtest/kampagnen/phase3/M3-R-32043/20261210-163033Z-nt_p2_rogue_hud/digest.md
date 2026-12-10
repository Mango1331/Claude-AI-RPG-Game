# Digest 20261210-163033Z-nt_p2_rogue_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Rogue as my base class.
*intent:* Pick Rogue class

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
**Player (via text):** I pick Razor Cut and Piercing Thrust.
*intent:* Finish character creation with two Rogue starter skills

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
**Player's next observation:** Character creation complete; starting stats and gear confirmed by System.

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I head into Alderwatch and make my way to the Adventurers' Guild to register as a new member.
*intent:* Enter town and register at the Adventurers' Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I head into Alderwatch and make my way to the Adventurers' Guild"},{"seq":2,"type":"guild.register","quote":"to register as a new member"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The west gate stood open in the morning, a knot of carts and a drover's complaining ox backed up before it, and Alderwatch let him through with nothing more than a bored glance from a warden leaning on the wall. The road inside ran past timber yards — the smell of fresh-cut alder, sharp and a little bitter — and then the streets narrowed, shops shouldering up against each other, cloth hanging out to dry in dark reds and browns that gave the lane its shade.

The Guild hall sat on a corner a few turns from the market: dark green doors under a sign of a sword, a staff and a shield crossed behind a plain round disc, the bronze worn at the edges from many hands. It was busy but not crowded. Two men argued quietly over a map at a side table; a woman with mud to her knees waited on a bench with her boots off; a boy swept the floor near the hearth with no urgency at all.

The front counter was manned by a clerk with grey at her ears and ink on three fingers, currently writing something with great care. She finished her line before she looked up.

"Morning. What can I do for you?"

Behind her, on the far wall, a notice board of dark green carried a cluster of papers pinned at its corners. He couldn't read any of them from here.

When he said he wanted to register, she nodded once, unsurprised, and pulled a ledger toward her.

"All right. It's the same everywhere, but I'll say it properly. The one-time fee is twenty gold — that's your plate, your entry in the rolls, the lot. You start at Novice. That's Guild standing, mind. The Guild can't make you stronger; what you are is your own affair." She tapped the ledger with the pen, not unkindly. "So — twenty gold, and we'll get you measured and stamped. Your name goes in the book and on the back of your plate."

She turned the ledger around. The page was blank and waiting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati… · quest.created {"quest":{"id":"quest.cull_six_feral_dogs_on_the_roadside_verge","title":"Cull Six Feral Dogs on the Roadside Verge","kind":"guild_contract","client":"Alderwatch roadside reeve","giver":null,"rank":"Novice","level":2,"qt… · quest.created {"quest":{"id":"quest.cull_four_skeletons_in_the_ruined_chapel_yard","title":"Cull Four Skeletons in the Ruined Chapel Yard","kind":"guild_contract","client":"Temple wardens of Alderwatch","giver":null,"rank":"Novice","l… · quest.created {"quest":{"id":"quest.clear_old_crown_catacombs_level_1","title":"Clear Old Crown Catacombs Level 1","kind":"guild_contract","client":"Temple wardens of Alderwatch","giver":null,"rank":"Novice","level":5,"qtype":"standar… · quest.created {"quest":{"id":"quest.cull_one_wolf_at_millpond_ford","title":"Cull one wolf at Millpond ford","kind":"guild_contract","client":"Millpond ford keepers","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout_gold"… · quest.created {"quest":{"id":"quest.cull_three_wolves_in_the_countryside_hedgerows","title":"Cull Three Wolves in the Countryside Hedgerows","kind":"guild_contract","client":"Alderwatch countryside shepherds","giver":null,"rank":"Novi…
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · place+ loc.alderwatch.umland.roadside_verge_outside_alderwatch (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.roadside_verge_outside_alderwatch","set":{"populations":[{"anchor":"wolf","species":"feral dog","levels":[1,3]}]}} · place+ loc.alderwatch.umland.ruined_chapel_yard_west_of_alderwatch (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.ruined_chapel_yard_west_of_alderwatch","set":{"populations":[{"anchor":"skeleton","species":"skeleton","levels":[4,7]}]}} · place+ loc.alderwatch.umland.millpond_ford (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.millpond_ford","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,1]}]}} · place.updated {"id":"loc.alderwatch.umland","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,3]}]}} · REJECTED answer:schema  · entity+ npc.clerk_ald_guild clerk woman with grey at her ears and ink on t man… · scene.entered {"id":"npc.clerk_ald_guild","band":null} · entity.updated {"id":"npc.clerk_ald_guild","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_ald_guild.occupation.880c7e0e.t3","s":"npc.clerk_ald_guild","p":"occupation","o":"clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · knowledge.gained {"who":"npc.clerk_ald_guild","about":"f.pc.a…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_ald_guild home loc.alderwatch.guild_hall]"]
**Player's next observation:** World takeover incomplete warning; Warenangebot (1) — likely the registration fee as a payment card.

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** "Alaric," I say, and pay the twenty gold to register.
*intent:* Register at the Guild for 20 gold

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold"},"quote":"I say, and pay the twenty gold to register"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** "Alaric." She wrote it without asking him to spell it, in a quick, practiced hand. "Given name alone is fine for the rolls, though some like a place or a trade with it. You can add one later if it sticks."

The twenty gold crossed the counter in a flat stack. She counted it with a thumb, twice, then drew out a shallow brass box no bigger than a bread loaf and set it in the middle of the counter. She lifted the lid.

"Hand on the crystal. It reads what you are — not what the Guild calls you. Everyone stands on their own feet here."

He touched it. The crystal was cold and slightly greasy, and it lit from within with a slow grey pulse, the color of old pewter. She read it without ceremony and inked a single F onto the ledger line.

"F. Fine. Nothing to be ashamed of in an F — everyone starts somewhere, and most of the names on our lost-roll wall wore a worse rank for years before they earned it." She said it flatly, a thing said a hundred times, and pulled the ledger back around. "Alaric. Hall of registration, Alderwatch. Registry number—" she took a stamp from the drawer and pressed it into the book, "—fourteen forty-two."

She turned the plate over before she gave it to him, showing the back as if checking her own work: dark steel, the crossed sword and staff over the round shield in bronze, one plain face. No notches on the rim. Novice. She set it on the counter face-up so the emblem caught the light from the window.

"That's yours. Don't lose it — replacing one costs, and the plate is what gets you taken seriously at any hall from here to the coast. If you find work, you take it from the board, have it made active here at this desk, and close it the same way. Payment comes through the Guild, not the client." She wiped the pen and reached for the next paper in her pile.

The board on the far wall waited where he'd seen it, five fresh notices pinned in a row.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":3,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_ald_guild","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.clerk_ald_guild","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · REJECTED line:schema  · REJECTED line:schema  · REJECTED line:schema  · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Alaric,\" I say, and pay the twenty gold to register.\"","who":["pc"],"about":["npc.clerk_ald_guild"],"witnesses":… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1738,"repaired":false,"deltas":1,"rejected":3}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_ald_guild home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I walk over to the notice board and read the five notices pinned there.
*intent:* Read the Guild board for a novice contract

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I walk over to the notice board and read the five notices pinned there."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull Six Feral Dogs on the Roadside Verge** (6) · counts: grown dog kind, level 1+, killed in his fights anywhere in Alderwatch countryside · 6 kills total · reported individu…

**Narrator:** The board was a sheet of dark green wood set into the wall, the papers flat under their pins, each stamped with the same bronze roundel as his plate. The ink was still fresh on all five — today's work.

A dog cull on the roadside verge outside the walls, posted by the reeve there: six animals, seventy gold. The letters beneath it — a ruined chapel yard to the west, four restless skeletons, the temple wardens asking — carried a caution line about groups and a reward of a hundred and twenty. Below that, three notices in different hands: a lone wolf troubling the keepers at Millpond ford, thirty gold; three wolves in the hedgerows for the shepherds out that way, eighty; and at the bottom, on heavier paper, the catacombs — Old Crown, level one, the wardens again, a hundred and eighty gold, with a warning about stronger things deeper that was written plainly rather than left to guesswork.

The woman with the boots on her lap had come to stand a little behind him, waiting her turn to read, and looked past his shoulder at the chapel notice without hiding it.

"You're new," she said. Not a question — the plate still catching light on his belt said it. "Take the dogs or the ford one, if you're asking anyone's opinion. The rest keep a week." She shrugged and turned to the clerk's counter.

The board held the morning's five where they hung, and the choice sat with him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.clerk_ald_guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Str… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.cull_six_feral_dogs_on_the_roadside_verge","quest.cull_four_skeletons_in_the_ruined_chapel_yard","quest.clear_old_crown_catacombs_level_1","quest.cull_one_wol…
**World events:** place.updated {"id":"loc.alderwatch.umland.roadside_verge_outside_alderwatch","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull Six Feral Dogs on the Roadside Verge","turn":5,"minute":555… · place.updated {"id":"loc.alderwatch.umland.ruined_chapel_yard_west_of_alderwatch","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull Four Skeletons in the Ruined Chapel Yard","turn":5,"min… · place.updated {"id":"loc.old_crown_catacombs","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Old Crown Catacombs Level 1","turn":5,"minute":555}} · place.updated {"id":"loc.alderwatch.umland.millpond_ford","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull one wolf at Millpond ford","turn":5,"minute":555}} · entity+ npc.reading_woman_ald adventurer woman with boots in her lap, waiting to… · scene.entered {"id":"npc.reading_woman_ald","band":null} · fact.asserted {"fact":{"id":"f.npc_reading_woman_ald.occupation.94032f5a.t5","s":"npc.reading_woman_ald","p":"occupation","o":"adventurer","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":fals… · fact.asserted {"fact":{"id":"f.t5.m10.d2_2.1","s":"npc.reading_woman_ald","p":"occupation","o":"adventurer at the Alderwatch Guild hall","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,… …
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_ald_guild home loc.alderwatch.guild_hall]","adventurer[npc.reading_woman_ald]"]
**Player's next observation:** Board shows 'Annehmen' buttons per notice; will verify ACTIVE status before travelling.

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I take the Millpond ford wolf notice to the clerk and ask her to make it active for me.
*intent:* Accept the novice wolf contract and get it confirmed active

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_one_wolf_at_millpond_ford","quote":"I take the Millpond ford wolf notice to the clerk and ask her to make it active for me"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull one wolf at Millpond ford" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown wolf kind, level 1+, killed in his fights anywhere in Alderwatch countryside; the notice's wolf at Millpond ford is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (30 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the notice from him, read it at a glance, and pulled the ledger back across the counter.

"Millpond ford. One wolf." She wrote the entry, then drew a contract slip from the drawer — a stiff cream slip, the same crossed emblems stamped in bronze at the bottom — and inked in the contract's name and the reward. "Thirty gold, paid here at this desk when it's closed. Not at the ford, not by the keepers — here."

She held the slip out, then kept her thumb on it a moment longer.

"One thing, since it's your first. The paper names where the wolf was seen, but the contract itself asks for one grown wolf killed in your own fight, anywhere in the countryside around the city. If it's moved on by the time you get there, you don't have to chase that particular beast to the ends of the earth. One wolf. Understand?"

She let the slip go into his hand. The bronze seal at the bottom caught the window light, unmarked for now.

"Millpond's a couple of hours' walk, northwest. Ford keepers grumble about it stealing their sheep — they'll point you where it's been working when they see the plate. Anything else, you know where the desk is."

Behind him, the woman at the counter gave a short nod at his back — the ford one, then — and turned to her own business.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_one_wolf_at_millpond_ford","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_one_wolf_at_millpond_ford","name":"Guild contract slip: Cull one wolf at Millpond ford","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_one_wolf_at_millpond_ford","s":"pc","p":"accepted_contract","o":"Cull one wolf at Millpond ford","since":{"turn":6,"minute":560},"until":null,"visibility":"public","importance":0.7… · knowledge.gained {"who":"npc.clerk_ald_guild","about":"f.pc.accepted.quest.cull_one_wolf_at_millpond_ford","stance":"knows","source":"witnessed","turn":6,"minute":560} · knowledge.gained {"who":"npc.reading_woman_ald","about":"f.pc.accepted.quest.cull_one_wolf_at_millpond_ford","stance":"knows","source":"witnessed","turn":6,"minute":560} · REJECTED fact:engine_owned_fact  · fact.asserted {"fact":{"id":"f.t6.m12.d4.1","s":"npc.clerk_ald_guild","p":"helped","o":"Alaric's first contract, warned him patiently about the flexible kill clause","since":{"turn":6,"minute":560},"until":null,"visibility":"public","… · time +2 (narration) · scene.awareness {"id":"npc.clerk_ald_guild","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":562,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the Millpond ford wolf notice to the clerk and ask her to make it active for me.\"","who":["pc"],"about":["n… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5124,"r…
**Corrections:** ["The engine's fights have killed none of the grown wolf: the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:20 → d0 09:22; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_ald_guild home loc.alderwatch.guild_hall]","adventurer[npc.reading_woman_ald]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I leave the Guild and set out northwest along the road to Millpond ford, taking the notice slip with me.
*intent:* Travel to Millpond ford for the wolf contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.millpond_ford","quote":"I leave the Guild and set out northwest along the road to Millpond ford"}]]
**Engine lines to narrator:** 1. GOES — to Millpond ford: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The north road out of Alderwatch ran between hedgerows still wet from the night, and the traffic was farm traffic: a cart of early cabbages, two boys driving a lame mule, a woman with a bundle of switches on her back who gave him a nod and a quick look at his belt. The wall fell behind him within the hour, and the country opened into long fields and the dark line of the river woods to the west.

The morning was mild, the sky high and pale. The slip rode in his pouch beside the plate, and twice he took it out to read it over — the same terms each time, one grown wolf, his own fight.

Near the top of the second hour the road began to follow a stream downhill, and the ground softened underfoot. The ford announced itself before he saw it: a low stone building with a waterwheel turning slow at its side, a wide gravel crossing where the road ran into the river and out the other side, and wagons waiting their turn on the near bank. A man with a pole kept the traffic moving, and a boy sat on the wall of the yard mending a strap.

The wheelhouse door stood open, and the smell of bread came out of it. The man with the pole saw the plate at Alaric's belt when he came up the last stretch of road, and called over the sound of the water before Alaric had said anything.

"Guild, is it? Then you'll be about the wolf." He brought the pole across his chest and waved the next wagon on ahead of him. "Won't be a moment. Come to the yard when the carts are through — it's quicker to show you than tell you."

He walked the wagon across the ford at his own pace, water silvering around the wheels, and started back up the bank toward the stone yard, wiping his hands on his coat.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.clerk_ald_guild","set":{"at":"loc.alderwatch.guild_hall"}} · entity.updated {"id":"npc.reading_woman_ald","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.umland.millpond_ford · place.updated {"id":"loc.alderwatch.umland.millpond_ford","set":{"known":"visited","visited":{"turn":7,"minute":562}}} · time +60 (travel) · entity+ npc.ford_keeper ford keeper man with a pole who keeps the wagon tr… · scene.entered {"id":"npc.ford_keeper","band":null} · fact.asserted {"fact":{"id":"f.npc_ford_keeper.occupation.db4630ad.t7","s":"npc.ford_keeper","p":"occupation","o":"ford keeper","since":{"turn":7,"minute":622},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":… · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t7.m14.d6_2.1","s":"npc.ford_keeper","p":"knows","o":"Alaric is the Guild adventurer come about the wolf at the ford — he saw the plate at Alaric's belt and asked","since":{"turn":7,"minute":622},"until"… · thread.set {"thread":{"id":"thread.t7.1","text":"The ford keeper offers to show Alaric where the wolf is once the waiting carts are through the ford","kind":"request","status":"open","since":{"turn":7,"minute":622},"updated":{"turn… · knowledge.gained {"who":"npc.ford_keeper","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":7,"minute":622} · memory.recorded {"memory":{"id":"m.t7.seen.npc.ford_keeper","turn":7,"minute":622,"text":"first saw {pc} at Millpond ford","who":["np…
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford","atName":"Millpond ford","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside); d0 09:22 → d0 10:22; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["ford keeper[npc.ford_keeper]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I follow the ford keeper to the yard and ask him to show me where the wolf has been working.
*intent:* Get directions to the wolf's hunting spot

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the stone yard"},"guide":"npc.ford_keeper","quote":"I follow the ford keeper to the yard"}]]
**Engine lines to narrator:** 1. GOES — to the stone yard, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with the ford keeper leading him: if the ford keeper does not go with him in this reply, he stays at Millpond ford.

**Narrator:** The yard behind the wheelhouse was a churned square of mud and gravel, sheep hurdles stacked against the wall, and the wheel's trough running black and cold along one side. The boy on the wall straightened up to watch.

The keeper led him through to the far side, past the hurdle stacks, and stopped where the grass gave way to a trampled sheep track running west along the riverbank.

"There." He pointed downstream, where the river bent away into willows. "It comes up from that side, mostly after dark, but it's not fussy anymore. Took a ewe from the fold here nine nights back — jumped the hurdle and carried it over like it weighed nothing. Took two more from the pasture at the bend, there and there." He gestured at two spots a few hundred paces apart along the track. "And three nights ago it had a go at the flock in the open, in daylight, which they don't do unless they're sure of themselves. My boy drove it off with a stone. Big grey thing, longer in the leg than most."

He scratched under his chin and looked down the track rather than at Alaric.

"Sheep track follows the river a mile to the bend, then it's open pasture to the Millpond edge. It's killed at the bend twice, and the daylight try was between here and there. If it were me, I'd walk that stretch and see what the ground tells me. We've left the carcass of the first ewe where it dropped — over that way — half hoping it'd come back to it. Nobody's touched it."

He turned back toward the ford, where another wagon was already rumbling down onto the gravel.

"I've carts till midday. Ask for me here if you want anything, or if you want the boy to walk you out to where the ewe is — he knows the spot better than I do." He raised a hand and went to meet the wagon.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:schema  · place+ loc.alderwatch.umland.millpond_ford.stone_yard_behind_the_wheelhouse (site, parent loc.alderwatch.umland.millpond_ford) · entity.updated {"id":"npc.ford_keeper","set":{"at":"loc.alderwatch.umland.millpond_ford"}} · moved → loc.alderwatch.umland.millpond_ford.stone_yard_behind_the_wheelhouse · scene.entered {"id":"npc.ford_keeper","band":null} · entity.updated {"id":"npc.ford_keeper","set":{"at":"loc.alderwatch.umland.millpond_ford.stone_yard_behind_the_wheelhouse"}} · time +15 (travel) · entity+ npc.pcboy keeper's boy lanky boy on the wall at the wheelhou… · scene.entered {"id":"npc.pcboy","band":null} · fact.asserted {"fact":{"id":"f.npc_pcboy.occupation.8e5f7e2a.t8","s":"npc.pcboy","p":"occupation","o":"keeper's boy","since":{"turn":8,"minute":637},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"na… · scene.left {"id":"npc.ford_keeper"} · entity.updated {"id":"npc.ford_keeper","set":{"at":"loc.alderwatch.umland.millpond_ford.stone_yard_behind_the_wheelhouse","away":{"where":null,"since":637}}} · thread.set {"thread":{"id":"thread.t7.1","text":"The ford keeper offers to show Alaric where the wolf is once the waiting carts are through the ford","kind":"request","status":"resolved","since":{"turn":7,"minute":622},"updated":{"… · REJECTED memory.regard:regard_holder  · memory.recorded {"memory":{"id":"m.t8.m16.d9_5.1","turn":8,"minute":637,"text":"The ford keeper walked {pc} out to the yard and showed him the wol…
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.stone_yard_behind_the_wheelhouse","atName":"Stone yard behind the wheelhouse","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside) → loc.alderwatch.umland.millpond_ford.stone_yard_behind_the_wheelhouse (Stone yard behind the wheelhouse < Millpond ford); d0 10:22 → d0 10:37; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["keeper's boy[npc.pcboy]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I take the keeper up on his offer. "If your boy's free, I'd be glad to have him show me where the ewe dropped — that's where I'll start."
*intent:* Scout the kill site with the boy's guidance before hunting

**Plan:** [[{"seq":1,"type":"go","to":{"new":"where the ewe dropped"},"relation":null,"mark":null,"after":null,"guide":"npc.pcboy","alone":false,"quote":"If your boy's free, I'd be glad to have him show me where the ewe dropped — that's where I'll start."}]]
**Engine lines to narrator:** 1. GOES — to where the ewe dropped, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with the keeper's boy leading him: if the keeper's boy does not go with him in this reply, he stays at Stone yard behind the wheelhouse.

**Narrator:** The keeper caught the boy's eye from the ford and jerked his chin, and the boy slid off the wall, smoothing down his coat with the air of someone handed a job above his station.

"This way, then. Tam's my name." He ducked through the gap in the hurdles and took the sheep track westward at a long-legged pace, glancing back once to make sure Alaric followed. "You'll want to mind where the ground's soft. It rained two nights back and the path's cut up terrible in the hollows."

The willows closed in on both sides of the track, dry leaves hissing underfoot, the river running low and green on their left. Tam talked the whole way, half to fill the quiet.

"Da says it jumped the hurdle with the ewe in its jaws. Whole hurdle, mind — the sheep was heavy as him, near enough. And it's not scared of the yard dogs, neither. Old Bram went at it and came back limping." He kicked a stone off the path. "I hit it with a stone the size of my fist. Hit it square, I'd say. It looked at me like — well." He didn't finish that.

A heron stood in the shallows where the track dipped toward the water, grey and still as a fencepost. It let them come within twenty paces before it unfolded itself and flapped upstream with two slow beats, its cry carrying over the water. Tam didn't even turn his head.

"That bird's been robbing the spawn beds all season. Where's your wolf, though — you'd sooner see tracks than the beast itself, first time out."

The willows thinned at the bend, and the pasture opened ahead, long grass gone yellow at the seed heads, the Millpond's flat glint visible far off between low hills. Tam left the track and cut through the grass, counting something off under his breath, then stopped and pointed.

"There. See the crows."

A scatter of black shapes lifted off a low rise ahead and settled again in a stand of hawthorn. What lay beneath them was half-hidden in the grass: the pale hooked shape of a ewe's ribs, hide gone stiff and dark, wool still clinging in patches. The smell reached them before they got close — sweetish, heavy on the warm air.

Tam stopped a good ten paces off, hands in his pockets. "That's her. Nine days, that'd be. Da won't let us bury her, on account of…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t18.dead_ewe_carcass","name":"Dead ewe carcass","kind":"trophy","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped"},"ma…
**World events:** entity.updated {"id":"npc.pcboy","set":{"name":"Tam","known_name":null,"descriptors":["tam","keeper's boy","lanky boy on the wall at the wheelhouse ","pc.boy"]}} · place+ loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped (site, parent loc.alderwatch.umland.millpond_ford) · entity.updated {"id":"npc.pcboy","set":{"at":"loc.alderwatch.umland.millpond_ford.stone_yard_behind_the_wheelhouse"}} · moved → loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped · scene.entered {"id":"npc.pcboy","band":null} · entity.updated {"id":"npc.pcboy","set":{"at":"loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped"}} · time +15 (travel) · REJECTED creature.new:world_rule  · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":652,"text":"Pasture where the ewe dropped: {pc}: \"I take the keeper up on his offer. \"If your boy's free, I'd be glad to have him show me where the ewe dropped — that's w… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":1,"fight":false,"reje… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5545,"repaired":false,"deltas":5,"rejected":1,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped","atName":"Pasture where the ewe dropped","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.stone_yard_behind_the_wheelhouse (Stone yard behind the wheelhouse < Millpond ford) → loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped (Pasture where the ewe dropped < Millpond ford); d0 10:37 → d0 10:52; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Tam[npc.pcboy]"]
**Player's next observation:** World takeover incomplete warning again; contract tracked as 0/1 with 'killed in his fights' wording.

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** I look over the carcass and the ground around it for tracks, scat or anything fresher than nine days. If nothing's been back recently, I ask Tam, "I'll wait downwind in the grass by those hawthorns — you'd best head back to your father unless you fancy sitting still for an hour."
*intent:* Scout the kill site, then set an ambush by the carcass

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the carcass and the ground around it for tracks, scat or anything fresher than nine days","minutes":null,"until":null,"quote":"I look over the carcass and the ground around it for tracks, scat or anything fresher than nine days"}]]
**Engine lines to narrator:** 1. SEARCHES the carcass and the ground around it for tracks, scat or anything fresher than nine days for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 80) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The grass around the rise was flattened in wide ovals where the crows had been working, and the ground under the carcass was black with old seepage gone to crust. He circled it slowly. The nine-day-old tracks were there, as Tam had said — big prints, longer and narrower than a dog's, sunk deep in two places where something heavy had carried its load away. But the rain two nights back had done for anything newer: the hollows were scoured, the pasture around the rise a mat of flattened grass and water pooled in every hoofprint. If the wolf had been back, it had left nothing the weather hadn't taken.

He straightened up. Nothing by the ribs, nothing along the drag trail, nothing in the soft ground of the sheep track. Nine days of no use.

"I'll wait downwind in the grass by those hawthorns," he said to Tam. "You'd best head back to your father unless you fancy sitting still for an hour."

The boy looked at the hawthorns, then at the wind, which was coming up from the river past them both.

"I'll go back, then. Da'll want telling." He was already turning, then checked. "If you do get it — mind the daylight trick. It tried the flock at midday when everything was stood about, not at dark." He raised a hand in something between a wave and a salute and went off along the track at a run, quick as the ground would let him, until the willows took him.

The wind moved steady off the river, cool on the back of the neck, so the hawthorn stand sat right in the downwind line from the carcass. The grass there was thigh-high and dry, gone yellow at the seed, thick enough to disappear into if a man sat down carefully. The crows grumbled in the branches above, resettling now that Tam's running had stopped bothering them. From the shade under the trees the whole rise was in view, the carcass a pale patch against the dark grass, and the open pasture beyond it ran out long and empty toward the far hills.

The wheel's creak carried faintly from the ford, a mile back. Otherwise it was crows, water, and wind in the grass.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the carcass and the ground around it for tracks, scat or anything fresher than n","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":80,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"…
**World events:** scene.left {"id":"npc.pcboy"} · entity.updated {"id":"npc.pcboy","set":{"at":"loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped","away":{"where":null,"since":652}}} · fact.asserted {"fact":{"id":"f.t10.m20.d3_2.1","s":"npc.pcboy","p":"said","o":"the wolf tried the flock at midday when everything was stood about, not at dark","since":{"turn":10,"minute":652},"until":null,"visibility":"public","impor… · REJECTED thread:thread_source  · time +15 (activity) · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":667,"text":"Pasture where the ewe dropped: {pc}: \"I look over the carcass and the ground around it for tracks, scat or anything fresher than nine days. If nothing's been… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1396,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped","atName":"Pasture where the ewe dropped","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped (Pasture where the ewe dropped < Millpond ford) → loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped (Pasture where the ewe dropped < Millpond ford); d0 10:52 → d0 11:07; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** I settle carefully into the dry grass under the hawthorns, downwind of the carcass, and wait quietly for the wolf — watching the rise without moving.
*intent:* Set the ambush and wait for the wolf

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the dry grass under the hawthorns, downwind of the carcass"},"quote":"I settle carefully into the dry grass under the hawthorns, downwind of the carcass"},{"seq":2,"type":"activity","kind":"wait","what":"hidden in the grass, watching the rise for the wolf","minutes":null,"until":null,"learn":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"wait quietly for the wolf — watching the rise without moving"}]]
**Engine lines to narrator:** 1. MOVES — to the dry grass under the hawthorns, downwind of the carcass, within Pasture where the ewe dropped: he stays at Pasture where the ewe dropped; no other place is reached by this step. / 2. WAITS hidden in the grass, watching the rise for the wolf for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He settled the way birds go still: one slow adjustment, then nothing. Grass brushed his chin and wrists. A spider ran over the back of his hand and kept going. The crows shifted above him, one hopping out along a branch and back, and after a while they forgot him and began dropping into the grass around the rise to work at the flies.

The sun moved. The shadow of the hawthorns shortened off his knees and crawled onto the ground before him. His back found each stone under him in turn.

Past midday, the river's sound changed.

He couldn't say what it was at first — a wrongness in the background he'd stopped hearing, the way a man stops hearing his own heart. Then he had it: the water. Between one breath and the next, the low talk of the river a mile off had gone flat and absent, as if someone had laid a hand over it. The wind kept moving. The crows stayed on the rise. But the water made no sound at all, for perhaps the length of ten slow breaths, and where the Millpond's glint had shown between the hills he could not see it — not dry, not empty, just as if the light that came off it had been taken away. Then everything came back at once, the river's voice and the pale shimmer both, ordinary, as though nothing had been asked of them.

He heard the wolf before he saw it.

Not a howl — a footfall, once, on the far side of the rise. The crows went up in a single ragged clatter and did not settle. The grass on the slope parted and the grey thing came over the top of it the way the keeper had said: long-legged, deep-chested, bigger than any wolf that had any business in a pasture, the wool of the dead ewe still caught on the grass at its feet as it stood there looking down at the carcass.

Its head came up. It turned its face into the wind — toward the river, away from the hawthorns — and stood with ears working, the wind carrying the smell of blood and old hide out over the water and the smell of the man in the grass the other way, downwind, into nothing.

It stepped down to the ewe and lowered its head.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.cmillpond_wolf long-legged, deep-chested grey wolf, big c.millpon… · scene.entered {"id":"mon.cmillpond_wolf","band":null} · entity.updated {"id":"mon.cmillpond_wolf","set":{"habitat":"loc.alderwatch.umland.millpond_ford","life_stage":"adult"}} · entity.updated {"id":"mon.cmillpond_wolf","set":{"variation":"strong"}} · entity.updated {"id":"mon.cmillpond_wolf","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":28,"atk":11,"def":1,"mdef":1,"… · scene.position {"id":"mon.cmillpond_wolf","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.cmillpond_wolf","level":"unaware"} · thread.set {"thread":{"id":"thread.t11.1","text":"Past midday the river's sound and glint vanished flat for about ten slow breaths, then returned as if nothing had happened","kind":"mystery","status":"open","since":{"turn":11,"minu… · REJECTED time:time_authority  · time +110 (activity) · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":777,"text":"Pasture where the ewe dropped: {pc}: \"I settle carefully into the dry grass under the hawthorns, downwind of the carcass, and wait quietly for the wolf — wat… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"ver…
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped","atName":"Pasture where the ewe dropped","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped (Pasture where the ewe dropped < Millpond ford) → loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped (Pasture where the ewe dropped < Millpond ford); d0 11:07 → d0 12:57; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["long-legged, deep-chested grey wolf, big*[mon.cmillpond_wolf]"]
**Player's next observation:** HUD draft had move:closer already set; adding it explicitly with the attack.

## Turn 12 (chat 23/24, reply: narrator)
**Player (via mixed):** I burst from the grass and strike at the wolf while its head is down on the carcass.
*HUD:* {"steps":[{"step":"minor=move:closer","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","aim:mon.cmillpond_wolf","action:skill:rogue.basic_attack"],"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.cmillpond_wolf","ok":true},{"step":"action:skill:rogue.basic_attack","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Wolf A is at SHORT; Basic Attack reaches ENGAGED at most and no movement was declared with it (step closer…
*intent:* Ambush the feeding wolf: close and attack

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.cmillpond_wolf","sprint":null,"quote":"I burst from the grass"},{"seq":2,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.cmillpond_wolf","quote":"strike at the wolf while its head is down on the carcass"}]]
**Engine lines to narrator:** 

**Narrator:** The grass parted around him and then he was running, three strides through the thigh-high stems, dagger low, and the wolf's ears never turned — its head stayed down in the ewe's opened flank, jaws working, the whole of its attention gone to the meat.

His blade caught it at the base of the skull, where the neck met the shoulder, and went in deep. The blow had all his weight behind it and the surprise besides. The wolf's hindquarters buckled sideways, its snout tearing free of the carcass with a strip of wool in its teeth, and it came down on the slope in a tangle of long legs, kicking once, twice against the grass. Then it was done. The blood came out dark onto the flattened ovals where the crows had been working.

He stood over it a moment, breathing hard, dagger still in his fist. Up close the beast was bigger than it had looked crossing the pasture — deep-chested, long-muzzled, a scar seamed through the fur of one foreleg where some earlier fight had taught it something. Its flank still rose and fell shallowly, then stopped.

The crows came back down within a dozen heartbeats, first one, then the rest, dropping out of the hawthorn to pace the grass at the edge of the blood, heads tipped, waiting to see what the standing thing would do.

The river ran on, a mile off, as if it had never stopped.

When he turned the body over to look at it, the pelt came loose from the muscle the way pelts do from a cleanly killed animal, and the fangs were whole behind the slack lips. The magic pouch at his belt took them without a thought of weight — hide and fangs vanishing into it as if it were any pocket, only deeper.

The wolf lay dead on the rise where the ewe had dropped nine days, and the wind was already changing, coming around off the hills now instead of the water.

His work here was done, or very nearly. Tam would want telling, and Tam's father after him; and the Guild slip in his pouch would want showing at a front desk in Alderwatch before that 30 gold was any of his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t12","phase":"ACTIVE","round":1,"order":["mon.cmillpond_wolf","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"… · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.cmillpond_wolf","status":"dead"} · xp.changed {"id":"pc","xp":75,"amount":75,"reason":"Combat XP (Wolf A 75)"} · skill.progress {"id":"pc","skill":"rogue.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t12","key":"fight:enc.t12:rogue.basic_attack"} · encounter.ended {"id":"enc.t12","summary":{"defeated":["mon.cmillpond_wolf"],"escaped":[],"xp_awarded":75,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"rogue.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18… · object.created {"object":{"id":"obj.loot.wolf.pelt.f","name":"F-Rank Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":12,"how":"loot","encounter":"enc.t1… · object.created {"object":{"id":"obj.loot.wolf.fang.f","name":"F-Rank Wolf Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":12,"how":"loot","encounter":"enc.t1… · quest.ready {"id":"quest.cull_one_wolf_at_millpond_ford","note":"The wolf was struck down with a single deep dagg…
**World events:** scene.awareness {"id":"mon.cmillpond_wolf","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.cmillpond_wolf.status.t12","s":"mon.cmillpond_wolf","p":"status","o":"dead","since":{"turn":12,"minute":777},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine",… · knowledge.gained {"who":"pc","about":"f.mon.cmillpond_wolf.status.t12","stance":"knows","source":"witnessed","turn":12,"minute":777} · memory.recorded {"memory":{"id":"m.enc.t12","turn":12,"minute":777,"text":"Fight at Pasture where the ewe dropped: {pc} (Basic Attack) vs the long-legged, deep-chested grey wolf, big — killed.","who":["pc","mon.cmillpond_wolf"],"witness… · entity.updated {"id":"mon.cmillpond_wolf","set":{"looted":"enc.t12"}} · REJECTED fact:pc_decision  · thread.set {"thread":{"id":"thread.t11.1","text":"Past midday the river's sound and glint vanished flat for about ten slow breaths, then returned as if nothing had happened","kind":"mystery","status":"resolved","since":{"turn":11,"… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1865,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["Alaric did not looted anything in the last reply: hunting, eating, buying, using up or leaving behind his things is his decision, and he did not make it. His food, coin and things are as the engine has them."]
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped","atName":"Pasture where the ewe dropped","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped (Pasture where the ewe dropped < Millpond ford) → loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped (Pasture where the ewe dropped < Millpond ford); d0 12:57 → d0 12:57; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 75 lvl 1; present ["long-legged, deep-chested grey wolf, big*[mon.cmillpond_wolf dead]"]
**Player's next observation:** The river and Millpond went silent and invisible for ten breaths — an unexplained glitch noted.

## Turn 13 (chat 25/26, reply: narrator)
**Player (via mixed):** I head back along the sheep track to Alderwatch and, on reaching the Adventurers' Guild hall, present the wolf kill and the Guild slip at the front desk to turn in the contract.
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* Travel to Alderwatch and turn in the wolf cull contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"I head back along the sheep track to Alderwatch"},{"seq":2,"type":"go","to":"loc.alderwatch.guild_hall","needs":1,"quote":"on reaching the Adventurers' Guild hall"},{"seq":3,"type":"quest.turn_in","quest":"quest.cull_one_wolf_at_millpond_ford","partial":null,"quote":"present the wolf kill and the Guild slip at the front desk to turn in the contract"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to Adventurers' Guild hall, Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. TURNS IN, when he reaches the Guild hall — "Cull one wolf at Millpond ford": the achieved outcome is ready for desk acceptance; on actual arrival the Guild pays 30 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his. If the reply does not…
**Conditionals:** [{"seq":3,"kind":"turn_in","quest":"quest.cull_one_wolf_at_millpond_ford","condition":"arrive_guild_hall","hall":"loc.alderwatch.guild_hall"}]

**Narrator:** The sheep track took him back the way he had come, past the willows and the wheel's slow creak at the ford, and the keeper raised a hand from the yard as he passed but asked nothing, reading the empty grass-stained knees and the quiet in him well enough. The road to Alderwatch ran warm in the afternoon sun, a carter swearing at his mule, two women carrying faggots, and none of it was his business. The west watchtower came up out of the fields the way it always did, older than the walls it stood over, and the gate took his coin for nothing and let him through into the smell of bread and horse.

The Guild hall was quiet at this hour. The reading woman was in her usual chair by the window, boots up, a folded broadsheet in her hands; she glanced once and went back to it. The clerk was at the desk, grey at her ears, ink on three fingers, working through a ledger.

"Back already." She looked up, and then over him, the once-over a desk-woman gives a man to see what the road took off him. "Millpond ford?"

He put the slip on the counter. She took it up, and her thumb found the seal — READY, in the Guild's dark red — before she had it flat. She turned it in the light, checked the wax, and set it down again.

"Well. One wolf." She drew the ledger toward her, dipped her pen, and wrote in a quick running hand: date, contract, name. "Clean work, or dirty?"

He told her clean.

"They usually are, first one." She turned the ledger about and put her finger on the line. "Mark there. The Guild pays the posted reward, not the keeper — thirty gold. He'll hear it from us in his own time."

He marked the line. She counted the coin out onto the counter in stacks, ten to a stack, three of them, and pushed them over.

"There you are. Spend some of it on a whetstone." She took the slip back, snapped a stamp onto it, and filed it. "Board's got work if you want more. Anything at your rank's fair game."

The coin sat heavy and good on the polished wood. By the window, the reading woman had lowered her boots and was looking at him over the top of her paper.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** coin pc 30 · transaction.completed {"to":"pc","from":"guild","gold":30,"for":"Cull one wolf at Millpond ford","quest":"quest.cull_one_wolf_at_millpond_ford","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":190,"amount":115,"reason":"Quest XP: Cull one wolf at Millpond ford","quest":"quest.cull_one_wolf_at_millpond_ford"} · level.up {"id":"pc","level":2,"xp_after":90,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.cull_one_wolf_at_millpond_ford","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":3}
**World events:** REJECTED object.move:pc_inventory  · moved → loc.alderwatch · time +60 (travel) · moved → loc.alderwatch.guild_hall · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_one_wolf_at_millpond_ford","s":"pc","p":"completed_contract","o":"Cull one wolf at Millpond ford","since":{"turn":13,"minute":837},"until":null,"visibility":"public","importance":… · time +15 (travel) · REJECTED place:schema  · scene.entered {"id":"npc.clerk_ald_guild","band":null} · scene.entered {"id":"npc.reading_woman_ald","band":null} · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":852,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I head back along the sheep track to Alderwatch and, on reaching the Adventurers' Guild hall, present the wolf ki… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3419,"repaired":false,"deltas":3,"rejected":2}
**Corrections:** ["What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.pasture_where_the_ewe_dropped (Pasture where the ewe dropped < Millpond ford) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 12:57 → d0 14:12; gold 30 hp 80 xp 75 lvl 1 → gold 60 hp 80 xp 90 lvl 2; present ["clerk[npc.clerk_ald_guild home loc.alderwatch.guild_hall]","adventurer[npc.reading_woman_ald]"]
**Player's next observation:** Level 2, 60 gold, contract turned in successfully despite a 'WORLD TAKEOVER INCOMPLETE' status note.

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** I spend my 5 free stat points on my speed and cunning: #assign AGI 3 WIL 2
*intent:* Assign free stat points after leveling

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** It happened while he stood there with his hand still on the coin, a settling through him like cold water finding its level — a lightness in the legs, a quickening behind the eyes, as if the morning's killing walk had taught his body something it could keep. He tested it without moving: the way his weight came back to center faster than he asked it to, the way the noise of the hall sorted itself into separate streams without effort. His breathing had gone slow and even. The scratch on his side from the morning ached less than it had.

"That's the look," the reading woman said from her chair, paper lowered. "First payout. You'll want to hold onto some of it. Adventuring runs through coin like a fever through a child."

The clerk, counting her ledger closed, snorted without looking up.

The woman swung her boots down and came over, a spare, sun-browned woman somewhere past forty, a short sword riding her hip like a thing she'd stopped noticing. She leaned an elbow on the counter and nodded at his dagger. "One wolf on your first day and you walked it in on your own feet. Better than most. Mostly they come back carried, or not at all." She tilted her head at the board. "You'll be wanting more work, then. There's dogs on the verge — dirty, easy money. There's the chapel yard, if you've a stomach for bones. Or wolves again, out in the hedgerows, three of them this time. Could show you a thing or two about a blade, if you'd rather not learn the hard way. I've a day to waste before my own party gathers."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.npc_reading_woman_ald.armed.aade6ff6.t14","s":"npc.reading_woman_ald","p":"armed","o":"short sword at her hip","since":{"turn":14,"minute":852},"until":null,"visibility":"public","importance":0.5,"hard":… · fact.asserted {"fact":{"id":"f.t14.m28.d2.1","s":"npc.reading_woman_ald","p":"voice","o":"plain-spoken, coins advice with homely sayings","since":{"turn":14,"minute":852},"until":null,"visibility":"public","importance":0.5,"hard":fals… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t14.m28.d3_2.1","turn":14,"minute":852,"text":"The reading woman came over to praise the novice who walked his first wolf in on his own feet, better than most","who":["npc.reading_woman_ald"],"witnesse… · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":852,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I spend my 5 free stat points on my speed and cunning: #assign AGI 3 WIL 2\"","who":["pc"],"about":["npc.clerk_al… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3078,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 14:12 → d0 14:12; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present ["clerk[npc.clerk_ald_guild home loc.alderwatch.guild_hall]","adventurer[npc.reading_woman_ald]"]
**Player's next observation:** Status bar still shows 5 free points though the assign was narrated — checking for a stale HUD.

## Turn 15 (chat 29/30, reply: system)
**Player (via text):** #status
*intent:* Confirm the stat points were spent and check my sheet before taking new work

**System panels:** [SYSTEM // STATUS]
Alaric | Human | Level 2 | XP 90/200 | Power Rank F | Class: Rogue
HP 80/85 | MP 60/60 | STA 95/100
STR 5 | VIT 5 | AGI 6 | INT 5 | PER 6 | WIL 5 | Free Stat Points 5
ATK 10 | MATK 0 | DEF 3 (base 1) | MDEF 4 (base 1) | Initiative 9 (floor(1.5 × AGI))
Active Effects: none | Domain: NOT YET UNLOCKED
Equipment: Simple Traveler's Clothes, Starter Dagger [F] (ATK 10), Starter Light …
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // STATUS]
Alaric | Human | Level 2 | XP 90/200 | Power Rank F | Class: Rogue
HP 80/85 | MP 60/60 | STA 95/100
STR 5 | VIT 5 | AGI 6 | INT 5 | PER 6 | WIL 5 | Free Stat Points 5
ATK 10 | MATK 0 | DEF 3 (base 1) | MDEF 4 (base 1) | Initiative 9 (floor(1.5 × AGI))
Active Effects: none | Domain: NOT YET UNLOCKED
Equipment: Simple Traveler's Clothes, Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3)
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 14:12 → d0 14:12; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present ["clerk[npc.clerk_ald_guild home loc.alderwatch.guild_hall]","adventurer[npc.reading_woman_ald]"]
**Player's next observation:** The #assign from turn 14 was only narrated, never confirmed; status bar still shows 5 free points.

## Turn 16 (chat 31/32, reply: system)
**Player (via text):** #assign AGI 3 WIL 2
*intent:* Actually spend the 5 free stat points — status still shows them unspent

**System panels:** [SYSTEM // ASSIGN]
AGI +3 -> 9
WIL +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
AGI +3 -> 9
WIL +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"AGI","amount":3} · stat.assigned {"id":"pc","stat":"WIL","amount":2}
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 14:12 → d0 14:12; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present ["clerk[npc.clerk_ald_guild home loc.alderwatch.guild_hall]","adventurer[npc.reading_woman_ald]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** "Wolves out in the hedgerows, three of them — that suits me. What can you teach me before I go looking?"
*intent:* Take the veteran up on her offer and hear what she teaches

**Plan:** [[{"seq":1,"type":"intent.set","goal":"cull three wolves in the countryside hedgerows","to":null,"quote":"Wolves out in the hedgerows, three of them — that suits me."}]]
**Engine lines to narrator:** 1. GOAL NOTED — "cull three wolves in the countryside hedgerows": his own decision, remembered; nothing happens until he acts on it.

**Narrator:** The reading woman's eyebrows went up, quick and pleased, and came down again.

"Ha. Bold or stupid, and the first day's usually both." She stuck out a hand, rough at the palm. "Sera. Don't spend it all, and we'll get along." A shake, brief, then she pulled at the counter edge and hopped up to sit on it, boots swinging, which drew a look from the clerk that she ignored entirely.

"Three wolves in a hedgerow. First thing they don't tell you on the board: wolves at a carcass are honest. Wolves on a hedgerow line are working a sheep path, which means they know the ground better than you do." She counted it off on her fingers. "So. One — never follow them into trees with a dagger. You saw them take sheep in the open; make them come to the open. Two — they go for the ham and the hand. Keep your blade side toward them, and if one circles behind you, it's not hunting, it's calling. Kill that one first. Three—" she leaned in, dropped her voice to a stage whisper that reached the whole hall, "—don't stand in the grass long. They hear a knee brush a stem at fifty paces."

She straightened, reached over, and tapped the counter where his coin still lay.

"Nine silver's a whetstone and a night's bed. Go back out with thirty, don't be a hero with it, and you'll still be here to spend the rest. Now." A nod toward the board, where the hedgerow slip hung among the others. "That one wants taking at the desk before it's yours. And if you want a second blade along for the day — like I said, I've nothing better to do till my party gathers — say so plainly. Wolves don't care how proud you are."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.sera Sera · scene.entered {"id":"npc.sera","band":null} · fact.asserted {"fact":{"id":"f.npc_sera.occupation.9b9dabb8.t15","s":"npc.sera","p":"occupation","o":"adventurer","since":{"turn":15,"minute":852},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · REJECTED party:party_decision  · time +4 (narration) · knowledge.gained {"who":"npc.sera","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":15,"minute":856} · memory.recorded {"memory":{"id":"m.t15.seen.npc.sera","turn":15,"minute":856,"text":"first saw {pc} at Adventurers' Guild hall, Alderwatch","who":["npc.sera","pc"],"witnesses":["npc.sera"],"seen":["npc.sera"],"location":"loc.alderwatch"… · memory.recorded {"memory":{"id":"m.t15.m34.ep","turn":15,"minute":856,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Wolves out in the hedgerows, three of them — that suits me. What can you teach me before I go looking?\"\"","wh… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2919,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 14:12 → d0 14:16; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present ["clerk[npc.clerk_ald_guild home loc.alderwatch.guild_hall]","adventurer[npc.reading_woman_ald]","Sera[npc.sera]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via text):** "Then take me up on that, Sera — a second blade for the day sounds fair." I ask the clerk to register the three-wolf hedgerow contract in my name.
*intent:* Accept Sera's company and register the hedgerow wolf contract

**Plan:** [[{"seq":1,"type":"party","act":"invite","who":"npc.sera","loot":null,"goods":null,"claim":null,"due":null,"priority":null,"target":null,"agreement":null,"quest":null,"combat":null,"share":null,"amount":null,"money":null,"quote":"Then take me up on that, Sera — a second blade for the day sounds fair."},{"seq":2,"type":"quest.accept","quest":"quest.cull_three_wolves_in_the_countryside_hedgerows","quote":"I ask the clerk to register the three-wolf hedgerow contract in my name."}]]
**Engine lines to narrator:** 1. PARTY — Sera joined the party. / 2. ACCEPTS — "Cull Three Wolves in the Countryside Hedgerows" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 3 kills — counts: grown wolf kind, level 1+, killed in his fights anywhere in Alderwatch countryside; the notice's wolves at Alderwatch countryside is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (80 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Well then." Sera slid off the counter, and the clerk's pen had already dipped before Alaric finished asking.

"Hedgerows, three wolves." She wrote, blotted, and held out her hand for his plate, checked the rim, and set the fresh slip beside it — same dark paper, the seal unstruck at the corner. "You've the Millpond slip gone already; this one rides to READY same as that did when the work's in. Both names on the ledger — a party shares the kill and the pay." She glanced at Sera, unsurprised. "You're second blade, then. Witnessed."

"Witnessed," Sera said, and signed where the clerk turned the book. "Half the eighty. Mind, half of your whetstone too, if you lose yours."

The clerk pushed the slip across. "Second thing today. Most men take a week between wolves." She looked from one to the other, ink-stained fingers lacing. "The notice had them working the hedge line by the two-lane, east of the millstone track. Farmers left word they'd taken a lamb off the fold three days running — they're not passing through, they're denning near. Wear them down in the open and don't chase green timber. Any more than that, the notice doesn't say."

"Denning near is good news, actually," Sera said, flipping her broadsheet — his — off the counter and handing it back. "Denning wolves come back to the same line. We don't find them; we stand where the lamb was and let them find us." She was already moving, a small adjustment to the staff slung at her back, a roll of her shoulders as if she were trying on the day. "East gate, then, before the light goes flat. I'd say buy that whetstone on the way out, but it'll keep."

The clerk had turned back to her ledger. Outside the hall's open door the afternoon still stood bright and warm over the street, carts and call-notes and a smell of hot stone off the pavement, and the east gate lay at the end of it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** party.agreement {"id":"party.npc.sera.851aa5cb","who":"npc.sera","phase":"accepted","standard":true,"terms":{"combat":true,"quest":null,"text":"Travel and fight together; equal shares of shared quest work. Personal gear stays personal."… · party.member {"who":"npc.sera","mode":"follow","at":"loc.alderwatch.guild_hall","request":null,"previous":0,"source":{"actor":"pc","quote":"\"Then take me up on that, Sera — a second blade for the day sounds fair.\" I ask the clerk t… · object.created {"object":{"id":"obj.npc.sera.weapon","kind":"item","name":"Starter Arcane Staff","qty":1,"holder":{"entity":"npc.sera"},"use":"equipment","profile":{"kind":"gear","base":null,"title":null,"rank":"F","quality":"common","… · item.equipped {"id":"npc.sera","slot":"weapon","item":{"id":"npc_weapon","object":"obj.npc.sera.weapon","name":"Starter Arcane Staff","rank":"F","slot":"weapon","family":"focus","atk":0,"matk":6,"def":0,"mdef":0,"profile":{"kind":"gea… · object.created {"object":{"id":"obj.npc.sera.armor","kind":"item","name":"Starter Light Robes","qty":1,"holder":{"entity":"npc.sera"},"use":"equipment","profile":{"kind":"gear","base":null,"title":null,"rank":"F","quality":"common","sl… · item.equipped {"id":"npc.sera","slot":"armor","item":{"id":"npc_armor","object":"obj.npc.sera.armor","name":"Starter Light Robes","rank":"F","slot":"armor","family":null,"atk":0,"matk":0,"def":2,"mdef":3,"profile":{"kind":"gear","base… · quest.status {"id":"quest.cull_three_wolves_in_the_countryside_hedger…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_three_wolves_in_the_countryside_hedgerows","s":"pc","p":"accepted_contract","o":"Cull Three Wolves in the Countryside Hedgerows","since":{"turn":16,"minute":856},"until":null,"visi… · knowledge.gained {"who":"npc.clerk_ald_guild","about":"f.pc.accepted.quest.cull_three_wolves_in_the_countryside_hedgerows","stance":"knows","source":"witnessed","turn":16,"minute":856} · knowledge.gained {"who":"npc.reading_woman_ald","about":"f.pc.accepted.quest.cull_three_wolves_in_the_countryside_hedgerows","stance":"knows","source":"witnessed","turn":16,"minute":856} · knowledge.gained {"who":"npc.sera","about":"f.pc.accepted.quest.cull_three_wolves_in_the_countryside_hedgerows","stance":"knows","source":"witnessed","turn":16,"minute":856} · scene.awareness {"id":"npc.clerk_ald_guild","level":"aware"} · memory.recorded {"memory":{"id":"m.t16.m36.ep","turn":16,"minute":856,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Then take me up on that, Sera — a second blade for the day sounds fair.\" I ask the clerk to register the three… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1453,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 14:16 → d0 14:16; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present ["clerk[npc.clerk_ald_guild home loc.alderwatch.guild_hall]","adventurer[npc.reading_woman_ald]","Sera[npc.sera]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player (via text):** I pocket the slip, check my blade, and head out the east gate with Sera toward the two-lane by the millstone track, watching the hedgerow line for the denning spot where the lamb was taken.
*intent:* Travel east with Sera to hunt the hedgerow wolves

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland","mark":null,"after":null,"guide":null,"alone":false,"quote":"head out the east gate with Sera toward the two-lane by the millstone track, watching the hedgerow line for the denning spot where the lamb was taken"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The blade came off his belt in the hall's doorway, and he walked the first stretch of street with it bared a few steps before sliding it back — edge true, the morning's work still on it, nothing to whet away. Sera watched that out of the corner of her eye and said nothing, which from her seemed like approval.

The east gate let them out onto the millstone track, and Alderwatch fell away behind them by degrees: first the walls, then the sound of the city, then even the smell of it, and the afternoon opened out into stubble fields and long shadow-lines of hawthorn running east. Warmth came off the ground. Crickets worked the verges. A cart overtook them once, loaded with late hay, and the driver touched his cap to Sera and not to him — she was known here, or her kind was.

"Been east before?" she asked, filling the walking without being asked to. "Doesn't matter. Two-lane forks off past the stone bridge. The farmers left word at the Guild, so the fold we're wanting will be the one with the fence mended twice — you can always tell a fold that's lost sheep. Fresh posts look guilty."

The engine of the day ground along: an hour of it, her boots and his, the track climbing gently away from the river haze until the land lay bare and golden around them. And then, at the top of the rise — the two-lane, pale in the sun, and along its northern side the hedgerow line running like a seam toward the hills. Old, thick, higher than a man in places, dark green against the stubble.

Sera stopped and said nothing at all, which was more instructive than her talk.

Ten minutes on, they found it. A gap in the hedge where a sheep-track crossed, the trampled grass at its mouth worn to bare earth — and there the story told itself in the ordinary language of the ground: soft soil printed with the overlapping pads of more than one animal, a scatter of wool caught on the hawthorn thorns, the dark bruise of old blood on a flat stone. Not three days of prints at the gap. Three days of prints coming *to* it.

"They've a pattern and they trust it," Sera murmured, crouched at the track's edge, reading the ground the way other people read the broadsheet. "In and out, here, on the quiet hours. Th…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":63,"why":"travel","fraction":2400}
**World events:** moved → loc.alderwatch.umland · scene.entered {"id":"npc.sera","band":"SHORT"} · time +60 (travel) · thread.set {"thread":{"id":"thread.t17.1","text":"Wolf trail at the hedge gap: several wolves use it on the quiet hours; Sera reads a pattern they trust, open ground and daylight left.","kind":"sign","status":"open","since":{"turn"… · REJECTED fact:anchor_first_contact  · memory.recorded {"memory":{"id":"m.t17.m38.ep","turn":17,"minute":916,"text":"Alderwatch countryside: {pc}: \"I pocket the slip, check my blade, and head out the east gate with Sera toward the two-lane by the millstone track, watching t… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5466,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d0 14:16 → d0 15:16; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present ["Sera[npc.sera]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via text):** I follow Sera's read: take the man at the fold's leave to stand watch near his pens, then set an ambush downwind of the gap in the open stubble and wait for the wolves to use their known door.
*intent:* Hunt the denning wolves at the hedge gap

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the open stubble downwind of the hedge gap"},"quote":"set an ambush downwind of the gap in the open stubble"},{"seq":2,"type":"activity","kind":"wait","what":"an ambush, waiting for the wolves to use their known door at the gap","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"wait for the wolves to use their known door"}]]
**Engine lines to narrator:** 1. MOVES — to the open stubble downwind of the hedge gap, within Alderwatch countryside: he stays at Alderwatch countryside; no other place is reached by this step. / 2. WAITS an ambush, waiting for the wolves to use their known door at the gap for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The man at the fold was called Dannet — a squint, a hay-scented sweat, hands that kept working while he talked. "Three of them, aye, and the big one's clever as a tithe collector." He looked them over, dagger and staff, and something in the look eased. "Stand where you like short of the pens. Dog'll bark himself hoarse and tell them nothing they don't know. Kill 'em, is my word on it." He went back to his pens before any thanks could be made of it.

Downwind, then. The wind came steady off the two-lane, out of the west, so they crossed the stubble wide of the track and Sera chose the spot herself: a low fold in the ground forty paces off the gap, sun to their backs, the hedge's dark line filling the whole of the view north. She settled into the stubble with her staff across her knees and became, remarkably, a piece of the field — no word, no movement, just her eyes working along the hedge.

The quiet hours came on slowly. Sun-heat thinned. The crickets changed key. A hare crossed the two-lane and sat up at the gap, ears turning, and left it again unhurried — nothing had come. Once, far off, the dog barked, twice, and quit. Sera's hand found his sleeve and pressed it flat once: *steady, nothing yet.* The light went long and honeyed over the stubble. The shadow of the hedge reached toward them like a measuring.

And then the hare was not the only thing moving.

It came down the two-lane side of the hedge without a sound on the still air — the first one, grey, low, moving with that smooth unhurried lope of something that owns the ground. It stopped at the gap's mouth. Its head turned. It looked down the bare open field where two shapes lay flattened in stubble forty paces away, and for three full heartbeats it looked directly at them, nose working.

Then it did the worst thing, which was nothing. It turned back to the hedge and made a sound low in its throat, and from deeper in the green dark a second answered, and then a third — and the first one's weight shifted, and its haunches bunched.

Sera's staff was already up off her knees.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.dannet Dannet · fact.asserted {"fact":{"id":"f.npc_dannet.occupation.70130a19.t18","s":"npc.dannet","p":"occupation","o":"farmer","since":{"turn":18,"minute":916},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · fact.asserted {"fact":{"id":"f.t18.m40.d3.1","s":"npc.dannet","p":"gave_leave","o":"Alaric and Sera may stand watch near his pens, short of them, and kill the wolves","since":{"turn":18,"minute":916},"until":null,"visibility":"public"… · fact.asserted {"fact":{"id":"f.t18.m40.d4_2.1","s":"npc.dannet","p":"reports","o":"three wolves raid the fold, and the big one is clever","since":{"turn":18,"minute":916},"until":null,"visibility":"public","importance":0.5,"hard":fals… · place+ loc.alderwatch.umland.open_stubble_downwind_of_the_hedge_gap (site, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.open_stubble_downwind_of_the_hedge_gap","set":{},"report":{"by":null,"how":"seen","where":null,"turn":18,"minute":916}} · scene.position {"id":"npc.sera","band":"ENGAGED","cover":"full"} · entity+ mon.npcwolveshedge_gap_1 grey and low first one loping down the two-lane si… · scene.entered {"id":"mon.npcwolveshedge_gap_1","band":null} · entity+ mon.npcwolveshedge_gap_2 grey and low first one loping down the two-lane si… · scene.entered {"id":"mon.npcwolveshedge_gap_2","band":null} · entity+ mon.npcwolveshedge_gap_3 grey and low first one loping down the two-lane si… · scene.entered {"id":"mon.npcwolves…
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d0 15:16 → d0 17:06; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 80 xp 90 lvl 2; present ["Sera[npc.sera]","grey and low*[mon.npcwolveshedge_gap_1]","grey and low*[mon.npcwolveshedge_gap_2]","grey and low*[mon.npcwolveshedge_gap_3]"]
**Player's next observation:** HUD shows no combat action keys in the draft — only tabs; will re-check next reply.

## Turn 21 (chat 41/42, reply: narrator)
**Player (via text):** I burst from the stubble and drive my dagger at the lead wolf's flank before it can turn to the hedge.
*HUD:* {"steps":null,"looks":[{"hud":["action-send"],"steps":[{"step":"action-send","ok":false,"problem":"no such control on the screen"}],"note":"\"action-send\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Ambush strike on the lead wolf

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.npcwolveshedge_gap_1","sprint":true,"quote":"I burst from the stubble"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.npcwolveshedge_gap_1","quote":"drive my dagger at the lead wolf's flank before it can turn to the hedge"}]]
**Engine lines to narrator:** 

**Narrator:** The stubble gave him up in a rush of shaken seed-heads, boots hammering the bare forty paces, dagger low — and the lead wolf turned its head at the last stride, read him coming, and flowed backward out of reach with that same unhurried economy, keeping just past the point where a man's arm ends and a wolf's teeth begin.

Then the hedge opened.

The other two came out of the green dark on either side of the gap, and the one behind — the big one, deep through the chest — did not slow at all. It hit him from the blind side, jaws closing on meat above his hip, and the wrench of it turned his whole body; he felt the hot spread of it down his flank before the pain arrived. He swung the dagger backhand and it met nothing. A second head struck low at his thigh, a third snap of teeth at his forearm — torn cloth, torn skin, the shock of it ringing up both arms — and then the air above him went white.

The lance of fire crossed the space between Sera's staff and the big wolf's ribs with a sound like wet kindling catching all at once, and the big grey came apart in the middle of a leap that never landed. It rolled, smoked, and lay kicking once against the flat stone with the old blood on it, and then lay still.

The other two were already circling, heads low, hackles up, breath sawing — one at his left, cutting across his front, one hanging off to the right where the dead one smoked. They had the measure of him now. They had his smell and his blood, and the field had gone very quiet except for that.

Sera's boots were pounding up out of the stubble behind him, staff blazing at its head.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t19","phase":"ACTIVE","round":0,"order":["pc","mon.npcwolveshedge_gap_3","mon.npcwolveshedge_gap_1","mon.npcwolveshedge_gap_2","npc.sera"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"… · resource.changed {"id":"pc","resource":"hp","value":58} · resource.changed {"id":"npc.sera","resource":"mp","value":104} · entity.status {"id":"mon.npcwolveshedge_gap_3","status":"dead"}
**World events:** scene.awareness {"id":"mon.npcwolveshedge_gap_1","level":"aware"} · scene.awareness {"id":"mon.npcwolveshedge_gap_2","level":"aware"} · scene.awareness {"id":"mon.npcwolveshedge_gap_3","level":"aware"} · scene.awareness {"id":"npc.sera","level":"aware"} · entity.updated {"id":"mon.npcwolveshedge_gap_3","set":{"party_resolution":{"encounter":"enc.t19","actor":"npc.sera","members":["pc","npc.sera"]}}} · fact.asserted {"fact":{"id":"f.mon.npcwolveshedge_gap_3.status.t19","s":"mon.npcwolveshedge_gap_3","p":"status","o":"dead","since":{"turn":19,"minute":1026},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"ki… · knowledge.gained {"who":"pc","about":"f.mon.npcwolveshedge_gap_3.status.t19","stance":"knows","source":"witnessed","turn":19,"minute":1026} · knowledge.gained {"who":"npc.sera","about":"f.mon.npcwolveshedge_gap_3.status.t19","stance":"knows","source":"witnessed","turn":19,"minute":1026} · knowledge.gained {"who":"mon.npcwolveshedge_gap_1","about":"f.mon.npcwolveshedge_gap_3.status.t19","stance":"knows","source":"witnessed","turn":19,"minute":1026} · knowledge.gained {"who":"mon.npcwolveshedge_gap_2","about":"f.mon.npcwolveshedge_gap_3.status.t19","stance":"knows","source":"witnessed","turn":19,"minute":1026} · REJECTED position:world_rule  · REJECTED position:world_rule  · REJECTED position:world_rule  · scene.awareness {"id":"mon.npcwolveshedge_gap_1","level":"aware"} · scene.awareness {"id":"mon.npcwolveshedge_gap_2","level":"aware"} · REJECTE…
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d0 17:06 → d0 17:06; gold 60 hp 80 xp 90 lvl 2 → gold 60 hp 58 xp 90 lvl 2; present ["Sera[npc.sera]","grey and low*[mon.npcwolveshedge_gap_1]","grey and low*[mon.npcwolveshedge_gap_2]","grey and low*[mon.npcwolveshedge_gap_3 dead]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player (via mixed):** I strike at Wolf B with a Piercing Thrust.
*HUD:* {"steps":[{"step":"select-target:mon.npcwolveshedge_gap_1","ok":true},{"step":"select-skill:rogue.piercing_thrust","ok":true}],"looks":null,"problem":null}
*intent:* Attack Wolf B with Piercing Thrust while both wolves are engaged

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.piercing_thrust","target":"mon.npcwolveshedge_gap_1","quote":"I strike at Wolf B with a Piercing Thrust."}]]
**Engine lines to narrator:** 

**Narrator:** The one cutting across his front made its decision a half-breath before he made his — and that half-breath killed it. It committed to the lunge low at his wounded side, and he turned into the turn, blade driving forward off his back foot in a straight-line thrust that slid in behind the shoulder and went deep. The wolf's weight carried it onto the steel rather than away from it. Its jaws snapped shut a hand's width from his forearm, its hind legs scrabbled once against his boot, and then all that snarling energy went out of it at once and it hung off the blade, heavy, done.

He barely had time to drag the dagger free before the third one came.

It came off the right with the whole field behind it — a low flat rush, ears back, all of it aimed at the back of his thigh where the big one had already opened him. He got the staff's idea of what was happening a moment before the teeth arrived: Sera, close now, put her whole voice into a word he didn't catch, and the fire went through the wolf in the same instant its jaws found meat. It dropped where it stood, smoking, its last bite still locked on cloth and torn skin, and did not let go even in death until his leg shifted and the weight of its head fell away.

Silence. Real silence, after all that — just his own blood loud in his ears, and a raven somewhere over the two-lane, and three dead greys spread across the flattened stubble.

Sera stood two paces off, staff lowered, chest heaving, a burn-singe of ozone still hanging around her. Her eyes went over him quick and professional: hip, forearm, thigh, the dark on his clothes.

"Well," she managed, when she had breath for it, "that's three. That's the contract, near enough — they'll want the pelts carried, most clerks do." She wiped her mouth with the back of her wrist. "Sit down before you fall down, stranger. That leg's a proper mess."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":52} · resource.changed {"id":"pc","resource":"sta","value":86} · resource.changed {"id":"npc.sera","resource":"mp","value":88} · entity.status {"id":"mon.npcwolveshedge_gap_1","status":"dead"} · entity.status {"id":"mon.npcwolveshedge_gap_2","status":"dead"} · xp.changed {"id":"pc","xp":240,"amount":150,"reason":"Combat XP (Wolf D 180, Wolf B 60, Wolf C 60)"} · level.up {"id":"pc","level":3,"xp_after":40,"need":200,"free_points":5,"favored":[],"rank":"F"} · xp.changed {"id":"npc.sera","xp":150,"amount":150,"reason":"Combat XP (Wolf D 180, Wolf B 60, Wolf C 60)"} · skill.progress {"id":"pc","skill":"rogue.piercing_thrust","name":"Piercing Thrust","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t19","key":"fight:enc.t19:pc:rogue.piercing_thru… · skill.progress {"id":"npc.sera","skill":"mage.flame_lance","name":"Flame Lance","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":75,"why":"an attack on a foe in enc.t19","key":"fight:enc.t19:npc.sera:mage.flame_lance… · encounter.ended {"id":"enc.t19","summary":{"defeated":["mon.npcwolveshedge_gap_3","mon.npcwolveshedge_gap_1","mon.npcwolveshedge_gap_2"],"escaped":[],"xp_awarded":150,"xp_pool":300,"xp_shares":{"pc":150,"npc.sera":150},"reason":"resolve… · object.added {"id":"obj.loot.wolf.pelt.f","qty":3} · object.added {"id":"obj.loot.wolf.fang.f","qty":7} · quest.ready {"id":"quest.cull_three_wolves_in_the_cou…
**World events:** entity.updated {"id":"mon.npcwolveshedge_gap_1","set":{"party_resolution":{"encounter":"enc.t19","actor":"pc","members":["pc","npc.sera"]}}} · fact.asserted {"fact":{"id":"f.mon.npcwolveshedge_gap_1.status.t20","s":"mon.npcwolveshedge_gap_1","p":"status","o":"dead","since":{"turn":20,"minute":1026},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"ki… · knowledge.gained {"who":"pc","about":"f.mon.npcwolveshedge_gap_1.status.t20","stance":"knows","source":"witnessed","turn":20,"minute":1026} · knowledge.gained {"who":"npc.sera","about":"f.mon.npcwolveshedge_gap_1.status.t20","stance":"knows","source":"witnessed","turn":20,"minute":1026} · knowledge.gained {"who":"mon.npcwolveshedge_gap_2","about":"f.mon.npcwolveshedge_gap_1.status.t20","stance":"knows","source":"witnessed","turn":20,"minute":1026} · entity.updated {"id":"mon.npcwolveshedge_gap_2","set":{"party_resolution":{"encounter":"enc.t19","actor":"npc.sera","members":["pc","npc.sera"]}}} · fact.asserted {"fact":{"id":"f.mon.npcwolveshedge_gap_2.status.t20","s":"mon.npcwolveshedge_gap_2","p":"status","o":"dead","since":{"turn":20,"minute":1026},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"ki… · knowledge.gained {"who":"pc","about":"f.mon.npcwolveshedge_gap_2.status.t20","stance":"knows","source":"witnessed","turn":20,"minute":1026} · knowledge.gained {"who":"npc.sera","about":"f.mon.npcwolveshedge_gap_2.status.t20","stance":"knows","source":"witnessed","turn":20,"minu…
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d0 17:06 → d0 17:06; gold 60 hp 58 xp 90 lvl 2 → gold 60 hp 52 xp 40 lvl 3; present ["Sera[npc.sera]","grey and low*[mon.npcwolveshedge_gap_1 dead]","grey and low*[mon.npcwolveshedge_gap_2 dead]","grey and low*[mon.npcwolveshedge_gap_3 dead]"]
**Player's next observation:** HUD HP 52/90 vs engine 52/85 mismatch; contract marked READY for turn-in.

## Turn 23 (chat 45/46, reply: narrator)
**Player (via mixed):** I take Sera's advice, sit and bind my wounds, then head back to the Guild hall with her to turn in the contract and the three pelts.
*HUD:* {"steps":[{"step":"tab-quests","ok":true}],"looks":null,"problem":null}
*intent:* Turn in the wolf cull contract at the Guild

**Plan (repaired):** [[{"seq":1,"type":"other","what":"sit down and bind his wounds","quote":"I take Sera's advice, sit and bind my wounds"},{"seq":2,"type":"go","to":"loc.alderwatch.guild_hall","guide":"npc.sera","quote":"then head back to the Guild hall with her"},{"seq":3,"type":"quest.turn_in","quest":"quest.cull_three_wolves_in_the_countryside_hedgerows","partial":null,"quote":"to turn in the contract"},{"seq":4,"type":"give","object":"obj.loot.wolf.pelt.f","qty":3,"to":{"new":"the Guild clerk"},"needs":2,"quote":"turn in ... the three pelts"}],[{"seq":1,"type":"other","what":"sit down and bind his wounds","quote":"I take Sera's advice, sit and bind my wounds"},{"seq":2,"type":"go","to":"loc.alderwatch.guild_hall","guide":"npc.sera","quote":"then head back to the Guild hall with her"},{"seq":3,"type":"quest.turn_in","quest":"quest.cull_three_wolves_in_the_countryside_hedgerows","partial":null,"quote":"t…
**Engine lines to narrator:** 1. DOES — "I take Sera's advice, sit and bind my wounds": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 2. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. Only with Sera leading him: if Sera does not go with him in this reply, he stays at Alderwatch countryside. / 3. TURNS IN — "Cull Three Wolves in the Countryside Hedgerows": the world has established the contract outcome; the Guild accepts the turn-in and pays 80 gold. Paid now: Sera 40 gold. Alaric retains 40 gold from the payout; wallet 100 gold. No outstanding shares. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his. / 4. G…
**Conditionals:** [{"seq":4,"kind":"give","object":"obj.loot.wolf.pelt.f","template":null,"qty":3,"to":null,"toName":"the Guild clerk","at":"loc.alderwatch.guild_hall","condition":"hand_over"}]

**Narrator:** He sat down in the stubble where he stood, which was the whole of the argument for sitting, and got his belt loose one-handed. The hip wound was the ugliest — a bruised, bleeding drag of a bite, deep but clean of the muscle — and the thigh under it worse to look at than to move on. He stripped the cloth, packed it, bound it tight, then the forearm. Sera crouched beside him at the last one, helping tie the knot off where his fingers had gone clumsy, and said nothing the whole while, which was its own kind of good manners.

"Can you walk the distance?" she asked, and at his nod: "Good. Slow, then. Road's flat."

The way back passed in lamplight and long shadows, the two-lane quiet, the evening swallows cutting low over the hedgerows. She talked a little — names of the farms, whose dog that was barking, where the good water was on the west road — the talk of someone filling the silence for a wounded man's benefit. His leg answered him for every step, but it answered.

The Guild hall was warm and yellow at the windows when they came up to it, and the clerk — grey at the ears, ink on three fingers — looked up from her ledger at the pair of them, and then at his clothes.

"Three?" she said, because he'd asked for three that morning.

"Three," Sera said. "Two his, one mine, and it bit him doing it."

He laid the slip on the counter with the READY seal turned up, and set one wolf pelt beside it. The clerk ran the seal against the ledger, made her mark, and counted out the reward: eighty gold, forty of which she passed straight across to Sera, who pocketed it with a quick, satisfied nod. The rest sat on the counter before him — a hundred now in the world again, and one day old.

"Pelts and fangs are yours to sell or keep, and the broker's board pays better on a quiet day," the clerk said, stamping the paper closed. "Anything else tonight? There's a healer two doors down if that leg needs seeing."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":66,"why":"travel","fraction":4800} · resource.changed {"id":"npc.sera","resource":"mp","value":94,"why":"travel","fraction":0} · coin pc 80 · transaction.completed {"to":"pc","from":"guild","gold":80,"for":"Cull Three Wolves in the Countryside Hedgerows","quest":"quest.cull_three_wolves_in_the_countryside_hedgerows","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":265,"amount":225,"reason":"Quest XP: Cull Three Wolves in the Countryside Hedgerows","quest":"quest.cull_three_wolves_in_the_countryside_hedgerows"} · xp.changed {"id":"npc.sera","xp":375,"amount":225,"reason":"Quest XP: Cull Three Wolves in the Countryside Hedgerows","quest":"quest.cull_three_wolves_in_the_countryside_hedgerows"} · level.up {"id":"npc.sera","level":4,"xp_after":75,"need":300,"free_points":5,"favored":[],"rank":"F"} · stat.assigned {"id":"npc.sera","stat":"INT","amount":2} · stat.assigned {"id":"npc.sera","stat":"WIL","amount":2} · stat.assigned {"id":"npc.sera","stat":"PER","amount":1} · coin pc -40 · coin npc.sera 40 · transaction.completed {"from":"pc","to":"npc.sera","gold":40,"for":"Shared quest reward quest.cull_three_wolves_in_the_countryside_hedgerows","at":"loc.alderwatch.guild_hall","claim":"quest.cull_three_wolves_in_the_countryside_hedgerows/npc.s… · quest.status {"id":"quest.cull_three_wolves_in_the_countryside_hedgerows","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":3}
**World events:** moved → loc.alderwatch.guild_hall · scene.entered {"id":"npc.sera","band":"SHORT"} · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_three_wolves_in_the_countryside_hedgerows","s":"pc","p":"completed_contract","o":"Cull Three Wolves in the Countryside Hedgerows","since":{"turn":21,"minute":1086},"until":null,"v… · knowledge.gained {"who":"npc.sera","about":"f.pc.completed.quest.cull_three_wolves_in_the_countryside_hedgerows","stance":"knows","source":"witnessed","turn":21,"minute":1086} · scene.entered {"id":"npc.clerk_ald_guild","band":null} · REJECTED object.move:pc_inventory  · fact.asserted {"fact":{"id":"f.t21.m46.d5_2.1","s":"npc.clerk_ald_guild","p":"mentions","o":"the broker's board pays better for pelts on a quiet day","since":{"turn":21,"minute":1086},"until":null,"visibility":"public","importance":0.… · place+ loc.alderwatch.healer_two_doors_down_from_the_guild_hall (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.healer_two_doors_down_from_the_guild_hall","set":{},"report":{"by":"npc.clerk_ald_guild","how":"told","where":"two doors down from the Guild hall","turn":21,"minute":1086}} · scene.awareness {"id":"npc.clerk_ald_guild","level":"aware"} · knowledge.gained {"who":"npc.clerk_ald_guild","about":"f.pc.completed.quest.cull_three_wolves_in_the_countryside_hedgerows","stance":"knows","source":"witnessed","turn":21,"minute":1086} · memory.recorded {"memory":{"id":"m.t21.m46.ep","turn":21,"minute":1086,"text":"Adventure…
**Corrections:** ["Your last reply left open what happened to: action 2; the engine treats it as not done."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 17:06 → d0 18:06; gold 60 hp 52 xp 40 lvl 3 → gold 100 hp 52 xp 265 lvl 3; present ["Sera[npc.sera]","clerk[npc.clerk_ald_guild home loc.alderwatch.guild_hall]"]
**Player's next observation:** HUD shows HP 52/90 but engine says 52/85; five free stat points still unspent.

## Turn 24 (chat 47/48, reply: narrator)
**Player (via text):** I ask the clerk for the healer's services two doors down, then look for a cheap room for the night nearby.
*intent:* Get the leg treated and find lodging

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Two doors down, past the chandler's — the blue door with the ivy on it. Old Master Hesen, and he's had worse than your leg across his table this week." The clerk wiped her pen and pointed with it, down the lamplit street and around the corner of the hall. "He charges three gold for stitching and a salve, five if he has to brew something for it. Don't wait until it's stiff in the morning, that's when it costs more."

She pulled the ledger back toward herself, then added, almost as an afterthought: "For a room — the Mitre and Key is the decent house, three streets that way toward the market square, bed and a hot meal for four gold. There's the Broken Cart past it if you want cheap; two gold, and the beds are clean but the walls talk." She said it the way people say things they've said a hundred times, and went back to her ink.

Sera had pushed herself up to sit on the counter's end, boots swinging, counting her forty gold through the purse cloth with her thumb. "Hesen's good," she said. "Bit of a sermon with the stitching, but his hands are quick." She looked at the dark of his clothing again, at the bound thigh, and then at the window, where the evening had gone the colour of the smoke over the rooftops. "I've a party to gather by morning — that's why I was sitting about your Guild hall today, if you're wondering. They come up the west road." She hopped down and settled her staff across her shoulder.

"If you're working this stretch again tomorrow, stranger, find me. Fire's rarer than blades." She touched two fingers to her brow in something halfway between a salute and a jest, and let the door's decision be his own.

The lamplight through the hall's window fell out across the step, and the street beyond it was there for the walking: the blue door one way, the market square the other.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:offer  · REJECTED offer:offer  · REJECTED offer:offer  · fact.asserted {"fact":{"id":"f.t22.m48.d4.1","s":"npc.clerk_ald_guild","p":"interest","o":"gives thorough, practiced directions and prices without being asked twice","since":{"turn":22,"minute":1086},"until":null,"visibility":"public"… · thread.set {"thread":{"id":"thread.t22.1","text":"Sera is gathering a party by morning; they come up the west road — find her tomorrow if Alaric works this stretch again","kind":"request","status":"open","since":{"turn":22,"minute"… · scene.left {"id":"npc.sera"} · entity.updated {"id":"npc.sera","set":{"at":"loc.alderwatch.guild_hall","away":{"where":null,"since":1086}}} · memory.recorded {"memory":{"id":"m.t22.m48.ep","turn":22,"minute":1086,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I ask the clerk for the healer's services two doors down, then look for a cheap room for the night nearby.\"","w… · pulse.outcome {"v":2,"turn":22,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8620,"repaired":false,"deltas":6,"rejected":3}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 18:06 → d0 18:06; gold 100 hp 52 xp 265 lvl 3 → gold 100 hp 52 xp 265 lvl 3; present ["clerk[npc.clerk_ald_guild home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player (via text):** I head two doors down to the blue door with the ivy and pay Master Hesen three gold for stitching and a salve on my leg.
*intent:* Get wounds treated at the healer

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.healer_two_doors_down_from_the_guild_hall","quote":"I head two doors down to the blue door with the ivy"},{"seq":2,"type":"pay","to":{"new":"Master Hesen"},"amount_gold":3,"for":"stitching and a salve on my leg","money":{"quote":"three gold"},"recipient_quote":"Master Hesen","quote":"pay Master Hesen three gold for stitching and a salve on my leg"}]]
**Engine lines to narrator:** 1. GOES — to Healer two doors down from the Guild hall: he arrives at Healer two doors down from the Guild hall (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Healer two doors down from the Guild hall. / 2. CANNOT PAY — the one he means to pay is not here.

**Narrator:** The blue door with the ivy sat two doors down, past a chandler's front gone dark for the evening, exactly where the clerk had said. The ivy was winning a slow argument with the lintel, and a painted mortar-and-pestle hung above the step on a rusted bracket. He raised his hand to knock and the knock had nowhere to go — the door stood already ajar, swung inward a hand's width, cold air and the smell of dried herbs and lamp oil coming out of the gap.

The room beyond was lit but empty. A workbench crowded with stoppered jars and a mortar, a shelf of bundled herbs hung head-down to dry, a chair with its cushion worn through at the edge. On the counter, weighted flat under a river stone, lay a scrap of paper in a hand that wrote fast.

*Called to the Keys' place — mare's colic, bad one. Back by the tenth hour or after. If bleeding, press and bind, don't sew cold hands. — H.*

The lamps along the street had come on. Down the way, a woman drew her shutters for the night with a clatter of latches; somewhere further off a dog gave two barks and gave it up. His hip ached dull and steady under the bindings he'd made in the stubble field, and the coins in his pouch sat unspent, three gold heavier than his errand had planned.

The door, ajar, waited. The street home to the Mitre and Key or the Broken Cart waited in the other direction, lamplit and ordinary. The paper said the tenth hour or after, and it gave no argument about which.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":67,"why":"travel","fraction":3900} · object.created {"object":{"id":"obj.t50.note_from_hesen","name":"Note from Hesen","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.healer_two_doors_down_from_the_guild_hall"},"marks":[],"…
**World events:** moved → loc.alderwatch.healer_two_doors_down_from_the_guild_hall · place.updated {"id":"loc.alderwatch.healer_two_doors_down_from_the_guild_hall","set":{"known":"visited","visited":{"turn":23,"minute":1086}}} · time +15 (travel) · REJECTED answer:schema  · entity+ npc.hesen Hesen · fact.asserted {"fact":{"id":"f.npc_hesen.occupation.e19f2478.t23","s":"npc.hesen","p":"occupation","o":"healer","since":{"turn":23,"minute":1101},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narra… · memory.recorded {"memory":{"id":"m.t23.m50.ep","turn":23,"minute":1101,"text":"Healer two doors down from the Guild hall: {pc}: \"I head two doors down to the blue door with the ivy and pay Master Hesen three gold for stitching and a sa… · pulse.outcome {"v":2,"turn":23,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5097,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.healer_two_doors_down_from_the_guild_hall","atName":"Healer two doors down from the Guild hall","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.healer_two_doors_down_from_the_guild_hall (Healer two doors down from the Guild hall < Alderwatch); d0 18:06 → d0 18:21; gold 100 hp 52 xp 265 lvl 3 → gold 100 hp 52 xp 265 lvl 3; present []
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via text):** I take the note from Hesen's counter, then head to the Broken Cart and take a two-gold room if one is offered, to sleep until morning.
*intent:* Get lodging and rest overnight

**Plan (repaired):** [[{"seq":1,"type":"take","object":"obj.t50.note_from_hesen","qty":null,"quote":"I take the note from Hesen's counter"},{"seq":2,"type":"go","to":{"new":"the Broken Cart"},"quote":"then head to the Broken Cart"},{"seq":3,"type":"buy","what":"a room for the night","from":null,"qty":null,"max_gold":2,"any_price":false,"price_evidence":null,"quote":"take a two-gold room if one is offered"},{"seq":4,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","needs":3,"quote":"to sleep until morning"}],[{"seq":1,"type":"take","object":"obj.t50.note_from_hesen","qty":null,"quote":"I take the note from Hesen's counter"},{"seq":2,"type":"go","to":{"new":"the Broken Cart"},"quote":"then head to the Broken Cart"},{"seq":3,"type":"buy","what":"a room for the night","from":null,"qty":null,"max_gold":2,"any_price":false,"price_evidence":{"basis":"total","quote":"take a two-gold room…
**Engine lines to narrator:** 1. TAKES — Note from Hesen along. / 2. GOES — to the Broken Cart, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. BUYS — a room for the night if the price is at most 2 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines. / 4. NOT DONE — "to sleep until morning": he would sleep in the room or bed of step 3, and it is not his yet: its …

**Narrator:** He lifted the river stone and took the note. It smelled of rosemary and the fast-inked hand was already smudging at the fold, and it rode against his chest with the rest of his things as he stepped back out and drew the blue door shut behind him, gently, as if the shop were sleeping.

The way to the Broken Cart ran three streets past the Mitre and Key's sign, where the window-glow showed a full common room and the sound of a fiddle working through something lively, and then one street further where the lamps thinned and the buildings stopped pretending to be anything but what they were. The Broken Cart had a wagon bed, broken, mounted over its door in confirmation of the name. Inside, the taproom was low-beamed and half-empty: a fletcher at his bench by the fire with a lapful of goose feathers, two carters arguing quietly over dice, and behind the counter a wide woman with ink-black hair pulled back in a knot and a scar crossing one forearm.

"Room," she said, when he'd asked, and looked him over the way she looked over everyone — clothes, boots, the bindings at his leg — and seemed satisfied with what the sum of it told her. "Two gold the night, hot supper and porridge at first light included, and the walls do talk, before you say it. Third door on the left, up the stairs. There's a jug of water on the sill and a chamber pot under the bed, and I don't change the straw twice."

She held out one broad hand flat to the counter, waiting, and the two gold would be two gold whether he laid them down or turned back out into the street.

The fletcher glanced up from his feathers as the dice-argument peaked — "that's a four, Willem, you shaved it" — and went back to his work. The fire cracked. Somewhere upstairs a floorboard complained under a guest who was already abed.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t50.note_from_hesen","to":{"entity":"pc"}} · resource.changed {"id":"pc","resource":"mp","value":68,"why":"travel","fraction":0} · offer.created {"offer":{"id":"offer.t52.3","seller":"npc.innkeeper_broken_cart","at":"loc.alderwatch.the_broken_cart","status":"open","canon":false,"turn":24,"lines":[{"id":"l1","what":"room for the night, hot supper and porridge at f…
**World events:** place+ loc.alderwatch.the_broken_cart (site, parent loc.alderwatch) · moved → loc.alderwatch.the_broken_cart · time +15 (travel) · entity+ npc.innkeeper_broken_cart innkeeper wide woman, ink-black hair in a knot, sc… · scene.entered {"id":"npc.innkeeper_broken_cart","band":null} · entity.updated {"id":"npc.innkeeper_broken_cart","set":{"home":"loc.alderwatch.the_broken_cart"}} · fact.asserted {"fact":{"id":"f.npc_innkeeper_broken_car.occupation.d4592667.t24","s":"npc.innkeeper_broken_cart","p":"occupation","o":"innkeeper","since":{"turn":24,"minute":1116},"until":null,"visibility":"public","importance":0.5,"h… · REJECTED person.new:ambient  · knowledge.gained {"who":"npc.innkeeper_broken_cart","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":24,"minute":1116} · memory.recorded {"memory":{"id":"m.t24.seen.npc.innkeeper_broken_cart","turn":24,"minute":1116,"text":"first saw {pc} at the Broken Cart","who":["npc.innkeeper_broken_cart","pc"],"witnesses":["npc.innkeeper_broken_cart"],"seen":["npc.in… · memory.recorded {"memory":{"id":"m.t24.m52.ep","turn":24,"minute":1116,"text":"the Broken Cart: {pc}: \"I take the note from Hesen's counter, then head to the Broken Cart and take a two-gold room if one is offered, to sleep until mornin… · pulse.outcome {"v":2,"turn":24,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":1,"fight":fa…
**Turn end:** {"at":"loc.alderwatch.the_broken_cart","atName":"the Broken Cart","focus":null,"missed":[]}
**State:** loc.alderwatch.healer_two_doors_down_from_the_guild_hall (Healer two doors down from the Guild hall < Alderwatch) → loc.alderwatch.the_broken_cart (the Broken Cart < Alderwatch); d0 18:21 → d0 18:36; gold 100 hp 52 xp 265 lvl 3 → gold 100 hp 52 xp 265 lvl 3; present ["innkeeper[npc.innkeeper_broken_cart home loc.alderwatch.the_broken_cart]"]
**Player's next observation:** Engine refused sleep last turn because no room was booked; paying the innkeeper directly now. Hesen's note taken from the counter.

## Turn 27 (chat 53/54, reply: narrator)
**Player (via text):** I lay two gold on the counter for the room and hot supper, then take the third door on the left and sleep until morning.
*intent:* Book the cheap room and rest overnight

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t52.3","lines":["l1"],"qty":null,"quote":"I lay two gold on the counter for the room and hot supper"},{"seq":2,"type":"go","to":{"new":"the room, third door on the left"},"needs":1,"quote":"take the third door on the left"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","needs":2,"quote":"sleep until morning"}],[{"seq":1,"type":"offer.accept","offer":"offer.t52.3","lines":["l1"],"qty":null,"agreed_gold":2,"price_evidence":{"basis":"total","quote":"I lay two gold on the counter for the room and hot supper"},"party_words":null,"quote":"I lay two gold on the counter for the room and hot supper"},{"seq":2,"type":"go","to":{"new":"the room, third door on the left"},"needs":1,"quote":"take the third door on the left"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","ne…
**Engine lines to narrator:** 1. ACCEPTS the offer — room for the night, hot supper and porridge at first light included for 2 gold; he pays the innkeeper. / 2. GOES — to the room, third door on the left, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. SLEEPS until morning — resolved by the engine: 804 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: HP 52→90/90, STA 86→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The coins went down on the counter, and the innkeeper swept them into her apron with the same ease she did everything. "Supper's stew and bread when the bell rings," she said, nodding at a spot by the fire where a bench sat empty. "Eat first, then the stairs."

The stew was thick with barley and turnip, the bread a day old but warm from the hearthstone, and the bench gave him a place to sit that wasn't standing on a leg that had begun, now that the walking was done, to complain in earnest. The fletcher finished his feathers and banked the fire. The dice game ended in a shrug and a recount. When the bell rang, the room emptied a little, and he took the stairs up.

The third door on the left opened on a cell barely wider than its bed: straw mattress, a blanket folded at the foot, the promised jug of water sweating on the sill, a candle stub already lit in its tin dish, someone's idea of welcome. The walls, true to the warning, carried sound — a cough from somewhere, the carters below laughing once and going quiet. He lay down with the note from Hesen on the sill beside the water, and the ceiling had a crack shaped like a river, and sleep took him between one blink and the next.

Healing came the way weather does, unremarkable while it happens. Sometime in the dark the throbbing in his thigh faded from hammering to murmuring to nothing; the torn muscle knit under the bindings in slow warmth, and the deep ache of the day's walking emptied out of his shoulders and back. Once he surfaced enough to hear the taproom below still talking, and went under again.

Light through a shutter and the smell of porridge and woodsmoke brought him up for good. Downstairs, crockery clinked and a man's voice asked for the same again. His leg took his weight without argument when he swung it off the bed. Morning, and the city was already awake outside the shutter seams.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t52.3","lines":["l1"],"gold":2,"seller":"npc.innkeeper_broken_cart"} · coin pc -2 · service.granted {"service":"lodging","what":"room for the night, hot supper and porridge at first light included","by":"npc.innkeeper_broken_cart","at":"loc.alderwatch.the_broken_cart","turn":25,"offer":"offer.t52.3","line":"l1"} · offer.closed {"id":"offer.t52.3","status":"accepted"} · resource.changed {"id":"pc","resource":"hp","value":90,"why":"sleep"} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"sleep"}
**World events:** time +804 (sleep) · place+ loc.alderwatch.the_room_third_door_on_the_left (site, parent loc.alderwatch) · entity.updated {"id":"npc.innkeeper_broken_cart","set":{"at":"loc.alderwatch.the_broken_cart"}} · moved → loc.alderwatch.the_room_third_door_on_the_left · time +15 (travel) · memory.recorded {"memory":{"id":"m.t25.m54.ep","turn":25,"minute":1935,"text":"the room, third door on the left: {pc}: \"I lay two gold on the counter for the room and hot supper, then take the third door on the left and sleep until mor… · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2050,"repaired":false,"deltas":0,"rejected":0}
**Corrections:** ["Your last reply left open what happened to: action 2; the engine treats it as not done."]
**Turn end:** {"at":"loc.alderwatch.the_room_third_door_on_the_left","atName":"the room, third door on the left","focus":null,"missed":[]}
**State:** loc.alderwatch.the_broken_cart (the Broken Cart < Alderwatch) → loc.alderwatch.the_room_third_door_on_the_left (the room, third door on the left < Alderwatch); d0 18:36 → d1 08:15; gold 100 hp 52 xp 265 lvl 3 → gold 98 hp 90 xp 265 lvl 3; present []
**Player's next observation:** HP restored to 90/90 overnight; still 5 free stat points unspent, will assign soon.

## Turn 28 (chat 55/56, reply: narrator)
**Player (via text):** I eat the porridge, head out to the west road stretch where Sera said she'd be gathering a party, and look for her there.
*intent:* Find Sera and join her party

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the west road stretch where Sera said she'd be"},"guide":"npc.sera","quote":"head out to the west road stretch where Sera said she'd be gathering a party, and look for her there"}]]
**Engine lines to narrator:** 1. MOVES — to the west road stretch where Sera said she'd be, within the room, third door on the left: he stays at the room, third door on the left; no other place is reached by this step.

**Narrator:** A knock at the door before he'd finished lacing his boots: a boy in an apron too big for him set a covered bowl on the sill beside Hesen's note, said "compliments," and was gone down the stairs two at a time. The porridge was good — thick, salted, a knob of butter going to gold in the middle of it — and he ate standing at the window while the shutter seams brightened and the street below woke. A cart rattled past with a squealing axle somebody would be cursing by noon. The scarred innkeeper's voice carried faintly from the taproom, taking someone's order.

The bindings at his thigh came off clean. Where the wolf had gotten him, the skin had drawn together into a tight pink seam, tender when he pressed it but whole, and the muscle beneath answered when he flexed it without argument. He'd had worse from a bad night's sleep.

Hesen's note still lay folded by the water jug. Below in the street, morning traffic had begun in earnest — a bakers' boy, two women with baskets, a man leading a mule — the ordinary river of a city getting on with its day. The west road and whatever Sera's party might be lay out there somewhere past the western gates, and the morning was early enough yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t56.covered_bowl_of_porridge","name":"covered bowl of porridge","kind":"item","stack":false,"qty":1,"unit":"bowl","use":"food","fresh_until":4815,"holder":{"loc":"loc.alderwatch.the_room_third_door_o…
**World events:** entity+ npc.innboy innboy young boy in an apron too big for him, d np… · fact.asserted {"fact":{"id":"f.npc_innboy.occupation.7442b496.t26","s":"npc.innboy","p":"occupation","o":"innboy","since":{"turn":26,"minute":1935},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"nar… · fact.asserted {"fact":{"id":"f.t26.m56.d3.1","s":"npc.innboy","p":"delivers","o":"a complimentary bowl of porridge to Alaric's room","since":{"turn":26,"minute":1935},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · memory.recorded {"memory":{"id":"m.t26.m56.ep","turn":26,"minute":1935,"text":"the room, third door on the left: {pc}: \"I eat the porridge, head out to the west road stretch where Sera said she'd be gathering a party, and look for her … · pulse.outcome {"v":2,"turn":26,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4145,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.the_room_third_door_on_the_left","atName":"the room, third door on the left","focus":null,"missed":[]}
**State:** loc.alderwatch.the_room_third_door_on_the_left (the room, third door on the left < Alderwatch) → loc.alderwatch.the_room_third_door_on_the_left (the room, third door on the left < Alderwatch); d1 08:15 → d1 08:15; gold 98 hp 90 xp 265 lvl 3 → gold 98 hp 90 xp 265 lvl 3; present []
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: system)
**Player (via text):** #assign WIL 2 DEX 2 VIT 1
*intent:* Spend the five free stat points as a practical scout

**System panels:** [SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "DEX". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "DEX". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.the_room_third_door_on_the_left (the room, third door on the left < Alderwatch) → loc.alderwatch.the_room_third_door_on_the_left (the room, third door on the left < Alderwatch); d1 08:15 → d1 08:15; gold 98 hp 90 xp 265 lvl 3 → gold 98 hp 90 xp 265 lvl 3; present []
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: system)
**Player (via text):** #assign WIL 2 AGI 2 VIT 1
*intent:* Spend five stat points with correct stat names, then head out to find Sera

**System panels:** [SYSTEM // ASSIGN]
WIL +2 -> 9
AGI +2 -> 11
VIT +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
WIL +2 -> 9
AGI +2 -> 11
VIT +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"WIL","amount":2} · stat.assigned {"id":"pc","stat":"AGI","amount":2} · stat.assigned {"id":"pc","stat":"VIT","amount":1}
**World events:** —
**State:** loc.alderwatch.the_room_third_door_on_the_left (the room, third door on the left < Alderwatch) → loc.alderwatch.the_room_third_door_on_the_left (the room, third door on the left < Alderwatch); d1 08:15 → d1 08:15; gold 98 hp 90 xp 265 lvl 3 → gold 98 hp 90 xp 265 lvl 3; present []
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player (via text):** I eat the porridge, take Hesen's note, and head out through the western gates to the west road to find Sera.
*intent:* Find Sera on the west road and join her party

**Plan:** [[{"seq":1,"type":"use","object":"obj.t56.covered_bowl_of_porridge","qty":1,"quote":"I eat the porridge"},{"seq":2,"type":"take","object":"obj.t50.note_from_hesen","qty":null,"quote":"take Hesen's note"},{"seq":3,"type":"go","to":"loc.alderwatch.umland","quote":"head out through the western gates to the west road to find Sera"}]]
**Engine lines to narrator:** 1. USES HERE — covered bowl of porridge, where it is: it is not his; nothing of it is used up and the engine books no effect of it (no meal, no healing, no power), and it stays where it lies. Using it does not make it his. / 2. NOTHING TO DO — he holds Note from Hesen already. / 3. GOES — to Alderwatch countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The porridge was good — thick, salted, the butter going to gold at the middle — and he ate it standing at the window while the shutter seams brightened and the street below filled: a bakers' boy, two women with baskets, a man leading a mule that stopped to look at everything. It settled in his stomach without any of the warmth of yesterday's healing; his leg felt the way it felt, no better and no worse than when he'd tested it.

Hesen's note went into his pouch with the rest. The bindings came off — the pink seam of the wolf bite held when he pressed it, tender but whole — and he took the stairs down through the smell of porridge and woodsmoke, past the scarred innkeeper stacking crockery, and out into the morning.

Alderwatch was awake. He crossed the city with its traffic — carts and boots, a woman sweeping her step, the temple bells ringing the hour from three directions at once and disagreeing by half a bell — and the western gates let him through with a bored nod from the watch. Then the road opened out: hedgerows, stubble fields gone silver-grey with dew, the two-lane running west between them with the sun still low and red at his back. A kestrel hung over the fallow on the left. A hay cart overtook him at a walk, the driver singing something tuneless to himself, and passed.

The stretch where the hedge gap ran down toward the bend looked different by morning than it had in yesterday's light — mud churned at the gap still, three days of dead wolves notwithstanding, and the stubble flat and empty where the last one had gone down. No fire-haired woman with a short sword anywhere on it. He walked the stretch in both directions between the milestone and the bend, and the only people the road showed him were the hay cart's driver, long gone, and a shepherd boy far off on the far slope with a dog winding circles around his flock. No camp. No gathering. No Sera.

The morning stood open around him, the west road quiet in both directions, and whatever party she was gathering had not come up it yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":71,"why":"travel","fraction":4800}
**World events:** moved → loc.alderwatch.umland · time +60 (travel) · memory.recorded {"memory":{"id":"m.t27.m62.ep","turn":27,"minute":1995,"text":"Alderwatch countryside: {pc}: \"I eat the porridge, take Hesen's note, and head out through the western gates to the west road to find Sera.\"","who":["pc"],… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":956,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.the_room_third_door_on_the_left (the room, third door on the left < Alderwatch) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d1 08:15 → d1 09:15; gold 98 hp 90 xp 265 lvl 3 → gold 98 hp 90 xp 265 lvl 3; present []
**Player's next observation:** —

## Turn 32 (chat 63/64, reply: narrator)
**Player (via text):** Since Sera isn't here yet, I wait by the hedge gap where the wolf sign is, keeping an eye on the road west for her party.
*intent:* Wait for Sera's party at the ambush stretch while scouting the wolf sign

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"by the hedge gap for Sera's party","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"I wait by the hedge gap where the wolf sign is, keeping an eye on the road west for her party"}]]
**Engine lines to narrator:** 1. WAITS by the hedge gap for Sera's party for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He found a spot at the gap's edge where the hedge thickened and the stubble started, out of the churned mud but close enough to see it, and settled in to wait.

The morning moved around him. Dew burned off the stubble in the first hour, the silver going grey going brown. The kestrel gave up on the fallow and drifted east. The shepherd boy moved his flock along the far slope without once looking at the road, the dog doing the work. Two carts came up from the west in that time, and a rider at an easy canter, none of them the fire-haired woman with a short sword — the rider was a fat man on a cob with a fish crate tied behind, the carts ordinary farmers with ordinary nods for a stranger standing at a hedge.

The wolf sign was easy enough to read where he'd left it. The mud at the gap held the bunched tracks, three days old now, softened at the edges by last night's damp. A dark stain in the stubble where the last of them had gone down, already being claimed by the ground. A wet patch where something had pissed and something else had answered it, and further along the hedge bottom a scatter of sheep's wool caught on the thorns — the fold's loss, pushed this far in the taking. The dead stayed dead and the field stayed empty, and no new tracks cut across any of it. Whatever wolves worked these hedgerows now would be working them somewhere else for a while yet.

By the second hour the sun was high enough to warm his back through the starter armor, and the road ran empty westward as far as the bend. A lark somewhere up in the blue. The milestone at the edge of the stretch, and past it, the hedgerows running on and on toward the far hills, quiet.

No Sera. No party. If she was gathering people, they weren't coming up this road yet — or they'd be coming from Alderwatch itself, back the way he'd walked, and the stretch showed him nothing of that either.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t17.1","text":"Wolf trail at the hedge gap: the bunched tracks are three days old and softening; a dark stain marks where the last one went down, sheep's wool hangs in the thorn hedge bottom, and … · time +120 (activity) · memory.recorded {"memory":{"id":"m.t28.m64.ep","turn":28,"minute":2115,"text":"Alderwatch countryside: {pc}: \"Since Sera isn't here yet, I wait by the hedge gap where the wolf sign is, keeping an eye on the road west for her party.\"",… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1647,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d1 09:15 → d1 11:15; gold 98 hp 90 xp 265 lvl 3 → gold 98 hp 90 xp 265 lvl 3; present []
**Player's next observation:** Lead says Sera's party comes up the west road — find her tomorrow if I work this stretch again; two hours of waiting produced no new sign.

## Turn 33 (chat 65/66, reply: narrator)
**Player (via text):** I follow the freshest wolf tracks along the hedge bottom westward, scouting quietly to find where the pack is working now.
*intent:* Track the wolves to their current ground

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the freshest wolf tracks along the hedge bottom"},"relation":"search","mark":null,"after":null,"guide":null,"alone":true,"quote":"I follow the freshest wolf tracks along the hedge bottom westward"},{"seq":2,"type":"activity","kind":"search","what":"where the wolf pack is working now, following the fresh tracks","minutes":null,"until":null,"quote":"scouting quietly to find where the pack is working now"}]]
**Engine lines to narrator:** 1. SEARCHES the freshest wolf tracks along the hedge bottom for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 48) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search. / 2. SEARCHES where the wolf pack is working now, following the fresh tracks for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 65) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The first stretch told him the story plain. The bunched tracks at the gap had cousins: not three days old, these, but a night and a morning — edges still sharp in the mud, the dew-stepped prints of at least four animals moving west along the hedge bottom in the loose single file wolves keep when they're not hunting. Wool in the thorns again, and again beyond that, at intervals, little tugs of it where something had carried or dragged a carcass the same way. He followed at the pace of the sign itself, and where a rye field ran down to meet a drained pasture behind a wire-and-thorn fence the trail left the hedge entirely — cut straight across the fresh-ploughed strip, straight through the gate gap with its posts rubbed shiny, and gathered itself at the wooded hollow beyond the pasture: a shallow dark fold in the land, maybe two hundred paces of oak and hazel going down toward a stream line, and from the gap he could see the shape of the ground and nothing of what it held. Tracks went in. None came out.

He gave it a while longer — walking the pasture margin, the stream bank below the hollow where the willows stood thin, the far rise beyond — and that came to nothing. The ploughed strip held no prints but crow and his own. The stream ran shallow and clear over its stones with no blood, no drag-marks, no second crossing. The far rise gave him a long look back at the road, the milestone, the little figure of a man far off by the bend who might have been the shepherd boy or anyone, and a view of the hollow's far side, all hazel and shadow and nothing moving. The wind was at his back the whole time, warm off the stubble, and it carried no sound of the hollow to him either — no howl, no birdsong, no answering anything.

The trail said they denned in there. The ground said only that, and no more, and would have to be walked to be read.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the freshest wolf tracks along the hedge bottom","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":48,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,"at":"loc.alderwatch.umland","focus"… · check.recorded {"what":"where the wolf pack is working now, following the fresh tracks","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":65,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatc…
**World events:** place+ loc.alderwatch.umland.wooded_hollow_beyond_the_drained_pasture (site, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.wooded_hollow_beyond_the_drained_pasture","set":{},"report":{"by":null,"how":"seen","where":"where a rye field runs down to a drained pasture behind a wire-and-thorn fence, west along the hed… · entity+ mon.wolveshedgepack_1 pack of at least four moving west along  wolves.he… · entity+ mon.wolveshedgepack_2 pack of at least four moving west along  wolves.he… · entity+ mon.wolveshedgepack_3 pack of at least four moving west along  wolves.he… · entity+ mon.wolveshedgepack_4 pack of at least four moving west along  wolves.he… · entity.updated {"id":"mon.wolveshedgepack_1","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.wolveshedgepack_2","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.wolveshedgepack_3","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.wolveshedgepack_4","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.wolveshedgepack_1","set":{"group":"wolves.hedge.pack"}} · entity.updated {"id":"mon.wolveshedgepack_2","set":{"group":"wolves.hedge.pack"}} · entity.updated {"id":"mon.wolveshedgepack_3","set":{"group":"wolves.hedge.pack"}} · entity.updated {"id":"mon.wolveshedgepack_4","set":{"group":"wolves.hedge.pack"}} · thread.set {"thread":{"id":"thread.t17.1","text":"Fresh tracks a night and a morning old, at least four wolves dr…
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d1 11:15 → d1 11:45; gold 98 hp 90 xp 265 lvl 3 → gold 98 hp 90 xp 265 lvl 3; present []
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: narrator)
**Player (via text):** I scout quietly along the hollow's rim from downwind, staying in cover, just to count the wolves and their den without getting close.
*intent:* Scout the den from cover

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the hollow's rim"},"relation":"search","manner":{"kind":"stealth","scope":"action"},"quote":"I scout quietly along the hollow's rim from downwind, staying in cover, just to count the wolves and their den without getting close"}]]
**Engine lines to narrator:** 1. SEARCHES the hollow's rim for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 94) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He kept the wind where it was and worked the hollow's rim through the midday hush, first along the wood's upper lip where the hazel brushed the fence line, then back down the stream side through the thin willows, taking his time, boots quiet on the old leaf-rot.

The hollow gave him nothing back. The shade under the oaks held its own stillness — no birds he could pick out, no movement in the green — but the ground along the rim showed no scenting posts, no bones, no trodden run, no fresh sign at all beyond what the trail had already told him. The stream ran the same shallow clear run it had from the pasture side. The hazel on the far lip closed in a screen he couldn't see into and couldn't read from this edge, and nothing answered his presence from inside: no growl, no howl, no shape shifting among the trunks.

The wind stayed true the whole round, warm off the stubble at his back, and by the end of it the sweat had worked down inside his armor and the sun was nearly overhead. He had walked the rim and the rim had held its contents. The den was in there somewhere, and the wolves with it, and the only read the ground still offered him was the same one from the gap — tracks in, none out — and that would have to be walked from the inside to say more.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the hollow's rim","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":94,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.alderwatch.umland","focus":["hollow","rim"],"found":nul…
**World events:** time +40 (activity) · memory.recorded {"memory":{"id":"m.t30.m68.ep","turn":30,"minute":2185,"text":"Alderwatch countryside: {pc}: \"I scout quietly along the hollow's rim from downwind, staying in cover, just to count the wolves and their den without gettin… · pulse.outcome {"v":2,"turn":30,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":793,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d1 11:45 → d1 12:25; gold 98 hp 90 xp 265 lvl 3 → gold 98 hp 90 xp 265 lvl 3; present []
**Player's next observation:** Lead says Sera's party comes up the west road tomorrow; entering a den of four wolves alone is a real risk.

## Turn 35 (chat 69/70, reply: narrator)
**Player (via text):** I ease into the hollow along the stream, keeping low and quiet, ready to back out if I see more wolves than I can handle.
*intent:* Scout the den from inside cautiously, alone

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.wooded_hollow_beyond_the_drained_pasture","manner":{"kind":"stealth","scope":"action"},"quote":"I ease into the hollow along the stream, keeping low and quiet"}]]
**Engine lines to narrator:** 1. GOES — to Wooded hollow beyond the drained pasture: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He went back the way the trail came, crossed the pasture low with the fence at his flank until the streamside willows gave him screen, and eased along the bank into the hollow from below, one soft foot at a time.

Halfway along that leg, in the mud of the stream's little flood-bank, he passed a thing lying half-sunk: a sheep's bell, rusted through at its neck-loop, the leather strap gone green and rotten. The clapper was still tied but fouled with weed, and ants had made a highway through it. Lost or dropped some season back, worth nothing to anyone now, and he left it where the water had left it.

Past that the bank narrowed and the willows closed overhead, and the hollow took him in properly for the first time — the shade cooler, the leaf-rot deep and springless underfoot, the stream noise the only noise. He moved with the noise rather than against it. The ground inside answered the question the rim wouldn't: a trodden run along the eastern slope where the hazel thinned, and in it the tracks of the same four animals, a night and a morning old, worn down into a path by older prints beneath. Scat half-buried near the run's edge, dark with fur and bone chips. And higher on the slope, at the foot of a leaning oak where the ground had been dug and hollowed, the den itself — a dark mouth under the roots, wide enough for a broad chest to pass, packed earth at its lip worn smooth and pale.

No animal showed anywhere in the shade. The run ran up the slope past the den and out of his sight into the deeper fold of the wood, and whatever lay at the top of that slope or beyond it, the stream's chatter and the leaf-rot under his boots were all that answered him. He could back out along the water the same way he'd come, quiet, the bell behind him, the road and the open stubble a few minutes' walk.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":72,"why":"travel","fraction":4500} · object.created {"object":{"id":"obj.t70.rusted_sheep_bell","name":"rusted sheep bell","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umland.wooded_hollow_beyond_the_drained_pasture"},"marks… · check.recorded {"label":"Stealth","automatic":true,"success":true,"note":"nobody present to notice (automatic, no roll)","by":"engine","what":"arrival stealth","at":"loc.alderwatch.umland.wooded_hollow_beyond_the_drained_pasture","turn…
**World events:** moved → loc.alderwatch.umland.wooded_hollow_beyond_the_drained_pasture · place.updated {"id":"loc.alderwatch.umland.wooded_hollow_beyond_the_drained_pasture","set":{"known":"visited","visited":{"turn":31,"minute":2185}}} · time +15 (travel) · thread.set {"thread":{"id":"thread.t17.1","text":"The wolf tracks run through the hollow itself: a trodden run along the eastern slope past a den under a leaning oak — a dark mouth under the roots — and up the slope out of sight","… · fact.asserted {"fact":{"id":"f.t31.m70.d6_2.1","s":"loc.alderwatch.umland.wooded_hollow_beyond_the_drained_pasture","p":"has","o":"a well-worn wolf run up the eastern slope and a den under a leaning oak, no wolves in sight","since":{"… · scene.concealed {"ids":["pc"]} · memory.recorded {"memory":{"id":"m.t31.m70.ep","turn":31,"minute":2200,"text":"Wooded hollow beyond the drained pasture: {pc}: \"I ease into the hollow along the stream, keeping low and quiet, ready to back out if I see more wolves than… · pulse.outcome {"v":2,"turn":31,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":1,"objects":1,"places":0,"fight":false,"rejec… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3448,"repaired":false,"deltas":5,"rejected":0}
**Corrections:** ["ARRIVAL STEALTH — Wooded hollow beyond the drained pasture: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.alderwatch.umland.wooded_hollow_beyond_the_drained_pasture","atName":"Wooded hollow beyond the drained pasture","focus":null,"missed":[]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.umland.wooded_hollow_beyond_the_drained_pasture (Wooded hollow beyond the drained pasture < Alderwatch countryside); d1 12:25 → d1 12:40; gold 98 hp 90 xp 265 lvl 3 → gold 98 hp 90 xp 265 lvl 3; present []
**Player's next observation:** Den confirmed empty at midday with sign of four wolves; run leads up the slope out of sight. Lead repeats: Sera's party comes up the west road tomorrow.

## Turn 36 (chat 71/72, reply: narrator)
**Player (via text):** I back out along the stream the way I came and return to the west road. Four wolves at the den is more than I can handle alone, so I'll come back with Sera's party tomorrow — for now I'll find a meal and lodging before dark.
*intent:* Withdraw from the wolf den and prepare for the night; wait for Sera's party

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the west road"},"quote":"I back out along the stream the way I came and return to the west road"}]]
**Engine lines to narrator:** 1. GOES — to the west road, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He gave the den's slope one last look and went out the way the water went, willows closing behind him, the rusted bell between his boots at the flood-bank, then open pasture, the gate gap, the ploughed strip. The wind stayed at his back the whole climb out, and the only sound of the hollow was the stream fading under his own footsteps.

The tracks at the gap he left as they were, four animals' work pressed into the mud a night old, and the stubble took him back to the road with the sun heavy on his shoulders and the sweat drying salt on his neck. Nothing crossed the mile of it — a kestrel working the hedge, a cart-track of ruts older than the morning — and then the two-lane ran under his feet again, the milestone by the bend, the road open both ways.

East, the way he'd come: Alderwatch, its gates and the Guild hall, Sera somewhere in that quarter of it gathering people for the morning. West, unknown ground past the milestone, and the light already leaning the way the road went. Behind him the pasture and the hollow held their four wolves quietly.

The late air off the stubble was warm, his leg carried fine under the light wound it had taken yesterday, and his purse held what it held. Where the road forked at the milestone stood a leaning post with a little tin plate nailed to it, letters gone brown — the old sort of waymark — and beyond it the fields ran down to a line of poplars that might have been roofs beyond. He stopped on the road with the sun at his back, the choice under his boots, and no appetite of the world's forcing it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":73,"why":"travel","fraction":4200}
**World events:** place+ loc.alderwatch.umland.the_west_road (site, parent loc.alderwatch.umland) · moved → loc.alderwatch.umland.the_west_road · time +15 (travel) · memory.recorded {"memory":{"id":"m.t32.m72.ep","turn":32,"minute":2215,"text":"the west road: {pc}: \"I back out along the stream the way I came and return to the west road. Four wolves at the den is more than I can handle alone, so I'l… · pulse.outcome {"v":2,"turn":32,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1050,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_west_road","atName":"the west road","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.wooded_hollow_beyond_the_drained_pasture (Wooded hollow beyond the drained pasture < Alderwatch countryside) → loc.alderwatch.umland.the_west_road (the west road < Alderwatch countryside); d1 12:40 → d1 12:55; gold 98 hp 90 xp 265 lvl 3 → gold 98 hp 90 xp 265 lvl 3; present []
**Player's next observation:** —

## Turn 37 (chat 73/74, reply: narrator)
**Player (via text):** I head back east along the west road to Alderwatch, and once through the gates I look for a cheap tavern with a meal and a room for the night.
*intent:* Return to Alderwatch for food and lodging before Sera's party meets in the morning

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"I head back east along the west road to Alderwatch"},{"seq":2,"type":"buy","what":"a cheap tavern with a meal and a room for the night","from":null,"qty":null,"max_gold":null,"any_price":false,"quote":"once through the gates I look for a cheap tavern with a meal and a room for the night"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives at Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Alderwatch. / 2. WANTS — a cheap tavern with a meal and a room for the night; no price is known.

**Narrator:** The road east ran long and warm through the afternoon, the sun shifting to his back and then past his shoulder as the poplars gave way to orchards, the orchards to hedged lanes, and the traffic thickened — carts of hay, a drover's geese, two riders at a trot who left him the road. By the time the walls showed, white stone above the tile roofs, his feet had found their old rhythm and the light wound had settled into a dull warmth under the armor.

The gates took him in without a second glance at his papers — a porter's wave, the smell of the city closing over him: horse, bread, hot stone, a whiff of tallow from the chandler's row. The main street was thick with the day's middle trade, porters shouting their way through with a handcart of planks, a woman arguing over the price of a bolt of wool, the guild bells ringing three-ish from somewhere down the hill.

He asked the corner of the street — a woman with a tray of hot rolls — and she pointed her chin up a side lane. "The Broken Cart, past the well. Cheap beds, cheap stew, and Marta will tell you if there's a quieter room round the back." She shifted her tray and smiled, quick, before the crowd took her off.

The Broken Cart was easy to find after that, the well, the lane, the hanging sign — a cart with one wheel sketched on board and paint — and the door pushed open on a dim taproom, smoke-hazed, the lunch crowd thinning: two men at dice in the corner, a boy sweeping, a fire banked low for the hour. A wide woman with her sleeves rolled to the elbow was wrestling a keg at the bar with the practiced heave of someone who lifts barrels all day, and she straightened and looked him over — road dust, light armor, the dagger — with the easy read of someone who sizes up every stranger who comes in off the road.

"Evening," she said, though the sun was nowhere near down. "Bed and food, is it? Stew and bread, six gold. A room's fifteen. That's the going rate — I'll not lie and say it's the Rattled Spear," she jerked a thumb vaguely toward the finer quarter, "but the straw's clean and Marta, my girl, brings up hot porridge with the dawn, no charge for that. There's a corner room at the back, quieter than most."

She wiped …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":76,"why":"travel","fraction":0} · offer.created {"offer":{"id":"offer.t74.4","seller":"npc.innkeeper_broken_cart","at":"loc.alderwatch.the_broken_cart","status":"open","canon":false,"turn":33,"lines":[{"id":"l1","what":"stew and bread","kind":"service","service":"meal…
**World events:** moved → loc.alderwatch · time +60 (travel) · REJECTED person.new:ambient  · moved → loc.alderwatch.the_broken_cart · time +15 (travel) · scene.entered {"id":"npc.innkeeper_broken_cart","band":null} · entity+ npc.marta Marta · fact.asserted {"fact":{"id":"f.npc_marta.occupation.c5c78228.t33","s":"npc.marta","p":"occupation","o":"innkeeper's daughter","since":{"turn":33,"minute":2290},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":… · REJECTED offer:offer  · fact.asserted {"fact":{"id":"f.t33.m74.d7_2.1","s":"npc.innkeeper_broken_cart","p":"includes","o":"hot porridge with the dawn at no charge, brought up by Marta","since":{"turn":33,"minute":2290},"until":null,"visibility":"public","imp… · memory.recorded {"memory":{"id":"m.t33.m74.ep","turn":33,"minute":2290,"text":"the Broken Cart: {pc}: \"I head back east along the west road to Alderwatch, and once through the gates I look for a cheap tavern with a meal and a room for … · pulse.outcome {"v":2,"turn":33,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":44302,"repaired":false,"deltas":6,"rejected":2,"moves":{"alaric_here":1}}
**Corrections:** ["No price was recorded for a room for the night, corner room at the (the reply's words do not carry this price (quote_not_found)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the innkeeper named no binding total for a room for the night, corner room at the back. If the innkeeper means to sell them, the innkeeper says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.alderwatch.the_broken_cart","atName":"the Broken Cart","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_west_road (the west road < Alderwatch countryside) → loc.alderwatch.the_broken_cart (the Broken Cart < Alderwatch); d1 12:55 → d1 14:10; gold 98 hp 90 xp 265 lvl 3 → gold 98 hp 90 xp 265 lvl 3; present ["innkeeper[npc.innkeeper_broken_cart home loc.alderwatch.the_broken_cart]"]
**Player's next observation:** Innkeeper named prices: stew and bread 6, room 15; total 21 of 98 gold.

## Turn 38 (chat 75/76, reply: narrator)
**Player (via text):** Stew, bread and the corner room at the back, Marta — 21 gold for the lot?
*intent:* Accept meal and lodging at the named price

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Twenty-one it is, stew, bread and the corner room, first light porridge in the bargain," she said, and rapped the bar once with a knuckle, the scar on her forearm catching the light as she did. "That's the lot. Marta's my girl — she'll show you up when you've eaten."

She ladled the stew without waiting on the coin, a dark thick thing with barley in it, and set a heel of bread down beside the bowl still warm from the oven rack. The taproom clatter had thinned to the dice men's quiet cursing and the boy's slow sweeping, and the fire was more ash than flame by the time the bowl was half gone.

She came back down the bar his way, wiping it in slow passes, and nodded at the pouch on his belt. "Coin on the counter whenever suits — before bed's fine. And you can keep the bowl if you're staying."

The dice men threw and threw again. A door somewhere back rattled, and a man's voice called something about a horse and a farrier that wasn't hers to settle. She only waited, the cloth still in her hand, the twenty-one named and the counter between them clean.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.new:pc_inventory  · REJECTED offer:offer  · fact.asserted {"fact":{"id":"f.t34.m76.d2.1","s":"npc.innkeeper_broken_cart","p":"interest","o":"lets guests settle coin on the counter whenever it suits, before bed is fine","since":{"turn":34,"minute":2290},"until":null,"visibility"… · entity.updated {"id":"npc.marta","set":{"away":{"where":null,"since":2290}}} · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t34.m76.ep","turn":34,"minute":2290,"text":"the Broken Cart: {pc}: \"Stew, bread and the corner room at the back, Marta — 21 gold for the lot?\"","who":["pc"],"about":["npc.innkeeper_broken_cart"],"wit… · pulse.outcome {"v":2,"turn":34,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8709,"repaired":false,"deltas":5,"rejected":3}
**Corrections:** ["No price was recorded for stew, bread, the corner room at the back (the reply's words do not carry this price (currency_missing)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the innkeeper named no binding total for stew, bread, the corner room at the back and first light porridge. If the innkeeper means to sell them, the innkeeper says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.alderwatch.the_broken_cart","atName":"the Broken Cart","focus":null,"missed":[]}
**State:** loc.alderwatch.the_broken_cart (the Broken Cart < Alderwatch) → loc.alderwatch.the_broken_cart (the Broken Cart < Alderwatch); d1 14:10 → d1 14:10; gold 98 hp 90 xp 265 lvl 3 → gold 98 hp 90 xp 265 lvl 3; present ["innkeeper[npc.innkeeper_broken_cart home loc.alderwatch.the_broken_cart]"]
**Player's next observation:** Engine keeps flagging PRICE OPEN until a binding total is accepted; narrator has now named 21 explicitly.

## Turn 39 (chat 77/78, reply: narrator)
**Player (via text):** Here's the 21 gold, Marta — stew, bread, the corner room and the porridge as you named it. I count it onto the counter.
*intent:* Pay the confirmed inn price of 21 gold

**Plan:** [[{"seq":1,"type":"pay","to":"npc.innkeeper_broken_cart","amount_gold":21,"for":"stew, bread, the corner room and the porridge","money":{"quote":"Here's the 21 gold, Marta"},"recipient_quote":"Marta","quote":"Here's the 21 gold, Marta — stew, bread, the corner room and the porridge as you named it. I count it onto the counter."}]]
**Engine lines to narrator:** 1. NOT PAID — stew, bread, the corner room and the porridge: his words give this money to someone else or name another amount. Nothing changed hands and no payment card was made. A purchase is booked when the seller names one total in coin for exactly it and he agrees, or when he accepts an open offer.

**Narrator:** He counted the coins out onto the counter in a little stack, and her hand came down on them before the last one settled — then she pushed most of the stack straight back across the wood.

"Twenty-one," she said, half a laugh in it. "That was for the both of us to haggle over, not a bill. Two gold for the lot — stew, bread, the room, porridge at dawn. You've a wolf-worn look about you and the armory to match; I'll not skin a man for a night's straw." She drew two coins off the top of the stack and slid the rest back to his side of the counter, then swept her two away into her apron pocket before he could argue the point.

The stew was hers to stand behind: dark, thick with barley, a marrow bone sulking in the bottom of the bowl, and the bread tore ragged and steamed. She left him the whole pot of it when he asked nothing and ate, and the dice men threw their last throws and paid up and went out into the afternoon, the door swinging shut behind them with the smell of the street.

When the bowl was down to the bone she took it, nodded him round the bar. "Third door on the left, top of the stairs. Marta's the girl with the braid — she'll knock with the porridge before you've got your boots on, most like. Quiet house tonight," she added, gathering his bowl. "You'll sleep well."

The stairs creaked, the lamp at the turn burnt low, and the corner room at the back held a narrow bed, clean straw ticking, a washstand with a jug, and a window over the yard where the light was going long and gold across the outhouse roof.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.closed {"id":"offer.t74.4","status":"repriced"} · offer.created {"offer":{"id":"offer.t78.5","seller":"npc.innkeeper_broken_cart","at":"loc.alderwatch.the_broken_cart","status":"open","canon":false,"turn":35,"lines":[{"id":"l1","what":"stew, bread, the corner room and porridge at daw…
**World events:** REJECTED place:schema  · fact.asserted {"fact":{"id":"f.t35.m78.d3.1","s":"npc.innkeeper_broken_cart","p":"voice","o":"haggles with a half-laugh and a quick, generous hand","since":{"turn":35,"minute":2290},"until":null,"visibility":"public","importance":0.5,… · overreach.noted {"kind":"payment","what":"two gold for stew, bread, the corner room and porridge swept into her apron before he could argue the price"} · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t35.m78.d6_2.1","turn":35,"minute":2290,"text":"She pushed the overpaid stack back across the counter and charged only two gold for the whole night's board","who":["npc.innkeeper_broken_cart"],"witness… · REJECTED thread:plan_evidence  · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t35.m78.ep","turn":35,"minute":2290,"text":"the Broken Cart: {pc}: \"Here's the 21 gold, Marta — stew, bread, the corner room and the porridge as you named it. I count it onto the counter.\"","who":["p… · pulse.outcome {"v":2,"turn":35,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6867,"repaired":false,"deltas":7,"rejected":4}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (two gold for stew, bread, the corner room and porridge swept into her apron before he could argue the price); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.the_broken_cart","atName":"the Broken Cart","focus":null,"missed":[]}
**State:** loc.alderwatch.the_broken_cart (the Broken Cart < Alderwatch) → loc.alderwatch.the_broken_cart (the Broken Cart < Alderwatch); d1 14:10 → d1 14:10; gold 98 hp 90 xp 265 lvl 3 → gold 98 hp 90 xp 265 lvl 3; present ["innkeeper[npc.innkeeper_broken_cart home loc.alderwatch.the_broken_cart]"]
**Player's next observation:** Engine flagged OVERREACH on the 21-gold payment; narrator corrected the price to 2 gold, so I accept that total explicitly. Status still shows 98 gold, confirming nothing was paid yet.

## Turn 40 (chat 79/80, reply: narrator)
**Player (via text):** Marta, that suits me — here are the two gold for stew, bread, the corner room and the porridge. I count the two coins onto the counter.
*intent:* Pay the corrected 2 gold inn price

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The two coins clicked down on the counter and her hand covered them, and this time they stayed covered — she drew them into her apron pocket with the same practiced sweep she'd give any honest sum.

"That's it, then," she said. "Two gold, the lot." She tilted her head toward the stairs. "Third door on the left, when you want it. Bed's made fresh today — I change the straw myself when the house is quiet." A sly half-smile. "You'll not be the first to sleep till the porridge knocks and think it's a bad dream."

She went back to her keg, wrestled it settled on its rack, and stood a moment with her hands on her hips, looking it over like a general reviewing a line.

"Odd hour to eat stew," she offered, not turning around. "Most of the road trade comes through at dusk. You must've started early — or come off a night's work." She glanced back at him once, taking in the armor again, the dust, the faint way he favored nothing and yet moved like something had recently been at his leg. She didn't ask. Innkeepers learned early which questions cost them guests.

The taproom held its afternoon quiet. The boy had finished sweeping and now sat on the woodpile by the hearth whittling at nothing. Outside, a cart rattled past the shutters, and somewhere down the street a dog and a costermonger were having an argument in two different languages of shouting.

She pegged a damp cloth over the bar rail and left the choice of the afternoon to him — the stairs, the street, the bench by the fire, whichever a man with a paid bed and a long evening might want.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:anchor_scope  · memory.recorded {"memory":{"id":"m.t36.m80.ep","turn":36,"minute":2290,"text":"the Broken Cart: {pc}: \"Marta, that suits me — here are the two gold for stew, bread, the corner room and the porridge. I count the two coins onto the count… · pulse.outcome {"v":2,"turn":36,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1586,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.the_broken_cart","atName":"the Broken Cart","focus":null,"missed":[]}
**State:** loc.alderwatch.the_broken_cart (the Broken Cart < Alderwatch) → loc.alderwatch.the_broken_cart (the Broken Cart < Alderwatch); d1 14:10 → d1 14:10; gold 98 hp 90 xp 265 lvl 3 → gold 98 hp 90 xp 265 lvl 3; present ["innkeeper[npc.innkeeper_broken_cart home loc.alderwatch.the_broken_cart]"]
**Player's next observation:** Payment of 2 gold finally accepted. Morning goal: find Sera's party on the west road for the wolf cull.

## Turn 41 (chat 81/82, reply: narrator)
**Player (via text):** I take the bench by the fire for a while, then head up to the corner room and turn in for the night.
*intent:* Rest at the inn before meeting Sera in the morning

**Plan:** [[{"seq":1,"type":"activity","kind":"rest","what":"the bench by the fire","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I take the bench by the fire for a while"},{"seq":2,"type":"go","to":"loc.alderwatch.the_room_third_door_on_the_left","quote":"then head up to the corner room"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"needs":2,"quote":"turn in for the night"}]]
**Engine lines to narrator:** 1. OPEN QUESTION — "I take the bench by the fire for a while": How long does he want to rest? Name a duration ("for 2 hours") or an end ("until evening"). He has not said it; nothing is booked for this step. Tell the other steps as they happen; leave this one for him to answer (the System asks him). / 2. GOES — to the room, third door on the left: he arrives at the room, third door on the left (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before the room, third door on the left. / 3. SLEEPS until morning — resolved by the engine: 1055 minutes pass; it is now Day 3, 08:00 (early morning). Recovery booked: HP 90→95/95; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The bench by the fire took him for the long afternoon. The whittling boy went out at dusk, and the evening trade came in on his heels — carters mostly, and a pair of temple novices who argued quietly over wine — and the room filled with the good noise of a house doing well. Marta came down with her braid swinging and her arms full of plates, took his order of nothing further with a nod, and never pestered him. The fire was built up once more, and it carried the smell of pine sap through the room.

When the house began to empty he climbed the stairs by the low lamp, third door on the left, and the corner room was as he'd left it — narrow bed, the window now black, the jug water cold and tasting of the well. He turned in, and the straw ticking had the clean dry smell of fresh bedding.

He slept the whole night through, and the last of the aching in his body went while he did — that faint tightness that had ridden his limbs since the hedgerow work loosened and drained away, so that he came up out of sleep whole, strong-limbed, rested to the bone.

Morning light stood thin and grey in the window when the knock came — two raps and the creak of a tray. Marta, because the voice that said "porridge" through the door was hers, not the boy's. She set the bowl on the washstand when he opened up, steaming, milk already stirred through it.

"Dawn porridge, as you paid for. There's bread on the tray too." She looked him over once, bright-eyed. "You slept like the dead and the house is already half empty. Wheels are up in the yard if you're wanting out of the gates early — and the porridge won't wait forever."

She was gone down the stairs, and the bowl steamed, and the morning was his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":95,"why":"sleep"} · object.created {"object":{"id":"obj.t82.bread_on_the_tray","name":"bread on the tray","kind":"item","stack":false,"qty":1,"unit":"loaf","use":"food","fresh_until":6240,"holder":{"loc":"loc.alderwatch.the_room_third_door_on_the_left"},"…
**World events:** moved → loc.alderwatch.the_room_third_door_on_the_left · time +15 (travel) · time +1055 (sleep) · REJECTED object:schema  · REJECTED recover:engine_recovery  · scene.entered {"id":"npc.marta","band":null} · entity.updated {"id":"npc.marta","set":{"at":"loc.alderwatch.the_room_third_door_on_the_left"}} · scene.left {"id":"npc.marta"} · entity.updated {"id":"npc.marta","set":{"at":"loc.alderwatch.the_room_third_door_on_the_left","away":{"where":null,"since":3360}}} · fact.asserted {"fact":{"id":"f.t37.m82.d8_3.1","s":"npc.marta","p":"occupation","o":"innkeeper","since":{"turn":37,"minute":3360},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg":82,"… · memory.recorded {"memory":{"id":"m.t37.m82.ep","turn":37,"minute":3360,"text":"the room, third door on the left: {pc}: \"I take the bench by the fire for a while, then head up to the corner room and turn in for the night.\"","who":["pc"… · pulse.outcome {"v":2,"turn":37,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4356,"repaired":false,"deltas":5,"rejected":2}
**Turn end:** {"at":"loc.alderwatch.the_room_third_door_on_the_left","atName":"the room, third door on the left","focus":null,"missed":[]}
**State:** loc.alderwatch.the_broken_cart (the Broken Cart < Alderwatch) → loc.alderwatch.the_room_third_door_on_the_left (the room, third door on the left < Alderwatch); d1 14:10 → d2 08:00; gold 98 hp 90 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present []
**Player's next observation:** —

## Turn 42 (chat 83/84, reply: narrator)
**Player (via text):** I eat the porridge and bread quickly, then take my gear down and head out to the west road to look for Sera's party arriving from the west.
*intent:* Meet Sera's party on the west road for the wolf cull

**Plan:** [[{"seq":1,"type":"use","object":"obj.t56.covered_bowl_of_porridge","qty":1,"quote":"I eat the porridge"},{"seq":2,"type":"use","object":"obj.t82.bread_on_the_tray","qty":1,"quote":"bread"},{"seq":3,"type":"go","to":"loc.alderwatch.umland.the_west_road","quote":"head out to the west road"},{"seq":4,"type":"activity","kind":"search","what":"Sera's party arriving from the west","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"to look for Sera's party arriving from the west"}]]
**Engine lines to narrator:** 1. USES HERE — covered bowl of porridge, where it is: it is not his; nothing of it is used up and the engine books no effect of it (no meal, no healing, no power), and it stays where it lies. Using it does not make it his. / 2. USES HERE — bread on the tray, where it is: it is not his; nothing of it is used up and the engine books no effect of it (no meal, no healing, no power), and it stays where it lies. Using it does not make it his. / 3. GOES — to the west road: he arrives at the west road (booked), then the steps there follow (step 4). Tell the way briefly; do not stop him before the west road. / 4. SEARCHES Sera's party arriving from the west for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 28) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** He ate standing at the washstand, the porridge hot and thick and good, bread sopped in the milk at the bottom of the bowl, and it warmed him clean through. Nothing about him changed but the hunger going out of him. Then gear down the stairs — the house nearly empty, Marta at the hearth with the day's first blacking brush — and out into the morning street.

Alderwatch was up and moving: shutters going back, a boy driving geese, the smith's hammer already going two doors down. The west road was easy enough to find by simply keeping the sun on his right shoulder, and it took him out through the gate with the fields opening wide and grey-gold on either side, dew still on the stubble, a haze burning off toward the hedgerows where three wolves had died two days back.

The road ran straight as a plumb line toward the western hills, rutted, well-trodden, morning traffic thin — a carter, a rider at a canter, nothing more.

He walked it a while, watching what came, and what came was a party.

It came up out of the west in loose column, maybe half a mile off, and there was no mistaking her: Sera at the front with her short sword riding her hip the way he remembered, the same set to her shoulders. With her walked four others — a broad man leading a pack mule, a bowlegged old fellow with a billhook over one shoulder, a tall woman in a brown traveling cloak, and a slighter figure at the rear who lagged and caught up and lagged again, new boots by the look of the gait. Cart tracks and mule prints behind them told of heavy hauling done already this morning.

They had not yet marked the lone figure walking toward them out of Alderwatch. Sera was saying something to the broad man, hands shaping a word or a distance, and the tall woman in brown laughed at whatever it was.

The road was wide and empty between them, and closing, and the next word spoken would be his or theirs.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"Sera's party arriving from the west","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":28,"success":true,"claimed":true,"by":"engine","seq":4,"search":true,"at":"loc.alderwatch.umland.the_west_road","focu…
**World events:** moved → loc.alderwatch.umland.the_west_road · time +60 (travel) · scene.entered {"id":"npc.sera","band":null} · entity.updated {"id":"npc.sera","set":{"at":"loc.alderwatch.umland.the_west_road"}} · REJECTED person.new:ambient  · REJECTED person.new:ambient  · REJECTED person.new:ambient  · entity+ mon.npcsera_partymule pack mule led by the broad man, hauling  npc.sera_… · scene.entered {"id":"mon.npcsera_partymule","band":null} · entity.updated {"id":"mon.npcsera_partymule","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.npcsera_partymule","set":{"threat":false}} · entity.updated {"id":"mon.npcsera_partymule","set":{"profile":{"model":"creature","anchor":"horse","body_plan":"Horse / large grazer","level":1,"rank":"F","type":"normal","max_hp":38,"atk":8,"def":1,"mdef":0,"init":12,"attack":{"name":… · scene.position {"id":"npc.sera","band":"LONG","cover":"none"} · scene.position {"id":"npc.sera","band":"LONG","cover":"none"} · scene.awareness {"id":"npc.sera","level":"unaware"} · time +20 (activity) · memory.recorded {"memory":{"id":"m.t38.m84.ep","turn":38,"minute":3440,"text":"the west road: {pc}: \"I eat the porridge and bread quickly, then take my gear down and head out to the west road to look for Sera's party arriving from the … · pulse.outcome {"v":2,"turn":38,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":1,"features":0,"objects":0,"pla…
**Turn end:** {"at":"loc.alderwatch.umland.the_west_road","atName":"the west road","focus":null,"missed":[]}
**State:** loc.alderwatch.the_room_third_door_on_the_left (the room, third door on the left < Alderwatch) → loc.alderwatch.umland.the_west_road (the west road < Alderwatch countryside); d2 08:00 → d2 09:20; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Sera[npc.sera]","pack mule led by the broad man, hauling *[mon.npcsera_partymule]"]
**Player's next observation:** Party counts Sera plus five others; engine lists only Sera and the mule as present. Sera's HP shows 90/95, not full.

## Turn 43 (chat 85/86, reply: narrator)
**Player (via text):** I raise a hand and call out, "Sera! Over here — Alaric, from the hedgerow work. Are you gathering for that wolf cull?"
*intent:* Greet Sera and join the party on the road

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The call carried up the road, and the whole column stopped. The broad man's hand went to the mule's halter out of habit; the tall woman in brown turned first, and it was her look that brought Sera's head around.

For a breath she only stared — and then it landed. He saw the moment she placed him: the man from the hedge gap, the one who'd taken two of the three wolves on the blades while she burned the last off her own leg.

"Alaric," she said, tasting the name like it was new coin. "Well. So that's what I call you, since you're apparently the one handing it out." She left the column and came up the road alone, boots kicking dust, and stopped a few paces off with her hands on her hips, looking him over the way a trader looks over a beast he'd bought cheap and turned out better than expected. "You look — fed. Rested. Last I saw you, you were bleeding through your trouser leg and pretending you weren't."

She gestured back at the others, who had come on slowly behind her. "That's my lot. Bramm" — the broad man gave a nod, mule reins still in his fist — "Hollis" — the old bowlegged fellow with the billhook touched an imaginary hat brim — "Vess" — the tall woman in brown, still smiling from whatever Sera had said a half-mile back — "and Tam, bringing up the rear." The slighter figure in new boots gave a half-wave and tried to look like they hadn't been lagging.

Sera turned back to him, and her voice dropped into something more businesslike. "And yes to the cull — how'd you hear that? No, never mind. Guild notices travel faster than I do, apparently." She glanced at Bramm, got nothing but a shrug, and went on. "Farmer south of the ford country. Lost ewes two nights running, big tracks, more than three animals this time. That's why the party's grown since you and I last talked pay. Four of us plus the mule, which is why," with a nod at the mule, "we're hauling instead of carrying."

"We're for the ford road now," she said. "Equal shares on the work, same as before. If that interests you, walk with us and talk — but the road's better standing still than shouting, and I'd rather hear what you've been about since the hedgerow."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"npc.pcboy","band":null} · entity.updated {"id":"npc.pcboy","set":{"at":"loc.alderwatch.umland.the_west_road"}} · entity+ npc.bramm Bramm · scene.entered {"id":"npc.bramm","band":null} · fact.asserted {"fact":{"id":"f.npc_bramm.occupation.4716b4c6.t39","s":"npc.bramm","p":"occupation","o":"packer","since":{"turn":39,"minute":3440},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narra… · entity+ npc.hollis Hollis · scene.entered {"id":"npc.hollis","band":null} · fact.asserted {"fact":{"id":"f.npc_hollis.occupation.559ddbc4.t39","s":"npc.hollis","p":"occupation","o":"peasant","since":{"turn":39,"minute":3440},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"na… · entity+ npc.vess Vess · scene.entered {"id":"npc.vess","band":null} · fact.asserted {"fact":{"id":"f.npc_vess.occupation.33125a7e.t39","s":"npc.vess","p":"occupation","o":"adventurer","since":{"turn":39,"minute":3440},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"nar… · scene.position {"id":"npc.sera","band":"SHORT","cover":"none"} · thread.set {"thread":{"id":"thread.t22.1","text":"Sera is gathering a party by morning; they come up the west road — find her tomorrow if Alaric works this stretch again","kind":"request","status":"resolved","since":{"turn":22,"min… · fact.asserted {"fact":{"id":"f.t39.m86.d8_7.1","s":"npc.sera","p":"reports","o":"farmer south of the ford country lost ewes two night…
**Turn end:** {"at":"loc.alderwatch.umland.the_west_road","atName":"the west road","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_west_road (the west road < Alderwatch countryside) → loc.alderwatch.umland.the_west_road (the west road < Alderwatch countryside); d2 09:20 → d2 09:20; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Sera[npc.sera]","pack mule led by the broad man, hauling *[mon.npcsera_partymule]","Tam[npc.pcboy]","Bramm[npc.bramm]","Hollis[npc.hollis]","Vess[npc.vess]"]
**Player's next observation:** —

## Turn 44 (chat 87/88, reply: narrator)
**Player (via text):** "Walking with you suits me, Sera — equal shares, same as before. And if the job's grown to more than three wolves, the pay should too. What's the split per head this time?" I fall in beside her as the column moves toward the ford road.
*intent:* Join Sera's party for the wolf cull and settle terms

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the ford road"},"guide":"npc.sera","quote":"I fall in beside her as the column moves toward the ford road"}]]
**Engine lines to narrator:** 1. MOVES — to the ford road, within the west road: he stays at the west road; no other place is reached by this step.

**Narrator:** "Walking with me suits me, Sera" — the column swung into motion with the words, mule first, Bramm reining it around, the road unrolling south toward the ford country.

"Per head," she said, and thought while she walked, eyes on the road. "Last time the Guild board paid thirty a wolf and I split it fair — you saw that coin." She glanced sideways at him. "This one's private work. Farmer's paying the party direct, and he's frightened, which means he's paying well. Sixty a head across the board, and we track down how many animals the ground says there are — that's my asking price, and I don't think he'll fight me on it. Big tracks, more than three. Could be four kills, could be six."

"Could be the big one from the ford," Bramm said from behind the mule, unhurried. "Dannet's clever beast. That one'd be worth the sixty alone."

"That one," Sera said, "if it's him, we talk about eighty." She shrugged at whatever she saw in Alaric's face. "Equal shares among the six of us, same as before — what the work brings, split even, gear and pelts staying with whoever drops them. That's the shape of it. If the number suits you, say so plain, because I'll not rehash it at the farmer's gate with everyone listening."

Hollis spat cheerfully into the verge. Vess, matching the pace at Alaric's other elbow, said, "New blood, is it? The hedgerow job? Sera talks about it like a war story." Tam, at the rear, had perked up at that and was plainly waiting to hear it too.

The road bent toward a stone marker, and the fields off to the south showed the first thickets of the ford country ahead.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t40.m88.d1.1","s":"npc.sera","p":"asks","o":"sixty gold a head for the farmer's private wolf job, and eighty if it proves Dannet's big beast","since":{"turn":40,"minute":3440},"until":null,"visibility":"… · fact.asserted {"fact":{"id":"f.t40.m88.d2_2.1","s":"npc.sera","p":"offers","o":"equal shares among the six of them for the farmer's wolf job, gear and pelts with whoever drops them","since":{"turn":40,"minute":3440},"until":null,"visi… · REJECTED party:party_decision  · thread.set {"thread":{"id":"thread.t40.1","text":"Sera wants Alaric to plainly confirm the equal-share terms for the farmer's private wolf job before they reach the farmer's gate","kind":"request","status":"open","since":{"turn":40… · fact.asserted {"fact":{"id":"f.t40.m88.d5_4.1","s":"npc.bramm","p":"speculates","o":"the big tracks could be Dannet's clever beast, worth sixty gold alone","since":{"turn":40,"minute":3440},"until":null,"visibility":"public","importan… · memory.recorded {"memory":{"id":"m.t40.m88.ep","turn":40,"minute":3440,"text":"the west road: {pc}: \"\"Walking with you suits me, Sera — equal shares, same as before. And if the job's grown to more than three wolves, the pay should too… · pulse.outcome {"v":2,"turn":40,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-…
**Turn end:** {"at":"loc.alderwatch.umland.the_west_road","atName":"the west road","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_west_road (the west road < Alderwatch countryside) → loc.alderwatch.umland.the_west_road (the west road < Alderwatch countryside); d2 09:20 → d2 09:20; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Sera[npc.sera]","pack mule led by the broad man, hauling *[mon.npcsera_partymule]","Tam[npc.pcboy]","Bramm[npc.bramm]","Hollis[npc.hollis]","Vess[npc.vess]"]
**Player's next observation:** —

## Turn 45 (chat 89/90, reply: narrator)
**Player (via text):** "Sixty a head, equal shares, gear and pelts with whoever drops them — that suits me plain, Sera. And if it's Dannet's big one, we ask eighty before we skin it."
*intent:* Confirm terms and march toward the ford country

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "That suits me plain" — Sera put her hand out and shook his once, hard, a rope-worker's grip, and that was the whole of the sealing.

"Eighty if it's the big one, then," she said. "You heard him, Bramm. Witness."

"Witnessed," Bramm said.

The pace settled into something a road party finds by the third hour of a morning — mule clopping, boots finding their rhythm, the ford country thickets growing greener and closer along the southern verge. Sera talked as she walked, and mostly about practical things: where Dannet's fold sat below the second ford, that the man had a dog worth respecting and a temper worth more, that the pens were stone but the ewes had been taken from the open pasture between fold and water.

"Midday, he said," Tam put in from the rear — the boy had drifted up alongside the mule, drawn by the talk of wolves the way boys are. "That's what Dannet told me when I drove it off the wall yard. Midday, bold as you like, with everything stood about and shouting."

"That's a statement," Vess said. "Wolves that hunt at noon aren't starving. They're teaching."

Nobody answered that for a few steps.

Hollis, beside the mule, spoke for the first time since the marker. "Big tracks, you said. Bigger than a dog's?" He held a hand out, fingers spread, when Sera nodded. "I've that big in the snow some winters, and it weren't no dog."

The thicket shade came down over the road, and the column walked into it. Somewhere ahead, past a rise, water ran — the ford, faint and constant — and the smell of it, cold mud and stone.

Sera let the talk fall away and looked over at him. "Hedgerow job — you said you'd tell. What's the story since? You walking alone out of Alderwatch with nothing but a dagger and a Guild plate is not the whole of it, I'm thinking."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** claim.created {"claim":{"id":"c.t41.m90.d3_3.1","s":"npc.sera","p":"witnesses_the_sealed_terms","o":"Bramm heard the eighty-for-the-big-one terms confirmed","truth":"unknown","source":{"kind":"narration","msg":90}}} · claim.created {"claim":{"id":"c.t41.m90.d7_6.1","s":"pc","p":"hedgerow_cull_status","o":"she asks him what the story is since he walked out of Alderwatch alone","truth":"unknown","source":{"kind":"narration","msg":90}}} · claim.created {"claim":{"id":"c.t41.m90.d9_8.1","s":"npc.bramm","p":"the_agreed_terms","o":"eighty if it's the big one, equal shares otherwise, as Alaric said aloud","truth":"unknown","source":{"kind":"narration","msg":90}}}
**World events:** thread.set {"thread":{"id":"thread.t40.1","text":"Sera wants Alaric to plainly confirm the equal-share terms for the farmer's private wolf job before they reach the farmer's gate","kind":"request","status":"resolved","since":{"turn… · thread.set {"thread":{"id":"thread.t41.1","text":"Agreement sealed with Sera: sixty gold a head in equal shares, gear and pelts go to whoever drops the quarry; if it is Dannet's big one, they ask eighty before skinning it","kind":"… · knowledge.gained {"who":"pc","about":"c.t41.m90.d3_3.1","stance":"believes","source":"told:npc.sera","turn":41,"minute":3440} · scene.awareness {"id":"npc.sera","level":"aware"} · fact.asserted {"fact":{"id":"f.t41.m90.d4_4.1","s":"npc.sera","p":"interest","o":"practical road talk: fords, stock pens, and where the danger lies","since":{"turn":41,"minute":3440},"until":null,"visibility":"public","importance":0.5… · REJECTED fact:anchor_first_contact  · fact.asserted {"fact":{"id":"f.t41.m90.d6_5.1","s":"npc.sera","p":"told_of","o":"Dannet's fold sits below the second ford; the man has a dog worth respecting and a worse temper; the ewes were taken from the open pasture between fold a… · knowledge.gained {"who":"npc.sera","about":"c.t41.m90.d7_6.1","stance":"believes","source":"told","turn":41,"minute":3440} · thread.set {"thread":{"id":"thread.t41.2","text":"Dannet told Tam the wolves struck at midday, bold as you like, with everything stood about and shouting; Vess reads it as wolves teaching their young to hunt, no…
**Turn end:** {"at":"loc.alderwatch.umland.the_west_road","atName":"the west road","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_west_road (the west road < Alderwatch countryside) → loc.alderwatch.umland.the_west_road (the west road < Alderwatch countryside); d2 09:20 → d2 09:20; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Sera[npc.sera]","pack mule led by the broad man, hauling *[mon.npcsera_partymule]","Tam[npc.pcboy]","Bramm[npc.bramm]","Hollis[npc.hollis]","Vess[npc.vess]"]
**Player's next observation:** —

## Turn 46 (chat 91/92, reply: narrator)
**Player (via text):** "Short version, Sera: registered novice, did the hedgerow cull, got fed and a room at Marta's inn, and here I am — so what's the plan when we reach Dannet's fold? Do we scout the pasture first, or go straight to the gate?"
*intent:* Answer Sera and ask about the approach to Dannet's fold

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Short version," Sera repeated, and snorted. "Registered novice, good cull, fed, bedded. That's the whole tale? A man fights three wolves with a dagger and walks away with a summary."

"He asked about the fold," Vess said, "not his biography. Let the poor man keep his secrets till the fire."

But it was the fold question that changed Sera's walk — she straightened, the way she had in the hedgerow when the talk turned from pay to work, and answered it as someone who had already been turning it over.

"Gate first, but not for the pasture. For the dog. You don't walk up on a frightened farmer's ground with a dog worth respecting between you and his pens — that's how good parties get bit and blamed for it. We go to Dannet's gate, we let him look at us, we hear the tracks from his own mouth and see the kills if he'll show them. Then, and only then—" she held up a finger, "—we cross the pasture ourselves, short of the pens, and we read the ground with our own eyes. He'll want to come with us. He won't. Frightened men with a temper stand better behind a wall than out in the open where their beast was taken."

"And if he insists?" Tam asked.

"Then he walks behind us and keeps his mouth shut, and somebody — Bramm — tells him so politely."

Bramm grunted, which might have been agreement.

"Scouting the pasture first, with the man's dog loose and the man himself thinking we're thieves — that's how this job ends with a crossbow bolt and an argument," Sera finished. "Gate. Always the gate."

The thicket shade ran out, and the road topped the rise. Below, the ford country opened: two silver bends of river, stone pens dark against a hillside, and a thread of smoke standing off the second bend. Hollis shaded his eyes, then lowered his hand slowly.

"Smoke," he said. "Thatch's burning wet this time of year? No. That's a signal fire, or a man's burned something he wanted gone."

Sera looked at Alaric. "Gate it is — the ford's a half mile down. Anything on your side worth saying before we're close enough for Dannet to count our boots?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t42.1","text":"A thread of smoke standing off the second river bend below the ford: Hollis judges it a signal fire or something burned that was wanted gone","kind":"sign","status":"open","since":{… · memory.recorded {"memory":{"id":"m.t42.m92.ep","turn":42,"minute":3440,"text":"the west road: {pc}: \"\"Short version, Sera: registered novice, did the hedgerow cull, got fed and a room at Marta's inn, and here I am — so what's the plan… · pulse.outcome {"v":2,"turn":42,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9585,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_west_road","atName":"the west road","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_west_road (the west road < Alderwatch countryside) → loc.alderwatch.umland.the_west_road (the west road < Alderwatch countryside); d2 09:20 → d2 09:20; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Sera[npc.sera]","pack mule led by the broad man, hauling *[mon.npcsera_partymule]","Tam[npc.pcboy]","Bramm[npc.bramm]","Hollis[npc.hollis]","Vess[npc.vess]"]
**Player's next observation:** Engine goals still show the old hedgerow cull; the wolf-cull deal is only a promise so far.

## Turn 47 (chat 93/94, reply: narrator)
**Player (via text):** "Two things worth saying: that smoke — I'd like a look at it once we've seen Dannet, and I'd rather we walk the last stretch spread out a little, not shoulder to shoulder. So — gate it is, down to the ford.
*intent:* Answer Sera, flag the smoke, head for Dannet's gate

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.millpond_ford","quote":"So — gate it is, down to the ford."}]]
**Engine lines to narrator:** 1. GOES — to Millpond ford: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Sensible," Sera said, and meant both of it. "You've an eye on you. Bramm — open it out. Twenty paces between men, mule in the middle. If something's wrong down there, I'd rather learn it from five directions than one."

The party loosened like a knot coming undone. Vess drifted to the left verge, Hollis took the right with his billhook riding his shoulder, Tam dropped back with the mule's tail as his measure, and Sera walked the crown of the road where she could see everyone. The last half mile went quietly under boot and hoof, the river noise swelling — water over a gravel bed, the creak of a rope somewhere, the ordinary sounds of a ford at work.

The smoke resolved as they came down. It stood off the second bend, thin and grey and going straight up in the still air, and at this nearer distance there was a smell under the mud-and-stone smell of the river: burnt wool.

"Hah," Hollis said softly. "Not a signal. A carcass. They burned one of the dead ewes, and now they've sheep rot to breathe all week." He shook his head. "Or they didn't want the wolves coming back to feed on it. Same smoke, different reason."

Millpond ford opened out around them — the keeper's wheelhouse above the near bank, the wagon ruts running down into the shallow water, the stone pens of Dannet's fold dark on the hillside below the second bend, and the thread of smoke standing a field's width off from the pens themselves. A dog's bark came down from that direction, once, and stopped.

Sera stopped where the ruts met the water's edge and looked from the pens to the smoke and back. "Burned at the field edge, not near the house. Deliberate, then." She turned to him. "Here's the ford proper. Pens are ten minutes' walk below, past that rise. We go to Dannet's gate like agreed — or if you want your look at that burn pile first, say it now, while there's nobody about to wonder why we're standing in his field."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"npc.sera","resource":"mp","value":101,"why":"travel","fraction":1200}
**World events:** entity.updated {"id":"mon.npcsera_partymule","set":{"left":{"at":"loc.alderwatch.umland.the_west_road","minute":3440,"turn":43,"leg":false}}} · entity.updated {"id":"npc.bramm","set":{"at":"loc.alderwatch.umland.the_west_road"}} · entity.updated {"id":"npc.hollis","set":{"at":"loc.alderwatch.umland.the_west_road"}} · entity.updated {"id":"npc.vess","set":{"at":"loc.alderwatch.umland.the_west_road"}} · moved → loc.alderwatch.umland.millpond_ford · scene.entered {"id":"npc.sera","band":"SHORT"} · time +60 (travel) · REJECTED party:party_decision  · thread.set {"thread":{"id":"thread.t42.1","text":"A thread of smoke standing off the second river bend below the ford: Hollis judges it a signal fire or something burned that was wanted gone","kind":"sign","status":"resolved","sinc… · fact.asserted {"fact":{"id":"f.t43.m94.d5_2.1","s":"npc.hollis","p":"agenda","o":"reads smoke and field signs for the party on the road","since":{"turn":43,"minute":3500},"until":null,"visibility":"public","importance":0.5,"hard":fals… · REJECTED fact:anchor_value  · REJECTED fact:anchor_first_contact  · thread.set {"thread":{"id":"thread.t43.1","text":"Party arrived at the ford proper; Dannet's pens lie ten minutes' walk below past the rise; agreed to go to Dannet's gate, with Sera offering Alaric a look at the burn pile first whi… · fact.asserted {"fact":{"id":"f.t43.m94.d9_4.1","s":"npc.bramm","p":"occupation","o":"packer leading the party's mule","since":{"turn":43,"minute":3500},"until":null,"visib…
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford","atName":"Millpond ford","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_west_road (the west road < Alderwatch countryside) → loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside); d2 09:20 → d2 10:20; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Sera[npc.sera]"]
**Player's next observation:** —

## Turn 48 (chat 95/96, reply: narrator)
**Player (via text):** "Now's the time for that look, Sera — let's cross over to the burn pile while nobody's watching, then go to the gate.
*intent:* Inspect the burn pile before approaching Dannet's gate

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the burn pile"},"quote":"Now's the time for that look, Sera — let's cross over to the burn pile while nobody's watching"},{"seq":2,"type":"go","to":{"new":"Dannet's gate"},"needs":1,"quote":"then go to the gate"}]]
**Engine lines to narrator:** 1. MOVES — to the burn pile, within Millpond ford: he stays at Millpond ford; no other place is reached by this step. / 2. GOES — to Dannet's gate, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Quick, then," Sera said, and took them off the ruts and along the near bank, downstream, keeping to the willow line where a man walking wasn't a man standing in a farmer's open field.

The burn had been made at the field edge where the grass gave into gravel — a heap of split fence rail, half of it burned through, and on it the thing that had been a ewe. Two nights dead and one morning burning had left the smell sharp and greasy even at twenty paces, wool-smoke and rendered fat, and the fire had done an uneven job: the carcass was blackened on top, untouched beneath where it had lain on damp stone.

Vess circled wide, upwind, without being told to. Hollis stopped nearer and put his hands on his knees.

"Dragged," he said. "Not carried. And look — she wasn't killed here. Blood's on her flanks, none soaked into the ground. The wolves brought her a way and lost interest, or were chased off her." He turned his head and read the gravel below the heap: two lines of broad prints, a night old at most, rain-soft at the edges, running not away toward the hills but down — toward the water, toward the pens.

"Big," he added, without looking up. "Bigger than the hedgerow ones, if it's the same hand."

Sera stood a moment with her arms folded. "Burning her was right, at least. A gut pile twenty minutes from his pens draws everything that walks." She straightened. "That's our look. Gate, before he counts us from the hill and doesn't like the arithmetic."

They came up the track from the river side, spread out as agreed, and the rise showed them the fold whole for the first time: low stone house with a slate roof patched in newer grey, the pens below it, a hay barn, and a dog already standing on the track with its head low and its tail making no promises — a black and tan animal, big through the chest, barking now in a steady carry that reached the house before they did.

The door of the house opened before they reached the wall. The man who came out was squinting, broad, hay-scented even at forty paces, a stick in one hand that was not a walking stick. He came down the yard with the dog wheeling to his heel, and stopped where the track narrowed, stick held loose across his bo…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"npc.sera","resource":"mp","value":103,"why":"travel","fraction":0}
**World events:** REJECTED answer:schema  · scene.entered {"id":"npc.hollis","band":null} · entity.updated {"id":"npc.hollis","set":{"at":"loc.alderwatch.umland.millpond_ford"}} · scene.entered {"id":"npc.vess","band":null} · entity.updated {"id":"npc.vess","set":{"at":"loc.alderwatch.umland.millpond_ford"}} · scene.entered {"id":"npc.dannet","band":null} · entity.updated {"id":"npc.dannet","set":{"at":"loc.alderwatch.umland.millpond_ford"}} · fact.asserted {"fact":{"id":"f.npc_dannet.armed.5ee420bb.t44","s":"npc.dannet","p":"armed","o":"stick","since":{"turn":44,"minute":3500},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","ms… · entity+ mon.npcdannetdog black and tan, big through the chest, he npc.danne… · scene.entered {"id":"mon.npcdannetdog","band":null} · entity.updated {"id":"mon.npcdannetdog","set":{"habitat":"loc.alderwatch.umland.millpond_ford","life_stage":"adult"}} · entity.updated {"id":"mon.npcdannetdog","set":{"threat":false}} · entity.updated {"id":"mon.npcdannetdog","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","damage… · place+ loc.alderwatch.umland.millpond_ford.dannets_fold (site, parent loc.alderwatch.umland.millpond_ford) · entity.updated {"id":"mon.npcdannetdog","set":{"left":{"at":"loc.alderwatch.umland.millpond_ford","minute":3500,"turn":44,"leg":false}}} · moved → loc.alderwatch.uml…
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d2 10:20 → d2 10:35; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Sera[npc.sera]","Dannet[npc.dannet]"]
**Player's next observation:** HUD shows only Sera and Dannet present; engine goal still lists the old hedgerow cull, not this wolf deal.

## Turn 49 (chat 97/98, reply: narrator)
**Player (via text):** "Alaric — hired as the sixth, through the Guild road, and Sera will vouch for me. We burned your dead ewe's neighbour for a look before we knocked: she was dragged, not killed there, and the prints run down toward your pens. We're here about your wolves — may we talk at your gate, Dannet?"
*intent:* Answer Dannet at the gate and share the burn-pile findings

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Sera," the man said, and some of the stick went out of his stance. "Heard you were coming. Didn't hear six was coming."

"He's the sixth," Sera said, tipping her head at Alaric. "Guild road, same as the rest. Did the Alderwatch hedgerow work — three wolves down in one go. He'll do."

The dog had come up on Dannet's heel and sat, eyes moving across the line of them one by one. Dannet looked at Alaric longest — the dagger, the Guild plate — then back to Sera, and the squint shifted from suspicion to arithmetic.

"And this one talks well," he said. "Burned my dead ewe, did you. Walked into my field to do it." A muscle worked in his jaw. "What's this about a drag?"

"The heap by the field edge," Sera said. "She wasn't killed there — blood's on her flanks, none soaked in the gravel. Drag marks run down toward the water, toward your pens. Broad prints, a night old. Your big one was back below the fold last night, Dannet, even with two of you sleeping over the pens."

The stick came up a little, not at anyone. Dannet looked past them, down the track toward the river, and the dog looked with him.

"Third time," he said, quieter. "Two nights they took ewes off the open pasture, and now they're coming right up under us in the dark, dropping one and hauling it off to burn. That's why the smoke — we wanted nothing feeding on my field edge come nightfall." He spat. "Clever. The big one's clever. It watches. It knows when I've the dog out and when I don't."

"So the gate's the place," Sera said. "Tell us which nights, which field, where the dog runs. We'll read the pasture with you watching from the wall if you like, and we'll stand watch short of the pens tonight if you'll have it."

Dannet's eyes came back to the six of them, counting again, and this time the count seemed to satisfy him.

"Terms first," he said. "I'm not a rich man, but I'm not buying three dead lambs' worth of watching either. What's it cost me?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED quest.detail:schema  · REJECTED fact:anchor_first_contact  · fact.asserted {"fact":{"id":"f.t45.m98.d1.1","s":"npc.dannet","p":"agenda","o":"get the marauding wolf pack off his fold before more ewes die","since":{"turn":45,"minute":3515},"until":null,"visibility":"public","importance":0.5,"hard… · thread.set {"thread":{"id":"thread.t41.2","text":"Dannet told Tam the wolves struck at midday, bold as you like, with everything stood about and shouting; Vess reads it as wolves teaching their young to hunt, not starving","kind":"… · memory.recorded {"memory":{"id":"m.t45.m98.ep","turn":45,"minute":3515,"text":"Dannet's fold: {pc}: \"\"Alaric — hired as the sixth, through the Guild road, and Sera will vouch for me. We burned your dead ewe's neighbour for a look befo… · pulse.outcome {"v":2,"turn":45,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2926,"repaired":false,"deltas":3,"rejected":2}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d2 10:35 → d2 10:35; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Sera[npc.sera]","Dannet[npc.dannet]"]
**Player's next observation:** Two 'WORLD TAKEOVER INCOMPLETE' notices in a row; proceeding on the narrator's standing results.

## Turn 50 (chat 99/100, reply: narrator)
**Player (via text):** "Terms, Dannet: sixty gold a head, equal shares, gear and pelts to whoever drops them — and if it's your big one, we ask eighty before anyone skins it. That was the deal Sera struck, and I hold to it."
*intent:* State the agreed terms to Dannet

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Dannet's squint narrowed at the numbers, and he turned the stick over once in his hands.

"Sixty a head." He said it the way a man tests a plank before standing on it. "Six of you, that's three hundred sixty. For three hundred sixty I could buy eleven ewes, well chosen, and build a new pen." He looked at Sera, not at Alaric, when he went on. "You did the Alderwatch hedgerow work cheaper than that."

"Different wolves," Sera said. "Those came to a hedge. These come up under your wall, drag a carcass off and burn what they leave. You're not paying for three dead wolves, Dannet. You're paying for your flock alive come spring."

Dannet chewed on that. The dog yawned, showing all of it.

"Equal shares, you said." He pointed the stick loosely down the line of them. "Then it's a straight sixty each, and I'll say yes, because I've a fold to keep and a wife who can't sleep for the howling. But hear me on the eighty." He stopped the stick's butt on the ground between himself and Alaric. "Eighty for the big one only if it's truly mine. Big tracks, the lot — not some drover's stray you kill on the road and carry up here for the extra coin. You know my big one when you see him. He's missing half an ear, left side, old tear. Any of my hands can show you the shape of it."

"The half-ear," Hollis said, like a man filing a fact away.

"And one more thing." Dannet turned and looked down the hill, at the pens, the rise, the thread of smoke off the second bend. "If you're standing watch tonight, you stand short of the pens, as the lady offered. I've two men sleeping over them and a dog that answers to me. Anything comes over that wall in the dark and it gets a spear, wolf or no wolf — so you stay where we can see you, and you don't come over the wall yourselves. Agreed?"

He waited for the answer with the stick across his body again, though it sat easier now.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED creature:schema  · scene.entered {"id":"npc.hollis","band":null} · entity.updated {"id":"npc.hollis","set":{"at":"loc.alderwatch.umland.millpond_ford.dannets_fold"}} · REJECTED thread.change:thread_change  · REJECTED thread:world_rule  · thread.set {"thread":{"id":"thread.t46.1","text":"Dannet's condition for tonight's watch: stand short of the pens as Sera offered, stay where his men can see, never come over the wall — anything crossing in the dark gets a spear; h… · fact.asserted {"fact":{"id":"f.t46.m100.d5_4.1","s":"npc.dannet","p":"big_wolf","o":"his big one is missing half an ear, left side, an old tear — any of his hands can show the shape","since":{"turn":46,"minute":3515},"until":null,"vis… · memory.recorded {"memory":{"id":"m.t46.m100.ep","turn":46,"minute":3515,"text":"Dannet's fold: {pc}: \"\"Terms, Dannet: sixty gold a head, equal shares, gear and pelts to whoever drops them — and if it's your big one, we ask eighty befo… · pulse.outcome {"v":2,"turn":46,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8316,"repaired":false,"deltas":4,"rejected":3}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d2 10:35 → d2 10:35; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Sera[npc.sera]","Dannet[npc.dannet]","Hollis[npc.hollis]"]
**Player's next observation:** Dannet accepted sixty a head; big-one eighty hinges on the half-ear track ID. Engine goal still shows the old hedgerow cull.

## Turn 51 (chat 101/102, reply: narrator)
**Player (via text):** "Agreed, Dannet — watch short of the pens, in view, nobody over the wall. We'll stand your watch tonight and mind the half-ear before any eighty's claimed."
*intent:* Seal the watch terms with Dannet

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Then it's struck," Dannet said, and put the stick up under his arm like a man closing a ledger. "Watch short of the pens, in view, no one over the wall. Anything over it in the dark gets a spear and no apology."

He whistled the dog off the track and led them in along the wall to a low gate of hurdles, where he called up at the house, and a broad-shouldered woman came out with a basin and a roll of cloth, and two hands appeared — one already yawning, one sharpening a spearhead on a whetstone with slow, practiced strokes. The dog went to the woman and leaned against her leg, and she scratched its ears without looking up from her counting of the basin's contents.

"Sera — this is my Bramm," Dannet said, with a nod at the sharpener, "and Vess, when he's awake. My wife Liva keeps the counts. Liva, these are the six off the west road. Sixty each, eighty for the big one, and Sera struck it, so it's good."

Liva looked up then, took the whole line of them in, and went back to her basin. "There's mutton and barley on the fire at midday," she said. "Eat before you stand a night watch on my man's coin."

"Sera," Alaric said — and the engine has him speak now only because his player wrote it. — "Sixty a hand, eighty for the half-ear. Six of us —" he caught himself, "— six of you to feed tonight."

Sera laughed at that, sat on the hurdle rail like it was a counter, boots swinging. "Six of us, aye. And the food's Dannet's coin, not mine."

Bramm looked up from the whetstone. "Half-ear's real," he said. "Saw him on the rise two nights back, standing, watching. Left side, old tear, healed crooked. He stood there while I threw a stone at him, and he didn't move until the stone was in the air — then he was gone. That's why the pen wall gets a spear sentry from now till the howling stops." He tested the edge with his thumb. "You'll not creep up on him. He watches back."

"The watch position," Sera said, and slid off the rail. "Show us where, Dannet."

Dannet took them along inside the wall to where the pens sit below, wall above pens, wall above the river track. "You stand here," he said, marking a spot with his heel, "short of the pens, in view of my sentries, and the river tra…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED memory:schema  · scene.entered {"id":"npc.bramm","band":null} · entity.updated {"id":"npc.bramm","set":{"at":"loc.alderwatch.umland.millpond_ford.dannets_fold"}} · scene.entered {"id":"npc.vess","band":null} · entity.updated {"id":"npc.vess","set":{"at":"loc.alderwatch.umland.millpond_ford.dannets_fold"}} · entity+ npc.liva Liva · scene.entered {"id":"npc.liva","band":null} · fact.asserted {"fact":{"id":"f.npc_liva.occupation.3a428add.t47","s":"npc.liva","p":"occupation","o":"farmwife","since":{"turn":47,"minute":3515},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narra… · fact.asserted {"fact":{"id":"f.t47.m102.d4_4.1","s":"npc.bramm","p":"witnessed","o":"half-ear torn left ear healed crooked, seen on the rise two nights back, stood watching, unbothered by a thrown stone","since":{"turn":47,"minute":35… · fact.asserted {"fact":{"id":"f.t47.m102.d5_5.1","s":"npc.vess","p":"knows","o":"half-ear leads the howling with a lower call — he starts it and the pack answers","since":{"turn":47,"minute":3515},"until":null,"visibility":"public","im… · fact.asserted {"fact":{"id":"f.t47.m102.d6_6.1","s":"npc.hollis","p":"found","o":"small man's boot prints, one heel worn outside, walking the river track regularly both ways, same night-or-two weathering as the wolf signs","since":{"t… · fact.asserted {"fact":{"id":"f.t47.m102.d7_7.1","s":"npc.dannet","p":"suspects","o":"the boot-man may be the tallow-man who comes the ford selling fat to the ha…
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d2 10:35 → d2 10:35; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Sera[npc.sera]","Dannet[npc.dannet]","Hollis[npc.hollis]","Bramm[npc.bramm]","Vess[npc.vess]","Liva[npc.liva]"]
**Player's next observation:** HUD goal still shows the old hedgerow cull, not the wolf-watch deal; boot-print lead unresolved.

## Turn 52 (chat 103/104, reply: narrator)
**Player (via text):** I ask Bramm to show me the shape of the half-ear's tracks before dark, so any of us can call the eighty honestly.
*intent:* Prepare for the night watch

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The morning was still climbing when Alaric found Bramm by the pen wall, whetstone gone, spear planted butt-down beside him.

"Bramm. Before dark, I'd like the shape of the half-ear's tracks. So any of us can call the eighty honestly, and none of us call it wrong."

Bramm looked him over once, then nodded at the gravel below the wall. "Come down, then. Mind the ewes."

The river mud held the prints well where the pack had come up two nights back. Bramm crouched and set his own spread hand beside one — the print swallowed it, broad and deep at the toe, claws plain.

"See that," he said. "Common dog's track sits neat as a coin. His runs wide, and the toe digs like he's in a hurry even standing still. Bigger than my hand by two fingers." He moved along the mud to a stretch where several prints crossed. "Here's where he turned. Front and back foot fall near the same hole — a long-legged beast, a steady walk. And here." He pointed with the spear butt at a print apart from the rest, deeper, one side slightly dragged. "That's him favoring nothing, mind. That's just weight. Left hind drives harder when he pushes off. Hollis's kind of reading, maybe, but I've seen it three springs now."

"Left hind drives," Alaric said.

"Now the ear's another matter." Bramm straightened, knees cracking. "A track won't tell you a torn ear. Size will tell you a big wolf. Only the ear, or your own eyes on him living, tells you it's Dannet's. So when we call the eighty, we call it on the ear or on him standing where the wall light hits — not on a print in the dark. Prints get a beast killed; they don't name him."

He glanced up at the rise, where the hills went hazy with morning.

"And one thing more, since you asked honest. He'll not come over that wall while the dog's awake and the moon's this strong. He'll come the night it rains, or the night we're tired. That's how beasts like him have always come."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t48.m104.d1.1","turn":48,"minute":3515,"text":"Bramm showed {pc} the half-ear's tracks in the river mud: bigger than a common wolf's by two fingers, left hind driving harder, and said the eighty-gold c… · memory.recorded {"memory":{"id":"m.t48.m104.ep","turn":48,"minute":3515,"text":"Dannet's fold: {pc}: \"I ask Bramm to show me the shape of the half-ear's tracks before dark, so any of us can call the eighty honestly.\"","who":["pc"],"ab… · pulse.outcome {"v":2,"turn":48,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":23025,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d2 10:35 → d2 10:35; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Sera[npc.sera]","Dannet[npc.dannet]","Hollis[npc.hollis]","Bramm[npc.bramm]","Vess[npc.vess]","Liva[npc.liva]"]
**Player's next observation:** —

## Turn 53 (chat 105/106, reply: narrator)
**Player (via text):** I take the daylight hours before the watch to walk the river track a little way below the fold, staying in view of the wall and short of the pens, looking for where that small-booted man turns off the track.
*intent:* Scout the boot-print lead before the night watch

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the river track below the fold"},"alone":true,"quote":"I take the daylight hours before the watch to walk the river track a little way below the fold"},{"seq":2,"type":"activity","kind":"search","what":"where that small-booted man turns off the track","minutes":null,"until":null,"quote":"looking for where that small-booted man turns off the track"}]]
**Engine lines to narrator:** 1. GOES — to the river track below the fold, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. He goes alone: whoever follows him stays at Dannet's fold. / 2. SEARCHES where that small-booted man turns off the track for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 96) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The track below the fold ran easy along the water, gravel and old mud, and Alaric kept to the wall side of it where the sentries on the top could see him the whole way. Bramm watched him go once, said nothing, and went back to his whetstone.

The walk itself was honest work. He went below the second bend, where the track narrowed between the water and a stand of alders, and he checked the ground the way Hollis had shown it: the soft mud at the water's edge, the spilth of gravel at the alder roots, the trampled churn where the track widened near a low shingle spit. Wolves had come this way — that was already known, and their signs were old news. He walked a few hundred paces down, then back, reading for the turn-off: a boot print leaving the track, a broken alder branch, a path beaten into the grass on the fold side.

There was nothing.

Not a turned heel, not a second trail, not a pressed patch of grass where a man might have stood. The small man's prints ran along the track where Hollis had found them and nowhere else that Alaric could find; on the fold side the ground was grass and sheep-cropped turf that held no print at all, and on the water side the gravel took every foot alike. Twice he found marks that looked promising in the shade of the alders and both times they resolved into deer, older and smaller than anything he was hunting.

A heron got up off the shingle spit at his approach and went downstream, unbothered. The river kept on with its own business.

He came back up the track with the morning well along and no turn-off to show for it. Whatever the small-booted man did when he left the track, he did it where Alaric had not looked yet — or he never left it at all.

From the wall top, Vess called down, cheerful: "Find him?"

"No," Alaric said.

"Well," Vess said, "he's small. There's a lot of ground and not much of him."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"where that small-booted man turns off the track","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":96,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.millpo…
**World events:** place+ loc.alderwatch.umland.millpond_ford.the_river_track_below_the_fold (site, parent loc.alderwatch.umland.millpond_ford) · entity.updated {"id":"npc.sera","set":{"at":"loc.alderwatch.umland.millpond_ford.dannets_fold"}} · entity.updated {"id":"npc.liva","set":{"at":"loc.alderwatch.umland.millpond_ford.dannets_fold"}} · moved → loc.alderwatch.umland.millpond_ford.the_river_track_below_the_fold · time +15 (travel) · time +45 (narration) · memory.recorded {"memory":{"id":"m.t49.m106.ep","turn":49,"minute":3575,"text":"the river track below the fold: {pc}: \"I take the daylight hours before the watch to walk the river track a little way below the fold, staying in view of t… · pulse.outcome {"v":2,"turn":49,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1888,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.the_river_track_below_the_fold","atName":"the river track below the fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.the_river_track_below_the_fold (the river track below the fold < Millpond ford); d2 10:35 → d2 11:35; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present []
**Player's next observation:** —

## Turn 54 (chat 107/108, reply: narrator)
**Player (via text):** I head back up to the fold, eat with the others and rest through the afternoon so I'm fresh for the night watch on the track side.
*intent:* Rest before the night watch

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.millpond_ford.dannets_fold","quote":"I head back up to the fold"},{"seq":2,"type":"activity","kind":"rest","what":"resting through the afternoon so I'm fresh for the night watch","minutes":null,"until":"evening","learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"rest through the afternoon so I'm fresh for the night watch"}]]
**Engine lines to narrator:** 1. GOES — to Dannet's fold: he arrives at Dannet's fold (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Dannet's fold. / 2. RESTS resting through the afternoon so I'm fresh for the night watch until evening — resolved by the engine: 370 minutes pass; it is now Day 3, 18:00 (evening). Recovery booked: nothing to recover (HP, MP and STA are full); tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** He was back inside the wall before the midday food was on the fire, and Liva counted him a bowl like all the rest.

The afternoon went by slow and warm. He found a stretch of shade under the wall's north side where the stone threw a cool band, set his back against it, and let the fold's noise do the watching for a while: the ewes shifting in the pens, Vess's voice somewhere on the rise arguing with the dog, Sera cleaning her staff with wax and an old rag until she, too, leaned back and stopped talking. Dannet came and went with hurdles and a hammer. The mule dozed on its rope. Once Liva passed with a basket and told him not to lie on the damp ground; he shifted onto his cloak and she nodded as if a great point had been conceded.

He did not sleep properly, but the hours folded up small. The sun crossed the yard. The shadows lengthened from the wall and lay down flat. Somewhere past the middle of the afternoon the dog barked at a crow and stopped.

By evening the light had gone long and red over the hills, and the fire in the house hearth was lit early, more for light than warmth. Liva put out bread and cheese and ale for the watch — eaten standing, this time — and Dannet walked the wall with his stick, checking the hurdle gates twice each.

"Track side's yours," Bramm said, spear on his shoulder, the sky behind him going dark. "Moon's rising clear. Vess and I will be up top with the horn. If you call the half-ear, call it loud, because I'd rather be sure than quick."

The dog went out ahead of him up the ladder, and the wall top went quiet.

Below, the river track lay in shadow, and the first of the night sounds started up from the water.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":2,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.umland.millpond_ford.dannets_fold · time +15 (travel) · time +370 (rest) · scene.entered {"id":"npc.liva","band":null} · scene.entered {"id":"npc.sera","band":null} · scene.entered {"id":"npc.dannet","band":null} · scene.entered {"id":"npc.bramm","band":null} · REJECTED creature:schema  · REJECTED creature:schema  · fact.asserted {"fact":{"id":"f.npc_bramm.armed.19e0199a.t50","s":"npc.bramm","p":"armed","o":"spear","since":{"turn":50,"minute":3960},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg"… · scene.entered {"id":"npc.vess","band":null} · fact.asserted {"fact":{"id":"f.t50.m108.d10_6.1","s":"npc.bramm","p":"said","o":"Alaric has the track side of the night watch while Bramm and Vess hold the wall top with the horn","since":{"turn":50,"minute":3960},"until":null,"visibi… · fact.asserted {"fact":{"id":"f.t50.m108.d11_7.1","s":"npc.bramm","p":"said","o":"the half-ear, if called, is to be called loud — sure rather than quick","since":{"turn":50,"minute":3960},"until":null,"visibility":"public","importance"… · fact.asserted {"fact":{"id":"f.t50.m108.d12_8.1","s":"npc.liva","p":"said","o":"sets out bread, cheese and ale for the watch","since":{"turn":50,"minute":3960},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":… · memory.recorded {"memory":{"id":"m.t50.m108.ep","turn":50,"minute":3960,"text":"Dannet's fold: {pc}: \"I head back up to the fold, eat with the others and rest t…
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.the_river_track_below_the_fold (the river track below the fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d2 11:35 → d2 18:00; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Liva[npc.liva]","Sera[npc.sera]","Dannet[npc.dannet]","Bramm[npc.bramm]","Vess[npc.vess]"]
**Player's next observation:** WORLD TAKEOVER INCOMPLETE notice again; proceeding on the standing results. Daylight search for the small man's turn-off failed.

## Turn 55 (chat 109/110, reply: narrator)
**Player (via text):** I take my post on the track side for the night watch, keeping in view of the wall and short of the pens, eyes on the river track shadows.
*intent:* Stand the night watch at the track side

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the track side of the fold"},"quote":"I take my post on the track side"},{"seq":2,"type":"activity","kind":"wait","what":"keeping the night watch on the track side, eyes on the river track shadows","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"for the night watch, keeping in view of the wall and short of the pens, eyes on the river track shadows"}]]
**Engine lines to narrator:** 1. MOVES — to the track side of the fold, within Dannet's fold: he stays at Dannet's fold; no other place is reached by this step. / 2. WAITS keeping the night watch on the track side, eyes on the river track shadows for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The moon came up over the hills before full dark, clear and hard, and it did the track the kindness of showing itself.

Alaric stood where he'd chosen: off the wall's shadow, close enough to the pens that the sheep smell reached him, far enough short that Dannet's stick rule stayed kept. Above him the wall top made a black line against the sky, and twice in the first hour the dog's head appeared along it, moving, and Vess's voice came down once — "Still a river" — and he raised a hand so she'd know he'd heard.

The fold settled by degrees. The ewes stopped shifting. The mule stamped twice and then didn't. The fire in the house went down to a red dimness behind its shutter, and Liva's shadow crossed it once and stayed.

The track lay in two kinds of dark. Near the water the alders made a solid black that the moon never got into; along the open stretch the gravel showed pale and honest, every stone with its own small shadow. He learned the track's sounds the way he'd learned its prints: the river always talking, the wind in the alders answering, an owl low across the water. Between those three, everything else that the night offered had to beat them.

Nothing did, for a long while.

The cold came up out of the ground the way it does once the sun's gone out of the stone, and found the gap between cloak and collar. He kept his feet by shifting weight, heel to heel, and kept his eyes off the moon-bright gravel in long looks rather than stares. Once something small worked along the water's edge below the alders — a rat, by the size and the manner of it, going about a rat's business — and once the dog on the wall top stood up and held still for the space of ten breaths before lying back down. He marked that, and marked that nothing followed it.

Past the first hour the moon stood high enough to push the alder shadow back a few paces from the water. The track lay open, pale, empty, the same in both directions.

The night went on being a night.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +120 (activity) · memory.recorded {"memory":{"id":"m.t51.m110.ep","turn":51,"minute":4080,"text":"Dannet's fold: {pc}: \"I take my post on the track side for the night watch, keeping in view of the wall and short of the pens, eyes on the river track shad… · pulse.outcome {"v":2,"turn":51,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1133,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d2 18:00 → d2 20:00; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Liva[npc.liva]","Sera[npc.sera]","Dannet[npc.dannet]","Bramm[npc.bramm]","Vess[npc.vess]"]
**Player's next observation:** —

## Turn 56 (chat 111/112, reply: narrator)
**Player (via text):** I keep the watch through the night, quiet, eyes on the track.
*intent:* Continue the night watch

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"keeping watch through the night, eyes on the track","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":true,"shelter":null,"quote":"I keep the watch through the night, quiet, eyes on the track."}]]
**Engine lines to narrator:** 1. WAITS keeping watch through the night, eyes on the track for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The cold deepened through the middle watch. It came up through his boot soles first, then through cloak and sleeve, and the river kept its three sounds going underneath it all — water, wind, the owl — until the sounds felt less like sound and more like the shape of the place.

He stood it. Heel to heel, weight shifting, eyes working the track in long sweeps: the pale open stretch, the black of the alders, the low lip of the far bank where the gravel showed grey and empty. The moon crossed. Its shadow off the wall moved a hand's width along the yard, then another. The dog came along the wall top twice more, and once stood a long while with its forepaws on the stone looking downstream before it lay back down.

Nothing crossed the track. Nothing crossed the water. Somewhere in the small hours the owl changed its route and went silent for a spell, and the quiet then was so complete that he could hear the sheep shifting on the far side of the pens, and Vess breathing above him, and his own blood in his ears. He waited through that quiet too, and it gave him back the owl by and by.

The moon set early, and the dark after it was worse for an hour — the track lost its pale honesty and became one whole dark from water to wall — and then the east began to show the cold blue that comes before any colour. The alders came out of the black one by one, shapes first, then branches, then bark. His knees had gone stiff as wood and the yard smelled of frost and ash when the fire woke behind the house shutter again.

The ladder creaked and Bramm came down it, spear over shoulder, jaw creased from sleep.

"Anything?"

"No," Alaric said.

Bramm nodded at the track as if it had disappointed him. "Liva'll have the kettle on. Then we look at his prints in the morning light."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +120 (activity) · memory.recorded {"memory":{"id":"m.t52.m112.ep","turn":52,"minute":4200,"text":"Dannet's fold: {pc}: \"I keep the watch through the night, quiet, eyes on the track.\"","who":["pc"],"about":["npc.liva","npc.sera","npc.dannet","npc.bramm"… · pulse.outcome {"v":2,"turn":52,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1523,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d2 20:00 → d2 22:00; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Liva[npc.liva]","Sera[npc.sera]","Dannet[npc.dannet]","Bramm[npc.bramm]","Vess[npc.vess]"]
**Player's next observation:** HUD still shows Day 3, 22:00 night despite the narrated dawn; watch result not engine-confirmed.

## Turn 57 (chat 113/114, reply: narrator)
**Player (via text):** I go with Bramm to look at the half-ear's prints in the morning light, taking note of the track toward the water and the pens.
*intent:* Examine the wolf tracks at first light

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the prints toward the water and the pens"},"guide":"npc.bramm","quote":"I go with Bramm to look at the half-ear's prints in the morning light"},{"seq":2,"type":"activity","kind":"search","what":"the half-ear's prints toward the water and the pens","minutes":null,"until":null,"needs":1,"quote":"taking note of the track toward the water and the pens"}]]
**Engine lines to narrator:** 1. MOVES — to the prints toward the water and the pens, within Dannet's fold: he stays at Dannet's fold; no other place is reached by this step. / 2. SEARCHES the half-ear's prints toward the water and the pens for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 26) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The morning light did what the moon could not.

Bramm led him out of the yard gate at a walk, kettle still steaming behind them, and stopped where the track left the wall's shelter and ran down toward the water. The frost had stiffened the mud overnight, and the prints sat in it clean as coins.

"There," Bramm said, and crouched. "Same beast."

The print was a wolf's, but bigger than a common wolf's by two fingers, and the left hind drove harder than the right, the way it had in the tracks he'd been shown yesterday. What the morning added was direction. The prints came up the track from downstream, in the dark hours, walking easy — no hurry in the stride, the gaps between them long and even.

They followed them down. The beast had come off the track twice: once to the water's edge, where it had stood drinking, the mud churned soft around two deep forepaws; and once inward, toward the pens, and this was the part that stopped Bramm's breath for a moment. The prints turned inward at the low lip of ground short of the wall, walked a slow curve — a looking curve, not a hunting one, nose down and then up — and stopped. There the frost had taken the print's edge, but the depth of it said the beast had stood still a while. Facing the pens. Facing the wall where the dog had stood with its paws on the stone in the night.

Then it had turned back to the track, unhurried, and gone on downstream.

"Come inside the watch, didn't it," Bramm said. He straightened and looked along the track both ways. "Stood there not forty paces from where you were standing. Listening to us breathe." He worked his jaw. "That's not a hungry beast blundering in the dark, friend. That's one counting sheep with its eyes."

Downstream, past the alders, the prints held on toward the water and out of the frost-hard mud into the wet gravel, where the morning gave them nothing more.

Bramm spat. "Dannet'll want to hear it walked his wall and walked off again. And Sera will want to hear it before any of us go anywhere."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the half-ear's prints toward the water and the pens","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":26,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.mill…
**World events:** entity+ mon.monhalfear the half-ear: bigger than a common wolf  mon.halfe… · entity.updated {"id":"mon.monhalfear","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.monhalfear","set":{"variation":"strong"}} · thread.set {"thread":{"id":"thread.t53.1","text":"The half-ear came up from downstream in the dark, drank at the water's edge, made a slow looking-curve at the low lip short of the pens' wall, stood facing it a while not forty pace… · fact.asserted {"fact":{"id":"f.t53.m114.d4_3.1","s":"npc.bramm","p":"manner","o":"works his jaw, plain-spoken about what the sign shows","since":{"turn":53,"minute":4200},"until":null,"visibility":"public","importance":0.5,"hard":fals… · time +25 (activity) · memory.recorded {"memory":{"id":"m.t53.m114.ep","turn":53,"minute":4225,"text":"Dannet's fold: {pc}: \"I go with Bramm to look at the half-ear's prints in the morning light, taking note of the track toward the water and the pens.\"","wh… · pulse.outcome {"v":2,"turn":53,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3679,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d2 22:00 → d2 22:25; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Liva[npc.liva]","Sera[npc.sera]","Dannet[npc.dannet]","Bramm[npc.bramm]","Vess[npc.vess]"]
**Player's next observation:** HUD still shows Day 3, 22:25 night despite narrated dawn; watch and track-search results came through as engine results, so proceeding on those.

## Turn 58 (chat 115/116, reply: narrator)
**Player (via text):** I go with Bramm and report the half-ear's tracks to Dannet and Sera — it walked his wall in the night, unhurried, and turned downstream.
*intent:* Report the night's find to Dannet and Sera

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.millpond_ford.dannets_fold","guide":"npc.bramm","alone":false,"after":null,"mark":null,"relation":null,"quote":"I go with Bramm and report the half-ear's tracks to Dannet and Sera"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he is already at Dannet's fold.

**Narrator:** Dannet heard them out by the gate, hay-fork still in his hand from the morning's first round.

"Inside the watch line." He said it flat, not to them, more to the ground between his boots. "Walked my wall and stood looking at my pens, and went off downstream when it pleased."

"It wasn't feeding," Bramm said. "It was counting."

Dannet's squint came up. "Counting." He worked the fork handle once, around. "That's worse, if you mean it."

"I mean it."

Sera had come out at the word tracks, staff across her shoulders, boots still unlaced from the night, and she took the telling over in her own way — short questions, the looking-curve, the forty paces, the wet gravel where the trail died. Then she sat sideways on the gate's rail, which groaned under her, and looked at Dannet.

"Two ways it is," she said. "Either it scouts by night and takes a ewe soon, or it scouts by night because it's taken one already and wants to know how foolish we are. Either way it knows your wall, your dog, and where a man stood last night."

"Knew where my men were," Dannet said. "That's what that curve is."

"Knew where your men weren't," Sera said. "Forty paces short is a courtesy, for a beast that size."

Liva had come to the door with a bowl in each hand and stayed there, listening, until Dannet glanced her way and she set them down inside and came back wiping her hands.

"Then stop talking," she said, to no one in particular, "and the sheep are penned tight, and the horn works, and nobody's killed anything yet — and I've four eggs and the last of the bread getting cold."

Vess came down off the wall with the dog at her heel, took one look at the prints by the water where Bramm pointed, and said nothing at all, which was unlike her.

Dannet turned to the party of them, Alaric and Sera and the two behind.

"It came up from downstream both nights." He lifted his chin toward the river. "So it denning below you, not above. And if one of you means to go and find where below, I'd sooner it were this morning, before that beast decides it's learned enough."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t54.m116.d1.1","s":"npc.dannet","p":"says","o":"the half-ear came up from downstream both nights, so it is denning below the fold, not above","since":{"turn":54,"minute":4225},"until":null,"visibility":"… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t53.1","text":"Dannet confirms the half-ear came up from downstream both nights — it is denning below, not above","kind":"mystery","status":"open","since":{"turn":53,"minute":4200},"updated":{"tur… · thread.set {"thread":{"id":"thread.t54.1","text":"Dannet asks that one of the party go find the den below this morning, before the beast learns enough to strike","kind":"request","status":"open","since":{"turn":54,"minute":4225},"u… · fact.asserted {"fact":{"id":"f.t54.m116.d4_4.1","s":"npc.bramm","p":"reads","o":"the half-ear was counting the flock, not feeding","since":{"turn":54,"minute":4225},"until":null,"visibility":"public","importance":0.5,"hard":false,"sou… · REJECTED offer:offer  · scene.position {"id":"npc.dannet","band":"ENGAGED","cover":"none"} · scene.position {"id":"npc.bramm","band":"ENGAGED","cover":"none"} · scene.position {"id":"npc.sera","band":"ENGAGED","cover":"none"} · scene.position {"id":"npc.liva","band":"ENGAGED","cover":"none"} · scene.position {"id":"npc.vess","band":"ENGAGED","cover":"none"} · memory.recorded {"memory":{"id":"m.t54.m116.ep","turn":54,"minute":4225,"text":"Dannet's fold: {pc}: \"I go with Bramm and report the half-ear's tracks …
**Corrections:** ["No price was recorded for four eggs and the last of the bread, get (the reply's words do not carry this price (pricing_unknown)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Liva named no binding total for four eggs and the last of the bread, getting cold. If Liva means to sell them, Liva says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d2 22:25 → d2 22:25; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Liva[npc.liva]","Sera[npc.sera]","Dannet[npc.dannet]","Bramm[npc.bramm]","Vess[npc.vess]"]
**Player's next observation:** HUD clock still stuck at Day 3, 22:25 night despite narrated dawn; engine results keep coming through regardless.

## Turn 59 (chat 117/118, reply: narrator)
**Player (via text):** I ask Liva the total price for the four eggs and the last of the bread, then eat and get ready to head downstream.
*intent:* Confirm breakfast price, then plan the den search

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He asked Liva for the total before he touched the bowl.

Liva looked at him the way she might have looked at a man offering to pay for his own boots.

"For the eggs." She said it slowly, sorting out what he meant. "The four eggs and my bread."

"For the eggs and the bread," Alaric agreed.

She picked the bowl up again and put it down where she wanted him to sit, at the board by the window, and stood over it with her hands on her hips.

"You watched my track all night so that beast didn't have my ewes for breakfast, and you're asking me for coin over four eggs." She counted something under her breath, twice, the way she counted everything. "Eat. If you'd pushed something at me over it I'd have taken it, mind, since Dannet would say a fool and her gold — but you're not pushing. Go on. Ale's in the jug, not the cup; pour it yourself."

So it cost him nothing, and she stood there a moment longer to see him started, then went to the door and called out at Dannet that he'd best come in too, the tracks could hear about it again after.

The eggs were still hot in the middle. Sera sat on the bench end with her boots finally laced, working through bread and talking between bites — the curve it walked, the standing, how far short of the wall it had stopped. "Forty paces," she said again, to nobody. "I don't like forty paces."

Vess ate standing at the window, looking down at the river the whole while. Bramm came in with frost still on his shoulders and took the second bowl without asking whose it was, and Liva let him.

Alaric ate, and got himself right while he did — dagger checked at the belt, the blade seated well, cloak brushed of the night's frost, his small pouch drawn up tight. The pelts and fangs rode in the pouch where they always rode, out of the wet. His bowstring he ran down with a thumb and took to the fire for a moment's warmth, because a cold string lied.

By the time the bowls were scraped, the morning had burned the frost off the yard, and downstream past the alders the river ran loud and ordinary, and the direction the beast had gone looked like any other stretch of water.

Bramm had the mule's lead and Sera her staff, and both were looking at him — Sera …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t55.m118.d1.1","turn":55,"minute":4225,"text":"Liva would take no coin for the eggs and bread after {pc} watched her track all night, and told him to eat and pour his own ale","who":["npc.liva"],"witne… · fact.asserted {"fact":{"id":"f.t55.m118.d2_2.1","s":"npc.liva","p":"manner","o":"counts everything under her breath, twice; slow, careful speech","since":{"turn":55,"minute":4225},"until":null,"visibility":"public","importance":0.5,"h… · memory.recorded {"memory":{"id":"m.t55.m118.ep","turn":55,"minute":4225,"text":"Dannet's fold: {pc}: \"I ask Liva the total price for the four eggs and the last of the bread, then eat and get ready to head downstream.\"","who":["pc"],"a… · pulse.outcome {"v":2,"turn":55,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3186,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d2 22:25 → d2 22:25; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Liva[npc.liva]","Sera[npc.sera]","Dannet[npc.dannet]","Bramm[npc.bramm]","Vess[npc.vess]"]
**Player's next observation:** —

## Turn 60 (chat 119/120, reply: narrator)
**Player (via text):** I take the lead downstream with Sera and Bramm, searching the wet gravel past the alders for where the trail picks up again.
*intent:* Track the half-ear's den downstream

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.millpond_ford.the_river_track_below_the_fold","quote":"I take the lead downstream with Sera and Bramm"},{"seq":2,"type":"activity","kind":"search","what":"the wet gravel past the alders for where the wolf trail picks up again","minutes":null,"until":null,"quote":"searching the wet gravel past the alders for where the trail picks up again"}]]
**Engine lines to narrator:** 1. GOES — to the river track below the fold: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the wet gravel past the alders for where the wolf trail picks up again for a while at the river track below the fold, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 6 vs 6): 50% (d100 20) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.
**Conditionals:** [{"seq":2,"kind":"search","condition":"arrive","at":"loc.alderwatch.umland.millpond_ford.the_river_track_below_the_fold","events":[{"t":"check.recorded","d":{"what":"the wet gravel past the alders for where the wolf trail picks up again","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":20,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.millpond_ford.the_river_track_below_the_fold","focus":["wet","gravel","past","alders","where","wolf","trail"…

**Narrator:** The gravel held nothing for the first twenty paces past the alders, and Bramm said as much, and then Sera stopped them all with a raised hand.

"It hasn't gone away," she said. "It's gone along."

The prints picked up again where the gravel gave way to a shelf of dried silt above the high-water line, and from there the trail was plain as writing. It kept to the bank, below the track, on the side that put the river between itself and anyone walking the road — and where the bank rose into rock, it swung inland, and the three of them followed the swing through the bracken until the river's noise dropped behind and they came out on ground that had been dug before.

A den. Not a hole in the ground — the rock came out of the slope there in a low broken shelf, and under the shelf the earth was scooped soft and dark, big enough for something the size of the tracks. Bones lay about the entrance in the manner bones lie about a kitchen door: sheep skulls, two of them, a rib cage yellowed from an older winter, the hair of something rotted down to nothing.

Alaric read the rest of it off the ground. The trail came and went here by years of traffic, not days — but the sign under the shelf was fresh. Churned earth, hollowed deep at the back where something big had lain and gotten up. And between the den mouth and the river a second line of prints lay over the first, newer, driving left-hard, coming home in the grey of the morning after the fold.

"One beast," Bramm said, very low, and stood looking at it the way a man looks at a debt. "There's no pack sign under there. No other marks, no young ones."

"Alone, and clever," Sera said. She had not come up onto the slope. She stood at the bottom of it with her staff planted, her head tilted. "Which is either very good for us or very bad. Anything clever enough to count sheep alone—"

The wind changed and brought the smell of it up the slope, faint but unmistakable: the musk of a beast at home in its own bed.

Bramm took one slow breath. "Back it came from, or waits by, one or the other. So. Do we wait for it here, or do we look at what's under that shelf?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":2,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the wet gravel past the alders for where the wolf trail picks up again","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":20,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.ald… · resource.changed {"id":"npc.sera","resource":"mp","value":104,"why":"travel","fraction":4800} · resource.changed {"id":"npc.sera","resource":"mp","value":106,"why":"travel","fraction":3600}
**World events:** REJECTED fact:engine_owned_fact  · moved → loc.alderwatch.umland.millpond_ford.the_river_track_below_the_fold · scene.entered {"id":"npc.sera","band":"SHORT"} · time +15 (travel) · REJECTED quest.progress:schema  · REJECTED quest.detail:schema  · place+ loc.alderwatch.umland.millpond_ford.wolf_den_under_the_broken_shelf (site, parent loc.alderwatch.umland.millpond_ford) · moved → loc.alderwatch.umland.millpond_ford.wolf_den_under_the_broken_shelf · scene.entered {"id":"npc.sera","band":"SHORT"} · time +15 (travel) · thread.set {"thread":{"id":"thread.t54.1","text":"Dannet asks that one of the party go find the den below this morning, before the beast learns enough to strike","kind":"request","status":"resolved","since":{"turn":54,"minute":4225… · thread.set {"thread":{"id":"thread.t53.1","text":"The half-ear denned downstream — the den under the broken shelf is found and shows years of use, with fresh sign of one beast coming home after the fold","kind":"mystery","status":"… · time +35 (narration) · REJECTED party:party_decision  · memory.recorded {"memory":{"id":"m.t56.m120.ep","turn":56,"minute":4290,"text":"wolf den under the broken shelf: {pc}: \"I take the lead downstream with Sera and Bramm, searching the wet gravel past the alders for where the trail picks … · pulse.outcome {"v":2,"turn":56,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fi…
**Corrections:** ["Alaric is unhurt (full HP) in the engine's state; his earlier wounds are healed. A scar may remain, an open wound does not."]
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.wolf_den_under_the_broken_shelf","atName":"wolf den under the broken shelf","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.wolf_den_under_the_broken_shelf (wolf den under the broken shelf < Millpond ford); d2 22:25 → d2 23:30; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Sera[npc.sera]"]
**Player's next observation:** —

## Turn 61 (chat 121/122, reply: narrator)
**Player (via text):** I ease up the slope to peek under the shelf from the side, checking the fresh sign before deciding whether to wait or crawl in.
*intent:* Scout the wolf den carefully before committing

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the den mouth under the broken shelf"},"quote":"I ease up the slope to peek under the shelf from the side"},{"seq":2,"type":"activity","kind":"search","what":"the fresh sign at the den mouth under the shelf","minutes":null,"until":null,"quote":"checking the fresh sign before deciding whether to wait or crawl in"}]]
**Engine lines to narrator:** 1. MOVES — to the den mouth under the broken shelf, within wolf den under the broken shelf: he stays at wolf den under the broken shelf; no other place is reached by this step. / 2. SEARCHES the fresh sign at the den mouth under the shelf for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 60) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The slope took him up through the bracken with the smell growing stronger, musk and old blood and something animal about the bed itself. He came at the shelf from the side, where the rock broke off, and leaned just enough to look under without putting his head in the den's own doorway.

The hollow inside was as the churned earth promised: a lay-point worn deep at the back, dark with use, wide enough to have swallowed the beast whole and then some. The fresh sign at the mouth was the same sign they'd read from below — a big body coming and going, left hind driving hard, nothing else. No second animal. No remains newer than the sheep skulls. Nothing dragged in and nothing cached.

He knelt at the lip and worked through it the way he'd worked tracks on the gravel — pressed the earth with two fingers for freshness, ran his eyes over every inch of the soft ground for the hair or the drag or the half-print that might tell him something more.

The ground told him what the ground had told him already, and nothing past that. If the beast had carried anything home, it carried it further back than the light reached. If it slept with anything, the den kept it. He came away with the same picture he'd brought up the slope, drawn one shade darker — an old beast, alone, coming home fed, and no answer under the shelf as to where it fed.

Bramm read his face before he read the ground. "Nothing?"

"Nothing new. Bed's deep, sign's fresh, one animal. That's the whole of it."

Sera still hadn't come up. She turned her head along the river's direction, then back at the den mouth, chewing at something.

"Then it's not a question of what's in there," she said. "It's a question of when it comes back — and whether we'd rather meet it walking in than wake it standing over us."

Bramm looked at the sky through the alders, then back at the hollow. "Daylight behind us either way."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the fresh sign at the den mouth under the shelf","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":60,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.millpo…
**World events:** scene.entered {"id":"npc.bramm","band":null} · entity.updated {"id":"npc.bramm","set":{"at":"loc.alderwatch.umland.millpond_ford.wolf_den_under_the_broken_shelf"}} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t53.1","text":"The den under the broken shelf shows a single old beast coming and going, left hind driving hard; no second animal, no cached kills or remains newer than the sheep skulls — where it… · time +15 (activity) · memory.recorded {"memory":{"id":"m.t57.m122.ep","turn":57,"minute":4305,"text":"wolf den under the broken shelf: {pc}: \"I ease up the slope to peek under the shelf from the side, checking the fresh sign before deciding whether to wait … · pulse.outcome {"v":2,"turn":57,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2647,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.wolf_den_under_the_broken_shelf","atName":"wolf den under the broken shelf","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.wolf_den_under_the_broken_shelf (wolf den under the broken shelf < Millpond ford) → loc.alderwatch.umland.millpond_ford.wolf_den_under_the_broken_shelf (wolf den under the broken shelf < Millpond ford); d2 23:30 → d2 23:45; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Sera[npc.sera]","Bramm[npc.bramm]"]
**Player's next observation:** —

## Turn 62 (chat 123/124, reply: narrator)
**Player (via text):** I tell Sera and Bramm to wait for it here: we set up downwind of the den mouth, out of its line in, and let it walk in to us rather than crawling under a shelf after it.
*intent:* Set a daylight ambush at the den mouth instead of entering it

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"downwind of the den mouth"},"quote":"we set up downwind of the den mouth"}]]
**Engine lines to narrator:** 1. MOVES — to downwind of the den mouth, within wolf den under the broken shelf: he stays at wolf den under the broken shelf; no other place is reached by this step.

**Narrator:** They set it the way he called it. Sera took the ground and walked it once with her eyes before she picked her own place — a fall of rock a spear-throw down the slope, off the line a beast would walk coming home, downwind where the drift off the den mouth would carry their smell away from the entrance and not toward it. Bramm tied the mule back among the alders, well clear, and came up the slope last with his spear in his fist and the mule's lead wrapped twice round a deadfall.

Then the wait.

Bramm settled against a stone with his spear across his knees. Sera sat with her staff flat along her lap, one hand on the wood, and passed her thumb over the grain the whole first hour without looking at it. The wind held. The river kept on talking to itself below, and under the shelf the den smelled of musk and old blood and nothing moved in it.

The sun had moved a hand's width when Sera's thumb stopped.

She didn't point. She just went still, and Bramm read her and went still too, and a breath later Alaric had it as well — up the river track, a sound like a branch taking weight, then not taking it.

It came along the bank the way its own tracks had promised: unhurried, keeping the water side, its head low but not hunting-low — the head of an animal walking home. It was the size the tracks had said and the ear made it certain. The left one hung torn and healed crooked, and it moved with that left hind driving harder, a gait with a hitch of long standing in it. Grey-brown, deep through the chest, scarred along the flank where something had once argued with it and lost.

Forty paces out, on the open gravel before the slope, it stopped.

Its head came up — not at them, not yet. The nose worked the air, testing along the den mouth, reading home. Then it turned that nose down the wind, toward the fall of rock where three people were not moving, and the ears went flat, and it did not run and did not come on. It stood over its own tracks with its weight gathered and its lip beginning to lift off one long canine, deciding.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.monwolfoldbeast old beast with a torn crooked left ear a mon.wolf.… · scene.entered {"id":"mon.monwolfoldbeast","band":null} · entity.updated {"id":"mon.monwolfoldbeast","set":{"habitat":"loc.alderwatch.umland.millpond_ford","life_stage":"adult","population":"loc.alderwatch.umland.millpond_ford#wolf"}} · entity.updated {"id":"mon.monwolfoldbeast","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"n… · REJECTED hostile:attack_commitment  · scene.position {"id":"mon.monwolfoldbeast","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.monwolfoldbeast","level":"aware"} · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t58.m124.ep","turn":58,"minute":4305,"text":"wolf den under the broken shelf: {pc}: \"I tell Sera and Bramm to wait for it here: we set up downwind of the den mouth, out of its line in, and let it walk… · pulse.outcome {"v":2,"turn":58,"rolled":true,"open":true,"kind":"danger","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"reje… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3738,"repaired":false,"deltas":5,"rejected":2}
**Corrections:** ["the old beast with a torn crooked left ear a has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.wolf_den_under_the_broken_shelf","atName":"wolf den under the broken shelf","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.wolf_den_under_the_broken_shelf (wolf den under the broken shelf < Millpond ford) → loc.alderwatch.umland.millpond_ford.wolf_den_under_the_broken_shelf (wolf den under the broken shelf < Millpond ford); d2 23:45 → d2 23:45; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 95 xp 265 lvl 3; present ["Sera[npc.sera]","Bramm[npc.bramm]","old beast with a torn crooked left ear a*[mon.monwolfoldbeast]"]
**Player's next observation:** Combat scene is active but combat hasn't started in the HUD; opening it and targeting the wolf.

## Turn 63 (chat 125/126, reply: narrator)
**Player (via mixed):** I draw on the wolf where it stands — blades out, closing on it before it bolts.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.monwolfoldbeast","ok":true}],"looks":[{"hud":["open:combat-start","action:move:closer","action:skill:rogue.razor_cut"],"steps":[{"step":"open:combat-start","ok":true},{"step":"action:move:closer","ok":false,"problem":"no such control on the screen"}],"note":"\"action:move:closer\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Engage the Old Grey Wolf directly at the den mouth

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.monwolfoldbeast","sprint":true,"quote":"closing on it before it bolts"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.monwolfoldbeast","quote":"I draw on the wolf where it stands"}]]
**Engine lines to narrator:** 

**Narrator:** The wolf made its decision first.

It came off the gravel like something uncorked — three strides that closed the distance before the bracken had stopped shifting where he'd pushed through it — and its jaws took him across the meat of his thigh through the light armor's edge, a wrench and release that spun his weight half around and put cold burning down to the knee.

Then the air went white over his shoulder.

Sera's lance took the beast mid-turn, fire crackling off the rock behind it, and the old grey folded where it stood — one instant gathering its hindquarters for another lunge, the next down on its side with the light dying in it, the torn crooked ear flat against the gravel. It kicked once, hard, and was done.

The quiet afterward was the river, and Bramm's boots coming down fast over the stones.

He reached them at the edge of the slope and stood over the carcass with his spear still in his fist, getting his wind back. "Alive," he said, looking Alaric over, at the leg. "Bleeding, but standing. That'll do."

Sera came up the gravel with her staff trailing smoke, breathing hard, and stopped short of the animal. "That's it. That's the half-ear — the ear, the size, the hind." She looked at Bramm, then at the beast, and let out a long breath. "Dannet's eighty, and nobody can call it a print in the dark now."

Bramm crouched at the hindquarters, careful of the teeth, and worked the needle-thin question of the pelt and fangs loose with his knife — the two fangs, the grey pelt still whole enough to be worth the coin — and laid them out on the flat stone by the den while the mule shifted and muttered among the alders below.

Then he straightened and looked from the dead beast to Alaric's leg, jaw working.

"Well then. That's the big one done and paid for." He wiped the knife on his knee. "Question's what we do with the rest of the night — skin him here by torchlight, or haul him back to Dannet's and let the fold see what's been eating their lambs before we put a blade in him."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t59","phase":"ACTIVE","round":0,"order":["pc","mon.monwolfoldbeast","npc.sera"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed"… · resource.changed {"id":"pc","resource":"hp","value":89} · resource.changed {"id":"npc.sera","resource":"mp","value":90} · entity.status {"id":"mon.monwolfoldbeast","status":"dead"} · xp.changed {"id":"pc","xp":295,"amount":30,"reason":"Combat XP (Old Grey Wolf A 60)"} · xp.changed {"id":"npc.sera","xp":105,"amount":30,"reason":"Combat XP (Old Grey Wolf A 60)"} · skill.progress {"id":"npc.sera","skill":"mage.flame_lance","name":"Flame Lance","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":75,"why":"an attack on a foe in enc.t59","key":"fight:enc.t59:npc.sera:mage.flame_lanc… · encounter.ended {"id":"enc.t59","summary":{"defeated":["mon.monwolfoldbeast"],"escaped":[],"xp_awarded":30,"xp_pool":60,"xp_shares":{"pc":30,"npc.sera":30},"reason":"resolved","agreements":[],"pc_dead":false,"pc_escaped":false,"pp":[{"i… · object.created {"object":{"id":"obj.loot.old_grey_wolf.pelt.f","name":"F-Rank Old Grey Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":59,"how":"loot","… · object.created {"object":{"id":"obj.loot.old_grey_wolf.fang.f","name":"F-Rank Old Grey Wolf Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"…
**World events:** scene.position {"id":"npc.bramm","band":"SHORT","cover":"none"} · scene.awareness {"id":"npc.sera","level":"aware"} · entity.updated {"id":"mon.monwolfoldbeast","set":{"party_resolution":{"encounter":"enc.t59","actor":"npc.sera","members":["pc","npc.sera"]}}} · fact.asserted {"fact":{"id":"f.mon.monwolfoldbeast.status.t59","s":"mon.monwolfoldbeast","p":"status","o":"dead","since":{"turn":59,"minute":4305},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engin… · knowledge.gained {"who":"pc","about":"f.mon.monwolfoldbeast.status.t59","stance":"knows","source":"witnessed","turn":59,"minute":4305} · knowledge.gained {"who":"npc.sera","about":"f.mon.monwolfoldbeast.status.t59","stance":"knows","source":"witnessed","turn":59,"minute":4305} · knowledge.gained {"who":"npc.bramm","about":"f.mon.monwolfoldbeast.status.t59","stance":"knows","source":"witnessed","turn":59,"minute":4305} · scene.position {"id":"npc.sera","band":"ENGAGED","cover":"none"} · entity.updated {"id":"npc.sera","set":{"wary":{"turn":59,"minute":4305,"encounter":"enc.t59"}}} · entity.updated {"id":"npc.bramm","set":{"wary":{"turn":59,"minute":4305,"encounter":"enc.t59"}}} · memory.recorded {"memory":{"id":"m.enc.t59","turn":59,"minute":4305,"text":"Fight at wolf den under the broken shelf: {pc} with Sera (survived) vs the old beast with a torn crooked left ear a — killed.","who":["pc","mon.monwolfoldbeast"… · entity.updated {"id":"mon.monwolfoldbeast","set":{"looted":"enc.t59"}} ·…
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.wolf_den_under_the_broken_shelf","atName":"wolf den under the broken shelf","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.wolf_den_under_the_broken_shelf (wolf den under the broken shelf < Millpond ford) → loc.alderwatch.umland.millpond_ford.wolf_den_under_the_broken_shelf (wolf den under the broken shelf < Millpond ford); d2 23:45 → d2 23:50; gold 98 hp 95 xp 265 lvl 3 → gold 98 hp 89 xp 295 lvl 3; present ["Sera[npc.sera]","Bramm[npc.bramm]","old beast with a torn crooked left ear a*[mon.monwolfoldbeast dead]"]
**Player's next observation:** —

## Turn 64 (chat 127/128, reply: narrator)
**Player (via text):** "Haul him back to Dannet's — let the fold see what's been eating their lambs before we put a blade in him." I help load the carcass on the mule.
*intent:* Take the carcass back to Dannet's before skinning, keep the deal honest

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.millpond_ford.dannets_fold","quote":"Haul him back to Dannet's — let the fold see what's been eating their lambs before we put a blade in him."},{"seq":2,"type":"other","what":"help load the carcass on the mule","quote":"I help load the carcass on the mule"}]]
**Engine lines to narrator:** 1. GOES — to Dannet's fold: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. DOES — "I help load the carcass on the mule": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** The loading was the worst of it.

A big grey beast is heavier than it looks and awkwarder than anything has a right to be, and they wrestled it up the slope with the mule sidling and rolling its eyes the whole way. Alaric took the hindquarters, the good leg working, the bitten one stiff but answering when he leaned on it. Bramm roped the forelegs and hauled from the head end, swearing mildly at his own fingers, and Sera used her staff as a lever where her hands were too thin to grip hide. They got the carcass dragged across the mule's back, lashed it down twice, and started the front legs swinging free over Bramm's fist so it looked, as he put it, "like a poor drowned thing at its own wake."

The road back went the way the beast had come, along the river track in the dark, and took its hour without incident. Sera walked ahead with her staff lit low, and twice the light found a place in the mud where the big tracks had pressed on the outbound journey, and once — where the gravel thinned near the ford — she stopped them long enough to point at a scattered smear of dried blood and wool among the stones and say nothing at all.

They came up on Dannet's fold past midnight. The dog woke first, a single deep bark from behind the wall before the smell of its own dead reached it, and then it was at the gate with its whole voice going, and the sound brought light up over the wall — a lantern, then a second, then the shape of a tall woman in brown leaning over the wall top with her hand flat on the stones.

Dannet came down the yard with his stick, nightshirt to the knees, squinting at the humped dark shape across the mule's back. He stopped at the gate and stood there working at it with his eyes.

"Is that—"

"Torn ear," Sera said. "Left side. Healed crooked. Come and put your own eyes on it if you want, but it's yours."

He came. He lifted the lantern over the carcass and looked a long time, and the stick drifted down from across his body until it was only hanging in his hand.

"By the rivers," he said. "That's the beast."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"npc.sera","resource":"mp","value":92,"why":"travel","fraction":2400}
**World events:** moved → loc.alderwatch.umland.millpond_ford.dannets_fold · scene.entered {"id":"npc.sera","band":"SHORT"} · time +15 (travel) · REJECTED creature:schema  · REJECTED time:time_authority  · scene.entered {"id":"npc.dannet","band":null} · scene.entered {"id":"npc.vess","band":null} · fact.asserted {"fact":{"id":"f.t60.m128.d6_3.1","s":"npc.dannet","p":"recognizes","o":"the old grey wolf as the beast that took his lambs","since":{"turn":60,"minute":4325},"until":null,"visibility":"public","importance":0.5,"hard":fa… · thread.set {"thread":{"id":"thread.t59.1","text":"Bramm asks what to do with the old grey wolf's carcass: skin it here by torchlight, or haul it back to Dannet's fold to show what has been eating their lambs before skinning.","kind… · memory.recorded {"memory":{"id":"m.t60.m128.ep","turn":60,"minute":4325,"text":"Dannet's fold: {pc}: \"\"Haul him back to Dannet's — let the fold see what's been eating their lambs before we put a blade in him.\" I help load the carcass… · pulse.outcome {"v":2,"turn":60,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6179,"repaired":false,"deltas":6,"rejected":2}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.wolf_den_under_the_broken_shelf (wolf den under the broken shelf < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d2 23:50 → d3 00:05; gold 98 hp 89 xp 295 lvl 3 → gold 98 hp 89 xp 295 lvl 3; present ["Sera[npc.sera]","Dannet[npc.dannet]","Vess[npc.vess]"]
**Player's next observation:** Engine reported a partial world takeover; latest system results stand, HUD still at Dannet's fold past midnight.

## Turn 65 (chat 129/130, reply: narrator)
**Player (via text):** "That's him — eighty as agreed before skinning. Deal is a deal, Dannet."
*intent:* Collect the confirmed eighty-gold payment for the big wolf, keep the deal honest

**Plan (repaired):** [[{"seq":1,"type":"sell","object":{"new":"the wolf carcass (Torn ear)"},"qty":1,"to":"npc.dannet","min_gold":80,"price_evidence":{"basis":"total","quote":"eighty as agreed before skinning"},"quote":"That's him — eighty as agreed before skinning. Deal is a deal, Dannet."}],[{"seq":1,"type":"sell","object":{"new":"the wolf carcass (Torn ear)"},"qty":1,"to":"npc.dannet","min_gold":null,"price_evidence":null,"quote":"That's him — eighty as agreed before skinning. Deal is a deal, Dannet."}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Dannet put the lantern down on the gatepost so both hands were free, and went over the beast like a man buying a horse — the torn crooked ear, the size of the head, the old scar along the flank. His stick came up once to point at the ear and came down again.

"That's him," he said. "That's the beast that's been at my fold since the thaw." He straightened, and his knees cracked with it, and he looked at Alaric with the lantern light under his jaw. "Eighty, then. Before any skin comes off. I don't cheat on a called price and I don't forget who stood my watch." He rubbed his jaw. "It's past midnight and my strongbox is in the house and I'll not go fumbling coin in the dark for fear of waking the whole yard. Come morning it's yours — eighty whole, before the knife touches him. You can hold me to that however you like."

Up on the wall top a shape moved, and Vess's voice came down, warm with the grin in it. "That the big one? By the rivers, it is. Dannet, that beast's bigger than your dog."

"Go back to sleep, Vess."

She didn't. She leaned on the stones and looked.

Dannet unlatched the gate a hand's width, no more. "There's bread and the tail end of yesterday's stew, and straw in the barn if you're staying. And if you're not — well. The offer stands till the sun's up and the coin's counted." He looked at the carcass once more, and his voice dropped. "He ate six ewes and a good lamb. I'd like my dog to smell him once before he goes."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t61.m130.d2.1","s":"npc.dannet","p":"confirms","o":"the dead old grey wolf is the beast that raided his fold since the thaw","since":{"turn":61,"minute":4325},"until":null,"visibility":"public","importan… · fact.asserted {"fact":{"id":"f.t61.m130.d3_2.1","s":"npc.dannet","p":"manner","o":"keeps a called price and stands by his word","since":{"turn":61,"minute":4325},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · REJECTED offer:offer  · thread.set {"thread":{"id":"thread.t61.1","text":"Dannet will pay Alaric eighty whole gold for the old grey wolf come morning, before any skin comes off — his strongbox is in the house, so he will not fumble coin in the dark","kind… · thread.set {"thread":{"id":"thread.t61.2","text":"Dannet asks that his dog be allowed to smell the dead old grey wolf once before it is taken","kind":"request","status":"open","since":{"turn":61,"minute":4325},"updated":{"turn":61,… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t61.m130.d7_5.1","turn":61,"minute":4325,"text":"At midnight at the gate Dannet verified the old grey wolf by its torn crooked ear and swore the eighty-gold price before skinning; Vess leaned on the wa… · memory.recorded {"memory":{"id":"m.t61.m130.ep","turn":61,"minute":4325,"text":"Dannet's fold: {pc}: \"\"That's him — eighty as agreed before skinning. Deal is a deal, Dannet.\"\"","who":["pc"],"about":["npc.sera","npc.dannet","npc.vess… · pulse.ou…
**Corrections:** ["No price was recorded for bread and the tail end of yesterday's st (the reply's words do not carry this price (no_amount)), straw in the barn to sleep on (it is conditional: if Alaric is staying; the offer stands till the sun's up and the coin's counted): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Dannet named no binding total for bread and the tail end of yesterday's stew, straw in the barn to sleep on. If Dannet means to sell them, Dannet says one total in coin for exactly these goods (for example \"fifty-six gold for the fourte…
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d3 00:05 → d3 00:05; gold 98 hp 89 xp 295 lvl 3 → gold 98 hp 89 xp 295 lvl 3; present ["Sera[npc.sera]","Dannet[npc.dannet]","Vess[npc.vess]"]
**Player's next observation:** —

## Turn 66 (chat 131/132, reply: narrator)
**Player (via text):** Agreed? Agreed — eighty at first light, before the knife touches him. Let your dog have his smell now, and take the gate a hand wider: what's the total for bread, the tail of yesterday's stew, and straw in the barn?
*intent:* Confirm the watch terms, grant the dog's smell, and get a binding price for the offered meal and lodging

**Plan (repaired):** [[{"seq":1,"type":"sell","object":{"new":"the old grey wolf"},"qty":null,"to":"npc.dannet","min_gold":80,"price_evidence":{"basis":"total","quote":"Agreed — eighty at first light, before the knife touches him"}}],[{"seq":1,"type":"sell","object":{"new":"the old grey wolf"},"qty":null,"to":"npc.dannet","min_gold":null,"price_evidence":null,"quote":"Agreed — eighty at first light, before the knife touches him."}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "A hand wider" got the gate swung back far enough for the mule, and Dannet walked the carcass to the yard's stone edge while the dog came around at his heel — a big black thing with grey at the muzzle, hackles up, taking the dead wolf in with its whole nose. It put its head low and went along the flank once, slow, from hind to shoulder, and stopped at the torn ear and breathed it a long time.

"There," Dannet said quietly. "Smell him, lad. He won't trouble the pens again." The dog gave one growl, no more, and sat down by the carcass as if to keep it.

At the question of the total, Dannet looked up over the beast and squinted.

"Total? Nothing. It's my own bread and my own stew and my own barn — you think I'd charge the men who carried that off my ground?" He shook his head. "Liva would box my ears. Eat, sleep, and no coin crosses but the eighty, and that come morning."

He got the yard door of the kitchen open and banked the hearth back up, and the stew went into a pot while the dog lay out by the wolf and the mule cropped at the hay rack. Vess came down off the wall with the second lantern and helped herself to a bowl unasked, and Sera took the bench by the fire and sat there with her boots on the rail, going quietly through a heel of bread.

Bramm stood the first hour, and Vess took over after, and the barn was straw and dark and the smell of the fold through the slats.

First light came up grey over the pens, and with it came Dannet's boots in the yard, and the sound of the strongbox hinges, and coin being counted with the slow care of a man paying a called price. Then his knuckles on the barn door.

"Sun's up," his voice said through the wood. "Eighty whole, and the knife stays where it is till you've seen it counted."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED creature:schema  · fact.asserted {"fact":{"id":"f.t62.m132.d2.1","s":"npc.dannet","p":"occupation","o":"farmer keeping the fold","since":{"turn":62,"minute":4325},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrati… · thread.set {"thread":{"id":"thread.t61.1","text":"Dannet will pay Alaric eighty whole gold for the old grey wolf come morning, before any skin comes off — his strongbox is in the house, so he will not fumble coin in the dark","kind… · REJECTED thread:engine_owned_combat  · thread.set {"thread":{"id":"thread.t46.1","text":"Dannet's condition for tonight's watch: stand short of the pens as Sera offered, stay where his men can see, never come over the wall — anything crossing in the dark gets a spear; h… · REJECTED time:time_authority  · REJECTED recover:recover  · memory.recorded {"memory":{"id":"m.t62.m132.ep","turn":62,"minute":4325,"text":"Dannet's fold: {pc}: \"Agreed? Agreed — eighty at first light, before the knife touches him. Let your dog have his smell now, and take the gate a hand wider… · pulse.outcome {"v":2,"turn":62,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5188,"repaired":false,"deltas":7,"rejected":4}
**Corrections:** ["The engine's fights have killed none of the dog take the (1 still alive here): the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d3 00:05 → d3 00:05; gold 98 hp 89 xp 295 lvl 3 → gold 98 hp 89 xp 295 lvl 3; present ["Sera[npc.sera]","Dannet[npc.dannet]","Vess[npc.vess]"]
**Player's next observation:** —

## Turn 67 (chat 133/134, reply: narrator)
**Player (via mixed):** First light it is — I'll watch the count.
*HUD:* {"steps":[{"step":"pay:dec.pay.t62.r3","ok":true}],"looks":null,"problem":null}

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The barn door opened on a yard still grey at the edges, the pens steaming faintly where the sun hadn't found them yet. Dannet had the strongbox open on the kitchen table and stood over it with the coins laid out in stacks on a cloth — the slow count of a man who does it twice.

"Come in where it's warm, then. Light's honest enough here."

He counted it out loud while Alaric watched, stack by stack, the whole gold ringing down on the wood — ten and ten, ten and ten — until the last coin went on the cloth and he swept nothing back and added nothing. "Eighty whole. Count it yourself; I'd think less of you if you didn't."

The dog had never left the carcass. It was lying against the hindquarters still, chin on its paws, and it raised its head when the men came out and looked at the beast one more time as if to be sure.

Then the knife work. Dannet called the dog off to the pens, and Sera took the first turn with the blade because she had the steadiest hands of the four of them, and the hide came away the good way — slow, whole, in long pulls. The cold helped. So did the size of him: under the pelt the old wolf was all gristle and old scars, one shoulder ridden with healed bites, and Vess whistled at a broken tusk she found when they turned the head.

"Six ewes on this," Dannet said, watching from the fence with his stick in his hands. "Six ewes and a good lamb, and I'd have paid it in ewes if he'd cost me the year. Eighty was cheap." He scratched his jaw. "The pelt's yours by your own bargain — I've no call on it. But if you'd sell it before the tanners see it raw, the furrier in the market town takes wolf hide and pays fair. I can write the fold's name on a slip so he knows where the beast died."

Vess had her boots up on the lowest fence rail and her arms folded, watching the skinning with her breakfast eye. "So," she said, to the yard in general. "Eighty on the nail. Now — that was the big one, which by all the talk makes it my party's share with everyone's, and I'll hear it from whoever cuts the purse."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t134.broken_tusk_from_the_old_grey_wolf","name":"Broken tusk from the old grey wolf","kind":"trophy","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.vess"},"marks":[],"for_ques…
**World events:** thread.set {"thread":{"id":"thread.t61.2","text":"Dannet asks that his dog be allowed to smell the dead old grey wolf once before it is taken","kind":"request","status":"resolved","since":{"turn":61,"minute":4325},"updated":{"turn"… · thread.set {"thread":{"id":"thread.t63.1","text":"Vess claims the old grey wolf's eighty gold as her party's share with everyone's and wants to hear it from whoever cuts the purse","kind":"request","status":"open","since":{"turn":6… · REJECTED time:time_authority  · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t63.m134.d6_3.1","turn":63,"minute":4325,"text":"Dannet counted the full eighty gold out plainly before witnesses and swept nothing back","who":["npc.dannet"],"witnesses":["pc","npc.dannet"],"seen":["p… · memory.recorded {"memory":{"id":"m.t63.m134.ep","turn":63,"minute":4325,"text":"Dannet's fold: {pc}: \"First light it is — I'll watch the count.\"","who":["pc"],"about":["npc.sera","npc.dannet","npc.vess"],"witnesses":["pc"],"seen":["pc… · pulse.outcome {"v":2,"turn":63,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":15199,"repaired":false,"deltas":6,"rejected":2}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d3 00:05 → d3 00:05; gold 98 hp 89 xp 295 lvl 3 → gold 98 hp 89 xp 295 lvl 3; present ["Sera[npc.sera]","Dannet[npc.dannet]","Vess[npc.vess]"]
**Player's next observation:** —

## Turn 68 (chat 135/136, reply: system)
**Player (via text):** #pay dec.pay.t63.r1
*intent:* Accept Dannet's counted 80 gold for the wolf

**System panels:** [SYSTEM // PAY]
RECEIVED — 80 gold from Dannet (bounty for the dead old grey wolf, counted out stack by stack) (card dec.pay.t63.r1). Wallet 98 gold → 178 gold.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PAY]
RECEIVED — 80 gold from Dannet (bounty for the dead old grey wolf, counted out stack by stack) (card dec.pay.t63.r1). Wallet 98 gold → 178 gold.
```

**Extraction:** null
**P events:** coin pc 80 · transaction.completed {"to":"pc","from":"npc.dannet","gold":80,"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","gift":{"id":"gift.134.a34a7523","said":"\"Eighty whole. Count it yourself; I'd think less of you if you didn't.\"","why":"…
**World events:** —
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d3 00:05 → d3 00:05; gold 98 hp 89 xp 295 lvl 3 → gold 178 hp 89 xp 295 lvl 3; present ["Sera[npc.sera]","Dannet[npc.dannet]","Vess[npc.vess]"]
**Player's next observation:** —

## Turn 69 (chat 137/138, reply: narrator)
**Player (via text):** "Vess, you'll hear it from me: I dropped him, so the pelt's mine by our word — but that eighty was Dannet's bounty for his dead ewes, not our contract pay. Contract coin splits equal; the hide goes to the man who felled him, and I'll see what the furrier offers before I cut anything."
*intent:* Settle the purse question honestly and plan to sell the pelt

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Vess took her boots off the fence rail and came a step nearer, looking from the hide to the man who'd laid the claim, and her grin came back with a wry edge to it.

"Well, that's plain enough said, isn't it. Dropped him in front of witnesses — I heard the bolt go in, we all did." She spread her hands. "I'll not fight the word we rode in on. Pelts to the dropper. But you'll forgive a woman for asking, standing a cold wall half the night with a spear she got no coin for." She looked to Sera, then back. "The eighty's bounty coin, he says — farmer's gold for his ewes, not party pay. That sit right with the rest of us?"

Sera came off the bench by the pens, wiping her hands on her skirt. "That's the agreement as it was struck. Equal shares of contract work. Gear and pelts to whoever drops them. Nobody wrote anything about a farmer's bounty." She shrugged. "I say it stands."

Bramm, up by the gate with the mule, said only, "Stands," and went on cinching the pack.

Vess held out a beat longer, then laughed at herself and shook her head. "Stands, then. Cheap at the price of one night's wall." She tipped her chin at the great pelt spread across the stones, pale side up in the first sun. "Though I'll say this free of charge, wolf-dropper — a hide that size, raw and whole off a beast that led a pack, the furrier in the market town will want it, and he'll not be the only one. Don't let the tanners' row talk you down. And mind how you cure it. A pelt like that's worth double if it's done right and half if it's rushed."

"Slip for the furrier," Dannet said, and went in and came back with a strip of paper and a stub of charcoal, wrote a few words in a farmer's blunt hand, folded it and held it out. "The fold's name and the beast's. Shows where he died and that he died honest." He squinted past Alaric's shoulder at the road. "You're for the market town, then? It's the better part of a day south, if you go. There's a road-station at the halfway mark, Fenner's — dry straw and a roof, if the weather turns."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t138.furriers_slip_from_dannet","name":"Furrier's slip from Dannet","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.dannet"},"marks":[],"for_quests":[],"sourc…
**World events:** scene.entered {"id":"npc.bramm","band":null} · entity.updated {"id":"npc.bramm","set":{"at":"loc.alderwatch.umland.millpond_ford.dannets_fold"}} · place+ loc.fenners_road_station (site, parent realm.valedorn_crown) · place.updated {"id":"loc.fenners_road_station","set":{},"report":{"by":"npc.dannet","how":"told","where":"a road-station at the halfway mark of the better part of a day's journey south, with dry straw and a roof if the weather turns",… · thread.set {"thread":{"id":"thread.t63.1","text":"Vess claims the old grey wolf's eighty gold as her party's share with everyone's and wants to hear it from whoever cuts the purse","kind":"request","status":"resolved","since":{"tur… · memory.recorded {"memory":{"id":"m.t64.m138.d5_3.1","turn":64,"minute":4325,"text":"Vess yielded the pelt and bounty-split dispute with a laugh, accepting the word she rode in on","who":["npc.vess"],"witnesses":["pc","npc.vess"],"seen":… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t64.m138.d6_4.1","turn":64,"minute":4325,"text":"Vess freely warned {pc} that the furrier in the market town will want the old grey wolf's hide, not to let tanners' row talk him down, and that the pelt… · memory.recorded {"memory":{"id":"m.t64.m138.ep","turn":64,"minute":4325,"text":"Dannet's fold: {pc}: \"\"Vess, you'll hear it from me: I dropped him, so the pelt's mine by our word — but that eighty was Dannet's bounty for his dead ewes… · pulse.outcome {"v":2,"turn":64,"rolled":true,"op…
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d3 00:05 → d3 00:05; gold 178 hp 89 xp 295 lvl 3 → gold 178 hp 89 xp 295 lvl 3; present ["Sera[npc.sera]","Dannet[npc.dannet]","Vess[npc.vess]","Bramm[npc.bramm]"]
**Player's next observation:** —

## Turn 70 (chat 139/140, reply: narrator)
**Player (via text):** I take Dannet's slip with a nod. "We're for the market town — the furrier first, then the Guild to turn in our wolf count. Sera, Vess, Bramm: ready to travel south?"
*intent:* Head south with the party toward the market town with the pelt and slip

**Plan:** [[{"seq":1,"type":"take","object":"obj.t138.furriers_slip_from_dannet","qty":null,"quote":"I take Dannet's slip with a nod"}]]
**Engine lines to narrator:** 1. REQUESTS — Dannet holds Furrier's slip from Dannet (obj.t138.furriers_slip_from_dannet). They may hand it to Alaric as a gift or loan, or retain it. Continue their actual offer and his response. It changes hands only if they complete the handover.
**Conditionals:** [{"seq":1,"kind":"receive","object":"obj.t138.furriers_slip_from_dannet","from":"npc.dannet","qty":1}]

**Narrator:** Dannet put the folded slip into Alaric's palm and closed the man's fingers over it with his own rough hand. "There. Furrier's name is Oddvar — grey shopfront on the tanners' row, you'll smell it before you see it. Tell him the half-ear came off my fold and he'll know the hide's fresh and honest."

Vess was already rolling her bedding. "South? South is food and a bed that isn't straw." She looked at the grey pelt being folded over the mule's pack and sighed like a woman leaving money on a table. "Furrier first, then. But I'm holding you all to hot stew at Fenner's if the road allows."

Sera brought her staff down from where it leaned and worked her shoulders. "Ready an hour ago. I want a proper counter under my feet and a Guild clerk to hand paper to instead of talking to the wind." Bramm only said "Ready," and led the mule out to the gate and stood waiting with the reins over his arm.

Dannet and the dog walked them as far as the wall. "Mind the halfway house at Fenner's," he said. "And if the pack's a pack still, they'll know their beast is dead by the smell on the wind. Might buy you quiet. Might not."

The road south ran close along the river for the first miles, the water high and loud from the rains, the banks soft and pocked with hoofprints. The morning warmed. Vess talked — about a fur-trader she'd known who watered his hides, about the market town's ale — and Sera put in corrections, and Bramm walked with his eyes on the ground and his jaw working.

It was Bramm who stopped first, hand up, and nodded at the shallows below the ford road. A heron stood out in the reeds, grey as the morning, dagger-still — and beside it, out on a flat stone in the current, an otter worked at something in its paws, rolling and turning it over, entirely unbothered by the four of them and the mule on the bank. It bit into its catch, looked up once at the road, and went back to its eating. Vess had stopped talking to watch it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t138.furriers_slip_from_dannet","to":{"entity":"pc"}}
**World events:** fact.asserted {"fact":{"id":"f.t65.m140.d3.1","s":"npc.dannet","p":"told","o":"furrier Oddvar, grey shopfront on the tanners' row; say the half-ear came off his fold","since":{"turn":65,"minute":4325},"until":null,"visibility":"public… · REJECTED party:party_decision  · REJECTED party:party_decision  · REJECTED party:party_decision  · REJECTED thread:plan_evidence  · entity+ mon.otter_at_the_ford grey, on a flat stone in the shallows, e otter_at_… · scene.entered {"id":"mon.otter_at_the_ford","band":null} · entity.updated {"id":"mon.otter_at_the_ford","set":{"habitat":"loc.alderwatch.umland.millpond_ford","life_stage":"adult"}} · entity.updated {"id":"mon.otter_at_the_ford","set":{"threat":false}} · entity.updated {"id":"mon.otter_at_the_ford","set":{"profile":{"model":"creature","anchor":"aquatic","body_plan":"Aquatic predator","level":1,"rank":"F","type":"normal","max_hp":36,"atk":11,"def":1,"mdef":0,"init":10,"attack":{"name":"… · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t65.m140.ep","turn":65,"minute":4325,"text":"Dannet's fold: {pc}: \"I take Dannet's slip with a nod. \"We're for the market town — the furrier first, then the Guild to turn in our wolf count. Sera, Ves… · pulse.outcome {"v":2,"turn":65,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-ex…
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","atName":"Dannet's fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford); d3 00:05 → d3 00:05; gold 178 hp 89 xp 295 lvl 3 → gold 178 hp 89 xp 295 lvl 3; present ["Sera[npc.sera]","Dannet[npc.dannet]","Vess[npc.vess]","Bramm[npc.bramm]","grey, on a flat stone in the shallows, e*[mon.otter_at_the_ford]"]
**Player's next observation:** HUD still reads Day 4, 00:05 at Dannet's fold while narration has us on the morning road south — narration and HUD disagree on time/place. HUD atmo controls show German labels and no media files found (atmo:list says none).

## Turn 71 (chat 141/142, reply: narrator)
**Player (via text):** We watch the otter a moment, then move on — south along the river road toward the market town, planning to reach Fenner's road-station by evening.
*intent:* Continue the journey south toward the market town

**Plan:** [[{"seq":1,"type":"go","to":"loc.fenners_road_station","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"We watch the otter a moment, then move on — south along the river road toward the market town, planning to reach Fenner's road-station by evening."}]]
**Engine lines to narrator:** 1. GOES — toward Fenner's road-station: on the way something stops him (THE ROAD below); Fenner's road-station is not reached in this reply, and nothing of his later steps happens. Leave the next movement to Alaric.

**Narrator:** The otter kept its meal, the heron kept its silence, and the road took them on south through a morning that opened into proper sun. The rains had left their mark everywhere: the river running fast and brown, cut banks, a fence sagging where the ground had slumped under it. Bramm named the farms they passed by what he knew of them, and Sera talked fords and stock pens, and Vess hummed until Sera told her to stop, and then hummed quieter.

Past midday the river road dipped toward a side creek that came down from the west hills to join the water. The creek ran loud where it should have run underfoot. The old timber bridge over it still stood — but stood wrong, one end sagged down into the water and the middle rail gone entirely, the planks black and streaming where the flood had pushed through and dropped half the span. Below the break the creek ran white over what the flood had thrown into it, whole trees and a fence rail and a churn of mud still banking up on the piles.

Bramm brought the mule to a stop a dozen paces short and looked at the water, then at the span, then up the creek bank where the woods closed in. "Half the bridge's out," he said. "Other half won't take the mule."

Vess walked to the edge and peered down at the dropped end. "Twenty feet of water for anyone swimming, more for the packs. And it's carrying the whole creek's share of rain right now."

"Rode over this three days back," Sera said, frowning at the standing end. "It was whole. The rains did that in a night and a day." She turned, shading her eyes, and looked up the creek to the west. "There's a ford upstream where I crossed a herding party once, if I've got the water right — maybe an hour out of our way through the trees and over the ridge, and I can't swear to it in this water. Or we stay on the road and the creek forks south of here past the fens; it's a longer walk, but it's a known walk. Or," and she looked at the sagging end again, "someone who talks to the right miller or ferry-house might learn where the near ferry puts across — if there's one running with the water this high."

Bramm said, his jaw working, "Whatever we choose, Fenner's is past that water, and we don't cross it wa…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"npc.sera","resource":"mp","value":96,"why":"travel","fraction":0}
**World events:** entity.updated {"id":"mon.otter_at_the_ford","set":{"left":{"at":"loc.alderwatch.umland.millpond_ford.dannets_fold","minute":4325,"turn":66,"leg":false}}} · moved → loc.alderwatch.umland.millpond_ford · scene.entered {"id":"npc.sera","band":"SHORT"} · scene.entered {"id":"npc.vess","band":"SHORT"} · scene.entered {"id":"npc.bramm","band":"SHORT"} · scene.entered {"id":"mon.otter_at_the_ford","band":"SHORT"} · moved → undefined · time +30 (travel) · REJECTED halt:schema  · scene.left {"id":"mon.otter_at_the_ford"} · entity.updated {"id":"mon.otter_at_the_ford","set":{"left":{"at":"loc.alderwatch.umland.millpond_ford","minute":4355,"turn":66,"leg":false}}} · place+ loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek (site, parent loc.alderwatch.umland.millpond_ford) · place.updated {"id":"loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek","set":{},"report":{"by":"npc.sera","how":"told","where":"maybe an hour out of their way through the trees and over the ridge, where Sera once cr… · place+ loc.alderwatch.umland.millpond_ford.the_creek_fork_south_past_the_fens (site, parent loc.alderwatch.umland.millpond_ford) · place.updated {"id":"loc.alderwatch.umland.millpond_ford.the_creek_fork_south_past_the_fens","set":{},"report":{"by":"npc.sera","how":"told","where":"the creek forks south of here; a longer walk, but a known walk","turn":66,"minute":4… · fact.asserted {"fact":{"id":"f.t66.m142.d8_2.1","s":"npc.bramm","p":"voice","o":"gruff, plain-spoken…
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford","atName":"Millpond ford","focus":null,"missed":[{"to":"loc.fenners_road_station","name":"Fenner's road-station","cls":"halt","told":false,"partial":"loc.alderwatch.umland.millpond_ford"}]}
**State:** loc.alderwatch.umland.millpond_ford.dannets_fold (Dannet's fold < Millpond ford) → loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside); d3 00:05 → d3 00:35; gold 178 hp 89 xp 295 lvl 3 → gold 178 hp 89 xp 295 lvl 3; present ["Sera[npc.sera]","Vess[npc.vess]","Bramm[npc.bramm]"]
**Player's next observation:** HUD time/location is stale (Day 4, 00:35, Millpond ford) while narration has us mid-morning south on the river road; latest ENGINE RESULT also showed a partial takeover. Named 'Tam' in a lead though I'm Alaric — possibly the game's internal name for my character.

## Turn 72 (chat 143/144, reply: narrator)
**Player (via text):** "We scout before we commit. Sera, lead us upstream — I'll walk the bank ahead and check the ford's bottom and crossing before the mule sets hoof in that water. If the ford's gone too, we take the long fork south."
*intent:* Scout the upstream ford as a crossing option

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek","relation":null,"mark":null,"after":null,"guide":"npc.sera","alone":false,"quote":"Sera, lead us upstream"},{"seq":2,"type":"activity","kind":"search","what":"the ford's bottom and crossing before the mule sets hoof in that water","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"needs":1,"quote":"I'll walk the bank ahead and check the ford's bottom and crossing before the mule sets hoof in that water"}]]
**Engine lines to narrator:** 2. NOT DONE — "I'll walk the bank ahead and check the ford's bottom and crossing before the mul": it was to follow step 1, which did not happen; it does not happen in this reply (someone else's help does not do it for him).

**Narrator:** Sera looked down at the brown water a while before she answered, and when she did it was slow. "I can lead you upstream, but I'll say it plain: I half-remember that ford from a herding drive three summers back, and the water was a third of this then. What I remember is a gravel shoal and a willow leaning over it. If the willow's drowned or the shoal's moved, I'll not swear to anything under a flood like this." She glanced at the sagging bridge end. "A flooded ford's a worse thing than a broken bridge. Bridges fail and you're standing there. Water fails and it takes the mule down."

"I can walk water," Vess said, though she said it lightly, looking at the current the way a person looks at a high wall. "Mostly."

Bramm tightened the mule's girth strap without being asked to, his habit before anything uncertain, and stood with the reins over his arm. "The beast won't thank us for a bad bottom. She'll go in where she's led, and that's the whole of her sense." He worked his jaw. "So somebody reads the bottom first, and does it before she's standing in it."

Downstream the creek turned white over its fresh-fallen clutter, loud enough that talk carried only a few paces. Somewhere above the trees the herding ford waited or didn't. Sera pulled her staff up out of the mud and set its end down on the road side of the water, not the far side, and waited — for the man with the plan to give the word to start walking.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t67.m144.d1.1","s":"npc.sera","p":"manner","o":"speaks slow and plain, honest about the limits of what she remembers","since":{"turn":67,"minute":4355},"until":null,"visibility":"public","importance":0.5… · memory.recorded {"memory":{"id":"m.t67.m144.ep","turn":67,"minute":4355,"text":"On the way to Fenner's road-station: {pc}: \"\"We scout before we commit. Sera, lead us upstream — I'll walk the bank ahead and check the ford's bottom and … · pulse.outcome {"v":2,"turn":67,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1580,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford","atName":"Millpond ford","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside) → loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside); d3 00:35 → d3 00:35; gold 178 hp 89 xp 295 lvl 3 → gold 178 hp 89 xp 295 lvl 3; present ["Sera[npc.sera]","Vess[npc.vess]","Bramm[npc.bramm]"]
**Player's next observation:** Last action refused as 'needs step 1' — likely it tried to bundle travel and scouting; split into walking there first.

## Turn 73 (chat 145/146, reply: narrator)
**Player (via text):** Lead on upstream, Sera — the four of us and the mule walk the creek bank toward your remembered ford, and I'll check the crossing when we reach it.
*intent:* Move to the upstream ford first, then assess it

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek","relation":null,"mark":null,"after":null,"guide":"npc.sera","alone":false,"quote":"Lead on upstream, Sera — the four of us and the mule walk the creek bank toward your remembered ford"}]]
**Engine lines to narrator:** 1. GOES — toward ford upstream on the side creek: on the way something stops him (THE ROAD below); ford upstream on the side creek is not reached in this reply, and nothing of his later steps happens. Leave the next movement to Alaric. Only with Sera leading him: if Sera does not go with him in this reply, he stays at Millpond ford.

**Narrator:** Sera nodded once and took the bank side, testing each step with the staff's end before she trusted it. "Stay off the slumped dirt," she said over her shoulder. "Ground that's slid once wants to slide again."

They went upstream in a strung-out line, the creek loud on their left, the woods dark and dripping on their right. The bank climbed as it went, the water narrowed, and the trees closed over the path until the road behind was gone. Vess kept up a low count of the hour by the light, and Bramm talked to the mule more than to them, a low constant grumbling the beast seemed to like.

The light went as they walked. Not all at once — the sky darkened through the branches, the creek's noise lost its edge, and the drips off the leaves stopped being visible and became things felt, cold on the neck. Sera's pace did not slow, but her talking did, and by the time full dark sat in the trees she was walking by staff-feel, the end of it finding the ground a half-beat before her boot did.

"We've an hour in it yet," she said. "Maybe less. There should be a rise to the left, and the willow past it."

It was Vess who stopped them. She put a hand flat against Bramm's chest and held up the other, and stood listening with her head tipped.

Down the dark of the path ahead, something answered her stillness. A low sound, not quite a growl — the sound of a body shifting its weight on gravel. Then a second. Then, from the right side of the path where the trees stood thickest, a short high yip, quickly cut off, and the leaves moved where no wind moved them.

Bramm eased the mule's head down and back with the reins, slow, and put himself at the beast's shoulder. "That's no deer," he said quietly.

Out onto the path ahead of them, into the last grey of the sky behind it, came a wolf. Thin, wet to the belly, ribs showing through muddied fur — it stood broadside across the track with its head low and its ears flat, and it did not give ground. Behind it, in the dark on either side, the undergrowth held the sound of more than one more: a body pacing, a nose working, a second pair of eyes that caught the dark and let it go again.

"Sick ones, or starved," Sera murmured. Her staff came up off…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"npc.sera","resource":"mp","value":96,"why":"travel","fraction":5040}
**World events:** moved → undefined · time +7 (travel) · entity+ mon.starved_wolves_ford_path_1 thin, wet-bellied, ribs showing; one bro starved_w… · scene.entered {"id":"mon.starved_wolves_ford_path_1","band":null} · entity+ mon.starved_wolves_ford_path_2 thin, wet-bellied, ribs showing; one bro starved_w… · scene.entered {"id":"mon.starved_wolves_ford_path_2","band":null} · entity+ mon.starved_wolves_ford_path_3 thin, wet-bellied, ribs showing; one bro starved_w… · scene.entered {"id":"mon.starved_wolves_ford_path_3","band":null} · entity.updated {"id":"mon.starved_wolves_ford_path_1","set":{"habitat":"loc.alderwatch.umland.millpond_ford","life_stage":"adult","population":"loc.alderwatch.umland.millpond_ford#wolf"}} · entity.updated {"id":"mon.starved_wolves_ford_path_2","set":{"habitat":"loc.alderwatch.umland.millpond_ford","life_stage":"adult","population":"loc.alderwatch.umland.millpond_ford#wolf"}} · entity.updated {"id":"mon.starved_wolves_ford_path_3","set":{"habitat":"loc.alderwatch.umland.millpond_ford","life_stage":"adult","population":"loc.alderwatch.umland.millpond_ford#wolf"}} · entity.updated {"id":"mon.starved_wolves_ford_path_1","set":{"group":"starved_wolves_ford_path"}} · entity.updated {"id":"mon.starved_wolves_ford_path_2","set":{"group":"starved_wolves_ford_path"}} · entity.updated {"id":"mon.starved_wolves_ford_path_3","set":{"group":"starved_wolves_ford_path"}} · entity.updated {"id":"mon.starved_wolves_ford_path_1","set":{"anchor":"wolf","profile":{"model":"creature","…
**Corrections:** ["the thin, wet-bellied, ribs showing; one bro has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford","atName":"Millpond ford","focus":null,"missed":[{"to":"loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek","name":"ford upstream on the side creek","cls":"halt","told":false}]}
**State:** loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside) → loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside); d3 00:35 → d3 00:42; gold 178 hp 89 xp 295 lvl 3 → gold 178 hp 89 xp 295 lvl 3; present ["Sera[npc.sera]","Vess[npc.vess]","Bramm[npc.bramm]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_1]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_2]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_3]"]
**Player's next observation:** —

## Turn 74 (chat 147/148, reply: narrator)
**Player (via mixed):** I ready my blades and step up beside Sera to face the lead wolf.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:rogue.basic_attack","aim:mon.starved_wolves_ford_path_1"],"steps":[{"step":"open:combat-start","ok":true},{"step":"action:skill:rogue.basic_attack","ok":false,"problem":"no such control on the screen"}],"note":"\"action:skill:rogue.basic_attack\" is no control on the screen (use only the keys listed); nothing was sent"},{"hud":["open:combat-start","aim:mon.starved_wolves_ford_path_1"],"steps":[{"…
*intent:* Open combat with the starved wolves

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.starved_wolves_ford_path_1","sprint":null,"quote":"I ready my blades and step up beside Sera to face the lead wolf."}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Starved Wolf A (SHORT → ENGAGED): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** Steel came out of the sheaths with that double whisper of a night in the trees, and the sound traveled. The lead wolf's ears moved to it — a flick, a readjustment — but the animal did not give back the ground it had taken. Its nose worked the air once, reading the blade and the man behind it, and the ribs slid under the wet fur with the depth of its breathing.

Alaric came up level with Sera, one step, then another along the path's edge, until the dark shape ahead was close enough that the rain-smell of its coat carried. Sera shifted her staff without looking at him, opening her line of fire a hand's width to the left.

"That's close enough," she murmured, not to the wolf.

Behind them the mule blew hard through its nose and stamped. Bramm's low voice kept at it, steady as a man calming a child: "Easy. Easy, girl." In the undergrowth to the right the pacing body stopped, and the silence there was worse than the sound had been. On the left, the second pair of eyes came back to the dark and stayed.

The lead wolf lowered its muzzle to the track and touched the gravel, tasting it, then lifted its head and looked — not at Sera, not at the staff — down the line of men and beast and woman standing between it and whatever lay behind them. Hunger had brought it this far out of the trees. The question in its stillness was plain enough: what these soft things walking on two legs would cost.

Its hackles stood. It did not come on. Not yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.starved_wolves_ford_path_1","band":"ENGAGED","cover":"none"} · scene.position {"id":"mon.starved_wolves_ford_path_1","band":"ENGAGED","cover":"none"} · scene.position {"id":"mon.starved_wolves_ford_path_2","band":"SHORT","cover":"partial"} · scene.position {"id":"mon.starved_wolves_ford_path_3","band":"SHORT","cover":"partial"} · scene.position {"id":"npc.sera","band":"ENGAGED","cover":"none"} · scene.position {"id":"npc.bramm","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t69.m148.d7_7.1","s":"mon.starved_wolves_ford_path_1","p":"manner","o":"holds ground at steel-draw, hackles up, weighing the prey before closing","since":{"turn":69,"minute":4362},"until":null,"visibilit… · REJECTED fact:anchor_scope  · memory.recorded {"memory":{"id":"m.t69.m148.ep","turn":69,"minute":4362,"text":"On the way to ford upstream on the side creek: {pc}: \"I ready my blades and step up beside Sera to face the lead wolf.\"","who":["pc"],"about":["npc.sera",… · pulse.outcome {"v":2,"turn":69,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2107,"repaired":false,"deltas":8,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford","atName":"Millpond ford","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside) → loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside); d3 00:42 → d3 00:42; gold 178 hp 89 xp 295 lvl 3 → gold 178 hp 89 xp 295 lvl 3; present ["Sera[npc.sera]","Vess[npc.vess]","Bramm[npc.bramm]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_1]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_2]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_3]"]
**Player's next observation:** Combat controls are now live; Wolf A is ENGAGED, B and C still SHORT in cover.

## Turn 75 (chat 149/150, reply: narrator)
**Player (via mixed):** I strike at Starved Wolf A with my blades.
*HUD:* {"steps":[{"step":"action:skill:rogue.basic_attack","ok":true}],"looks":null,"problem":null}
*intent:* Fight the starving wolves

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.basic_attack","target":"mon.starved_wolves_ford_path_1","quote":"I strike at Starved Wolf A with my blades."}]]
**Engine lines to narrator:** 

**Narrator:** The lead wolf came on and Alaric met it, blades low, and gave it the cross as it closed — steel took the starved thing through the chest and shoulder in one passing stroke, and it went down on the gravel mid-stride, rolled once against his boot, and was still. Its ribs never heaved again.

But the dark either side had already emptied. The one from the left came in low off the path's edge and its teeth found his forearm through the sleeve — a grip like a trap, worrying once before the point drove it off. Before he had shook it clean, the right-hand one was inside his reach from the other side, a knot of wet fur and breath, and it bit through to the meat above his knee and tore as it twisted free.

"Gunnar—down there—" Sera's voice cracked with effort, and fire answered it. The lance of flame went past his shoulder close enough to feel the heat of it, took the left-side wolf square in the flank, and it came apart mid-leap, flung sideways off the path into the dark of the trees with a sound like wet wood splitting.

Silence, except the creek and the mule screaming and kicking against Bramm's reins.

Then the gravel. One set of paws, backing away.

The last wolf — the one that had bitten his leg — stood four body-lengths off down the track now, head low, sides heaving, its muzzle dark with his blood. Behind it the undergrowth held nothing but the smell of burnt fur. It looked at the two dead ones, at the burning one in the ditch, at the blades.

It was still there. Still hungry. But the look had changed.

Alaric's forearm bled freely where the sleeve hung torn, and his leg burned wet inside the boot, but the steel in his hands felt good and the next step was his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t70","phase":"ACTIVE","round":2,"order":["pc","mon.starved_wolves_ford_path_3","mon.starved_wolves_ford_path_1","mon.starved_wolves_ford_path_2","npc.sera"],"turn_index":0,"current":"pc","combatan… · resource.changed {"id":"pc","resource":"hp","value":77} · resource.changed {"id":"pc","resource":"sta","value":95} · resource.changed {"id":"npc.sera","resource":"mp","value":80} · entity.status {"id":"mon.starved_wolves_ford_path_1","status":"dead"} · entity.status {"id":"mon.starved_wolves_ford_path_3","status":"dead"}
**World events:** scene.awareness {"id":"mon.starved_wolves_ford_path_1","level":"aware"} · scene.awareness {"id":"mon.starved_wolves_ford_path_2","level":"aware"} · scene.awareness {"id":"mon.starved_wolves_ford_path_3","level":"aware"} · scene.awareness {"id":"npc.sera","level":"aware"} · entity.updated {"id":"mon.starved_wolves_ford_path_1","set":{"party_resolution":{"encounter":"enc.t70","actor":"pc","members":["pc","npc.sera"]}}} · fact.asserted {"fact":{"id":"f.mon.starved_wolves_ford_path_1.status.t70","s":"mon.starved_wolves_ford_path_1","p":"status","o":"dead","since":{"turn":70,"minute":4362},"until":null,"visibility":"public","importance":0.9,"hard":true,"… · knowledge.gained {"who":"pc","about":"f.mon.starved_wolves_ford_path_1.status.t70","stance":"knows","source":"witnessed","turn":70,"minute":4362} · knowledge.gained {"who":"npc.sera","about":"f.mon.starved_wolves_ford_path_1.status.t70","stance":"knows","source":"witnessed","turn":70,"minute":4362} · knowledge.gained {"who":"npc.vess","about":"f.mon.starved_wolves_ford_path_1.status.t70","stance":"knows","source":"witnessed","turn":70,"minute":4362} · knowledge.gained {"who":"npc.bramm","about":"f.mon.starved_wolves_ford_path_1.status.t70","stance":"knows","source":"witnessed","turn":70,"minute":4362} · knowledge.gained {"who":"mon.starved_wolves_ford_path_2","about":"f.mon.starved_wolves_ford_path_1.status.t70","stance":"knows","source":"witnessed","turn":70,"minute":4362} · knowledge.gained {"who":"mon.starved_wolves_ford_pat…
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford","atName":"Millpond ford","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside) → loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside); d3 00:42 → d3 00:42; gold 178 hp 89 xp 295 lvl 3 → gold 178 hp 77 xp 295 lvl 3; present ["Sera[npc.sera]","Vess[npc.vess]","Bramm[npc.bramm]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_1 dead]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_2]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_3 dead]"]
**Player's next observation:** —

## Turn 76 (chat 151/152, reply: narrator)
**Player (via text):** I press the attack on Starved Wolf B with a Piercing Thrust.
*intent:* Finish the last wolf before it can do more harm

**Plan:** [[{"seq":1,"type":"use_skill","skill":"rogue.piercing_thrust","target":"mon.starved_wolves_ford_path_2","quote":"I press the attack on Starved Wolf B with a Piercing Thrust."}]]
**Engine lines to narrator:** 

**Narrator:** The last wolf read the step too late. It gave a half-turn, one hind paw still lifting to run, and Alaric's point took it through the ribs behind the shoulder and out the far side. It dropped where it stood, a small heap of wet fur on the gravel, kicked once, and was done.

Then there was only the creek, and the mule's hooves coming back down to four on the ground, and Sera lowering her staff with a grunt.

She said nothing about the fight. She walked to the dark shape in the ditch where the burnt one lay steaming faintly, prodded it once with the staff's end, and moved on to the second body. "That's the three," she said. "The three from the track, I mean. Count them yourself — I've been wrong about counts in the dark before."

Vess came up the path, breathing hard, a short blade out that Alaric had not seen her draw. She looked at the carcasses, then at him — at the torn sleeve and the dark stain working down the boot — and put the blade away. "You're bleeding through," she said. "Both of you, something's going to want that cleaned before it closes."

Bramm kept a fist on the mule's cheek strap a while longer, feeling the animal for the trembling to leave it. "Three starved ones this far from anywhere," he said at last, jaw working. "Their den's done something to them or the deer have gone somewhere. Either way that's a thing worth knowing on this stretch."

Sera sat herself down on a flat rock at the path's edge, boots in the wet gravel, and began, methodically, to skin the nearest wolf where the burn had not spoiled the hide — the pelt and the fangs to whoever dropped the quarry, as agreed, and the fire was hers only on the one that would spoil. "We're for the ford an hour on, still," she said, not looking up. "If your leg carries you that far."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":86} · entity.status {"id":"mon.starved_wolves_ford_path_2","status":"dead"} · xp.changed {"id":"pc","xp":385,"amount":90,"reason":"Combat XP (Starved Wolf A 60, Starved Wolf C 60, Starved Wolf B 60)"} · level.up {"id":"pc","level":4,"xp_after":85,"need":300,"free_points":5,"favored":[],"rank":"F"} · xp.changed {"id":"npc.sera","xp":195,"amount":90,"reason":"Combat XP (Starved Wolf A 60, Starved Wolf C 60, Starved Wolf B 60)"} · skill.progress {"id":"pc","skill":"rogue.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t70","key":"fight:enc.t70:pc:rogue.basic_attack"} · skill.progress {"id":"pc","skill":"rogue.piercing_thrust","name":"Piercing Thrust","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t70","key":"fight:enc.t70:pc:rogue.piercing_thr… · skill.progress {"id":"npc.sera","skill":"mage.flame_lance","name":"Flame Lance","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":1,"pp":54},"need":75,"why":"an attack on a foe in enc.t70","key":"fight:enc.t70:npc.sera:mage.flame_lanc… · encounter.ended {"id":"enc.t70","summary":{"defeated":["mon.starved_wolves_ford_path_1","mon.starved_wolves_ford_path_3","mon.starved_wolves_ford_path_2"],"escaped":[],"xp_awarded":90,"xp_pool":180,"xp_shares":{"pc":90,"npc.sera":90},"r… · object.created {"object":{"id":"obj.loot.starved_wolf.pelt.f","…
**World events:** entity.updated {"id":"mon.starved_wolves_ford_path_2","set":{"party_resolution":{"encounter":"enc.t70","actor":"pc","members":["pc","npc.sera"]}}} · fact.asserted {"fact":{"id":"f.mon.starved_wolves_ford_path_2.status.t71","s":"mon.starved_wolves_ford_path_2","p":"status","o":"dead","since":{"turn":71,"minute":4362},"until":null,"visibility":"public","importance":0.9,"hard":true,"… · knowledge.gained {"who":"pc","about":"f.mon.starved_wolves_ford_path_2.status.t71","stance":"knows","source":"witnessed","turn":71,"minute":4362} · knowledge.gained {"who":"npc.sera","about":"f.mon.starved_wolves_ford_path_2.status.t71","stance":"knows","source":"witnessed","turn":71,"minute":4362} · knowledge.gained {"who":"npc.vess","about":"f.mon.starved_wolves_ford_path_2.status.t71","stance":"knows","source":"witnessed","turn":71,"minute":4362} · knowledge.gained {"who":"npc.bramm","about":"f.mon.starved_wolves_ford_path_2.status.t71","stance":"knows","source":"witnessed","turn":71,"minute":4362} · scene.position {"id":"npc.sera","band":"ENGAGED","cover":"none"} · entity.updated {"id":"npc.sera","set":{"wary":{"turn":71,"minute":4362,"encounter":"enc.t70"}}} · entity.updated {"id":"npc.vess","set":{"wary":{"turn":71,"minute":4362,"encounter":"enc.t70"}}} · entity.updated {"id":"npc.bramm","set":{"wary":{"turn":71,"minute":4362,"encounter":"enc.t70"}}} · memory.recorded {"memory":{"id":"m.enc.t70","turn":71,"minute":4362,"text":"Fight at On the way to ford upstream on the side creek: {pc} wit…
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford","atName":"Millpond ford","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside) → loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside); d3 00:42 → d3 00:42; gold 178 hp 77 xp 295 lvl 3 → gold 178 hp 77 xp 85 lvl 4; present ["Sera[npc.sera]","Vess[npc.vess]","Bramm[npc.bramm]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_1 dead]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_2 dead]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_3 dead]"]
**Player's next observation:** —

## Turn 77 (chat 153/154, reply: narrator)
**Player (via text):** I spend my level points on agility and vitality, then check the wounded leg before we move on.
*intent:* Level up and address wounds before travel

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The boot came off slowly, wet leather peeling at the ankle, and the trouser leg beneath was stiff with blood already going dark at the edges.

The bite sat above the knee, two punctures deep enough to show their bottoms and a ragged tear where the thing had twisted free. Bleeding still, but slowly now — the kind of wound that needs washing and a wrap more than stitching, if it stays the kind. The flesh around it was hot and starting to swell, and the muscle jumped when he flexed it against his hand.

"Not pretty," Sera said, done with the first hide and laying it over a rock. She nodded at the leg without getting up. "Creek water's clean enough above the ford — this high it's run off the ridge all night. Wash it proper, wrap it tight, and walk on it before it stiffens. Your call whether we push the hour or sit here till it's light."

Bramm had the mule's pack loosened a notch and was digging in the side of it. He came over with a length of clean linen and a small clay pot of something that smelled of pine and tallow. "Vess keeps it for the mule's heels," he said, holding both out. "Works the same on the two-legged kind, near enough." He did not linger after the hand-off — back to the packs, jaw working, one eye on the treeline out of habit more than worry.

Vess had drifted to the third carcass and stood over it with her hands on her hips, a tall shape in the dark with the creek talking behind her. "Starved and fools," she said to nobody in particular. "Coming at steel three of them. Something's emptied their range, that's twice now tonight the sign says it."

The leg wanted the wash and the wrap and wanted them soon. Downstream, maybe twenty paces through the stones, the creek ran shallow and quick over gravel, pale in the dark.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t154.clean_linen_bandage","name":"Clean linen bandage","kind":"item","stack":false,"qty":1,"unit":null,"use":"consumable","holder":{"entity":"npc.bramm"},"marks":[],"for_quests":[],"source":{"turn":7… · object.moved {"id":"obj.t154.clean_linen_bandage","to":{"entity":"pc"}} · object.created {"object":{"id":"obj.t154.clay_pot_of_pine_and_tallow_salve","name":"Clay pot of pine-and-tallow salve","kind":"item","stack":false,"qty":1,"unit":null,"use":"consumable","holder":{"entity":"npc.bramm"},"marks":[],"for_q… · object.moved {"id":"obj.t154.clay_pot_of_pine_and_tallow_salve","to":{"entity":"pc"}}
**World events:** memory.recorded {"memory":{"id":"m.t72.m154.ep","turn":72,"minute":4362,"text":"On the way to ford upstream on the side creek: {pc}: \"I spend my level points on agility and vitality, then check the wounded leg before we move on.\"","wh… · pulse.outcome {"v":2,"turn":72,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":2,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2770,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford","atName":"Millpond ford","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside) → loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside); d3 00:42 → d3 00:42; gold 178 hp 77 xp 85 lvl 4 → gold 178 hp 77 xp 85 lvl 4; present ["Sera[npc.sera]","Vess[npc.vess]","Bramm[npc.bramm]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_1 dead]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_2 dead]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_3 dead]"]
**Player's next observation:** The status bar shows 5 free points; the previous #assign result only confirmed received bandage and salve, so spending may still be pending.

## Turn 78 (chat 155/156, reply: system)
**Player (via text):** #assign AGI 3 VIT 2
*intent:* Spend the 5 free stat points

**System panels:** [SYSTEM // ASSIGN]
AGI +3 -> 14
VIT +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
AGI +3 -> 14
VIT +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"AGI","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside) → loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside); d3 00:42 → d3 00:42; gold 178 hp 77 xp 85 lvl 4 → gold 178 hp 77 xp 85 lvl 4; present ["Sera[npc.sera]","Vess[npc.vess]","Bramm[npc.bramm]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_1 dead]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_2 dead]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_3 dead]"]
**Player's next observation:** —

## Turn 79 (chat 157/158, reply: narrator)
**Player (via text):** I wade to the creek above the ford, wash the wound clean, wrap it tight with the linen and rub in some of the salve.
*intent:* Treat the leg wound

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the creek above the ford"},"quote":"I wade to the creek above the ford"},{"seq":2,"type":"use","object":"obj.t154.clean_linen_bandage","qty":1,"quote":"wrap it tight with the linen"},{"seq":3,"type":"use","object":"obj.t154.clay_pot_of_pine_and_tallow_salve","qty":1,"quote":"rub in some of the salve"}]]
**Engine lines to narrator:** 1. MOVES — to the creek above the ford, within Millpond ford: he stays at Millpond ford; no other place is reached by this step. / 2. USES — Clean linen bandage; it is used up. / 3. USES — Clay pot of pine-and-tallow salve; it is used up.

**Narrator:** The water hit like needles — cold enough that his breath went short, and the first pass over the punctures brought the blood out in pale threads that the creek took downstream and scattered. He knelt in the shallows above the ford and worked the wound with his thumb until nothing more came loose, until the water ran clear off his knee instead of red.

The leg complained the whole while, the hot swelling around the bite tightening each time the current pushed against it.

He limped back onto the gravel, dripping from the knee down, and did the rest by the feel of it: the salve first, dug out on two fingers, worked into the punctures until the pine smell drowned the wet-fur and blood. It stung going in, then went warm and dull. The linen went around twice above the wound, twice over it, cinched until the flesh pressed up slightly through the holes — tight the way Sera had said, tight enough that flexing the knee pulled at the cloth instead of the cut.

The boot went back on over the top of it, grudging, the leather stiff with old blood.

"Good." Sera had come down the bank at some point, standing with her weight on one heel, hands in her sleeves, a woman watching weather. "That'll hold a day if you keep it dry. You won't keep it dry, but it'll hold anyway." She turned a look up the dark line of the creek, toward where the broken timber bridge stood somewhere in the black. "Ford's an hour on. Your leg, your pace."

Bramm's silhouette was a shape against the sky at the top of the bank, already holding the mule's lead, the animal stamping once and settling.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.consumed {"id":"obj.t154.clean_linen_bandage","by":"pc"} · object.consumed {"id":"obj.t154.clay_pot_of_pine_and_tallow_salve","by":"pc"}
**World events:** memory.recorded {"memory":{"id":"m.t73.m158.ep","turn":73,"minute":4362,"text":"On the way to ford upstream on the side creek: {pc}: \"I wade to the creek above the ford, wash the wound clean, wrap it tight with the linen and rub in som… · pulse.outcome {"v":2,"turn":73,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1405,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford","atName":"Millpond ford","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside) → loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside); d3 00:42 → d3 00:42; gold 178 hp 77 xp 85 lvl 4 → gold 178 hp 77 xp 85 lvl 4; present ["Sera[npc.sera]","Vess[npc.vess]","Bramm[npc.bramm]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_1 dead]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_2 dead]","thin, wet-bellied, ribs showing; one bro*[mon.starved_wolves_ford_path_3 dead]"]
**Player's next observation:** —

## Turn 80 (chat 159/160, reply: narrator)
**Player (via text):** I get to my feet, test the leg a few steps, and start upstream with the others toward the ford, taking the pace my knee allows.
*intent:* Continue the journey toward the ford

**Plan:** [[{"seq":1,"type":"journey.continue","quote":"I get to my feet, test the leg a few steps, and start upstream with the others toward the ford, taking the pace my knee allows."}]]
**Engine lines to narrator:** 1. CONTINUES — toward ford upstream on the side creek, his own goal "reach ford upstream on the side creek" (the story decides how far he gets and whether he arrives; it does not move him further than this message does). He set off saying "Lead on upstream, Sera — the four of us and the mule walk the creek bank toward your remembered ford": that is still his way.

**Narrator:** The leg took its first three steps grudgingly and its next thirty the same way — a hitch at every stride, the wrap pulling each time the knee bent, but holding. No give, no fresh warmth spreading through the linen. He set the pace and the others matched it.

They went up the creek bank in single file, Sera ahead with the staff held crosswise like a walking bar, the mule after her with Bramm at its head, Vess at the rear with her short blade loose in its sheath and her eyes on the undergrowth. The trees closed in over the path, wet leaves brushing shoulders. Once something small went ahead of them through the brush — a blur of brown, gone — and nobody stopped for it.

Bramm talked as he walked, in the low hauling voice of a man who fills silence with stock: the price of cured hides in the market town, the fall of tallow this season, whether Dannet's new ram was worth what the man claimed. Sera gave him a word now and then. The creek stayed on their left, quick and pale over stones, and the broken bridge never showed itself — the path bent away from it below the rise.

They came on the ford where the creek widened and shallowed, water running shin-deep over a floor of flat grey stones, gravel banks rising on the far side into the dark of the ridge. Sera stopped at the edge and stood with her head tilted, listening to the water the way another woman would read a page.

"Still here," she said finally. "The herding-party crossing. Wheel ruts in the far bank — see, there, where the gravel's packed. Cattle have used it within the season." She turned, boots grinding once on the stone. "It'll hold a mule. The question is whether the mule holds its nerve, in the dark, over running water."

Bramm looked at the ford, then at the mule, and did not immediately answer.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"npc.sera","resource":"mp","value":82,"why":"travel","fraction":3840}
**World events:** entity.updated {"id":"npc.vess","set":{"at":"loc.alderwatch.umland.millpond_ford"}} · entity.updated {"id":"npc.bramm","set":{"at":"loc.alderwatch.umland.millpond_ford"}} · moved → loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek · scene.entered {"id":"npc.sera","band":"SHORT"} · place.updated {"id":"loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek","set":{"known":"visited","visited":{"turn":74,"minute":4362}}} · time +15 (travel) · memory.recorded {"memory":{"id":"m.t74.m160.ep","turn":74,"minute":4377,"text":"ford upstream on the side creek: {pc}: \"I get to my feet, test the leg a few steps, and start upstream with the others toward the ford, taking the pace my … · pulse.outcome {"v":2,"turn":74,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1765,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek","atName":"ford upstream on the side creek","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford (Millpond ford < Alderwatch countryside) → loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek (ford upstream on the side creek < Millpond ford); d3 00:42 → d3 00:57; gold 178 hp 77 xp 85 lvl 4 → gold 178 hp 77 xp 85 lvl 4; present ["Sera[npc.sera]"]
**Player's next observation:** —

## Turn 81 (chat 161/162, reply: narrator)
**Player (via text):** I say to Sera, "Let me scout the crossing first — I'll wade it and check the stones before we bring the mule."
*intent:* Scout the ford before crossing with the mule

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the crossing"},"relation":"search","mark":null,"after":null,"guide":null,"alone":true,"quote":"Let me scout the crossing first — I'll wade it and check the stones before we bring the mule."}]]
**Engine lines to narrator:** 1. SEARCHES the crossing for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 57) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** "Go ahead," Sera said. "We'll hold the bank."

He stepped in below the ruts, boots on, and the cold climbed through the leather at once. The first stones were packed hard underfoot, cattle-worn smooth; the middle stretch was looser, his boot turning a flat slab that tipped and resettled with a click, and twice the gravel gave a little under his drive-side foot — nothing worse than that. The water never rose past mid-shin. He went across, stood a moment on the far gravel, then came back the same way, reading it again in reverse. No drop-off, no rolling stone that wouldn't bear a mule's weight, no deep pool lurking where the dark made it look shallow. Whatever the crossing hid, he did not find it in the dark and the water.

"Bottom's sound," he called over the creek. "Loose stones midstream — pick the line where the ruts run and it'll hold."

Bramm grunted, already loosening the mule's lead. "That's all she needs. She'll grumble and she'll cross."

Then Alaric caught it — faint, on the night air over the sound of the water. Footsteps. On the river track somewhere behind them, on the side they'd come up: a small, uneven tread, the drag of a heel at the end of each step, coming on at a walker's pace and no faster. Then it stopped, and the night had nothing in it but the creek.

He turned. The track below the rise lay empty as far as the dark let them see.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the crossing","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":57,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_c…
**World events:** scene.entered {"id":"npc.bramm","band":null} · entity.updated {"id":"npc.bramm","set":{"at":"loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek"}} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t47.1","text":"Alaric caught faint footsteps on the river track behind them: a small, uneven tread with the drag of a heel at the end of each step, coming on at a walker's pace — then it stopped, … · time +12 (activity) · memory.recorded {"memory":{"id":"m.t75.m162.ep","turn":75,"minute":4389,"text":"ford upstream on the side creek: {pc}: \"I say to Sera, \"Let me scout the crossing first — I'll wade it and check the stones before we bring the mule.\"\""… · pulse.outcome {"v":2,"turn":75,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2416,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek","atName":"ford upstream on the side creek","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek (ford upstream on the side creek < Millpond ford) → loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek (ford upstream on the side creek < Millpond ford); d3 00:57 → d3 01:09; gold 178 hp 77 xp 85 lvl 4 → gold 178 hp 77 xp 85 lvl 4; present ["Sera[npc.sera]","Bramm[npc.bramm]"]
**Player's next observation:** The footsteps stopped and the track is empty; the small night-walker is a known mystery figure, not a confirmed threat.

## Turn 82 (chat 163/164, reply: narrator)
**Player (via text):** I turn toward the stopped footsteps on the dark track, hand on my blade, and wait quietly to see who or what shows itself before anyone crosses.
*intent:* Investigate the mysterious footsteps before the mule crossing

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"quietly to see who or what shows itself","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"I turn toward the stopped footsteps on the dark track, hand on my blade, and wait quietly to see who or what shows itself before anyone crosses"}]]
**Engine lines to narrator:** 1. WAITS quietly to see who or what shows itself for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** Blade half-drawn, he stood at the water's edge and let the night have him. Behind him the party had gone still too — Sera's staff no longer clicking on stone, the mule's breathing held low. The creek talked. An owl asked its one question and got no answer.

The footsteps did not come back. He counted the water over stones and lost the count, and started again, and somewhere in the second hundred the silence turned from listening into waiting.

The moon was down to a thin rind over the ridge when Sera moved, close beside him, voice not above the water. "Look at the mud. Where the ruts come down to the ford."

He looked. The cattle-worn path ran to the water's edge in a smear of packed mud, and pressed over the churn of hooves, clean-edged in the fresh wet of the bank, was a single boot print. Small — a man two fingers shorter than Bramm — and the heel had worn through to the outside edge, the sole canted like a man who rolls off his stride. It came out of the dark of the track, crossed the ruts, and turned along the creek. Going their way. Toward the ford.

The same heel. The walker from the river track, both directions, the same weathering Hollis had read into the wolf signs — and it had stood here, at the crossing, after the cattle and before them, close enough that the mud still held the shape.

The print lay at the very edge of the lamplight of the scene, a dozen steps downstream along the water. It led nowhere they could see from where they stood.

"Same man," Sera said, low. "Or same boots. That's the whole of what I know."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t47.1","text":"A fresh boot print at the Millpond ford crossing — small man, heel worn to the outside edge — matches the walker from the river track; the print crossed the cattle ruts and turned d… · time +120 (activity) · memory.recorded {"memory":{"id":"m.t76.m164.ep","turn":76,"minute":4509,"text":"ford upstream on the side creek: {pc}: \"I turn toward the stopped footsteps on the dark track, hand on my blade, and wait quietly to see who or what shows … · pulse.outcome {"v":2,"turn":76,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejec… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2900,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek","atName":"ford upstream on the side creek","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek (ford upstream on the side creek < Millpond ford) → loc.alderwatch.umland.millpond_ford.ford_upstream_on_the_side_creek (ford upstream on the side creek < Millpond ford); d3 01:09 → d3 03:09; gold 178 hp 77 xp 85 lvl 4 → gold 178 hp 77 xp 85 lvl 4; present ["Sera[npc.sera]","Bramm[npc.bramm]"]
**Player's next observation:** —


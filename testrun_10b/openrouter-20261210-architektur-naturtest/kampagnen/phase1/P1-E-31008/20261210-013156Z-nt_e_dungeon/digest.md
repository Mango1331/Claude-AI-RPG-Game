# Digest 20261210-013156Z-nt_e_dungeon (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose the Warrior base class.
*intent:* Select Warrior in character creation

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
**Player:** I pick Heavy Slash and Guard as my two starter skills.
*intent:* Complete character creation with two legal starter skills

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
**Player:** I walk into Ashbridge and head for the Guild hall, looking for a novice-suitable dungeon contract.
*intent:* Find a novice dungeon via the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I walk into Ashbridge and head for the Guild hall"},{"seq":2,"type":"board.read","rank":null,"quote":"looking for a novice-suitable dungeon contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — …

**Narrator:** The road into Ashbridge carried the smell of the tanneries — sour lime and smoke and something rich underneath, like fat rendered too long. Cart wheels ground over paving stones; a hammer rang somewhere behind the walls. At the bridge proper, a woman with a pannier of hides touched the blackened old beam set into the parapet without breaking stride, and a boy behind her did the same, his hand snatching quick like a habit learned before memory.

The Guild hall stood a street back from the market square, a broad stone building with a slanted door wide enough for two men in armor side by side. Inside it was cooler and smelled of wax and old ink. The morning crowd had already been through: the bench by the wall held two adventurers in mail restringing a crossbow, and a clerk was stacking ledger books behind the counter while a chalk line of figures got corrected with a squeak of her stub.

The notice board ran the length of the wall beside the front desk. Papers of every age hung there, some soft with handling, some crisp enough to have gone up that morning. The clerk behind the counter glanced up when the door opened, took Alaric in — the starter armor, the new sword, the look of a man who had not yet signed anything — and went back to her figures. The chalk squeak stopped, though.

Among the older notices, five papers stood out, posted in the last day or so. A boar culling job out at Tarn Field from a crew breaking new ground, seventy gold. Goblin culling along the old quarry track, three of them, ninety-five. A wolf at a farm's hen runs, the smallest, thirty. A fetch job — some boundary ledger-stone lost on the public verge — thirty-five.

And one printed slip, Guild-issue, squared and pinned dead level: **Clear Mossback Warrens — Level 1**, the Adventurers' Guild of Ashbridge's own seal on it, one hundred and forty gold. Under the seal a warning in plain block letters: groups and stronger foes; a matching rank does not guarantee a safe solo expedition.

The crossbow man by the wall had followed Alaric's eyes to the board. "Warrens," he said, to no one in particular, "you take the first level, you get goblins with spears. Maybe all at once, if the paper's feeling…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.cull_the_boar_turning_the_tarn_field","title":"Cull the Boar Turning the Tarn Field","kind":"guild_contract","client":"Millward Roughers' crew, breaking new ground off the quarry track","giver":null… · quest.created {"quest":{"id":"quest.cull_the_goblins_prowling_the_old_quarry_track","title":"Cull the Goblins Prowling the Old Quarry Track","kind":"guild_contract","client":"Warden of the Ashbridge roads charter","giver":null,"rank":… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens — Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard… · quest.created {"quest":{"id":"quest.cull_one_wolf_at_the_hen_runs_and_hedge_line_of_hollowmere_farm_a_short_walk_south_of_ashbridge","title":"Cull one wolf at the hen runs and hedge line of Hollowmere farm, a short walk so","kind":"gu… · quest.created {"quest":{"id":"quest.fetch_the_ledger_stone_from_the_verge","title":"Fetch the Ledger-Stone from the Verge","kind":"guild_contract","client":"Clerk Ashen of the Guild of Ashbridge","giver":null,"rank":"Novice","level":1… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_the_boar_turning_the_tarn_field","quest.cull_the_goblins_prowling_the_old_quarry_track","quest.clear_mossback_warrens_level_1","quest.cull_one_wolf_at_the…
**World events:** moved → loc.ashbridge.guild_hall · time +15 (travel) · place+ realm.duskreach.tarn_field_at_the_edge_of_the_ashbridge_countryside (wilderness, parent realm.duskreach) · place.updated {"id":"realm.duskreach.tarn_field_at_the_edge_of_the_ashbridge_countryside","set":{"populations":[{"anchor":"boar","species":"boar","levels":[1,3]}]}} · place+ realm.duskreach.the_old_quarry_track_east_of_ashbridge_where_cart_ruts_pass_the_fern_brakes (wilderness, parent realm.duskreach) · place.updated {"id":"realm.duskreach.the_old_quarry_track_east_of_ashbridge_where_cart_ruts_pass_the_fern_brakes","set":{"populations":[{"anchor":"goblin","species":"goblin","levels":[1,3]}]}} · place+ loc.ashbridge.umland.the_hen_runs_and_hedge_line_of_hollowmere_farm_a_short_walk_south_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_hen_runs_and_hedge_line_of_hollowmere_farm_a_short_walk_south_of_ashbridge","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,1]}]}} · place.updated {"id":"realm.duskreach.tarn_field_at_the_edge_of_the_ashbridge_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Boar Turning the Tarn Field","turn":3,"minu… · place.updated {"id":"realm.duskreach.the_old_quarry_track_east_of_ashbridge_where_cart_ruts_pass_the_fern_brakes","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Goblins Prowling th… · place…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.pashbridge_clerk home loc.ashbridge.guild_hall]","adventurer[npc.pcrossbow_man]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** I take the Clear Mossback Warrens — Level 1 slip from the board and bring it to the clerk. "I'd like to accept this one. Can you mark it active for me?"
*intent:* Accept the dungeon contract at the Guild

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.clear_mossback_warrens_level_1","quote":"I'd like to accept this one. Can you mark it active for me?"}]]
**Engine lines to narrator:** 1. CANNOT ACCEPT — "Clear Mossback Warrens — Level 1": he is not a Guild member.

**Narrator:** She took the slip from him, read it, and looked him over again — sword, armor, and the absence of any Guild mark on his collar.

"Can't mark it active," she said. "Not for you. You're not on the rolls." She held the slip up between two fingers. "Board's open to anyone with eyes. Contracts are for members. Rule's the same at every branch from here to Blackgate."

She set the slip down on the counter, squared it against the wood with the printed seal facing him. "Registration's twenty gold, one time. I take your coin, you sign the roll, the measuring stone does its business, and you walk out with a rank and a right to take work." A shrug. "Or you keep your twenty and keep reading the board for the pleasure of it. Both are fine with me."

Behind him, the crossbow man laughed once, short, without looking up from his string. "Everybody trips on that step," he said to his partner. "Board first, desk second. Every time."

The clerk was already reaching for a fresh ledger and turning it to an empty line, pen lifted. "So. Do you want to register, or what?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:guild_canon  · REJECTED offer:guild_canon_price  · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"I take the Clear Mossback Warrens — Level 1 slip from the board and bring it to the clerk. \"I'd like to accept this … · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1333,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.pashbridge_clerk home loc.ashbridge.guild_hall]","adventurer[npc.pcrossbow_man]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** "Yes, I'll register." I hand the clerk twenty gold and sign the roll.
*intent:* Register with the Guild

**Plan:** [[{"seq":1,"type":"guild.register","quote":"\"Yes, I'll register.\""},{"seq":2,"type":"pay","to":"npc.pashbridge_clerk","amount_gold":20,"for":"Guild registration","money":{"quote":"twenty gold"},"recipient_quote":"the clerk","quote":"I hand the clerk twenty gold"}]]
**Engine lines to narrator:** 1. REGISTERS — he asks to be registered and pays the fee at once (below). / 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The clerk caught the coins on the flat of her hand, counted them against the counter's edge with her thumb, and slid them into a drawer that shut with a heavy click. "Line's there. Sign under the last one."

The roll was a fat ledger gone shiny at the corners. Alaric signed, the ink crawled into the paper, and she blotted it without ceremony. "Stone's through the side door. Don't touch it yet."

The measuring stone was a squat pillar of grey crystal in a plastered alcove, worn smooth where ten thousand hands had rested. When Alaric laid his palm on it the cold of it climbed up into his wrist, and a pale light moved once through the crystal from base to top, slow, like a swallow.

"F," the clerk said, reading something in the glow that he couldn't. She wrote it in a smaller ledger. "That's your strength, not your rank — don't mix them up in company. Guild rank's the other thing. Novice. Notched plate comes when you earn it."

She handed him the plate itself: dark steel, palm-sized, the crossed sword and staff behind a plain round shield stamped in bronze. His name on the back, the Ashbridge hall, a registry number.

"Warrens contract. Give it here." She took the slip, wrote across it in a quick hand, stamped it, and pinned it back under his name in her book. "Marked active. Clear it, bring me proof, get paid at this desk or any other. Good?"

She was already reaching for her chalk again.

The crossbow man had stopped stringing to watch the whole thing, arms folded, and now he tipped his head toward the door. "Half a day east, off the old quarry track," he said. "If you're going today, go before the light gets long. Goblins don't keep evening hours, but you'll wish they did."

By the door, a farmwoman in a mud-hemmed skirt was holding out a market basket to a youngGuild clerk's boy and arguing about something — a lost dog, by the sound of it, "...third time this week, and it went toward the mill again—" — while the boy tried to explain that the Guild didn't hunt dogs.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":5,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.pashbridge_clerk","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · knowledge.gained {"who":"npc.pcrossbow_man","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · knowledge.gained {"who":"npc.pashbridge_clerk","about":"f.pc.name","stance":"knows","source":"told:pc","turn":5,"minute":555} · entity+ npc.pfarmwoman_ashbridge farmer farmwoman in a mud-hemmed skirt arguing  · scene.entered {"id":"npc.pfarmwoman_ashbridge","band":null} · fact.asserted {"fact":{"id":"f.npc_pfarmwoman_ashbridge.occupation.bb33083b.t5","s":"npc.pfarmwoman_ashbridge","p":"occupation","o":"farmer","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":fa… · thread.set {"thread":{"id":"thread.t5.1","text":"A lost dog, gone for the third time this week, headed toward the mill again; the Guild doesn't hunt dogs","kind":"rumor","status":"open","since":{"turn":5,"minute":555},"updated":{"t… · time +5 (narration) · knowledge.gained {"who":"npc.pfarmwoman_ashbridge","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":5,"minute":560} · memory.recorded {"memory":{"id":"m.t5.seen.npc.pfarmwoman_ashbridge","turn…
**Corrections:** ["\"Clear Mossback Warrens — Level 1\" is still LISTED on the Guild board: Alaric has not accepted it and nothing is logged for him (the engine's state; the story does not change it)."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:20; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.pashbridge_clerk home loc.ashbridge.guild_hall]","adventurer[npc.pcrossbow_man]","farmer[npc.pfarmwoman_ashbridge]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I head east on the old quarry track toward the Mossback Warrens, a half day away.
*intent:* Travel to the novice dungeon

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the old quarry track toward the Mossback Warrens"},"quote":"I head east on the old quarry track toward the Mossback Warrens"}]]
**Engine lines to narrator:** 1. GOES — to Mossback Warrens: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The old quarry track went east from the east gate under a stand of larch, wheel-ruts sunk deep and grown with grass in the middle. Close to Ashbridge it was cart traffic and a swineherd with a stick, and then the farms thinned and the road settled into the long lonely habit of a road that once served a quarry no one worked anymore.

Past noon the ruts climbed into low wooded hills, and the smell changed — wet stone and moss, the cool breathing of shade. Somewhere ahead a woodpecker worked, steady as a smith.

He came on the quarry itself first: a flooded pit turned green, reeds at the lip, a collapsed shed with a roof of moss. Beyond it the hill the clerk's records had described rose out of the trees, and even before he could see the mouth he could see the hill was wrong. Moss on it grew in a dark piled way, thick as thatch, spilling down the slope in sheets.

The entrance faced west across a level shelf of beaten earth. A crude palisade stood in front of it — sharpened logs driven crooked into the slope, more hedge than wall, with a gap in the middle where the ground had been worn smooth by small feet passing and passing again. Two lean-tos leaned against the palisade's inner side, out of view of the track, smoke-black at their mouths. A felt-hide rag hung from a stick by the gap, turning in the wind.

From where he stood on the track, thirty paces out from the palisade, the gap in the logs was dark and led down. Nothing showed at it. The wind pushed the moss around on the hillside, and the woodpecker had gone quiet somewhere behind him.

No light, no voice, no spear point yet — just the beaten earth, the worn gap, and the afternoon getting fat.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.mossback_warrens","to":620}
**World events:** dungeon.established {"dungeon":{"id":"loc.mossback_warrens","name":"Mossback Warrens","since":{"turn":6,"minute":560},"seed":"31008|loc.mossback_warrens","gate":{"names":["warren mouth","palisade gate","palisade","mossy hill"],"text":"the p… · entity.updated {"id":"npc.pashbridge_clerk","set":{"at":"loc.ashbridge.guild_hall"}} · entity.updated {"id":"npc.pcrossbow_man","set":{"at":"loc.ashbridge.guild_hall"}} · entity.updated {"id":"npc.pfarmwoman_ashbridge","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.mossback_warrens · place.updated {"id":"loc.mossback_warrens","set":{"visited":{"turn":6,"minute":560}}} · place.updated {"id":"loc.mossback_warrens","set":{"known":"visited","visited":{"turn":6,"minute":560}}} · time +60 (travel) · REJECTED passage:dungeon_way  · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":620,"text":"Mossback Warrens: {pc}: \"I head east on the old quarry track toward the Mossback Warrens, a half day away.\"","who":["pc"],"about":[],"witnesses":["pc"],"seen"… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4770,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.mossback_warrens","atName":"Mossback Warrens","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.mossback_warrens (Mossback Warrens < Duskreach); d0 09:20 → d0 10:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** System shows a dungeon gate card booking nothing until I say I go in; entry is my move.

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I enter the Mossback Warrens through the gap in the palisade, sword drawn, watching for goblin scouts.
*intent:* Enter the novice dungeon

**Plan:** [[{"seq":1,"type":"go","to":{"new":"through the gap into the Mossback Warrens"},"relation":"enter","quote":"I enter the Mossback Warrens through the gap in the palisade, sword drawn, watching for goblin scouts"}]]
**Engine lines to narrator:** 1. GOES — on into part 1 of level 1 of Mossback Warrens (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). Respect a stated stop outside. If he crosses, end the walk in this section. Leave the next movement and any answer to Alaric.

**Narrator:** The gap in the palisade was wide enough for one man and smelled of woodsmoke and something ranker underneath — animal fat, old hides. Someone had kept a fire here, seasons of it, soot fanning up the cut faces of the logs.

Inside the hedge of sharpened timber the shelf of beaten earth ran back toward the hillside mouth, twenty paces of trampled dirt dotted with fish bones and a broken clay pipe. To his left the lean-tos sat empty, a cooking pot black with use, a stack of spears leaned against a post — four of them, hafts too short for a man, fletched with nothing. To his right the hill rose, and the entrance was a dug doorway framed with timber, a hide curtain pushed aside at its edge, steps going down into the dark and a draft of cool earth-smell breathing up out of them.

And at the mouth of the palisade gap, where the track still showed between the logs, the two of them were already looking at him.

Goblins. Knee-high and wiry, leather jerkins over bare arms, one with a broad-headed spear held at neither rest nor guard, the other with a horn — a real horn, curled, at its lips — and eyes narrowed at him, small gold eyes in a face like a stripped knuckle. They had come around the inside of the palisade when he walked in, quick and silent on their bare feet, and now the spear was rising, and the one with the horn made a noise through it — not a blast, a single hard note, and held the note, staring at him.

From below, up the steps, the note came back fainter. An answer.

"Who," the spear one said, thick and careful around the words, "you are." It did not lower the spear.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t14.stack_of_four_short_spears","name":"stack of four short spears","kind":"item","stack":false,"qty":4,"unit":null,"use":"tool","holder":{"loc":"loc.mossback_warrens.l1_s1"},"marks":[],"for_quests":… · dungeon.booked {"id":"loc.mossback_warrens","to":635}
**World events:** place+ loc.mossback_warrens.l1_s1 (interior, parent loc.mossback_warrens) · moved → loc.mossback_warrens.l1_s1 · place.updated {"id":"loc.mossback_warrens.l1_s1","set":{"visited":{"turn":7,"minute":620}}} · time +15 (travel) · entity+ mon.mossback_warrens_c1_l1_e1_1 knee-high and wiry, leather jerkins; one mossback_… · scene.entered {"id":"mon.mossback_warrens_c1_l1_e1_1","band":null} · entity+ mon.mossback_warrens_c1_l1_e1_2 knee-high and wiry, leather jerkins; one mossback_… · scene.entered {"id":"mon.mossback_warrens_c1_l1_e1_2","band":null} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"habitat":"loc.mossback_warrens","life_stage":"adult"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"habitat":"loc.mossback_warrens","life_stage":"adult"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"group":"mossback_warrens_c1_l1_e1"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"group":"mossback_warrens_c1_l1_e1"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"armed":"broad-headed spear"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"armed":"broad-headed spear"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"level":1,"type":"normal","slot":{"dungeon":"loc.mossback_warrens","cycle":1,"floor":1,"id":"scouts","role":"minion","instance":"l1c1"}}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"level":2,"type":"normal","slot":{"dungeon":"loc.…
**Corrections:** ["the knee-high and wiry, leather jerkins; one has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens (Mossback Warrens < Duskreach) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 10:20 → d0 10:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_1]","knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_2]"]
**Player's next observation:** The horn goblin B sounded an alarm answered from below; more goblins may come.

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I attack Goblin Lookout A with Heavy Slash, closing on the spear goblin before it can hold me at the gap.
*intent:* Fight the two goblin lookouts

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The horn note hung a moment, then died in the trees.

The spear goblin's eyes went from Alaric's face to his hands and back, quick as a bird's, and it shifted its grip — not a thrust, not yet, the broad head wavering between him and the dark of the doorway.

"Who," it said again, louder, and this time the other one, the horn-holder, cut in. It bared small yellow teeth and spat a stream of goblin-speak at its companion, then switched to the trade-tongue, badly, each word set down like a stone it had to lift.

"You come Guild? You come with paper?" It held up one wiry hand, fingers pinched together, and turned the pinched fingers as if reading a slip. "Paper says no hunt us here. Paper — you have? You show."

The spear one answered in goblin-speak, short and sour, and jabbed the butt of the spear at the ground twice. Whether it was asking or arguing was anyone's.

From below the steps, faint, came a third voice — more goblin-speak, muffled by earth, rising up the shaft of the doorway like smoke. The horn goblin cocked its head, listened, and answered down the steps in two clipped syllables. Then it looked back up at Alaric, and its expression had changed: narrower, warier, the horn still clutched loose in one fist.

"You stand there," it said, pointing at the trampled earth with the horn. "Stand, hold blade no. Talk first."

The wind pushed the hide rag on its stick around. The spears leaned against the lean-to post caught the afternoon light on their broad heads, and down in the doorway the draft breathed cool and slow, waiting like everything else.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.mossback_warrens_c1_l1_e1_1","band":"SHORT","cover":"none"} · scene.position {"id":"mon.mossback_warrens_c1_l1_e1_2","band":"SHORT","cover":"none"} · REJECTED creature.new:dungeon_foe  · scene.awareness {"id":"mon.mossback_warrens_c1_l1_e1_1","level":"aware"} · scene.awareness {"id":"mon.mossback_warrens_c1_l1_e1_2","level":"aware"} · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":635,"text":"Mossback Warrens › part 1 of level 1: {pc}: \"I attack Goblin Lookout A with Heavy Slash, closing on the spear goblin before it can hold me at the gap.\"","who"… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3651,"repaired":false,"deltas":5,"rejected":1}
**Corrections:** ["The goblin of the last reply is no foe here: in Mossback Warrens only the engine adds foes (its DUNGEON lines). It is not there as one: nothing of it acts, attacks or can be fought. Its imagined keys add no gate requirement; use the existing Dungeon seal and booked objects."]
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 10:35 → d0 10:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_1]","knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_2]"]
**Player's next observation:** My Heavy Slash produced no engine result — no attack landed; the goblins may have delayed it by parley. They speak of a paper forbidding hunts here.

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I lower my sword halfway, keeping it ready. "I have a paper from the Guild — a hunt contract. Let me show you and explain."
*intent:* Parley with the goblin lookouts

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The spear did not come down, but it stopped wavering. The spear goblin watched the blade sink to half-mast with the fixed attention of a man watching a snake settle.

"Paper," it said. "Show."

The horn one came a step nearer — sideways, the way small things move when they want a better look without turning their back on anything. Up close its leather jerkin smelled of smoke and bog water, and there were tally marks cut into the wood of the horn's mouthpiece, many of them.

"Guild paper," it repeated, and turned something over in the trade-tongue before finding it. "Warren paper. Chief has paper too. Paper from Ashbridge." It tapped the horn against its own palm, once, twice. "Paper says Mossback not hunted. Old paper. Salt-paper, iron-paper. You show me yours, I say which paper it is."

From below, the muffled voice came again, longer this time, and the horn goblin listened with its head tilted, then called back a short answer. Whatever it said down there, it did not come up the steps. Yet.

"Or," the horn goblin went on, and here it slowed, choosing the words like stones for a ford, "you show nothing. Then you are no-paper man with a blade half-down, and my brother's spear asks your belly the questions." It glanced at the spear goblin. The spear goblin showed its teeth. "Which? Paper, or no paper?"

The wind moved the moss on the hillside. Down in the dug doorway the hide curtain hung still, and the cool draft breathed up out of the earth between them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t9.m18.d1.1","s":"goblin_lookouts_a_and_b","p":"demand","o":"Guild paper or no-paper man before them; spear stays up","since":{"turn":9,"minute":635},"until":null,"visibility":"public","importance":0.5,"… · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":635,"text":"Mossback Warrens › part 1 of level 1: {pc}: \"I lower my sword halfway, keeping it ready. \"I have a paper from the Guild — a hunt contract. Let me show you and… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":897,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 10:35 → d0 10:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_1]","knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player:** I pull out the Guild contract slip and hold it out so the horn goblin can read it. "Here — my paper. Read it yourself."
*intent:* Show the goblins the Guild contract

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The horn goblin did not take the slip — it leaned in over it, close enough that its breath stirred the paper, and worked its lips through the writing. When it reached the word *warrens* it stopped, and tapped the horn's mouthpiece on the ink twice.

"Read some," it said. "Guild head-mark, yes. Ashbridge mark, yes. Then words. Words words." It straightened up and turned to its brother and they fell into goblin-speak, fast and low, and Alaric caught the same word twice in it — a guttural one, spat like a fishbone — before the horn goblin turned back.

"Words say hunt." It looked at the slip again, then at him, then at the half-lowered sword, and its small gold face had gone unreadable. "Clear means kill. Level one means us and ours." The horn came up a little in its grip — not a threat yet, just an object held between them. "This is true paper? You speak it true? Chief's paper says Mossback salt-trade, iron-trade, no hunt. Two papers cannot both be true."

The spear goblin's eyes had gone to the spears leaning against the lean-to post, then back. From below the steps the third voice rose again, more urgent now, and the horn goblin answered down without turning — a longer stream of goblin-speak, and the earth swallowed it.

"So, paper-man." It planted itself, feet wide on the trampled dirt, and pointed the horn at him, and at the doorway behind it, and at him again. "You walk down past us, brothers below ask same questions, and their way of asking is worse than mine. Or you take paper back to Guild and say Mossback has old paper too, and clerk looks which paper is real paper." The wind pulled at the hide curtain over the dark steps. "Or third thing. Third thing costs more talking than I have. Which?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t10.m20.d2.1","s":"mon.mossback_warrens_c1_l1_e1_1","p":"holds","o":"an old chief's Guild paper for Mossback granting salt-trade and iron-trade, no hunt","since":{"turn":10,"minute":635},"until":null,"vi… · fact.asserted {"fact":{"id":"f.t10.m20.d3_2.1","s":"mon.mossback_warrens_c1_l1_e1_1","p":"reads","o":"the contract slip: Guild head-mark, Ashbridge mark, words saying hunt; clear means kill, level one means us and ours","since":{"turn… · fact.asserted {"fact":{"id":"f.t10.m20.d4_3.1","s":"mon.mossback_warrens_c1_l1_e1_1","p":"signals","o":"down to the third goblin below the steps with a longer stream of goblin-speak","since":{"turn":10,"minute":635},"until":null,"visi… · REJECTED thread:thread_source  · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":635,"text":"Mossback Warrens › part 1 of level 1: {pc}: \"I pull out the Guild contract slip and hold it out so the horn goblin can read it. \"Here — my paper. Read it yo… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5363,"repaired":false,"deltas":5,"rejected":2}
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 10:35 → d0 10:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_1]","knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_2]"]
**Player's next observation:** The goblins claim the Mossback chief holds an older Ashbridge paper forbidding hunts here, contradicting my contract; level 1 shows 0 of ? threats dealt with.

## Turn 11 (chat 21/22, reply: narrator)
**Player:** I back away with my sword sheathed and leave the warrens, heading back along the quarry track toward Ashbridge to ask the Guild clerk about the goblins' chief's paper.
*intent:* Withdraw and report the paper conflict at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.mossback_warrens","quote":"I back away with my sword sheathed and leave the warrens"},{"seq":2,"type":"go","to":"loc.ashbridge","quote":"heading back along the quarry track toward Ashbridge"}]]
**Engine lines to narrator:** 1. GOES — to Mossback Warrens: he arrives there unless the story shows something stop him on the way. Follow the established way to the chosen place or its actual obstruction. Leave any further movement to Alaric. / 2. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The horn goblin watched the blade go home into its sheath the way a man watches a snake slide back under a stone — not relaxing, exactly, but lowering.

"Paper-man," it said, as Alaric stepped back onto the quarry track. "Say clerk. Say Mossback has paper older than his." A pause, then, grudging, as if paying for something: "Maybe clerk fixes. Clerk in Ashbridge fixes papers true." It did not wave. Neither did the spear come down until he was a dozen steps along, and even then it followed him with its point a while longer.

The road gave him back to the ordinary world. Quarry rubble to the wall of the cutting, then the cutting opened out and the afternoon came down warm across the low fields — swallows, a cart track drying to dust after some recent rain, a crow working at something in the wheel-ruts. Half a day back went the way roads do when a man has nothing to do but walk it: stream crossing, a shrine post with a ribbon faded to grey, one farm dog that came to the fence to bark itself out of breath and then trotted home. Nobody stopped him. Nobody much noticed him.

Ashbridge came up out of the plain the way it must for everyone — smoke above the roofs first, then the walls, then the bridge. A carter on the near end of it was swearing mildly at a loose strap; the blackened beam sat in the parapet where the stone had been dressed around it, dark as a hearth-back, worn smooth at one spot where hands had touched it for longer than anyone living could say. Alaric crossed with the water sliding by below.

Inside, the town was at its afternoon stretch: smith hammers going somewhere off the market square, a handcart of turnips, two militiamen by the gate talling the day's carts.

The Guild hall was cooler, lamplit at the counter even in daylight. The clerk was there, stacking ledgers as promised; the farmwoman's voice was still arguing out in the doorway — "...three weeks of hens, I'm not paying twice—" — and past her, at a bench, the man in mail was restringing his crossbow, the creak of the cord the loudest thing in the room.

The clerk looked up from her ledger and set the last one down flat.

"Back early," she said. "The Warrens job, yes? You look whole." Her ey…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.mossback_warrens","to":710}
**World events:** entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"left":{"at":"loc.mossback_warrens.l1_s1","minute":635,"turn":11,"leg":false}}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"left":{"at":"loc.mossback_warrens.l1_s1","minute":635,"turn":11,"leg":false}}} · moved → loc.mossback_warrens · time +15 (travel) · moved → loc.ashbridge · scene.entered {"id":"npc.pashbridge_clerk","band":null} · entity.updated {"id":"npc.pashbridge_clerk","set":{"at":"loc.ashbridge"}} · time +60 (travel) · scene.entered {"id":"npc.pfarmwoman_ashbridge","band":null} · entity.updated {"id":"npc.pfarmwoman_ashbridge","set":{"at":"loc.ashbridge"}} · scene.entered {"id":"npc.pcrossbow_man","band":null} · entity.updated {"id":"npc.pcrossbow_man","set":{"at":"loc.ashbridge"}} · thread.set {"thread":{"id":"thread.t11.1","text":"The Mossback chief's paper: the goblin lookout claims Mossback has paper older than Alaric's Guild paper and that the Ashbridge clerk 'fixes papers true'; Alaric means to ask her ab… · memory.recorded {"memory":{"id":"m.t11.m22.d9_5.1","turn":11,"minute":710,"text":"The horn goblin let him pass with spear lowered only after a dozen steps, calling him 'Paper-man' and grudgingly pointing him to the Ashbridge clerk about… · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":710,"text":"Ashbridge: {pc}: \"I back away with my sword sheathed and leave the warrens, heading back along the quarry track toward Ashbridge to ask the Guild clerk about… …
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.ashbridge (Ashbridge < Duskreach); d0 10:35 → d0 11:50; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.pashbridge_clerk home loc.ashbridge.guild_hall]","farmer[npc.pfarmwoman_ashbridge]","adventurer[npc.pcrossbow_man]"]
**Player's next observation:** Goblins claim an older Ashbridge paper forbidding hunts; the clerk is positioned as the one who 'fixes papers true'.

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I set the Guild contract slip on the counter. "The goblins claim their chief holds an older Ashbridge paper — salt-trade, iron-trade, no hunt on the Mossbacks. Two papers can't both be true. Which is the real one?"
*intent:* Report the paper conflict and resolve the contract dispute

**Plan:** [[{"seq":1,"type":"quest.turn_in","quest":"quest.clear_mossback_warrens_level_1","partial":null,"quote":"I set the Guild contract slip on the counter."}]]
**Engine lines to narrator:** 1. CANNOT TURN IN — "Clear Mossback Warrens — Level 1" is listed.

**Narrator:** The clerk took the slip by its edge and read it through once, then again slower, and her lips pressed together at some line in the middle.

"Salt-trade," she said. "Iron-trade." She turned the paper over as if the back might disagree. "Well."

She set it down flat on the counter between them and rested one finger on the Guild head-mark.

"This slip is true paper. Guild's mark, Ashbridge branch, a posted contract — nothing false in it." Another pause. "That's not the same thing as correct paper. Somebody commissions a hunt, the Guild posts it, the Guild doesn't walk out to the warren first and ask the goblins their side." She said that last part without much sympathy for either side of it.

Behind him, the creak of the crossbow cord had stopped. The man in mail was listening openly now, elbow on the bench back.

The clerk pulled a ledger toward her and turned pages — old ones, the ink brown — running a finger down a column. "Warren treaties come through this branch sometimes. They're stamped, they're real, and they rot in boxes because nobody writes them on the boards." Her finger stopped. She read something, and her face did something complicated and settled on grim.

"Hm." She looked up at Alaric. "There *is* a standing trade acknowledgment on the Mossback warren. Grain for salt, tools for iron, eleven years old if the roll's honest. Whether it bars a hunt — that's above my counter. A treaty's one kind of paper; a paid commission is another, and the client paid for Level One cleared." She pushed the slip back across the wood toward him. "You didn't clear it. You came back with a story instead, which is more than most bring me."

She folded her hands.

"So. Options. You want, I write this up for the Guild — the desk in charge decides whether the contract's void or stands. That's days, maybe a week, and no pay while it sits. Or the contract stands as posted and it's your job regardless of what their chief holds." She tapped the counter once. "Which is it to be?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t12.m24.d1.1","s":"npc.pashbridge_clerk","p":"acknowledges","o":"an eleven-year-old standing trade acknowledgment on the Mossback warren, grain for salt and tools for iron, though whether it bars a hunt … · fact.asserted {"fact":{"id":"f.t12.m24.d2_2.1","s":"npc.pashbridge_clerk","p":"explains","o":"the Guild posts paid commissions without asking the goblins' side; a true slip need not be correct paper","since":{"turn":12,"minute":710},"… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t11.1","text":"The goblin lookout's claim of an older Ashbridge paper at Mossback is borne out: the clerk confirms an eleven-year-old standing trade acknowledgment (grain for salt, tools for iron)… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t12.m24.d5_4.1","turn":12,"minute":710,"text":"The clerk reads {pc}'s slip twice, checks the old ledgers herself and concedes he brought back more than most do — a story of the goblins' paper instead o… · fact.asserted {"fact":{"id":"f.t12.m24.d6_5.1","s":"npc.pashbridge_clerk","p":"offers","o":"to write up the Mossback treaty dispute for the Guild desk — days to a week, no pay while it sits — or Alaric can leave the contract standing … · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":710,"text":"Ashbridge: {pc}: \"I set the Guild contract slip on the counter. \"The goblins claim their chief holds an older Ashbridge paper — salt-trade, iron-trad…
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge (Ashbridge < Duskreach); d0 11:50 → d0 11:50; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.pashbridge_clerk home loc.ashbridge.guild_hall]","farmer[npc.pfarmwoman_ashbridge]","adventurer[npc.pcrossbow_man]"]
**Player's next observation:** Engine refused turn_in — contract not completed; clerk says either a week-long review with no pay or the contract stands as posted.

## Turn 13 (chat 25/26, reply: narrator)
**Player:** "Then it stands. I'll take the job as posted — write my report down if you like, but I'm going back to clear Level One of the Mossback Warrens."
*intent:* Accept the contract as standing and return to clear Level One

**Plan:** [[{"seq":1,"type":"go","to":"loc.mossback_warrens","quote":"I'm going back to clear Level One of the Mossback Warrens"}]]
**Engine lines to narrator:** 1. GOES — to Mossback Warrens: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Then it stands," the clerk said, and took up a pen. She wrote while he watched — date, contract number, a few lines about a claimed treaty produced at the warren mouth — blotted it, and squared the slip beside it. "Your words go on file, and your name goes against the contract as taken. That's all my counter does." She looked at him once more, at the sword and the plain armor, and whatever she thought of the pairing she kept. "Level One, as posted. Guild luck."

The man in mail gave the crossbow cord one last pull and spoke to the bench rather than to Alaric. "Spears," he said. "First level's all spears, and they throw them in flights. Go careful or go loud, but don't go in between."

The road east took the afternoon with it. The shrine post, the farm dog, the stream crossing — all of it the same, run backwards, and the sun had dropped behind the western ridges by the time the quarry cutting opened ahead and the mossy hill stood up behind it, black-green in the long shadows.

The palisade mouth was much as he had left it: sharpened stakes, hide curtain over the dark steps, the lean-to with its spears. The two goblins were there, and this time they saw him coming from well down the track. The horn came up and sounded — two hard notes this time — and by the time Alaric reached the trampled ground before the palisade, the curtain was pushed aside and a fourth goblin stood in the gap of the steps, broader through the shoulders than any of them, with a knife in a fist.

The horn goblin looked at the track behind him, at his empty hands, and back.

"Paper-man came back," it said. "No clerk with him. No new paper in his hands." Its mouth pulled sideways, showing teeth. "So. Which thing does he want, walking back to a warren with hunt paper in his pouch?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t26.report_slip_on_file","name":"Report slip on file","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.pashbridge_clerk"},"marks":[],"for_quests":[],"source":{… · dungeon.booked {"id":"loc.mossback_warrens","to":785}
**World events:** moved → loc.mossback_warrens · time +60 (travel) · moved → loc.mossback_warrens.l1_s1 · time +15 (travel) · scene.entered {"id":"mon.mossback_warrens_c1_l1_e1_1","band":"MEDIUM"} · scene.entered {"id":"mon.mossback_warrens_c1_l1_e1_2","band":"MEDIUM"} · scene.position {"id":"mon.mossback_warrens_c1_l1_e1_1","band":"SHORT","cover":"none"} · scene.position {"id":"mon.mossback_warrens_c1_l1_e1_2","band":"SHORT","cover":"none"} · scene.position {"id":"mon.mossback_warrens_c1_l1_e1_1","band":"SHORT","cover":"none"} · scene.position {"id":"mon.mossback_warrens_c1_l1_e1_2","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.mossback_warrens_c1_l1_e1_1","level":"aware"} · scene.awareness {"id":"mon.mossback_warrens_c1_l1_e1_2","level":"aware"} · scene.awareness {"id":"mon.mossback_warrens_c1_l1_e1_1","level":"aware"} · scene.awareness {"id":"mon.mossback_warrens_c1_l1_e1_2","level":"aware"} · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":785,"text":"Mossback Warrens › part 1 of level 1: {pc}: \"\"Then it stands. I'll take the job as posted — write my report down if you like, but I'm going back to clear Le… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9735,"repaired":false,"deltas":11,"reje…
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 11:50 → d0 13:05; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_1]","knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** I draw my sword and attack Goblin Lookout A with Heavy Slash before the knife goblin can close the gap.
*intent:* Fight the goblin lookouts as the contract stands

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.mossback_warrens_c1_l1_e1_1","quote":"I draw my sword and attack Goblin Lookout A with Heavy Slash before the knife goblin can close the gap."}]]
**Engine lines to narrator:** 

**Narrator:** The distance was the answer. The lookouts held their ground by the lean-to — a dozen feet of trampled dirt, no nearer — and Heavy Slash was a blade's-length thing, not a dozen. The swing his hand wanted lived at the end of a step he had not taken, and the step was the whole of it.

So he stood with his hand on the hilt and nothing drawn, and the warren read him anyway.

The horn goblin's eyes went to his hand on the grip and its spear came level. "Ah," it said. "There is the wanting." Beside it the second lookout swung its broad-headed spear out of the lean-to rack and set its feet.

The knife goblin in the gap of the steps had come up no closer than it started — it crouched a little, weight on its toes, blade low, the way something waits when it means to be fast and not first. "Come, then," it called, in accented but clear common tongue. "Or run, paper-man. Chief hears either way, and either way is talk for chief." The horn goblin's breath filled the curled horn again, and this time the note that came out was long, rising — the same call as before, but held, the sound of a warren being told to come up and see.

Down the steps past the knife goblin, deeper darkness shifted once, a hide curtain stirring somewhere below with a goblin-speak voice under it.

The lookouts stayed where they were. SHORT still — spears ready, but nobody closing. It waited on him now: step in and swing, or something else entirely.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t14.1","text":"The horn goblin holds a long rising call — the warren is being told to come up and see; deeper below, a goblin-speak voice stirs behind the hide curtain","kind":"threat","status":"o… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3736,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 13:05 → d0 13:05; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_1]","knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I step in and attack Goblin Lookout A with Heavy Slash.
*intent:* Close to ENGAGED and strike the nearer lookout

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.mossback_warrens_c1_l1_e1_1","quote":"I step in and attack Goblin Lookout A with Heavy Slash."}]]
**Engine lines to narrator:** 

**Narrator:** He stepped in — one stride, two — sword clear of the scabbard and rising, and Heavy Slash died unspent, because the lookouts would not let the distance die.

The horn goblin gave ground as he came: a shuffle-step back over the trampled dirt, spear level and retreating with him, its feet doing a quick practiced work of keeping the same dozen feet between them. The second spear goblin slid sideways along the same line, its broad head out, so that his advance met two points and neither came nearer. The blade's-length swing wanted a blade's-length foe, and they were not fools; they had stood watch over a warren mouth for a living.

The knife goblin in the gap of the steps laughed — a short, dry sound, nothing loud. "Spears fight at spear-length," it said. "Even paper-man finds that out once."

It did not close. It stayed crouched in the gap, blade low, watching his sword hand, and behind it the hide curtain below was stirring for true now, the goblin-speak voice closer and a second voice under it, both rising.

The horn goblin's long rising note had ended in a burst of short blasts, and the answer came back up the steps in goblin-speak — a voice, maybe two, and something heavier moving.

The lookouts held their new line a little farther off than before. Nobody had thrown, nobody had charged. Spear A called out over the distance, common tongue rough but clear:

"Last time, paper-man goes away to fetch a clerk. This time, sword comes out and no one talks. Chief comes up now. Chief sees which thing it is." It jabbed the broad head once toward the steps, where a broader shadow had begun to climb. "Put sword down, or say what it is. Or run. All three, chief takes as answer."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** claim.created {"claim":{"id":"c.t15.m30.d8_7.1","s":"mon.mossback_warrens_c1_l1_e1_1","p":"alaric_draws_sword_and_will_not_talk_thi","o":"sword out, no words","truth":"unknown","source":{"kind":"narration","msg":30}}}
**World events:** scene.position {"id":"mon.mossback_warrens_c1_l1_e1_1","band":"SHORT","cover":"none"} · scene.position {"id":"mon.mossback_warrens_c1_l1_e1_2","band":"SHORT","cover":"none"} · entity+ npc.gob_knife_gap goblin lookout knife-wielding goblin crouched in t… · scene.entered {"id":"npc.gob_knife_gap","band":null} · fact.asserted {"fact":{"id":"f.npc_gob_knife_gap.occupation.294eb33a.t15","s":"npc.gob_knife_gap","p":"occupation","o":"goblin lookout","since":{"turn":15,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":false,… · fact.asserted {"fact":{"id":"f.npc_gob_knife_gap.armed.05ad3256.t15","s":"npc.gob_knife_gap","p":"armed","o":"knife","since":{"turn":15,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"n… · scene.position {"id":"npc.gob_knife_gap","band":"SHORT","cover":"none"} · entity+ npc.goblin_chief goblin chief a broader shadow climbing the steps t… · fact.asserted {"fact":{"id":"f.npc_goblin_chief.occupation.6ef35e24.t15","s":"npc.goblin_chief","p":"occupation","o":"goblin chief","since":{"turn":15,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":false,"sou… · fact.asserted {"fact":{"id":"f.t15.m30.d6_5.1","s":"npc.gob_knife_gap","p":"habit","o":"crouched and watchful, keeps spear-length cover rather than closing","since":{"turn":15,"minute":785},"until":null,"visibility":"public","importan… · thread.set {"thread":{"id":"thread.t14.1","text":"The horn's rising note ended in sh…
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 13:05 → d0 13:05; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_1]","knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_2]","goblin lookout[npc.gob_knife_gap]"]
**Player's next observation:** Two refusals showed Heavy Slash can't reach SHORT targets; lookouts keep distance and the chief is on the way up, so talking is the sensible line.

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I sheathe my sword and call out to the spear goblin: "Sword is down. I came for the hunt paper — no more, no less. I'll talk with your chief and no one bleeds tonight."
*intent:* De-escalate and talk with the arriving chief instead of trading throws with two spears

**Plan:** [[{"seq":1,"type":"unequip","object":"item.starter_longsword_r2","quote":"I sheathe my sword"}]]
**Engine lines to narrator:** 1. UNEQUIPS — Starter Longsword.

**Narrator:** The sword went home into the scabbard with a click that carried in the evening quiet. The horn goblin's spear point dipped an inch — no more than an inch — and stayed where it could come back up fast.

"Hunt paper," Spear A echoed. It turned its broad head toward the steps. "He says hunt paper. No more, no less."

The knife goblin in the gap had straightened out of its crouch the moment the steel left his hand, though the blade stayed low and near. "Talk, then," it said. "Talk is cheap before chief comes. Talk costs nothing that way."

The heavier sound on the steps was close now — a slow, deliberate climb, boots of some kind on stone, and the goblin-speak voices beneath it had gone quiet, as if whoever spoke them had started listening instead. The two spears split their attention between Alaric and the stair.

"Say it plain and say it once," Spear A called, and its common tongue was better when it took its time. "Sword came out on warren ground. Chief will want the why of it. Paper-man says hunt paper — so where is this hunt paper? Guild head-mark, Ashbridge mark, words saying kill. Eleven year there is a paper of ours at Ashbridge, grain for salt, tools for iron, no hunt in it. Chief reads fast words." The broad head tilted toward the pouch at Alaric's side. "Show it before chief climbs, and climb is all that happens tonight. Hide it, and chief reads a different paper — the one a sword writes."

Below the steps the first broad shadow took the light at the gap: a goblin wider than the doorway it came through, a mattock across its shoulders like a tool that had learned other work, and eyes that went to the scabbard first and the face after.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** item.equipped {"id":"pc","slot":"weapon","item":null} · item.changed {"id":"pc","item":"starter_longsword_r2","qty":1,"why":"unequipped"}
**World events:** entity+ npc.mossback_chief Mossback Chief · scene.entered {"id":"npc.mossback_chief","band":null} · fact.asserted {"fact":{"id":"f.npc_mossback_chief.occupation.790dcc8a.t16","s":"npc.mossback_chief","p":"occupation","o":"goblin chief","since":{"turn":16,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":false,… · fact.asserted {"fact":{"id":"f.npc_mossback_chief.armed.8456de46.t16","s":"npc.mossback_chief","p":"armed","o":"mattock","since":{"turn":16,"minute":785},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · thread.set {"thread":{"id":"thread.t11.1","text":"The goblins speak of an eleven-year-old paper of theirs at Ashbridge, grain for salt, tools for iron, with no hunt in it; the chief wants the hunt paper shown before it climbs the s… · knowledge.gained {"who":"npc.mossback_chief","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":16,"minute":785} · memory.recorded {"memory":{"id":"m.t16.seen.npc.mossback_chief","turn":16,"minute":785,"text":"first saw {pc} at Mossback Warrens › part 1 of level 1","who":["npc.mossback_chief","pc"],"witnesses":["npc.mossback_chief"],"seen":["npc.mos… · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":785,"text":"Mossback Warrens › part 1 of level 1: {pc}: \"I sheathe my sword and call out to the spear goblin: \"Sword is down. I came for the hunt paper — no more, no le… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","m…
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 13:05 → d0 13:05; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_1]","knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_2]","goblin lookout[npc.gob_knife_gap]","Mossback Chief[npc.mossback_chief]"]
**Player's next observation:** Lookout C now visible on HUD and a stack of four short spears lies on the ground — the horn blower may have set it down.

## Turn 17 (chat 33/34, reply: narrator)
**Player:** I hold out the Guild contract slip where the chief can see it. "Here is the paper — Ashbridge mark, Guild head-mark, words saying hunt. Show me your paper at Ashbridge and we settle which is older."
*intent:* Show the contract to the chief and open the paper dispute

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The slip sat in his open palm, Guild head-mark up, and the horn goblin leaned over its spear to look — a long look, lips moving as it matched the words it knew.

"Hunt," it read aloud. "Level one. Clear means kill." It looked up. "It is a kill paper. He was not lying about that."

The chief took the last of the steps at its own pace, the mattock shifting once across its shoulders, and came out of the stairway gap into the evening light — a head taller than the lookouts, arms like the logs of its own palisade, and scars on one forearm gone smooth and old. It stopped a spear-length from Alaric and looked at the slip, then at the scabbard, then back at the slip.

"Give," it said, and the hand that came out was enormous, palm up, patient.

It took the paper between two thick fingers with a care that didn't match the hand, turning it so the light caught the head-mark. For a long moment nothing in the warren mouth made a sound except the last of the horn goblin's breath leaking back into the curled horn.

"Ashbridge mark," the chief said. Its common tongue was slow and heavy, like stones turned over. "Guild head-mark. Kill words. Level one." The level word came out with a flat weight, and it looked up at Alaric for the first time in the eyes. "Level one is this. Is mine and ours." The fingers folded the slip once, not crumpling it, and held it out again. "Your paper is true paper. True paper says kill me. That is your clerk's truth, not mine."

It settled the mattock off one shoulder and let the head of it rest on the trampled dirt, like a man setting down half a burden.

"You say show our paper. Eleven year I send elder to Ashbridge, trade grain for salt, tools for iron. No hunt words on that paper either. No kill words ever, from them or from us." The chief's eyes went to the lookouts, then back. "So. Two papers true. One says kill, one says trade. You are a paper-man. Tell me which of these the Guild goes by."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":2,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED thread:schema  · REJECTED thread:schema  · scene.position {"id":"npc.mossback_chief","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t17.m34.d2_2.1","s":"npc.mossback_chief","p":"agenda","o":"to learn which paper — kill or trade — the Guild goes by","since":{"turn":17,"minute":785},"until":null,"visibility":"public","importance":0.5,"… · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":785,"text":"Mossback Warrens › part 1 of level 1: {pc}: \"I hold out the Guild contract slip where the chief can see it. \"Here is the paper — Ashbridge mark, Guild head-… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7242,"repaired":false,"deltas":3,"rejected":2}
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 13:05 → d0 13:05; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_1]","knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_2]","goblin lookout[npc.gob_knife_gap]","Mossback Chief[npc.mossback_chief]"]
**Player's next observation:** Chief confirms both papers are genuine; the dispute goes back to Ashbridge, which matches the clerk's earlier 'fetch a clerk' line.

## Turn 18 (chat 35/36, reply: narrator)
**Player:** I meet the chief's eyes and answer plain: "The Guild goes by the hunt paper — that's why I came. But your trade paper is a true thing I'll carry back to Ashbridge. Take back your slip; I'll not kill on disputed ground. Let me leave this level in peace and no one bleeds."
*intent:* Answer the chief honestly and withdraw without bloodshed

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The chief did not take the slip back. It held the folded paper a moment longer between its two fingers, then turned and put it into a loop of cord at its belt — his slip, a goblin belt, going down the steps with it whenever it went.

"The Guild goes by kill paper," it said, slow, tasting each word like it was turning a stone to see what was under it. "Even when trade paper is older. Even when trade paper is true." The mattock head shifted a half-turn on the dirt. "So the paper-man comes for the kill because the paper says so. That is honest, at least. A clerk's honest."

It looked at him a long time — the scars, the scabbard, the open hand.

"You say carry our trade paper back. Words only. Words travel bad; they lose things on the road. Eleven year our elder carried words and the next paper-man comes anyway with kill words and a drawn sword." It raised the huge hand before anything could be answered, though nothing had moved to answer it. "I say this. You go up out of our ground, no blood. The slip stays with me — it is hunt words against my people, and a chief keeps the papers that name his people. If your Guild wants it back, your Guild sends someone to ask, with its mark on a different paper that says why."

The knife goblin in the gap had risen out of its crouch entirely now, and it called something in goblin-speak — short, doubting. The chief answered in the same tongue, one flat sentence, and whatever it was put the knife goblin back on its heels, blade still low but no longer leaning toward the dark of the steps.

"You saw our paper," the chief said to Alaric, common tongue again, for the lookouts' benefit as much as his. "Eleven years, grain and salt, tools and iron, and no spear crosses our mark onto the road. You say the same words at Ashbridge. Say them to the clerk who writes the kill papers. That is the carrying." It stepped back one pace, which for something that size was a long way. "Go, then. Level one is mine and ours, tonight and after. The horn walks you to the edge of our mark."

The horn goblin was already uncurling the strap of the horn from its shoulder, waiting — not offering, just ready, its spear pointed nowhere in particular for the fi…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t36.goblin_trade_slip","name":"goblin trade slip","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.mossback_chief"},"marks":[],"for_quests":[],"source":{"turn"…
**World events:** REJECTED thread:schema  · fact.asserted {"fact":{"id":"f.t18.m36.d4.1","s":"npc.mossback_chief","p":"keeps","o":"Alaric's hunt slip at his belt, saying a chief keeps the papers that name his people","since":{"turn":18,"minute":785},"until":null,"visibility":"p… · fact.asserted {"fact":{"id":"f.t18.m36.d5_2.1","s":"npc.mossback_chief","p":"sets_terms","o":"Alaric may go up out of the ground unbloodied; the Guild may ask for the slip back only with a marked paper stating why","since":{"turn":18,… · fact.asserted {"fact":{"id":"f.t18.m36.d6_3.1","s":"npc.mossback_chief","p":"claims","o":"level 1 of the Mossback Warrens for his goblins, tonight and after","since":{"turn":18,"minute":785},"until":null,"visibility":"public","importa… · fact.asserted {"fact":{"id":"f.t18.m36.d7_4.1","s":"npc.mossback_chief","p":"sends","o":"the horn goblin to walk Alaric to the edge of the goblins' mark","since":{"turn":18,"minute":785},"until":null,"visibility":"public","importance"… · fact.asserted {"fact":{"id":"f.t18.m36.d8_5.1","s":"npc.gob_knife_gap","p":"stands_down","o":"called a doubt in goblin-speak, then put back on its heels at the chief's flat answer, blade low","since":{"turn":18,"minute":785},"until":n… · memory.recorded {"memory":{"id":"m.t18.m36.d10_6.1","turn":18,"minute":785,"text":"The chief held {pc}'s hunt slip, spared his blood on leaving, and set the Guild a paper-marked condition for its return","who":["npc.mossback_chief","npc… · memory.recorded {"memory":{"id":"m.t18.m36.e…
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 13:05 → d0 13:05; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_1]","knee-high and wiry, leather jerkins; one*[mon.mossback_warrens_c1_l1_e1_2]","goblin lookout[npc.gob_knife_gap]","Mossback Chief[npc.mossback_chief]"]
**Player's next observation:** The chief keeps my Guild contract slip; the contract cannot be cleared without further Guild action. Two 'WORLD TAKEOVER INCOMPLETE' warnings appeared, but engine results stood each time.

## Turn 19 (chat 37/38, reply: narrator)
**Player:** "Agreed. Keep the slip; I'll say your words at Ashbridge." I follow the horn goblin to the edge of the warren mark and leave level one in peace.
*intent:* Accept the chief's terms and leave level one without bloodshed, escorted by the horn goblin

**Plan:** [[{"seq":1,"type":"intent.set","goal":"say the goblin chief's words to the clerk at Ashbridge","to":"loc.ashbridge","quote":"I'll say your words at Ashbridge"},{"seq":2,"type":"go","to":{"new":"the edge of the warren mark"},"relation":null,"mark":null,"after":null,"guide":{"new":"the horn goblin"},"alone":false,"quote":"I follow the horn goblin to the edge of the warren mark"}]]
**Engine lines to narrator:** 1. GOAL NOTED — "say the goblin chief's words to the clerk at Ashbridge" (Ashbridge): his own decision, remembered; nothing happens until he acts on it. / 2. GOES — on into part 2 of level 1 of Mossback Warrens (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). Stop in this section. Leave the next movement and any answer to Alaric.

**Narrator:** The chief took him at his word and did not watch him go. It bent to the mattock head on the dirt, lifting the whole tool back onto one shoulder as if the weight of the conversation had settled where it belonged, and turned back toward the stair.

The horn goblin took the lead without ceremony — spear slung now, walking the way a small thing walks among its own warren, sure-footed on ground it had run as a child. It kept a dozen paces of him and never once looked back.

"Paper-man," it said, after the light of the warren mouth had gone and the passage opened out — a dug corridor, timber ribs shoring the earth, roots hanging through the roof-beams in grey tangles. Moss underfoot, older moss gone black where feet had beaten it to a track. "Chief calls you that. I heard it." It stepped over a snare-line laid across the path like a threshold. "You said words at Ashbridge. Good. But Ashbridge is up and out, and the edge of our mark is not that way."

It pointed with the slung spear, back along a branch of the passage. "The door out is behind. You walk ahead, you walk deeper."

Ahead was the way he had come from — not back to the steps, but along the beaten track, and the horn goblin led him down it, through the goblins' ground as it had promised. The tunnels breathed around them: warm earth-smell, woodsmoke somewhere off to one side, a thin smell of salt-cured grain. Twice the horn goblin raised a hand and something small and watchful took it and melted off the path before it could be seen whole.

The passage narrowed, then opened into a longer run where the moss on the floor gave way to bare, paw-worn clay, and the sound of the warren fell behind.

Two figures stood out of cover ahead — knee-high, leather-jerkin, each with a broad-headed spear held low across the body, one on either side of the track. They had seen him long before the turn showed him to them; they stood the way the first lookouts had stood, spear-lengths apart, patient.

The horn goblin slowed and gave them a short stream of goblin-speak. Neither answered. The nearer one's eyes went to the scabbard at Alaric's hip, up to his face, then fixed there.

The horn goblin looked back at him, and its small f…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.mossback_warrens","to":800}
**World events:** place+ loc.mossback_warrens.l1_s2 (interior, parent loc.mossback_warrens) · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"left":{"at":"loc.mossback_warrens.l1_s1","minute":785,"turn":19,"leg":false}}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"left":{"at":"loc.mossback_warrens.l1_s1","minute":785,"turn":19,"leg":false}}} · entity.updated {"id":"npc.gob_knife_gap","set":{"at":"loc.mossback_warrens.l1_s1"}} · entity.updated {"id":"npc.mossback_chief","set":{"at":"loc.mossback_warrens.l1_s1"}} · moved → loc.mossback_warrens.l1_s2 · place.updated {"id":"loc.mossback_warrens.l1_s2","set":{"visited":{"turn":19,"minute":785}}} · time +15 (travel) · entity+ npc.horn_goblin horn goblin · scene.entered {"id":"npc.horn_goblin","band":null} · fact.asserted {"fact":{"id":"f.npc_horn_goblin.occupation.b75714f2.t19","s":"npc.horn_goblin","p":"occupation","o":"goblin guide","since":{"turn":19,"minute":800},"until":null,"visibility":"public","importance":0.5,"hard":false,"sourc… · entity+ mon.mossback_warrens_c1_l1_e2_1 knee-high, leather-jerkin, each with a b mossback_… · scene.entered {"id":"mon.mossback_warrens_c1_l1_e2_1","band":null} · entity+ mon.mossback_warrens_c1_l1_e2_2 knee-high, leather-jerkin, each with a b mossback_… · scene.entered {"id":"mon.mossback_warrens_c1_l1_e2_2","band":null} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e2_1","set":{"habitat":"loc.mossback_warrens","life_stage":"adult"}} · entity.updated {"id":"mon.mossback_w…
**Turn end:** {"at":"loc.mossback_warrens.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s2 (part 2 of level 1 < Mossback Warrens); d0 13:05 → d0 13:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["horn goblin[npc.horn_goblin]","knee-high, leather-jerkin, each with a b*[mon.mossback_warrens_c1_l1_e2_1]","knee-high, leather-jerkin, each with a b*[mon.mossback_warrens_c1_l1_e2_2]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player:** I unbuckle my scabbard and set the sword down on the clay track behind me, empty hands open, and address the two spearmen: "I have the chief's word — no blood. I leave your ground by this track; I'll not fight."
*intent:* De-escalate with the spear guards by giving up the sword and speaking peacefully

**Plan:** [[{"seq":1,"type":"unequip","object":"item.starter_longsword_r2","quote":"I unbuckle my scabbard"},{"seq":2,"type":"drop","object":"item.starter_longsword_r2","qty":1,"quote":"set the sword down on the clay track behind me"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he has nothing like that equipped. / 2. DROPS — Starter Longsword; it stays here, not his gear until he takes it again.

**Narrator:** The buckle came loose with a small sound of leather, and the sword swung free of his hip. He set it down on the clay behind him — laid flat, not dropped, out of his own reach as much as theirs — and stood with his hands open at his sides.

The two spearmen did not move at once. The nearer one's eyes tracked the sword all the way down, and stayed there when it settled.

"Chief's word," Alaric said. "No blood. I leave by this track."

One of them answered — not in the common tongue, a short exchange between the two, the tone flat and unconvinced. Neither spear lowered. But the one on the left shifted its weight off its back foot, and the low broad head of its weapon turned a few degrees away from his chest, toward the clay of the track.

The horn goblin spoke from behind Alaric's shoulder, clear and unhurried, in their own tongue. It went on longer than its earlier sentences, and near the end it used a word it said twice, heavily — the same word in both breaths — and it pointed at the tunnel mouth behind him, where the way back to the chief and the steps lay.

Silence. Then the nearer spearman spat a single syllable and stepped aside — one pace, sideways, its spear held vertical now rather than across, which moved the point off the line of his body without once looking like a salute.

The other did not step aside. It stood square in the middle of the track, spear low again, and looked at the sword lying on the clay.

It made a motion with its chin, back the way Alaric had come.

The horn goblin translated, dry as dust: "It asks if the sword is a gift."

Its own face did not think so. "You set it down behind you. They watch a man leave his blade on our ground. To them, that is either a gift or a trap, and they will not guess which and walk on. You take it up and carry it out, or you say who it belongs to now."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** item.changed {"id":"pc","item":"starter_longsword_r2","qty":-1,"why":"dropped"} · object.created {"object":{"id":"obj.t39.starter_longsword","name":"Starter Longsword","kind":"item","stack":false,"qty":1,"unit":null,"holder":{"loc":"loc.mossback_warrens.l1_s2"},"delivery_origin":"obj.t39.starter_longsword","delivery…
**World events:** memory.recorded {"memory":{"id":"m.t20.m40.ep","turn":20,"minute":800,"text":"Mossback Warrens › part 2 of level 1: {pc}: \"I unbuckle my scabbard and set the sword down on the clay track behind me, empty hands open, and address the two… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1850,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.mossback_warrens.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s2 (part 2 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s2 (part 2 of level 1 < Mossback Warrens); d0 13:20 → d0 13:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["horn goblin[npc.horn_goblin]","knee-high, leather-jerkin, each with a b*[mon.mossback_warrens_c1_l1_e2_1]","knee-high, leather-jerkin, each with a b*[mon.mossback_warrens_c1_l1_e2_2]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player:** I take the sword back up. "It is mine — not a gift." I buckle it back on my hip. "I walk out now, no blood, as the chief's word says."
*intent:* Reclaim my sword and clarify it is not a gift, then leave by the track

**Plan:** [[{"seq":1,"type":"take","object":"obj.t39.starter_longsword","qty":1,"quote":"I take the sword back up"},{"seq":2,"type":"equip","object":"obj.t39.starter_longsword","slot":"weapon","quote":"I buckle it back on my hip"},{"seq":3,"type":"go","to":"loc.mossback_warrens","relation":"exit","mark":null,"after":null,"guide":null,"alone":null,"quote":"I walk out now, no blood, as the chief's word says"}]]
**Engine lines to narrator:** 1. TAKES — Starter Longsword along. / 2. EQUIPS — Starter Longsword (weapon; ATK 10). F · common · ATK equipped 0, +10 → 10 / 3. OPEN QUESTION — "I walk out now, no blood, as the chief's word says": the way he knows to Mossback Warrens leads back through part 1 of level 1, where he left the knee-high and wiry, leather jerkins; one, the knee-high and wiry, leather jerkins; one: does he go there? He has not said it; nothing is booked for this step. Tell the other steps as they happen; leave this one for him to answer (the System asks him).

**Narrator:** "It is mine," Alaric said, and picked the sword up off the clay. "Not a gift." The buckle found its hole and the scabbard hung on his hip again, plain and settled. "I walk out now, no blood, as the chief's word says."

The nearer spearman watched every part of that — the stoop, the grip, the strap — with the fixed attention of a thing deciding whether a story holds its weight. Whatever it decided, it turned its spear fully vertical and put its back against the tunnel wall, opening the track.

The second one stepped aside more slowly, still watching the scabbard, and said one short word after him as he passed. He did not know it. The horn goblin did, and answered over its shoulder in their tongue without stopping, something clipped and final.

"They say the chief's word is heavier than I look," it told him, walking. "They will see if the paper-man keeps it."

The track ran back the way he had come, through the bare clay, past the blackened moss, into the timber-ribbed passage where the roots hung grey. The warren's warmth closed around him again — woodsmoke, wet earth, the salt smell — and then thinned. The horn goblin kept its dozen paces ahead, spear still slung, and walked him through the goblins' ground without once turning to check he followed.

Twice more the small watchful shapes slid off the path ahead of them. This time they came and went without a word passed either way.

Then the passage opened, and the horn goblin stopped.

Ahead, where the shored tunnel gave onto the broader reach of part one — the moss-floored hall where the two lookouts had first called the horn down on him — knee-high shapes waited by the track. Two of them, in leather jerkins, standing the way their post stood. They had heard him coming; they were looking at him now.

The horn goblin turned its head back toward him.

"The edge of our mark is through there," it said. "Those two know the horn, not the chief's mouth. I can walk you past, or you can say your words to them yourself. Either way — the ground past them is the first stair up, and after that you are out of our mark and out of our keeping."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t39.starter_longsword","to":{"entity":"pc"}} · object.consumed {"id":"obj.t39.starter_longsword","by":"equipped"} · item.equipped {"id":"pc","slot":"weapon","item":{"id":"obj.t39.starter_longsword","object":"obj.t39.starter_longsword","name":"Starter Longsword","rank":"F","slot":"weapon","family":"melee","atk":10,"matk":0,"def":0,"mdef":0,"profile"…
**World events:** fact.asserted {"fact":{"id":"f.t21.m42.d1.1","s":"npc.horn_goblin","p":"guides","o":"Alaric to the edge of the goblins' mark, out of their keeping","since":{"turn":21,"minute":800},"until":null,"visibility":"public","importance":0.5,"… · fact.asserted {"fact":{"id":"f.t21.m42.d2_2.1","s":"mon.mossback_warrens_c1_l1_e2_1","p":"stands_down","o":"turned its spear vertical and put its back to the tunnel wall, opening the track","since":{"turn":21,"minute":800},"until":nul… · fact.asserted {"fact":{"id":"f.t21.m42.d3_3.1","s":"npc.horn_goblin","p":"answers_goblin_tongue","o":"gave a short final answer in the goblins' tongue to the second spearman","since":{"turn":21,"minute":800},"until":null,"visibility":… · thread.set {"thread":{"id":"thread.t19.1","text":"Two goblin spearmen hold the track ahead; they have not heard the chief's words and see only a man with a sword — the horn goblin says Alaric may talk or walk, but not pass them on … · memory.recorded {"memory":{"id":"m.t21.m42.ep","turn":21,"minute":800,"text":"Mossback Warrens › part 2 of level 1: {pc}: \"I take the sword back up. \"It is mine — not a gift.\" I buckle it back on my hip. \"I walk out now, no blood, a… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8466,"repaired":false,"deltas":6,"rejected":0}
**Turn end:** {"at":"loc.mossback_warrens.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s2 (part 2 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s2 (part 2 of level 1 < Mossback Warrens); d0 13:20 → d0 13:20; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["horn goblin[npc.horn_goblin]","knee-high, leather-jerkin, each with a b*[mon.mossback_warrens_c1_l1_e2_1]","knee-high, leather-jerkin, each with a b*[mon.mossback_warrens_c1_l1_e2_2]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player:** "Say your words myself, and you walk me past them." I follow the horn goblin toward the two lookouts and speak plainly to them: "Your chief gave his word — no blood. I leave by the stair now, as agreed. Your paper and mine go back to Ashbridge to be settled." Then, if they let me pass, I take the first stair up and out of the warrens, heading back toward Ashbridge with the chief's words to carry to the clerk.
*intent:* Pass the last lookouts peacefully and exit the warren toward Ashbridge

**Plan:** [[{"seq":1,"type":"go","to":{"new":"on"},"relation":null,"mark":null,"after":null,"guide":"npc.horn_goblin","alone":null,"quote":"I follow the horn goblin toward the two lookouts"},{"seq":2,"type":"go","to":"loc.mossback_warrens","relation":null,"mark":null,"after":"the goblins let me pass","guide":null,"alone":null,"quote":"I take the first stair up and out of the warrens"},{"seq":3,"type":"journey.continue","quote":"heading back toward Ashbridge with the chief's words to carry to the clerk"}]]
**Engine lines to narrator:** 1. GOES — on into part 3 of level 1 of Mossback Warrens (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). Stop in this section. Leave the next movement and any answer to Alaric. Only with horn goblin leading him: if horn goblin does not go with him in this reply, he stays at part 2 of level 1. / 2. NOT DONE — "I take the first stair up and out of the warrens": it was to follow at the end of his way of step 1, which goes only with horn goblin leading him. Whether that happens is the story's; this step is his own decision again once he is there. Nothing of it was booked; do not tell it as done. / 3. NOT DONE — "heading back toward Ashbridge with the chief's words to carry to the clerk": it was to follow at the end of his way of step 1, which goes only with horn goblin leading him. Whether that happens is the story's; this step is his …

**Narrator:** The horn goblin gave him a look that was nearly approving, and walked.

"Your chief gave his word — no blood," Alaric said to the two lookouts, stopping at spear-length. "I leave by the stair now, as agreed. Your paper and mine go back to Ashbridge to be settled."

They were different goblins from the last pair — broader through the shoulder, the leather of their jerkins darker with wear — and they heard him out the way a gate hears a wind. The one on the right answered him in their own tongue, three words, pointing its chin at the horn goblin.

"He asks if the chief's mouth said it or yours," the horn goblin said. "I tell him the chief's mouth. He wants to hear it from me, not you, and that is done." It spoke a short stream back, and in the middle of it the word again — the heavy one, said twice — and this time both spearmen took it in without argument. The right-hand one stepped off the track. The other stayed, spear still low, but it turned sideways to let him by, and spat once at the clay as he passed, which seemed to be custom rather than insult.

Beyond them the track went on.

It did not climb. Alaric had thought the stair would come soon, and it did not come — the timber ribs went on shoring the earth overhead, the roots hung grey, and the passage bent and ran through ground where the moss on the walls came back thick and green and the air turned cooler. The horn goblin led him through it at the same tireless dozen paces, never checking behind.

"Stair is not near yet," it said, reading his step and stride without a look. "First the long run. The old warrens dug deep before the chief's grandsire was born, and part of the deep ground is ours still, and part of it is nobody's." Its voice dropped a little. "You will know when the moss stops."

The tunnel opened out into the long run — a higher passage here, roofed with living root and fall of dark earth, wide enough for two of him abreast, the beaten track worn pale down its middle. Water dripped somewhere off to the left, a slow patient sound. Far ahead the passage went on past what the light reached.

The horn goblin stopped walking.

It stood on the pale track with its head up, small nostrils working, an…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.mossback_warrens","to":815}
**World events:** place+ loc.mossback_warrens.l1_s3 (interior, parent loc.mossback_warrens) · entity.updated {"id":"npc.horn_goblin","set":{"at":"loc.mossback_warrens.l1_s2"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e2_1","set":{"left":{"at":"loc.mossback_warrens.l1_s2","minute":800,"turn":22,"leg":false}}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e2_2","set":{"left":{"at":"loc.mossback_warrens.l1_s2","minute":800,"turn":22,"leg":false}}} · moved → loc.mossback_warrens.l1_s3 · place.updated {"id":"loc.mossback_warrens.l1_s3","set":{"visited":{"turn":22,"minute":800}}} · time +15 (travel) · fact.asserted {"fact":{"id":"f.t22.m44.d2.1","s":"npc.horn_goblin","p":"confirmed_the_chief_s_word_to_the_spearm","o":"in the chief's own mouth, in their tongue, and the pair let Alaric pass unharmed","since":{"turn":22,"minute":815},… · REJECTED leave:world_rule  · REJECTED leave:world_rule  · REJECTED place.reported:dungeon_way  · REJECTED thread:thread_source  · memory.recorded {"memory":{"id":"m.t22.m44.ep","turn":22,"minute":815,"text":"Mossback Warrens › part 3 of level 1: {pc}: \"\"Say your words myself, and you walk me past them.\" I follow the horn goblin toward the two lookouts and speak… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10783,"repaired":false,"deltas":6,"rejected":4,"snaps":[{"seq":1,"type":"expected","rule":"presence","why":"the recorded state keeps mon.mossback_warrens_c1_l1…
**Turn end:** {"at":"loc.mossback_warrens.l1_s3","atName":"part 3 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s2 (part 2 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s3 (part 3 of level 1 < Mossback Warrens); d0 13:20 → d0 13:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —


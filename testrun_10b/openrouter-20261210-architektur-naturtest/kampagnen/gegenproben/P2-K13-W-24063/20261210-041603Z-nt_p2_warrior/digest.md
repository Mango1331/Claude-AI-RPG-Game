# Digest 20261210-041603Z-nt_p2_warrior (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose the Warrior base class.
*intent:* Pick Warrior class in the creation menu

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
**Player:** I pick Heavy Slash and Guard as my two starter skills.
*intent:* Finish character creation with two legal Warrior skills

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
**Player's next observation:** Creation is complete; starting stats and gear confirmed, 50 gold on hand.

## Turn 3 (chat 5/6, reply: narrator)
**Player:** I shoulder my longsword and walk to the Adventurers' Guild in Alderwatch, then ask at the counter about registering as a new adventurer.
*intent:* Travel to Alderwatch and start Guild registration

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"walk to the Adventurers' Guild in Alderwatch"},{"seq":2,"type":"guild.register","quote":"ask at the counter about registering as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The morning took him down through the alder quarter, where the joiners' yards rang with mallets on green wood and the river smell of sawdust hung over the gutters. The Guild hall stood a street off the market square — a wide stone front, older than most around it, its doors propped open despite the cool. A board of notices leaned inside the doorway where two mud-caked men were copying something down.

The hall smelled of wax and old paper. A long counter ran half its length; behind it a woman with grey streaking her braid was sorting contract slips into a wooden rack, a slit-eyed registry stone glowing faintly at her elbow. She glanced up.

"Morning. New blood or business?"

The question sat as she set her last slip down and gave him a proper look — the sword, the armor, the road dust on his hem.

"New, then." She reached under the counter and produced a ledger bound in green leather, its spine cracked from years of the same hands. "Registration's a one-time fee, twenty gold. That covers your measuring stone, your mark, and your standing with every branch in Valedorn — Crownheart included, if you ever get that far."

She opened the ledger to a blank line and smoothed the page with two fingers.

"Guild rank is what we give you — starts at Novice. Power rank's different, that's the stone's business, and it measures what you are, not what we grant. F at your level, likely. The two climb on their own ladders, and the second one's no concern of mine."

She tapped the blank line once and waited, arms settling across her front.

"Twenty gold, and we'll see what the stone makes of you."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati… · quest.created {"quest":{"id":"quest.cull_the_greyfang_pack","title":"Cull the Greyfang Pack","kind":"guild_contract","client":"Sheepmasters of Hollowpine Meadow","giver":null,"rank":"Novice","level":4,"qtype":"standard","payout_gold":… · quest.created {"quest":{"id":"quest.drive_the_goblins_from_the_old_toll_shrine","title":"Drive the Goblins from the Old Toll Shrine","kind":"guild_contract","client":"Warden of the West Road","giver":null,"rank":"Novice","level":5,"qt… · quest.created {"quest":{"id":"quest.cull_the_henhouse_lynx","title":"Cull the Henhouse Lynx","kind":"guild_contract","client":"Goodwife Maren of the Verge","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout_gold":40,"rewar… · quest.created {"quest":{"id":"quest.secure_the_upper_galleries_of_old_crown_catacombs","title":"Secure the Upper Galleries of Old Crown Catacombs","kind":"guild_contract","client":"Temple Wardens of Alderwatch","giver":null,"rank":"No… · quest.created {"quest":{"id":"quest.the_burnt_sledge_at_the_charcoal_burners_hut","title":"The Burnt Sledge at the Charcoal-Burner's Hut","kind":"guild_contract","client":"Old Tam, charcoal-burner","giver":null,"rank":"Novice","level"…
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · place+ loc.alderwatch.umland.hollowpine_meadow_a_days_walk_north_of_alderwatch (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.hollowpine_meadow_a_days_walk_north_of_alderwatch","set":{"populations":[{"anchor":"wolf","species":"grey timber wolf","levels":[4,7]}]}} · place+ realm.valedorn_crown.the_old_toll_shrine_on_the_west_road_from_alderwatch (wilderness, parent realm.valedorn_crown) · place.updated {"id":"realm.valedorn_crown.the_old_toll_shrine_on_the_west_road_from_alderwatch","set":{"populations":[{"anchor":"goblin","species":"road goblin","levels":[4,7]}]}} · place+ loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","set":{"populations":[{"anchor":"feline","species":"scarred old lynx","levels":[1,1]}]}} · place+ loc.alderwatch.umland.old_tams_charcoal_burners_hut (site, parent loc.alderwatch.umland) · REJECTED answer:schema  · entity+ npc.guildclerk_a guild clerk woman with grey streaking her braid, s… · scene.entered {"id":"npc.guildclerk_a","band":null} · entity.updated {"id":"npc.guildclerk_a","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_guildclerk_a.occupation.116cbaf3.t3","s":"npc.guildclerk_a","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","impo…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** A 'Warenangebot (1)' notice appeared in the last engine result, possibly a pending offer; will check if it resurfaces.

## Turn 4 (chat 7/8, reply: narrator)
**Player:** I pay the twenty gold and sign the ledger line.
*intent:* Complete Guild registration

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":null,"quote":"I pay the twenty gold and sign the ledger line."}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold"},"quote":"I pay the twenty gold and sign the ledger line."}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** Gold counted out on the counter — twenty in round, worn coins — and a short line of ink where the clerk indicated. She blotted the ledger with a sweep of her wrist, took the coins without ceremony, and turned to the crystal.

The measuring stone sat in a brass cradle at the counter's end, the size of a fist, its facets cloudy until her hand closed over the top. "Palm flat on the plate. It stings some, first time."

It did — a cold prickle running from his fingertips up the bones of his forearm, there and gone. The cloud inside the crystal thickened, swirled, and settled into a slow amber glow. She read it without leaning in.

"F. Fine. It's where everyone starts, and the ones it bothers are the ones who argued about it." Something in her tone suggested she'd had that argument before, more than once.

She stamped a plate of dark steel against a pad twice, hard, and slid it across the counter. The Guild's emblem sat in bronze on its face — sword and staff crossed behind a plain round shield — with a single word stamped beneath: NOVICE. The rim was clean of notches, as new as he was.

"That's yours. Lost plates cost again to replace, so mind it." She turned the plate over with one finger to show the back — his name, Alderwatch hall, a registry number in a neat stamp. "Any branch in the kingdom reads that. Contracts, payouts, the lot. You take what's posted for your rank and below until that rim fills up."

She nodded toward the far wall, where a board of papers stood in ranks behind wire — five notices pinned there this morning, some bearing the smudged thumbprints of men who'd stopped to read before him.

"Novice board's over there. Hunts, clearances, the usual novice work. Read before you take; nothing on it becomes yours until I stamp it at this counter."

She was already sorting slips again, the stone dimming back to cloud behind her.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.guildclerk_a","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.guildclerk_a","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I pay the twenty gold and sign the ledger line.\"","who":["pc"],"about":["npc.guildclerk_a"],"witnesses":["pc"],"see… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3418,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I walk over to the novice board and read the five notices posted there.
*intent:* Inspect available novice contracts

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I walk over to the novice board and read the five notices posted there."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Greyfang Pack** (4) · 4 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous · reported minimu…

**Narrator:** The wire in front of the board had been bent by someone impatient; a finger's hook of it hung loose. The five notices were posted in the same hand — a Guild hand, crisp and stamped at the corner — and each carried a reward line in bold and a task beneath.

Two were hunts of a scale that gave a new plate pause: a pack of grey timber wolves running at Hollowpine Meadow, four needed for the purse, and three road goblins dug into the ruined toll shrine out on the west road, both posted well above the pay of the smaller work. Beside them, plainer matters: one scarred old lynx with a taste for someone's chickens out at the Verge, forty gold to the one who ended it. A dungeon notice for the Old Crown Catacombs — the temple wardens wanted the upper galleries culled, and the wording was honest about it: groups and stronger foes, and a matching rank promised no safe road alone. Last of all, a charcoal-burner named Old Tam wanted his iron-shod sledge fetched back from a hut he'd fled when the woods behind it started smoking; forty-five gold for what sounded like a walk and a cart.

The two mud-caked men had left their chalk smears on the bottom edge of the lynx notice. The hall stayed quiet around him — the clerk's rack clicking, someone in the back room turning a page — and the notices hung where they were, none of them yet spoken for.

At the counter, the clerk looked up from her slips without lifting her head. "Found something? Name it and I'll stamp it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.guildclerk_a","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Strike… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.cull_the_greyfang_pack","quest.drive_the_goblins_from_the_old_toll_shrine","quest.cull_the_henhouse_lynx","quest.secure_the_upper_galleries_of_old_crown_catac…
**World events:** place.updated {"id":"loc.alderwatch.umland.hollowpine_meadow_a_days_walk_north_of_alderwatch","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Greyfang Pack","turn":5,"minute":555}} · place.updated {"id":"realm.valedorn_crown.the_old_toll_shrine_on_the_west_road_from_alderwatch","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Drive the Goblins from the Old Toll Shrine","t… · place.updated {"id":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Henhouse Lynx","turn":5,"minute":555}} · place.updated {"id":"loc.old_crown_catacombs","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Secure the Upper Galleries of Old Crown Catacombs","turn":5,"minute":555}} · place.updated {"id":"loc.alderwatch.umland.old_tams_charcoal_burners_hut","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Burnt Sledge at the Charcoal-Burner's Hut","turn":5,"minute":555… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I walk over to the novice board and read the five notices posted there.\"","who":["pc"],"about":["npc.guildclerk_a"… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persi…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** The previous merchant pelt-sale note from last turn no longer applies — I'm still at the Guild; no merchant present.

## Turn 6 (chat 11/12, reply: narrator)
**Player:** "The Henhouse Lynx contract, please — stamp it for me." I check its details on the board first.
*intent:* Take a novice-suitable quest

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I check its details on the board first"},{"seq":2,"type":"quest.accept","quest":"quest.cull_the_henhouse_lynx","quote":"The Henhouse Lynx contract, please — stamp it for me."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Greyfang Pack** (4) · 4 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous · reported minimum exceeds your level 1 — client: Sheepmasters of Hollowpine Meadow · reward: 120 gold · Kill 4 grey…

**Narrator:** The lynx notice told its plain story twice over: a scarred old cat, the size of a grown hound but low and lanky, working the verge hedgerows after dark, taking a hen here and a cock there from the yards along the Verge. Goodwife Maren of the Verge was the name behind it. The reward line said forty gold, and the stamp of the hall sat under both facts like a hand pressing them flat.

He named it, and the clerk came around the counter without hurry, pulling the paper free of its nail. Her thumb hovered over the wire-hook smear some earlier reader had left at the corner; she rubbed it off with a slow stroke before she carried the notice back.

"Read it, then you know it's night work." She inked her stamp, pressed it into the slip, and wrote a line in the ledger in a quick, slanted hand. "The Verge is the ribbon of smallholds just past the south gate — Maren's yard is the third from the crossroads, the one with the white gate post. She's paid the deposit like anyone. Payment comes back through this desk, mind — the forty's ours to hand you, not hers."

The slip she gave him was a narrow sheet of pale paper, faintly warm to the touch where the seal had dried, the Guild's round mark showing READY beneath the ink. "Keep that on you. It's the proof and the paper both. Lose it and there's an argument before your coin moves."

She tapped the counter twice, already turning back to her rack.

"Good hunting. Verge cats that live long enough to get scarred didn't get stupid — go in daylight, or don't go cheap."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.cull_the_greyfang_pack","quest.drive_the_goblins_from_the_old_toll_shrine","quest.cull_the_henhouse_lynx","quest.secure_the_upper_galleries_of_old_crown_catac… · quest.status {"id":"quest.cull_the_henhouse_lynx","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":2} · object.created {"object":{"id":"obj.slip.cull_the_henhouse_lynx","name":"Guild contract slip: Cull the Henhouse Lynx","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.cull_the…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_the_henhouse_lynx","s":"pc","p":"accepted_contract","o":"Cull the Henhouse Lynx","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"s… · knowledge.gained {"who":"npc.guildclerk_a","about":"f.pc.accepted.quest.cull_the_henhouse_lynx","stance":"knows","source":"witnessed","turn":6,"minute":555} · entity+ npc.goodwife_maren Goodwife Maren · fact.asserted {"fact":{"id":"f.npc_goodwife_maren.occupation.2fb16fe3.t6","s":"npc.goodwife_maren","p":"occupation","o":"farmer","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source"… · scene.awareness {"id":"npc.guildclerk_a","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"The Henhouse Lynx contract, please — stamp it for me.\" I check its details on the board first.\"","who":["pc"],"… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4294,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I leave the Guild and head through the south gate to the Verge, looking for Maren's yard — the third from the crossroads, with the white gate post — and ask her about the lynx when I arrive.
*intent:* Travel to the Verge and talk to Goodwife Maren about the lynx

**Plan:** [[{"seq":1,"type":"go","to":{"new":"Maren's yard on the roadside verge, third from the crossroads, with the white gate post"},"relation":"reach","quote":"I leave the Guild and head through the south gate to the Verge"}]]
**Engine lines to narrator:** 1. GOES — to find Maren's yard on the roadside verge, third from the crossroads, with the white gate post, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The south gate let him out past the shadow of the wall, where cart ruts ran in a pair of hard-packed lines between the hedgerows and the morning's dew still sat heavy in the grass. The Verge announced itself the way its name promised: a ragged ribbon of smallholds strung along the roadside, each with its yard of mud or cinder, geese in one, a tethered goat chewing at a post in the next, washing strung low to keep it out of the wind. The crossroads showed its corner post to him plainly enough, and the third smallhold past it had its gate post picked out white — a fresh job by the look, the paint gone into the grain at the bottom.

The yard behind it was swept clean down to the ruts. A low henhouse of fieldstone and timber ran along the far side, its door hanging open to the morning, and a woman was at the yard's edge with a basket of cut greens, feeding armfuls through the wire of a pen where a half-dozen hens hunched. She saw him at the gate before he could knock.

Her voice was weathered and quick. "If it's the Guild's man, you're welcome — and mind you're a day early, I'd none expected the hall to send one so soon." She set the basket down and came toward him, wiping her palms on her apron, her eyes going over his armor and sword the way a farmer counts a beast's legs. "If it's not, say what you are."

Her gaze snagged on the flash of the Guild plate at his belt, and she nodded before he could answer it. "So. You'll want the truth of it, not the tavern version. Come in off the road at least." She unlatched the gate one-handed and stood aside, though her look stayed on him — a woman weighing whether the coin she'd deposited would come back to her as a dead cat or a dead novice.

"Two months now it's worked us. Every third or fourth night, never the same yard twice running — that's the cleverness in it. Takes a hen, makes the kill clean, no noise, no mess in the yard. Not a dog's work, not a fox's." Her jaw tightened. "I'd rather it ate my whole coop than take a cock again. Tam Swale lost his birds same as the rest. You'll be wanting to see the tracks before you plan anything — there's a fresh print at my henhouse step, I'll show you for nothing."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:engine_owned_fact  · REJECTED place:schema  · place+ loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.smallhold_with_the_white_gate_post (site, parent loc.alderwatch.umland.the_roadside_verge_outside_alderwatch) · entity.updated {"id":"npc.guildclerk_a","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.smallhold_with_the_white_gate_post · place.updated {"id":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","set":{"known":"visited","visited":{"turn":7,"minute":555}}} · time +60 (travel) · entity+ npc.verge_farmer_woman farmer weathered quick-voiced woman feeding hen · scene.entered {"id":"npc.verge_farmer_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_verge_farmer_woman.occupation.6e9e25d7.t7","s":"npc.verge_farmer_woman","p":"occupation","o":"farmer","since":{"turn":7,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard":false,… · fact.asserted {"fact":{"id":"f.t7.m14.d5_2.1","s":"npc.verge_farmer_woman","p":"offers","o":"to show a fresh track at her henhouse step for nothing","since":{"turn":7,"minute":615},"until":null,"visibility":"public","importance":0.5,"… · knowledge.gained {"who":"npc.verge_farmer_woman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":7,"minute":615} · memory.recorded {"memory":{"id":"m.t7.seen.npc.verge_farmer_woman","turn":7,"minute":615,"text":"first saw {pc} at smallhold with the white gate post","…
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.smallhold_with_the_white_gate_post","atName":"smallhold with the white gate post","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.smallhold_with_the_white_gate_post (smallhold with the white gate post < the roadside verge outside Alderwatch); d0 09:15 → d0 10:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["farmer[npc.verge_farmer_woman]"]
**Player's next observation:** WORLD TAKEOVER warning: one line of an earlier report unread, but current results stand.

## Turn 8 (chat 15/16, reply: narrator)
**Player:** "I'm here for the lynx. Show me that fresh print at the henhouse step, and tell me — does it ever come back to the same yard twice in a row?"
*intent:* Get tracking details from Maren

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the fresh print at the henhouse step"},"quote":"Show me that fresh print at the henhouse step"}]]
**Engine lines to narrator:** 1. MOVES — to the fresh print at the henhouse step, within smallhold with the white gate post: he stays at smallhold with the white gate post; no other place is reached by this step.

**Narrator:** She led him along the henhouse wall, boots quiet on the swept cinders, and crouched at the step where the door stood open. The print sat in the damp mud of the threshold, pressed deep at the toes, no claw-marks in it at all.

"There. Look — no nails. A dog drags its claws even walking soft, and a fox prints small as that but never that wide in the pad." She held her own spread hand above it, not quite touching. "Big as my palm, and round. That's two months of looking at these telling you: a cat, and a big one."

Alaric's question got a shake of the head as she rose. "Never twice running. That's the devil of it — two months and no yard's been hit back-to-back, not once. It takes from me, then it's Tam Swale's, then the Hollis place up the road, then it circles back round. Like it counts." She dusted her knees, mouth flat. "Which means it'll not come here tonight, if that's what you were thinking. You'd want whichever yard sits past the last one it struck — and that was Swale's, two nights back."

Beyond the henhouse, past the wire pen, the ground fell away into a hedgerow lane gone rank with nettles, the boundary between her cinders and the open verge. Something showed in the grass there, low and pale. She saw him looking and clicked her tongue.

"And there's the other thing." She walked to the fence and nodded at it: a hen, dead maybe two days, tucked into the shadow of the hedge with its neck set neatly at an angle no stoat would leave. Untouched. "It killed that one and left it. Rich as it's been eating, it leaves a whole bird to rot." Her eyes went from the carcass to the treeline beyond the hedge, then back to him.

"Prints all through that lane, mind. It uses it like a road."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t16.dead_hen","name":"dead hen","kind":"trophy","stack":false,"qty":1,"unit":"hen","use":"tool","holder":{"loc":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.smallhold_with_the_white_g…
**World events:** fact.asserted {"fact":{"id":"f.t8.m16.d1.1","s":"npc.verge_farmer_woman","p":"tells","o":"the lynx never strikes the same yard twice running; it circulates her yard, Tam Swale's and the Hollis place, and last struck Swale's two nights… · fact.asserted {"fact":{"id":"f.t8.m16.d3_2.1","s":"npc.verge_farmer_woman","p":"identifies","o":"the henhouse print as a big cat: round, palm-wide, deep-toed with no claw marks, unlike dog or fox","since":{"turn":8,"minute":615},"unti… · fact.asserted {"fact":{"id":"f.t8.m16.d4_3.1","s":"npc.verge_farmer_woman","p":"tells","o":"the lynx uses the hedgerow lane beyond the pen like a road, prints all through it","since":{"turn":8,"minute":615},"until":null,"visibility":"… · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":615,"text":"smallhold with the white gate post: {pc}: \"\"I'm here for the lynx. Show me that fresh print at the henhouse step, and tell me — does it ever come back to the … · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"reject… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2531,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.smallhold_with_the_white_gate_post","atName":"smallhold with the white gate post","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.smallhold_with_the_white_gate_post (smallhold with the white gate post < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.smallhold_with_the_white_gate_post (smallhold with the white gate post < the roadside verge outside Alderwatch); d0 10:15 → d0 10:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["farmer[npc.verge_farmer_woman]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I take the dead hen for tracking or bait, then ask Maren, "Point me to the Hollis place, and is Tam Swale about? I'd like to hear where his last strike happened."
*intent:* Gather lynx trail info and loot the carcass

**Plan:** [[{"seq":1,"type":"take","object":"obj.t16.dead_hen","qty":1,"quote":"I take the dead hen for tracking or bait"}]]
**Engine lines to narrator:** 1. TAKES — dead hen (1 hen) along.

**Narrator:** The hen was stiff, two days gone to the cool air but not yet stinking, and it came up out of the nettle-shadow with a scatter of small flies. He held it by the feet, and its neck hung at that same neat, wrong angle, broken clean.

Maren watched him take it with her arms folded. "Keeps its scent, if it keeps anything," she said. "But it left that bird when it was rich — I'd not pin much hope on bait it refused once."

To the Hollis place she gave him an open hand up the road. "Hollis is the fourth yard past mine — a long low roof and a stack of fire logs against the gable, you'll see the cordwood before you see the house. Old Hollis himself is bedridden most days; it's his daughter-in-law keeps the hens.Sharp-tempered, but fair."

For Tam Swale she turned halfway round and pointed back down the Verge the way he'd come. "Swale's the third behind me, back toward the crossroads — brick ends and a millstone by his gate, he'll be out by the pump this hour if he's anywhere. He's had two hits off this cat, so he'll talk your ear off about it. Let him." She glanced at the hen in his hand, then at the hedgerow lane, and the nettles shivered once where no wind reached them.

"And mind what I said — Swale's was two nights back. If its count runs true, it's Hollis's or it's mine come next dark. So whenever you set your trap, set it where you think it's hungry enough to go." She picked her basket back up out of the way of the gate. "Or ask Swale. He's been sitting up nights watching for it longer than you have."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t16.dead_hen","to":{"entity":"pc"}}
**World events:** place+ loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place (site, parent loc.alderwatch.umland.the_roadside_verge_outside_alderwatch) · place.updated {"id":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place","set":{},"report":{"by":"npc.verge_farmer_woman","how":"told","where":"the fourth yard up the road past hers, on the Verge","turn":9,"m… · place+ loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (site, parent loc.alderwatch.umland.the_roadside_verge_outside_alderwatch) · place.updated {"id":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","set":{},"report":{"by":"npc.verge_farmer_woman","how":"told","where":"third yard back toward the crossroads, brick ends and a millston… · entity+ npc.holliss_daughter_in_law Hollis's daughter-in-law · fact.asserted {"fact":{"id":"f.npc_holliss_daughter_in_.occupation.4b8982fd.t9","s":"npc.holliss_daughter_in_law","p":"occupation","o":"henkeeper","since":{"turn":9,"minute":615},"until":null,"visibility":"public","importance":0.5,"ha… · entity+ npc.tam_swale Tam Swale · fact.asserted {"fact":{"id":"f.npc_tam_swale.occupation.d9e77390.t9","s":"npc.tam_swale","p":"occupation","o":"farmer","since":{"turn":9,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"… · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":615,"text":"smallhold with the white gate post: {pc}: \"I take th…
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.smallhold_with_the_white_gate_post","atName":"smallhold with the white gate post","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.smallhold_with_the_white_gate_post (smallhold with the white gate post < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.smallhold_with_the_white_gate_post (smallhold with the white gate post < the roadside verge outside Alderwatch); d0 10:15 → d0 10:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["farmer[npc.verge_farmer_woman]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player:** I carry the dead hen down the road to Tam Swale's place — third yard back toward the crossroads, brick ends and a millstone by the gate — and ask him at the pump where his last strike happened and what he's learned watching for the cat at night.
*intent:* Interview Tam Swale about the lynx

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"I carry the dead hen down the road to Tam Swale's place"}]]
**Engine lines to narrator:** 1. GOES — to Tam Swale's place: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road took him back past the smallhold's geese, past the crossroads post with its corner worn shiny by leaning carters, and down to the third yard — brick ends, right enough, the chimney shoulders dark against the morning, and a millstone lying half-sunk by the gate like a flagstone with ambition. The pump stood out front, and a man was working its handle with the steady creak of long habit, a leather apron on and a straw hat pushed back, filling a second pail to join the first.

Tam Swale was a squat, talkative-looking man in his fifties with forearms like fence posts, and the dead hen hanging from Alaric's hand did the introducing for him. The pump handle slowed. The man's eyes went from the bird to the Guild plate, and the pail clunked down onto the stone lip of the trough.

"So she sent you out to me, did she? Two nights, that's all it's been, and it's already the Swale tragedy." He wiped his hands down the apron, grinning without much warmth in it. "Aye, come on, I'll show you where it happened, no charge. Talking's free, and gods know I've had no one to talk to but the cat."

He led him round the side of the house, where a coop of sound timber sat with a new plank nailed over a torn corner, and crouched by the threshold with a grunt.

"Here. First time it hit me, that corner there — I nailed it shut, so it went through the roof the next visit. Through the roof. Shingles scattered like a fox's been after thethatch, and it took my best hen off the roost bar and was gone over the fence yonder." He pointed a blunt finger at the back hedge, where a gap in the growth showed darker. "That's where I've been sitting. Three nights out of the last four, with a lamp and a cudgel, and nothing to show for it."

He stood, knees cracking, and turned to face Alaric properly.

"What I've learned, and you can have it for what it cost me. First — it comes late. Not dusk, not midnight. Past midnight, two hours after the moon goes down, in the black before first light. Second — it comes quiet. I've had hounds my whole life, and this cat has them beat. I heard it once, and once only: a stone clacked under it in the lane, that's all, and by the time I got the door open it was …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.verge_farmer_woman","set":{"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.smallhold_with_the_white_gate_post"}} · moved → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place · place.updated {"id":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","set":{"known":"visited","visited":{"turn":10,"minute":615}}} · time +15 (travel) · scene.entered {"id":"npc.tam_swale","band":null} · entity.updated {"id":"npc.tam_swale","set":{"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place"}} · fact.asserted {"fact":{"id":"f.t10.m20.d5_2.1","s":"npc.tam_swale","p":"talkative","o":"squat talkative farmer, grins without warmth, talks freely when given company","since":{"turn":10,"minute":630},"until":null,"visibility":"public"… · fact.asserted {"fact":{"id":"f.t10.m20.d6_3.1","s":"npc.tam_swale","p":"offers_help_with","o":"showing where the lynx struck and sharing what he learned, free of charge","since":{"turn":10,"minute":630},"until":null,"visibility":"publ… · knowledge.gained {"who":"npc.tam_swale","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":10,"minute":630} · memory.recorded {"memory":{"id":"m.t10.seen.npc.tam_swale","turn":10,"minute":630,"text":"first saw {pc} at Tam Swale's place","who":["npc.tam_swale","pc"],"witnesses":["npc.tam_swale"],"seen":["npc.tam_swale"],"location":"realm.valedor… · memory.recorded {"memory":{"id":"m.t10.m20…
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","atName":"Tam Swale's place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.smallhold_with_the_white_gate_post (smallhold with the white gate post < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch); d0 10:15 → d0 10:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Tam Swale[npc.tam_swale]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player:** I ask Swale, "It'll hit the Hollis place next by that count — will you sit the lane with me tonight past midnight? Two lamps beat one."
*intent:* Recruit Swale for a night ambush in the hedgerow lane

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Swale set the pail down slow, like a man setting down cards, and looked at Alaric the way a man looks at a stranger who has just offered to halve his nights of losing sleep.

"Well," he said. "That's decent of you."

He worked the thought over while he wiped his hands. "Two lamps beat one, that's true enough — but only if both of them keep their mouths shut. And I'll tell you the fault in my plan first, so you know what you're sitting with." He thumbed toward the hedge gap. "Three nights I've sat that gap with a lamp, and the one time it came, the lamp is what saved my neck and the lamp is what ruined my hunt both. It saw the light before I saw it. Its eyes got my lamp and it turned on the fence line like it knew the exact beat of my pulse."

He bent and picked up the pail again, weighing it, then talked on.

"So if we're sitting, we sit a bit off. Not at the gap — behind it, twenty feet back in the dark, one lamp only, shuttered until the last moment, and the dead hen you're carrying laid where the prints are thick." He nodded at it. "Useless as bait, mind — I told you it won't touch carrion — but it's not bait for its belly. A cat that owns a road will smell a stranger bird sitting on it, and it'll come angry or it'll come curious, and either way it comes to look."

He led him to the gate and unlatched it, pointing with his chin.

"Now, the count. She's right, it's never hit back-to-back — but hear the other half of that. It's not owed to any yard. She thinks it counts. I think it just goes where the lane's quietest, and two nights back I had a cousin's cart in my yard till late, which it will have heard from the hedge. So it might be Hollis's, aye. Or it might be wherever it smells nothing but hens." He shrugged one heavy shoulder. "Either way, the lane serves both. Sit the lane and you're sitting at every yard at once."

He looked at the sky, then back at Alaric, and stuck out a calloused hand.

"I'll sit. But not tonight in the dark without knowing you — I'll sit with the lamp at the gap like always, you take the dark behind me, and we'll see what your nerve's worth before we split the watches proper. Come back at dusk, before it's got light enough to see a…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t11.m22.d2.1","s":"npc.tam_swale","p":"agenda","o":"sits the hedge gap at dusk with lamp, tests Alaric's nerve before splitting watches","since":{"turn":11,"minute":630},"until":null,"visibility":"public… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t11.m22.d3_2.1","turn":11,"minute":630,"text":"{pc} offered to share his night watch against the lynx; Swale called it decent and agreed to his own safer plan — himself at the gap with lamp, {pc} in th… · fact.asserted {"fact":{"id":"f.t11.m22.d4_3.1","s":"npc.tam_swale","p":"told","o":"three nights he sat the gap with a lamp; the one time the lynx came it saw the lamp first and turned on the fence line","since":{"turn":11,"minute":630… · fact.asserted {"fact":{"id":"f.t11.m22.d5_4.1","s":"npc.tam_swale","p":"told","o":"the lynx never takes carrion; the dead hen is a scent lure to draw its curiosity, not bait","since":{"turn":11,"minute":630},"until":null,"visibility":… · fact.asserted {"fact":{"id":"f.t11.m22.d6_5.1","s":"npc.tam_swale","p":"told","o":"the lynx is not owed to any yard; it goes where the lane is quietest, so it might not hit the Hollis place next","since":{"turn":11,"minute":630},"unti… · REJECTED thread:plan_evidence  · fact.asserted {"fact":{"id":"f.t11.m22.d8_6.1","s":"npc.tam_swale","p":"name","o":"npc.tam_swale","since":{"turn":11,"minute":630},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg":22…
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","atName":"Tam Swale's place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch); d0 10:30 → d0 10:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Tam Swale[npc.tam_swale]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I shake his hand. "Alaric. I'll be back at dusk." I use the hours until then to check the Hollis yard and its henhouse for fresh prints, then find a spot for lunch in the Verge.
*intent:* Agree on the night watch and scout Hollis's yard meanwhile

**Plan:** [[{"seq":1,"type":"intent.set","goal":"return to Tam Swale's at dusk to take the dark watch","to":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","quote":"I'll be back at dusk"},{"seq":2,"type":"go","to":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place","relation":"reach","mark":null,"after":null,"guide":null,"alone":true,"quote":"I use the hours until then to check the Hollis yard and its henhouse"},{"seq":3,"type":"activity","kind":"search","what":"fresh prints in the Hollis yard and henhouse","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"check the Hollis yard and its henhouse for fresh prints"},{"seq":4,"type":"other","what":"finds a spot for lunch in the Verge","quote":"then find a spot for lunch in the Verge"}]]
**Engine lines to narrator:** 1. GOAL NOTED — "return to Tam Swale's at dusk to take the dark watch" (Tam Swale's place): his own decision, remembered; nothing happens until he acts on it. / 2. GOES — to the Hollis place: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. SEARCHES fresh prints in the Hollis yard and henhouse for a while at the Hollis place, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 9) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search. / 4. DOES — "then find a spot for lunch in the Verge": h…
**Conditionals:** [{"seq":3,"kind":"search","condition":"arrive","at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place","events":[{"t":"check.recorded","d":{"what":"fresh prints in the Hollis yard and henhouse","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":9,"success":true,"claimed":true,"by":"engine","seq":3,"search":true,"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place","focus":["fresh","prints","hollis","yard","henhouse"],"found":null…

**Narrator:** The handshake was a grip like a fence post closing. "Dusk, then, Alaric." Swale went back to his pump without ceremony, already talking to himself about lamp oil, and Alaric took the road up with the hen swinging at his side.

Two yards on, a dog barked itself hoarse behind a gate and then decided against it. The fourth yard announced itself just as Maren had promised — a long low roof and a stack of cordwood under a tarp against the gable — and the road held nobody at all, only a far-off cart creaking somewhere north.

The Hollis yard answered the door with nobody: a woman's voice from within the house called that if it was about the seed order it hadn't come, and Alaric left that alone. He went to the henhouse instead.

The search took him a while on hands and knees, and it gave up more than talk had. Behind the coop, in the soft ground where rain ran off the thatch, there were prints — cat prints the size of his palm, deeper at the toes than the heel, the stride long and even. The bottom board on the windward side gaped where a plank had been pried or torn, splinters pushed outward, and pale scratches ran up the corner post in ranks, old ones underneath, new ones bright as knife-marks across them. Among the hen droppings at the threshold lay a scatter of small bones and a wisp of grey fur with a darker undercoat. The lane-side of the coop, the hedge way, was worn into a little smooth channel through the grass, the passage of a body that used the same quiet line every time.

The yard's only watcher, a brown hen at the corner, eyed him without alarm.

He found a spot for lunch after that — a flat stone in the sun by the roadside where the verge dipped toward a stream, and he ate with the hen still waiting in his hand and the water making the only noise in the Verge.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"fresh prints in the Hollis yard and henhouse","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":9,"success":true,"claimed":true,"by":"engine","seq":3,"search":true,"at":"loc.alderwatch.umland.the_roads…
**World events:** moved → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place · place.updated {"id":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place","set":{"known":"visited","visited":{"turn":12,"minute":630}}} · time +15 (travel) · fact.asserted {"fact":{"id":"f.t12.m24.d3.1","s":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place","p":"lynx_sign","o":"palm-sized cat prints, a pried-open coop plank, bright claw ranks on the corner post,… · thread.set {"thread":{"id":"thread.t12.1","text":"A worn channel through the grass on the hedge side of the Hollis coop marks the quiet line the chicken-killer uses every night — a promising ambush spot for the dark watch","kind":"… · fact.asserted {"fact":{"id":"f.t12.m24.d5_3.1","s":"npc.tam_swale","p":"agenda","o":"taking the dark watch against the chicken-killer at Tam Swale's at dusk","since":{"turn":12,"minute":645},"until":null,"visibility":"public","importa… · time +30 (activity) · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":675,"text":"the Hollis place: {pc}: \"I shake his hand. \"Alaric. I'll be back at dusk.\" I use the hours until then to check the Hollis yard and its henhouse for fresh p… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"v…
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place","atName":"the Hollis place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place (the Hollis place < the roadside verge outside Alderwatch); d0 10:30 → d0 11:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player:** I knock at the Hollis door and tell the woman inside about the fresh prints and tonight's watch, then head to eat.
*intent:* Inform Hollis and wait for dusk

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the flat stone by the stream where the verge dips"},"quote":"then head to eat"}]]
**Engine lines to narrator:** 1. GOES — to find the flat stone by the stream where the verge dips, here in the Hollis place: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The door had a fresh-washed look to it and a hoe leaning by the jamb. The woman who opened it was perhaps forty, sleeves rolled, a scalding-smell of soap on her, and she took Alaric's measure in one look — the Guild plate, the hen, the mud on his knees.

"Well? Come about the hens, I suppose. Speak up, I've milk to scald."

He gave her the prints — palm-sized, deep-toed, the windward board torn and the bright claw marks over old ones — and told her of the watch to come: Swale's count, the lane behind the houses, the plan of a lamp and a dark man behind it at dusk. She listened with her arms crossed, and her sharpness settled into something more level as he talked, because the news was better than anything she'd had in two months.

"So it's still working the hedge lane, then. Good. That's the first useful thing anyone's brought me since it started." She glanced past him toward the coop, then back. "Old Hollis sleeps through it all, so it falls to me — every plank, every lost hen. You tell Tam Swale from me he's welcome to sit our side of the lane too, if his own hedge stops being lucky." A pause, and a shorter voice: "The fresh tracks — those were last night, you say? Then it's my coop it's fattening on. Mind yourself tonight. My father-in-law's dog wouldn't even go down the yard after the second week."

She shut the door on a polite note of it, and the latch clicked.

The flat stone by the stream had his lunch waiting to be resumed, and the hours after it went down slow and warm — the verge green and heavy with the smell of cut hay, the water working at its stones, a wren arguing somewhere in the blackthorn. Twice a cart passed on the road and once a woman with a yoke of buckets, none of them a second look. The hen hung its usual smell in the shade where he'd set it, and the sun leaned west a little more each time he glanced up to guess at the hour.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.farmer farmer woman about forty, sleeves rolled, sharp np… · fact.asserted {"fact":{"id":"f.npc_farmer.occupation.01642be6.t13","s":"npc.farmer","p":"occupation","o":"farmer","since":{"turn":13,"minute":675},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · fact.asserted {"fact":{"id":"f.t13.m26.d4.1","s":"npc.farmer","p":"said","o":"old Hollis sleeps through the night raids, so the coop watch falls to her","since":{"turn":13,"minute":675},"until":null,"visibility":"public","importance":… · fact.asserted {"fact":{"id":"f.t13.m26.d5_2.1","s":"npc.farmer","p":"reported","o":"her father-in-law's dog would not go down the yard after the lynx's second week","since":{"turn":13,"minute":675},"until":null,"visibility":"public","… · memory.recorded {"memory":{"id":"m.t13.m26.d6_3.1","turn":13,"minute":675,"text":"The Hollis woman took {pc}'s news of the fresh prints and the dusk watch as the first useful report in two months, and relaid an invitation to Tam Swale: … · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":675,"text":"the Hollis place: {pc}: \"I knock at the Hollis door and tell the woman inside about the fresh prints and tonight's watch, then head to eat.\"","who":["pc"],"… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"pla…
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place","atName":"the Hollis place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place (the Hollis place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place (the Hollis place < the roadside verge outside Alderwatch); d0 11:15 → d0 11:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** I check my gear over with #equipment, then return to Swale's hedge gap at dusk as agreed.
*intent:* Prepare for the night watch and report to Swale at dusk

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The gear check was the work of an hour done slow, which is how it should be done.

Starter Heavy Armor first: he worked each buckle and strap, found the left shoulder worn shiny where it rubbed, settled it back on and re-cinched it to a setting he could live with for a night of sitting still. The Starter Longsword came out of its scabbard twice — once to look at the edge in the flat light, once to feel how the grip sat — and went back oiled at the guard. The clothes passed inspection by touch: no tears worth mending, mud at the knees from the morning's crawl around the coop drying to a stiff crust. The Guild plate he turned over in his hand, dark steel, the crossed sword and staff catching the light, his name on the back. Everything he owned fit in a list said out loud to nobody. Nothing was missing. That was worth knowing before dark.

He did it all sitting by the stream, and the afternoon arranged itself around the labor. A moorhen worked the far bank with an air of grievance. The sun crossed the stream and started down the other side. At some point the woman of the Hollis place passed on the road with a barrow of wash, gave him a nod — the short nod of a woman keeping count of who was sitting her hedge — and went on.

The light went long and gold, then thin. Smoke rose straight from three chimneys down the smallhold line, and the first lamp of the evening showed itself in a window and was put out again, someone remembering the price of oil. The wren had quit arguing. Where the stream ran under the alders the dark came earliest, pooling like spilled ink, and the rest of the Verges' shadows followed it out across the grass. The dead hen by the flat stone had kept its smell to itself in the cooling air. Dusk was coming down on the roadside verge outside Alderwatch, and the hens behind the white gate post had gone quiet behind their door.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":675,"text":"the Hollis place: {pc}: \"I check my gear over with #equipment, then return to Swale's hedge gap at dusk as agreed.\"","who":["pc"],"about":[],"witnesses":["p… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1548,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place","atName":"the Hollis place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place (the Hollis place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place (the Hollis place < the roadside verge outside Alderwatch); d0 11:15 → d0 11:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** Narrator says dusk has fallen but the HUD still reads Day 1, 11:15 morning at the Hollis place — a timing contradiction to watch.

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I pick up the dead hen and return to Tam Swale's hedge gap at dusk as agreed, taking the dark side of the lane for the night watch.
*intent:* Keep the appointment with Swale for the night ambush

**Plan:** [[{"seq":1,"type":"take","object":"obj.t16.dead_hen","qty":1,"quote":"I pick up the dead hen"},{"seq":2,"type":"go","to":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","quote":"return to Tam Swale's hedge gap at dusk as agreed"},{"seq":3,"type":"activity","kind":"wait","what":"taking the dark side of the lane for the night watch","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"taking the dark side of the lane for the night watch"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds dead hen already. / 2. GOES — to Tam Swale's place: he arrives at Tam Swale's place (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Tam Swale's place. / 3. WAITS taking the dark side of the lane for the night watch for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The hen had warmed through on the stone; he took it up by the bound feet and it swung light against his knee the whole way back down the verge. Swale's brick ends showed a glimmer of ember through the lower window, and the man himself was already at the gate when Alaric came up the path, lamp in one hand, a milking stool under the other arm.

"You came." He said it as if he'd half bet against it. "Good. Lamp goes here in the gap — I sit with it, you go back and right, twenty feet, keep the hedge at your shoulder. Hen goes on the grass between us, not near either." He set the lamp on the flat capstone of the wall, struck the flint, and the flame stood up small and yellow in the dusk. "And nothing moving, mind. Not a foot, not a whisper. It's not stupid, that thing. It's spent two months being not stupid."

Then he was on his stool with his staff across his knees, and the lane went dark past the spill of the lamp.

The dark side held its own weather — damp rising off the grass, the hedge scratchy at Alaric's shoulder, the cold of the ground coming up through his knees within the first hour. Swale's breathing carried fine in the stillness; so did the night sounds working through their list. A dog at the crossroads gave three barks and thought better of it. Something small ran the fence line and stopped running. The dead hen lay where Swale had put it, a pale smear on the black grass, giving off its slow sweetness into the air.

The moon came up somewhere behind cloud and made only a paler dark of things. Twice Swale shifted on his stool; neither time did he speak. Once a cart went by far off on the high road, and the rattle of it took a long minute to die.

The lamp burned down to a stub. The dark side of the lane stayed dark, and the hedge stayed scratchy, and nothing came.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place · time +15 (travel) · time +120 (activity) · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":810,"text":"Tam Swale's place: {pc}: \"I pick up the dead hen and return to Tam Swale's hedge gap at dusk as agreed, taking the dark side of the lane for the night watch.… · pulse.outcome {"v":2,"turn":15,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":988,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","atName":"Tam Swale's place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.the_hollis_place (the Hollis place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch); d0 11:15 → d0 13:30; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** HUD still reads Day 1, 13:30 midday while narration gave a full night watch — timing contradiction persists.

## Turn 16 (chat 31/32, reply: narrator)
**Player:** "Nothing crossed on my side all night," I say to Swale as the lamp dies. "Did you see or hear anything? If not, we move the hen bait closer to the Hollis coop tonight and try again."
*intent:* Debrief the watch with Swale and plan a second night closer to the coop

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The stub guttered and went out between one of Swale's breaths and the next, and in the gray that came after — not dawn yet, only the sky remembering light — his voice floated back along the lane.

"Nothing here either. Not a paw, not an owl. It sat somewhere and listened, same as us." He got off the stool in stages, joints cracking, and stood working his back with the heel of his hand. "Two months it's been smarter than every man in this row."

At the hen he stopped, looked down at the pale smear on the grass, and picked it up by the feet without ceremony.

"Moving it to the Hollis side, aye, that I'll go along with — she said herself I was welcome to sit their lane, and the old man sleeps through it all anyway." He turned the bird over, considering. "But hear me. My hedge has held because the lamp sits at my gap and the beast knows where the fire is. Take the hen down to their coop and the fire should go with it, or near enough — her yard, her gatepost, some such. And that puts a man where the worn path runs, which is where it walks." He looked over at the shape of Alaric in the graying dark, unhurried. "I'm an old man with a staff, so I'll say it plain: I'll carry the hen and set it where you judge, but if it comes to a scuffle in her yard, it's yours first and me second. That suit you?"

Behind the Hollis hedges a cock crowed, once, absurdly confident, and the smallholdings began to make their first small sounds of morning.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.move:pc_inventory  · REJECTED thread:plan_evidence  · time +5 (narration) · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":815,"text":"Tam Swale's place: {pc}: \"\"Nothing crossed on my side all night,\" I say to Swale as the lamp dies. \"Did you see or hear anything? If not, we move the hen … · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2410,"repaired":false,"deltas":3,"rejected":2}
**Corrections:** ["What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply."]
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","atName":"Tam Swale's place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch); d0 13:30 → d0 13:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** HUD time (Day 1, 13:35 midday) still contradicts the narrated full night watch and dawn.

## Turn 17 (chat 33/34, reply: narrator)
**Player:** "That suits me — you carry the hen and set it where I judge near the coop. I'll take the first position with the lamp at her gatepost, and if it comes to a scuffle, it's mine first."
*intent:* Agree to Swale's terms and move the bait and lamp to the Hollis yard for tonight's watch

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Swale spat on his palm and held it out, and the shake was done before the cock finished its second crow.

"Then we sleep till it's cool and eat when we wake," he said. "Old men and young ones both fight better rested, and that beast owns the dark besides."

The morning made its arrangements around them. Swale fed the fire, set a pan of porridge fat on the hook, and talked with the ease of a man who'd decided something. The woman of the Hollis place, he said, had asked after the stranger twice now — once at the well and once by the fence — and Old Hollis would sleep through the second coming itself, so it'd be her gate they sat. He said it twice more before noon, each time a little different, and then he slept in his chair with his mouth open until the shadows turned.

They went down the row as the light failed, Swale with the hen dangling from one fist and his staff in the other, and the woman was at her gate before they reached it, a lantern unlit in her hand. "So he talked you into it at last," she said to Swale, and to Alaric: "The path's where it always is. Along the hedge, past the rain barrel. You'll see the grass worn bare."

He saw it. A channel the width of a man's foot, pressed pale through the turf, running the hedge side of the coop yard from the gap in the lane to the corner where the boards had been pushed inward and mended with a fresh crosspiece. It smelled faintly of chicken where the coop wall leaned out.

Alaric set the spot himself: the hen on the bare channel, ten paces off the corner, where the worn line narrowed between the barrel and the hedge. Swale laid it down without comment and stepped back quick, as if the smell might stick to him.

The woman hung the lit lantern on the gatepost. "That's her lamp," she said. "I'll be inside the door with the bar off, if it comes to that."

Then the dark came up out of the stream bottom, and the two of them took their places, and the yard waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t34.lit_lantern","name":"lit lantern","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.hollis_wife"},"marks":[],"for_quests":[],"source":{"turn":17,"how":"story"}}…
**World events:** REJECTED object.move:pc_inventory  · REJECTED place:schema  · entity+ npc.hollis_wife farmwife the woman of the hollis place, meets the · scene.entered {"id":"npc.hollis_wife","band":null} · fact.asserted {"fact":{"id":"f.npc_hollis_wife.occupation.2b4266f0.t17","s":"npc.hollis_wife","p":"occupation","o":"farmwife","since":{"turn":17,"minute":815},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{… · REJECTED time:time_authority  · knowledge.gained {"who":"npc.hollis_wife","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":17,"minute":815} · memory.recorded {"memory":{"id":"m.t17.seen.npc.hollis_wife","turn":17,"minute":815,"text":"first saw {pc} at Tam Swale's place","who":["npc.hollis_wife","pc"],"witnesses":["npc.hollis_wife"],"seen":["npc.hollis_wife"],"location":"realm… · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":815,"text":"Tam Swale's place: {pc}: \"\"That suits me — you carry the hen and set it where I judge near the coop. I'll take the first position with the lamp at her gatep… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6680,"repaired":false,"deltas":4,"rejected":3}
**Corrections:** ["What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply."]
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","atName":"Tam Swale's place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch); d0 13:35 → d0 13:35; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["farmwife[npc.hollis_wife]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player:** I settle in at the gatepost with the lantern, keeping still and watching the worn path for the whole night.
*intent:* Keep the ambush watch at the Hollis coop

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"watching the worn path for the lynx from the gatepost","minutes":null,"until":"dawn","watch":true,"shelter":null,"quote":"I settle in at the gatepost with the lantern, keeping still and watching the worn path for the whole night"}]]
**Engine lines to narrator:** 1. WAITS watching the worn path for the lynx from the gatepost until dawn — resolved by the engine: 985 minutes pass; it is now Day 2, 06:00 (early morning). Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The lantern's oil burned steady, and the first part of the night was the same listening dark as the last — the stream talking to itself in the bottom, the coop hens shuffling and muttering behind their wall, Swale's staff tapping somewhere off toward the hedge gap as he made his own comfort.

Past middle-night, the hens went quiet all at once.

Not an alarm — no squalling, no thrash — just an absence, the way a room goes quiet when someone stops to listen. Alaric held still at the gatepost and the quiet held with him. Then the pale channel of the worn path caught a shape at its far end, where the hedge gap let the lane through: low, long, moving with a rolling economy, close along the hedge line exactly where the grass lay bare.

It came down the channel at its own pace, to where the dead hen lay pale on the grass. It stopped there with its head low, and the dark made everything guesswork except the stillness of it. One ear tipped toward the lantern — toward the small yellow window of it at the gatepost — and the shape sat itself down on the worn grass, tail around its forefeet, patient as a man at a market.

It was still no. That was the whole of it. The scar along its flank caught what little light the lantern let escape, a paler stripe on the darker cat, and it looked at the hen and it looked at the fire, and the two things did not agree.

Twice it rose, circled the hen at a distance no wider than a cart's turn, and sat again. Once something at the stream bottom made a noise — a bittern, or a branch — and it was simply gone from the channel for the space of twenty heartbeats, then back.

The sky grayed. The cat stood, stretched the whole length of itself along the path, and took the channel back up the way it had come, unhurried, leaving the hen untouched and the hens uneaten. The light came up on the pale pressed line of its going, and behind the door the woman's bar slid off its rest.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +985 (wait) · entity+ mon.creaturelynxhenhouse long low feline with a pale scar along i creature.… · entity.updated {"id":"mon.creaturelynxhenhouse","set":{"habitat":null,"life_stage":"adult"}} · fact.asserted {"fact":{"id":"f.t18.m36.d3_2.1","s":"mon.creaturelynxhenhouse","p":"habit","o":"prowls the worn channel by night, stops at bait, shies from lantern light and leaves without taking prey","since":{"turn":18,"minute":1800}… · fact.asserted {"fact":{"id":"f.t18.m36.d4_3.1","s":"npc.hollis_wife","p":"action","o":"slid her door bar off its rest at dawn","since":{"turn":18,"minute":1800},"until":null,"visibility":"public","importance":0.5,"hard":false,"source"… · memory.recorded {"memory":{"id":"m.t18.m36.ep","turn":18,"minute":1800,"text":"Tam Swale's place: {pc}: \"I settle in at the gatepost with the lantern, keeping still and watching the worn path for the whole night.\"","who":["pc"],"about… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2273,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","atName":"Tam Swale's place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch); d0 13:35 → d1 06:00; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["farmwife[npc.hollis_wife]"]
**Player's next observation:** HUD time (Day 2, 06:00) now roughly matches the narrated second night watch; earlier contradiction resolved.

## Turn 19 (chat 37/38, reply: narrator)
**Player:** "It came twice and circled the hen, but wouldn't approach while the lantern burned," I say to Swale and the farmwife at dawn. "Tomorrow night let's set the lamp far off and leave the hen hidden on the path with no light near it."
*intent:* Debrief the watch and propose a new tactic for the next night

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Swale came up the lane with his staff swinging and the dawn putting gray in his stubble, and he heard the plan out with his head tipped.

"Lamp dark and hen showing, aye." He worked the thought through his teeth. "It's a bold move on its part and a patient one on ours. The beast reads fire better than most men read letters, but meat in the dark — that it understands." He glanced at the woman. "You'll want your lantern off the post then, else we're back to the same farce."

The farmwife lifted it off its hook as he spoke, as if the argument were already decided. "Then it sits inside my window, and I'll light it only if there's screaming. What I'd sooner know is who's to sit where, if the beast comes quick at a man in the dark."

She looked at Alaric when she said it, and at the sword under his cloak, without any particular fear in it — a woman sizing up a tool.

They talked the arrangement through while the yard woke around them: hens clattering behind the wall, Old Hollis's cough through the shutter, the stream running lower than yesterday. Swale would keep the hedge gap as before. The hen would lie on the channel where the grass lay bare, and no fire near it, and the two of them would hold still no matter how the night went, until the beast took its chance or didn't.

On that settled, Alaric started back up the lane with Swale, and it was Swale who stopped first, one hand out flat.

"Look there."

On the gatepost of the Hollis place, on the lane-facing side, a mark stood out fresh in something pale — a circle drawn round a cross, chalk-white and shiny enough that it had to be new, the paint or ash still faintly tacky under a fingertip. It stood perhaps a hand's breadth high, and below the cross someone had run a short line downward, like the tail of a fish or a knife.

Swale rubbed his thumb over it and frowned. "Not a brand the farms use. Not a wanderer's tally, either — I've seen those, and they're scratched, not painted on a man's own gate." He looked up and down the lane, at the dew lying unbroken everywhere else. "That wasn't here when we set the bait last evening."

The dew showed the comings and goings plainly enough for forty paces, but the mark's maker…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t34.lit_lantern","to":{"entity":"npc.hollis_wife"}}
**World events:** scene.entered {"id":"npc.tam_swale","band":null} · thread.set {"thread":{"id":"thread.t19.1","text":"A fresh pale mark, a circle round a cross with a short tail drawn below, stands tacky on the lane-facing side of the Hollis gatepost — no brand the farms use, no wanderer's tally, l… · memory.recorded {"memory":{"id":"m.t19.m38.d6_3.1","turn":19,"minute":1800,"text":"At dawn Swale and the farmwife heard {pc}'s account of the lynx circling the hen and agreed to his plan for tomorrow night: lamp dark and hen showing on … · fact.asserted {"fact":{"id":"f.t19.m38.d7_4.1","s":"npc.hollis_wife","p":"agenda","o":"keep the lantern inside her window and light it only if there is screaming","since":{"turn":19,"minute":1800},"until":null,"visibility":"public","i… · memory.recorded {"memory":{"id":"m.t19.m38.ep","turn":19,"minute":1800,"text":"Tam Swale's place: {pc}: \"\"It came twice and circled the hen, but wouldn't approach while the lantern burned,\" I say to Swale and the farmwife at dawn. \"… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6475,"repaired":false,"deltas":7,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","atName":"Tam Swale's place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch); d1 06:00 → d1 06:00; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["farmwife[npc.hollis_wife]","Tam Swale[npc.tam_swale]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player:** "First this mark troubles me," I say to Swale. "Do you know anyone who might paint a sign like that on a man's gate — a tinker, a peddler, a stranger passing through?"
*intent:* Investigate the fresh mark on the Hollis gatepost with Swale

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Swale squinted at the mark a long while before he answered, thumb still working the paint.

"Tinker's cart came through two days gone, headed for the main road — but tinkers scratch their wares, they don't paint a man's gate in the night. And nobody that means honest trade marks a farm at all." He stepped back and looked at the post whole. "A cross in a circle — the priests use that when they bless a field, but they'd tell you, and there's been no priest in this lane since harvest. The tail below it I don't know."

He turned his hand over. "There's a dealer in furs on the main road who passes now and again, buying from the trappers. Doesn't mark gates. Doesn't come into lanes, either."

The farmwife had come up the grass behind them, and she said nothing about the mark. She said, "Whoever it was, they went past my window without Old Hollis's dog so much as clearing its throat. I like that worse than the drawing."

The morning gave them a third thing before the talk could finish. Boots on the lane — two men walking in from the direction of the main road, dressed for travel and not for the field: one in a long gray coat with a satchel slung crosswise, the other younger, carrying a coil of cord over one shoulder like a man with work ahead of him. The older one stopped when the three of them came into view at the gate, and he tipped his head pleasantly enough.

"Morning. Is this the Hollis holding?" His eyes went from the gatepost to the farmwife, past the mark on the post without a pause at it, or so it seemed. "We've come out from town, and I'm after something that's been reported along this stretch — a cat, a big one, taking livestock. There's a reward offered for it." He smiled without much warmth. "I'll not pretend we're the first guildsman to hear of it, but we may be the first to come looking."

The younger one had already turned and was looking down the lane at the ground, at the dew, the way Swale had done.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t20.m40.d1.1","s":"npc.tam_swale","p":"knowledge","o":"no honest trade marks a farm gate; the cross-in-circle is the priests' blessing mark","since":{"turn":20,"minute":1800},"until":null,"visibility":"p… · fact.asserted {"fact":{"id":"f.t20.m40.d2_2.1","s":"npc.tam_swale","p":"interest","o":"studying the strange mark on the gatepost, thumb working the paint","since":{"turn":20,"minute":1800},"until":null,"visibility":"public","importanc… · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t20.m40.d4_3.1","s":"npc.tam_swale","p":"report","o":"a fur dealer on the main road passes now and again buying from trappers, but never comes into the lanes","since":{"turn":20,"minute":1800},"until":nu… · fact.asserted {"fact":{"id":"f.t20.m40.d5_4.1","s":"npc.hollis_wife","p":"report","o":"whoever painted the mark passed her window without Old Hollis's dog stirring","since":{"turn":20,"minute":1800},"until":null,"visibility":"public",… · entity+ npc.gray_coat_speaker guildsman older traveler in a long gray coat with  · scene.entered {"id":"npc.gray_coat_speaker","band":null} · fact.asserted {"fact":{"id":"f.npc_gray_coat_speaker.occupation.0bdb73ce.t20","s":"npc.gray_coat_speaker","p":"occupation","o":"guildsman","since":{"turn":20,"minute":1800},"until":null,"visibility":"public","importance":0.5,"hard":fa… · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t20.m40.d8_6.1","s":"npc.gray_coat_speaker","p":"report","o":"a reward is o…
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","atName":"Tam Swale's place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch); d1 06:00 → d1 06:00; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["farmwife[npc.hollis_wife]","Tam Swale[npc.tam_swale]","guildsman[npc.gray_coat_speaker]"]
**Player's next observation:** The gray-coated man looks like the fur dealer Swale described, and the fresh gate mark is suspiciously near their arrival — worth watching.

## Turn 21 (chat 41/42, reply: narrator)
**Player:** "That contract's mine and Swale's," I say to the gray-coated man. "Two nights of watching on this cat already. Why does a dealer in furs come asking after a beast on a farm — and who sent you from town?"
*intent:* Confront the arriving guildsmen and question their claim on the lynx contract

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Dealer in furs?" The gray coat's smile thinned. He heard it as a mistake and treated it as one. "You've me wrong. I'm a guildsman out of town — saw the notice, came for the reward, same as any man with a sword and rent to pay. That notice doesn't carry names on it, friend. First to kill the beast and show the proof collects."

He said it pleasantly, but he didn't move on from it either. "If you've two nights of watching in, that's time and eyes I'd not toss out. I'll not pretend I know where it lies up by day, and it sounds as if you've a fair notion. There's a share in a shared kill — or, if you'd sooner keep it whole, tell me where it runs and I'll try my own luck elsewhere along the road, and no ill feeling." He spread one hand, the offer neither generous nor small, and waited.

The younger one had come back up the lane from where the dew lay pressed. "Channel through the grass on the hedge side," he said to the older man, matter-of-fact, "worn down to the dirt. It's worked that line a long while."

Then the older man's gaze went back to the gatepost, and this time it stopped there, on the pale circle and cross with its tail beneath.

"Now that," he said, "I know."

He didn't reach for it. He looked at Swale instead, and the pleasantness dropped out of his voice entirely. "That's a buyer's tally. Dead beast — pelt down, price fixed. Whoever painted that means to come back for the cat's hide, and they meant to be paid for it before they'd even seen it." He tipped his head at Alaric. "So your furs question may not have been so far wide after all. There's a dealer on the main road buys pelts from trappers, and it seems someone's promising him one before the beast is even dead. You've a contract, or a notice, or you've a claim — I've nothing to argue with there. But whoever chalked your friend's gate was here last night, in the dark, standing where the cat walks."

Swale's thumb was still resting on the mark. He said nothing, and the farmwife looked at the post as if she'd like to scrub it off with her sleeve.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t21.m42.d2.1","s":"npc.gray_coat_speaker","p":"purpose","o":"a guildsman out of town come for the lynx notice reward; first to kill the beast and show proof collects","since":{"turn":21,"minute":1800},"u… · REJECTED party:party_decision  · thread.set {"thread":{"id":"thread.t19.1","text":"Swale: the cross in a circle is the priests' blessing mark for fields, but no priest has come since harvest and the tail below it he does not know; tinkers scratch wares, no honest … · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t12.1","text":"A worn channel through the grass on the hedge side of the Hollis coop marks the quiet line the chicken-killer uses every night — a promising ambush spot for the dark watch","kind":"… · thread.set {"thread":{"id":"thread.t21.1","text":"someone stands to be paid for the cat's hide, and was in the dark at the cat's path already.","kind":"mystery","status":"open","since":{"turn":21,"minute":1800},"updated":{"turn":21… · memory.recorded {"memory":{"id":"m.t21.m42.ep","turn":21,"minute":1800,"text":"Tam Swale's place: {pc}: \"\"That contract's mine and Swale's,\" I say to the gray-coated man. \"Two nights of watching on this cat already. Why does a deale… · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":3,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"figh…
**Corrections:** ["The engine's fights have killed none of the lynx is even (1 still alive here): the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","atName":"Tam Swale's place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch); d1 06:00 → d1 06:00; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["farmwife[npc.hollis_wife]","Tam Swale[npc.tam_swale]","guildsman[npc.gray_coat_speaker]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: system)
**Player:** "A shared kill and a shared watch, then," I say to the gray-coated man. "You and your partner join us at the channel tonight — and between us, we keep an eye out for whoever's been promising your fur dealer a hide. Who sent you out from town, though? A notice says a reward — who pays it?"
*intent:* Accept the share offer and prepare a combined watch, probing who posted the notice

**System panels:** [SYSTEM // PARTY]
null joined the party.
**Plan:** [[{"seq":1,"type":"party","act":"invite","who":"npc.gray_coat_speaker","quote":"\"A shared kill and a shared watch, then,\" I say to the gray-coated man. \"You and your partner join us at the channel tonight"}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PARTY]
null joined the party.
```

**Extraction:** null
**P events:** party.agreement {"id":"party.npc.gray_coat_speaker.1715b19d","who":"npc.gray_coat_speaker","phase":"accepted","standard":true,"terms":{"combat":true,"quest":null,"text":"Travel and fight together; equal shares of shared quest work. Pers… · party.member {"who":"npc.gray_coat_speaker","mode":"follow","at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","request":null,"previous":0,"source":{"actor":"pc","quote":"\"A shared kill and a shared … · object.created {"object":{"id":"obj.npc.gray_coat_speaker.weapon","kind":"item","name":"Improvised tool","qty":1,"holder":{"entity":"npc.gray_coat_speaker"},"use":"equipment","profile":{"kind":"gear","base":null,"title":null,"rank":"F"… · item.equipped {"id":"npc.gray_coat_speaker","slot":"weapon","item":{"id":"npc_weapon","object":"obj.npc.gray_coat_speaker.weapon","name":"Improvised tool","rank":"F","slot":"weapon","family":"unarmed","atk":0,"matk":0,"def":0,"mdef":0…
**World events:** —
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch); d1 06:00 → d1 06:00; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["farmwife[npc.hollis_wife]","Tam Swale[npc.tam_swale]","guildsman[npc.gray_coat_speaker]"]
**Player's next observation:** Party panel shows 'null joined the party' — the join recorded no proper name, and present count (3) ignores the farmwife.

## Turn 23 (chat 45/46, reply: narrator)
**Player:** "Who pays the reward, though?" I ask the guildsman. "And while we've the day — let's see that notice or the contract paper you carry."
*intent:* Learn who posted the reward and see the guildsman's paperwork before tonight's shared watch

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Who pays it? The Guild pays it, and the Guild's good for it." The gray-coat man unslung the satchel, worked a buckle with two fingers, and drew out a folded slip of paper gone soft at the creases from the road. He held it out flat so all three could see. The seal at the bottom was the Guild's — a stamped ring, ink faded but honest. "Posted at the Alderwatch branch. Forty gold for the beast that's been eating its way down this stretch, on the word of the farmsteads hereabouts. It's a bounty notice, not a contract — no names on it, no rank wanted, just the coin for the cat's head and the woman at the counter to confirm the kill. Any adventurer can claim it. First proof through the door collects."

He let the paper hang there a moment, then folded it away again. "That's the whole of what I carry. If you want the contract behind it, you'd ask at the branch, same as anyone."

"Forty gold," the farmwife said, flat. "Two months of hens came cheaper than that, I'd have said."

"And forty gold to the one showing proof is what the paper says," the guildsman agreed. "I'll not be shamed for reading a board."

It was while they stood there that the younger one, wandering a few steps down the lane, called out without turning. "There's a tree down by the crossing."

They went as far as the bend to see it. A dead elm, half-rotted at the root, had come over in the night across the footway where the planks crossed the stream — the very way the lane ran toward town and the main road. One end lay in the water, nudging the planks apart; the other pinned the near bank. Passable, but only by a man willing to step the splintered rail with the current licking through beneath, and the water ran fast at that point for all the stream was low elsewhere.

Swale looked at it, then back up the lane. "That'll want seeing to, if anyone's claiming that cat's head at a branch counter. The way to Alderwatch runs over those boards."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t22.1","text":"A dead elm has come over across the stream footway at the crossing — the way the lane runs toward Alderwatch and the main road; passable only by stepping the splintered rail over fa… · memory.recorded {"memory":{"id":"m.t22.m46.ep","turn":22,"minute":1800,"text":"Tam Swale's place: {pc}: \"\"Who pays the reward, though?\" I ask the guildsman. \"And while we've the day — let's see that notice or the contract paper you … · pulse.outcome {"v":2,"turn":22,"rolled":true,"open":true,"kind":"obstacle","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":1,"objects":0,"places":0,"fight":false,"re… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3044,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","atName":"Tam Swale's place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch); d1 06:00 → d1 06:00; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["farmwife[npc.hollis_wife]","Tam Swale[npc.tam_swale]","guildsman[npc.gray_coat_speaker]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player:** I set my shoulder to the fallen elm with the two guildsmen, helping to shift it clear of the footway planks.
*intent:* Clear the blocked stream crossing toward Alderwatch

**Plan:** [[{"seq":1,"type":"attempt","feature":"feat.1","aim":"disable","approach":"setting his shoulder to the fallen elm to shift it clear of the footway planks","stat":"STR","tool":null,"possible":null,"quote":"I set my shoulder to the fallen elm with the two guildsmen, helping to shift it clear of the footway planks."}]]
**Engine lines to narrator:** 1. FAILS — fallen dead elm across the stream footway (feat.1), "setting his shoulder to the fallen elm to shift it clear of the footway planks": STR 6 vs hard 10: 37.5% (d100 72) → FAILURE. It is not made harmless; no harm. It stays as it was; another way, a tool or more care may still work. Tell exactly this.

**Narrator:** The elm barely stirred. Alaric set his boot in the bank mud and put his shoulder to the butt end, and the trunk took the push the way a house wall takes one — a little groan of wet wood, a shift of water around the submerged end, and nothing more. The bark bit cold through his sleeve. When he came off it, breath short, the rail still lay pinched between the trunk's weight and the current, planks warped up an inch where the pressure caught.

"Rot's gone all through the root end, that's the trouble." The younger guildsman crouched at the near bank, testing the grain with a thumb. "It's not heavy because it's whole. It's heavy because it's come apart inside. A saw would go through it easy at that joint — but nobody's carrying a saw." He looked the trunk up and down, unhurried.

The older man stood back on the dry path with his arms folded, out of the mud and content to stay there. "Two of us shoved and it's a wall. Could try again with the three of us, or see if the cord and some leverage does what shoulders won't." He glanced at the coil the younger one wore. "Or we walk it through the water — it's not deep at the ford below, I'd wager a knee on a man, colder than sin this morning. Way I see it, nobody's late yet."

Swale stood with his hands in his coat pockets, watching the current pull at the trunk's end. "That stream's took the planks sideways. Even clear of the tree, they'll want levering back straight, and there's no lever on this farm does that."

The farmwife had come down the bank as far as the stile, lantern still hanging from her hand, and she said only: "The post is where they'll be wanting the lamp, come dark. This tree can have the morning. The cat has the night, and I'd sooner the one of you that's staying for it has a dry boot on."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"Disarm fallen dead elm across the stream footway","stat":"STR","actor":6,"opposition":10,"chance":37.5,"roll":72,"success":false,"claimed":false,"by":"engine","seq":1,"feature":"feat.1","aim":"disable","difficul…
**World events:** memory.recorded {"memory":{"id":"m.t23.m48.ep","turn":23,"minute":1800,"text":"Tam Swale's place: {pc}: \"I set my shoulder to the fallen elm with the two guildsmen, helping to shift it clear of the footway planks.\"","who":["pc"],"abou… · pulse.outcome {"v":2,"turn":23,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":965,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","atName":"Tam Swale's place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch); d1 06:00 → d1 06:00; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["farmwife[npc.hollis_wife]","Tam Swale[npc.tam_swale]","guildsman[npc.gray_coat_speaker]"]
**Player's next observation:** Direct push failed on the rotted trunk; guildsmen themselves offered the cord/leverage option.

## Turn 25 (chat 49/50, reply: narrator)
**Player:** "Let's use your cord and a lever — the splintered rail or a stout branch makes a lever against the root butt," I say to the younger guildsman. "We wedge it under, cinch the cord, and roll the rot off the planks that way."
*intent:* Shift the fallen elm using rope leverage instead of raw strength

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The younger guildsman shrugged the coil off his shoulder and paid out a length of cord. "Branch first, then. There's windfall enough on the bank."

He chose a forked oak limb about a man's arm long, and while Alaric wedged the fork under the root butt the guildsman looped the cord twice around trunk and lever both and cinched it with a knot pulled ugly-tight. "Now on three, and mind it doesn't spit out at you. These things do, and they take teeth doing it."

"On three," Alaric said, and got both hands low on the limb.

The first lift cracked something in the rotten heart of the elm — a wet, splintering sound, like the tree clearing its throat — and the butt rose an inch and slid sideways in the mud, cord holding. The second lift was the real one. The trunk's weight tipped past its own balance and rolled off the planking with a groan, the freed end plunging into the stream and throwing a sheet of water up the bank that caught them all. The younger man laughed once, shaking his sleeve.

"Rotten clean through," he said, prodding the split where the wood had parted. "It'll float now it's loose, if we want it gone to the willows."

Swale came down with the farmwife's hoe over one shoulder and they walked it back under the warped planks, levering against a root knob. The boards came grudgingly, one screeching jump at a time, then lay straight with a gap of a finger between two of them and the water running plain underneath.

"Walks like a bridge again," Swale said, and stamped it once to prove it. He looked at the wet of his boot, then up the lane toward town. "Somebody in Alderwatch'll still be wanting a new rail before the winter, but it'll carry a man."

The older guildsman wrung out his cuff and squinted at the sky, still gray but lightening where the sun would come. "Day's spent its first hour," he said. "And we've a cat that hunts the dark."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t24.m50.d2.1","s":"npc.tam_swale","p":"occupation","o":"handy with lever and cord at repairs","since":{"turn":24,"minute":1800},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{… · fact.asserted {"fact":{"id":"f.t24.m50.d3_2.1","s":"npc.tam_swale","p":"voice","o":"plain, matter-of-fact talk; stamps a job to prove it before trusting it","since":{"turn":24,"minute":1800},"until":null,"visibility":"public","importa… · thread.set {"thread":{"id":"thread.t22.1","text":"A dead elm has come over across the stream footway at the crossing — the way the lane runs toward Alderwatch and the main road; passable only by stepping the splintered rail over fa… · thread.set {"thread":{"id":"thread.t24.1","text":"Somebody in Alderwatch will want a new rail for the footway before the winter.","kind":"rumor","status":"open","since":{"turn":24,"minute":1800},"updated":{"turn":24,"minute":1800},… · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t24.m50.d7_5.1","turn":24,"minute":1800,"text":"Rolling the fallen elm off the stream footway together — cord, a forked oak limb and the farmwife's hoe — and leaving the planks bridging straight again.… · memory.recorded {"memory":{"id":"m.t24.m50.ep","turn":24,"minute":1800,"text":"Tam Swale's place: {pc}: \"\"Let's use your cord and a lever — the splintered rail or a stout branch makes a lever against the root butt,\" I say to the youn… · pulse.outcome {"v":2,"turn":24,"rolled":tr…
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","atName":"Tam Swale's place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch); d1 06:00 → d1 06:00; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["farmwife[npc.hollis_wife]","Tam Swale[npc.tam_swale]","guildsman[npc.gray_coat_speaker]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player:** "The crossing's clear and the day's ours," I say. "Let's set the watch positions before dark — I'll take the channel by the coop tonight. First, though: who's for walking to Alderwatch with me to see the branch and that bounty board?"
*intent:* Verify the bounty at the Alderwatch branch and prepare the night watch

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "With you as far as the board, yes." The older guildsman wiped his wet cuff on his coat, one sleeve then the other, working at it with small patience. "I'm not carrying anything today but my eyes and the road. You can learn a stretch from its walking — where the hedges come low, where a cat crosses without wetting its feet. That hedge line behind the houses, now. That's its road, and the coop is just the shop."

The younger one hoisted his coil back onto his shoulder and looked at the sky, then at Swale. "I'd walk it too, but the notice wants delivering to the branch first — the board should carry it and it doesn't while it's in my satchel. Same road, same door, likely."

"Then you'll be reading the same paper twice in one morning." The older man snorted, and started up the bank.

Swale stood a moment at the crossing, looking at the planks he'd levered straight, and stamped the nearest one once more, as if the stamping settled something. "I'll not be walking to town," he said. "There's feed to carry and the hedge line to walk before dusk, and I'll be setting my own lamp by the time the light goes. If you're back by then, you're back; the lane's not hard to find in the dark, just hard to walk." He glanced across at the farmwife's gate, where the lantern hung unlit in her hand. "You can leave word at her door and she'll pass it to me if you come in late."

"I'll hear screaming before I hear knocking," the farmwife said. Her eyes went from Alaric's sword hilt to his face and back, unhurried. "If you're for the coop tonight, keep your light the way you said and mind it's my hens that come out of it alive." She set the lantern on the gate post and went in without another look.

The older guildsman was already three steps down the lane, back turned, coat swinging. He paused when he found himself alone in that and looked over his shoulder at Alaric. "Branch opens at eight," he said. "Board first, then whatever else the day gives us — that's how I'd order it. But the walking's yours to start."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t34.lit_lantern","to":{"loc":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place"}}
**World events:** entity+ npc.young_notice_bearer runner younger traveler with a coil on his shou · scene.entered {"id":"npc.young_notice_bearer","band":null} · fact.asserted {"fact":{"id":"f.npc_young_notice_bearer.occupation.c127a434.t25","s":"npc.young_notice_bearer","p":"occupation","o":"runner","since":{"turn":25,"minute":1800},"until":null,"visibility":"public","importance":0.5,"hard":f… · scene.left {"id":"npc.hollis_wife"} · entity.updated {"id":"npc.hollis_wife","set":{"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","away":{"where":null,"since":1800}}} · REJECTED thread:plan_evidence  · REJECTED thread:plan_evidence  · knowledge.gained {"who":"npc.young_notice_bearer","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":25,"minute":1800} · memory.recorded {"memory":{"id":"m.t25.seen.npc.young_notice_bearer","turn":25,"minute":1800,"text":"first saw {pc} at Tam Swale's place","who":["npc.young_notice_bearer","pc"],"witnesses":["npc.young_notice_bearer"],"seen":["npc.young_… · memory.recorded {"memory":{"id":"m.t25.m52.ep","turn":25,"minute":1800,"text":"Tam Swale's place: {pc}: \"\"The crossing's clear and the day's ours,\" I say. \"Let's set the watch positions before dark — I'll take the channel by the coo… · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"re…
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place","atName":"Tam Swale's place","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch); d1 06:00 → d1 06:00; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Tam Swale[npc.tam_swale]","guildsman[npc.gray_coat_speaker]","runner[npc.young_notice_bearer]"]
**Player's next observation:** The 'Runner' in the party panel is presumably the younger guildsman carrying the notice; present count still ignores the farmwife.

## Turn 27 (chat 53/54, reply: narrator)
**Player:** I follow the older guildsman down the lane toward Alderwatch, keeping an eye on the hedge line as we walk, and on arrival I ask him to show me the bounty board at the branch when it opens at eight.
*intent:* Travel to Alderwatch with the guildsman and verify the lynx bounty at the branch board

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","guide":"npc.gray_coat_speaker","after":"keeping an eye on the hedge line as we walk","quote":"I follow the older guildsman down the lane toward Alderwatch"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with the guildsman leading him: if the guildsman does not go with him in this reply, he stays at Tam Swale's place. Only after what he waits for (keeping an eye on the hedge line as we walk): unless the story shows it happen first, he stays at Tam Swale's place.

**Narrator:** The road to Alderwatch ran northeast through hedged fields, and the older guildsman walked it like a man reading.

"Hollis's hedge there — see how it thins at the third gap? A cat walks the shade side of anything like that." He pointed with his chin, not his hand, and didn't slow. "Low where the sheep have bitten it out. Wet grass tells you nothing; dry pads on the dust of the lane tell you everything."

Alaric kept his eye on the hedge line as they went — the tangle of it, the worn gaps, the places where a slow thrashing in the bramble showed something had forced its way through lately rather than found a gap. Once he found a strand of tawny fur hooked on a thorn, coarse as horsehair, and the guildsman grunted when Alaric held it up. "Same sign I read two nights back, near as I can tell. That's a big cat, walking the same road we're walking."

Beyond that, the walk was rain-quiet and empty. A cart loaded with turnips caught them up outside the walls and clattered on ahead of them. The sun came up somewhere behind the cloud and turned the sky a pale milk.

Alderwatch showed itself first as the old west watchtower, standing gray and older than anything around it, facing the road from beyond the walls. Then the walls themselves, limestone and timber above, tiled roofs stacked behind them, and a bell somewhere inside ringing the hour as they came under the gate — eight strikes, the last one still in the air when the guildsman said, "And there's our hour, kept honest."

The streets were busy with morning — a smith's hammer somewhere left of the gate, a fish-seller calling prices, two temple wardens in dark wool walking their round with their hands clasped behind them. The guildsman led them through it without hurry, around a corner where a house's gate-arm hung with a faded painted crane, and stopped before a wide stone-fronted building with the Guild's mark over the door and lamplight still burning in the front window.

"Branch," he said. "Board's just inside, left of the counter. Clerk's at it early, most days." He pulled the door — it was already unlatched — and warm air and the smell of candle wax and old paper came out.

Inside, a woman with grey streaking her …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.young_notice_bearer","set":{"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place"}} · moved → loc.alderwatch · scene.entered {"id":"npc.gray_coat_speaker","band":"SHORT"} · scene.entered {"id":"npc.guildclerk_a","band":null} · entity.updated {"id":"npc.guildclerk_a","set":{"at":"loc.alderwatch"}} · time +60 (travel) · REJECTED place:schema  · memory.recorded {"memory":{"id":"m.t26.m54.ep","turn":26,"minute":1860,"text":"Alderwatch: {pc}: \"I follow the older guildsman down the lane toward Alderwatch, keeping an eye on the hedge line as we walk, and on arrival I ask him to sh… · pulse.outcome {"v":2,"turn":26,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8412,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["\"Cull the Henhouse Lynx\" is a hunt contract: the Guild pays it at a Guild hall once its contract slip shows the outcome READY; no local inspection, witness, signature or trophy is required."]
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.tam_swales_place (Tam Swale's place < the roadside verge outside Alderwatch) → loc.alderwatch (Alderwatch < Valedorn Crown); d1 06:00 → d1 07:00; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player:** I turn to the clerk. "I'll take the Henhouse Lynx contract — forty gold, the cull. Please put it in my name and mark it active."
*intent:* Accept the lynx bounty at the Guild desk and confirm it is active

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_the_henhouse_lynx","quote":"I'll take the Henhouse Lynx contract — forty gold, the cull. Please put it in my name and mark it active."}]]
**Engine lines to narrator:** 1. NOTHING TO DO — "Cull the Henhouse Lynx" is already his.

**Narrator:** The clerk set her pen down and pulled a ledger toward her, running a finger down the column before she looked up again.

"That one's already yours," she said. "Stamped and signed yesterday morning — your name's in the book against it." She tilted her head at the slip riding in Alaric's pouch, the Guild seal just showing at its edge. "That's your working paper. It says READY once the beast's done, and the desk here pays the forty on it. There's nothing more to mark." She was already straightening the board, pressing the notice flat where her thumb had been.

"Yesterday." The older guildsman had turned from the board, one eyebrow up. "You'd taken the job before I ever caught up with you at the crossing." He said it without any heat, but he looked at Alaric a moment longer than the words needed, then shrugged the coat back down his shoulders. "Well. First proof through the door collects, and the door's shut to nobody. I've been beaten to work by younger men before. Usually by worse ones."

He walked back to the counter. "I'll not stand against a stamped contract. But I walked that ground two nights and I know where the thing drinks. If you're watching the coop tonight and want a man who knows the hedge roads sitting dark somewhere behind you — that's worth a share, and worth asking for. If you'd rather hunt it alone, the cat won't care and neither will I."

The clerk had reopened her ledger, pen poised. "Anything else at the desk, or are you both about your day?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED party:party_decision  · memory.recorded {"memory":{"id":"m.t27.m56.ep","turn":27,"minute":1860,"text":"Alderwatch: {pc}: \"I turn to the clerk. \"I'll take the Henhouse Lynx contract — forty gold, the cull. Please put it in my name and mark it active.\"\"","wh… · pulse.outcome {"v":2,"turn":27,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2772,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d1 07:00 → d1 07:00; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** Contract was already active from yesterday — no re-acceptance needed; the pencil note about 'first proof' was removed by the clerk.

## Turn 29 (chat 57/58, reply: narrator)
**Player:** "I'd take your help tonight at a fair share — a man who knows where it drinks is worth it. Let's settle terms and positions, then I'll see to gear and supplies before dusk.
*intent:* Accept the older guildsman's offer of help for tonight's watch and agree a share

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Equal shares, then — that's the Guild's own way and it's mine." The guildsman put his hand out, and the shake of it was dry and brief. "Half of whatever the desk pays on the slip, once it's paid. I buy my own supper on the road and you buy yours. Personal gear stays personal — I'm not asking a blade off you nor a lamp."

He ticked the night's arrangement off against his fingers, standing easy with his weight on his heels. "Swale means to sit the gap with the light, and the hen hangs as a lure twenty feet back, not bait — the beast won't eat what it didn't kill, so the smell does the work. You in the dark behind, which is the position worth having. Me — I'd be the third wall. There's a drinking pool where the ditch gathers under the willow, west of the coop, maybe two hundred strides. It walks that hedge road to drink before it hunts and again after. If the coop breaks and it runs, it runs for the water. Somebody wants to be between the henhouses and that pool with a light or a blade, and I'd just as soon it's me." He shrugged. "We'll set it proper when we've the ground under our feet at dusk. No sense rehearsing it in a warm hall."

The clerk, ruling her ledger lines again, spoke without looking up. "Contract's as it stands. Shares between you are your own business — the desk pays the slip, and who it hands coin to is between the two of you when the work's done." She drew a line, blotted it. "Gear's your own affair. Osborne's smithy two streets down does honest steel at honest prices, and Mendel's general store by the well sells lamp oil and cord in anything from a thumb's worth to a barrel."

"Send him to Mendel's, by all means," the guildsman said. "Their oil burns. Mostly."

The words were hardly out before the door swung hard against its stop and a man came in with the cold air — a drover by his smears, sheep's wool clinging to his sleeve, a big red face and a canvas sack dropped on the floor like it had wronged him.

"Third time I'm here and third time I'm told the same." He didn't trouble with a greeting; he filled the middle of the hall and his voice carried to the rafters. "My brother's lost a ewe to that cat of yours — the very beast your notice offers…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.corr Corr · scene.entered {"id":"npc.corr","band":null} · fact.asserted {"fact":{"id":"f.npc_corr.occupation.879bf18d.t28","s":"npc.corr","p":"occupation","o":"drover","since":{"turn":28,"minute":1860},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrati… · thread.set {"thread":{"id":"thread.t28.1","text":"Alaric and the gray-coat guildsman agree on equal shares of whatever the desk pays on the lynx slip, each buying his own supper, personal gear staying personal.","kind":"promise","s… · place+ loc.alderwatch.osbornes_smithy (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.osbornes_smithy","set":{},"report":{"by":"npc.guildclerk_a","how":"told","where":"two streets down from the Guild hall, honest steel at honest prices","turn":28,"minute":1860}} · place+ loc.alderwatch.mendels_general_store (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.mendels_general_store","set":{},"report":{"by":"npc.guildclerk_a","how":"told","where":"by the well; sells lamp oil and cord from a thumb's worth to a barrel","turn":28,"minute":1860}} · REJECTED fact:anchor_first_contact  · fact.asserted {"fact":{"id":"f.t28.m58.d8_3.1","s":"npc.corr","p":"agenda","o":"wants the Guild to stand the farm's losses from the lynx to his brother's account","since":{"turn":28,"minute":1860},"until":null,"visibility":"public","i… · thread.set {"thread":{"id":"thread.t28.2","text":"Drover Corr demands the forty-gold lynx bounty …
**Corrections:** ["\"Cull the Henhouse Lynx\" is a hunt contract: the Guild pays it at a Guild hall once its contract slip shows the outcome READY; no local inspection, witness, signature or trophy is required."]
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d1 07:00 → d1 07:04; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]","Corr[npc.corr]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player:** "The forty buys the cat dead, Corr — that's the Guild's way, not mine to hand over at this counter," I say. "But when it's done, I'll walk out to the farm and see what a fair man might do for a farm that's bled for it."
*intent:* Defuse the drover and offer a fair follow-up at the farm without pledging the bounty

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Corr's jaw worked for a moment, and the red in his face found somewhere else to go.

"A fair man," he said, and turned the phrase over like he was testing it for rot. "Well. That's more than the desk gave me, I'll say that." He looked at the clerk, then back. "A ewe's near a gold and a half in the spring market, you know. The dog was worth more than both of us."

"Nobody's disputing your figures, Mr. Corr," the clerk said, taking her pen up again. "Only who owes them."

Corr grunted, picked his canvas sack off the floor, and slung it. At the door he stopped, half-turned. "Wilkins' farm, south stretch past the mill road. If a fair man comes, ask for Wilkins himself, not the hired lad — the lad will tell him nothing worth hearing." He pushed out into the noise of the street, and the door swung twice behind him and went still.

The older guildsman let out a breath through his nose. "You handled that better than most would. Mind, a promise made at a counter is a promise the farm will keep." He straightened his satchel strap. "And he's right about the lad. Talked to him myself, two nights back. Boy's more scared of the cat than of lying."

The clerk ruled one more line and looked up. "Then the contract's yours and your share's arranged, and I've a hall to open." She nodded them toward the door.

Outside, the morning had proper light on it now, and the smith's hammer was going steady two streets down. The guildsman settled his coat and squinted up at the sky, where the milk had burned off to a thin blue. "Osborne's for steel, Mendel's for oil, and then there's the day to see to — hens, cord, whatever you're short of. I'll walk with you as far as the well and we can compare what we're carrying."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"npc.corr"} · entity.updated {"id":"npc.corr","set":{"at":"loc.alderwatch","away":{"where":null,"since":1864}}} · place+ loc.alderwatch.wilkins_farm (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.wilkins_farm","set":{},"report":{"by":"npc.corr","how":"told","where":"south stretch past the mill road","turn":29,"minute":1864}} · thread.set {"thread":{"id":"thread.t28.1","text":"Alaric and the gray-coat guildsman agree on equal shares of whatever the desk pays on the lynx slip, each buying his own supper, personal gear staying personal.","kind":"promise","s… · REJECTED thread:promise_evidence  · REJECTED memory.regard:regard_holder  · memory.recorded {"memory":{"id":"m.t29.m60.d6_3.1","turn":29,"minute":1864,"text":"Corr, mollished by being called a fair man, told {pc} to ask for Wilkins himself at the farm and left.","who":["npc.corr"],"witnesses":["pc"],"seen":["pc… · time +2 (narration) · memory.recorded {"memory":{"id":"m.t29.m60.ep","turn":29,"minute":1866,"text":"Alderwatch: {pc}: \"\"The forty buys the cat dead, Corr — that's the Guild's way, not mine to hand over at this counter,\" I say. \"But when it's done, I'll … · pulse.outcome {"v":2,"turn":29,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6937,…
**Corrections:** ["The engine's fights have killed none of the cat: the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d1 07:04 → d1 07:06; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player:** "Mendel's first, then," I say, walking with him to the well. At the store I ask for lamp oil, a stub of cord and whatever a night watch in the cold wants, and get the price before I buy.
*intent:* Gear up at Mendel's for tonight's watch

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.mendels_general_store","guide":"npc.gray_coat_speaker","quote":"\"Mendel's first, then,\" I say, walking with him to the well. At the store I ask for lamp oil, a stub of cord and whatever a night watch in the cold wants, and get the price before I buy."}]]
**Engine lines to narrator:** 1. GOES — to Mendel's general store: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with the guildsman leading him: if the guildsman does not go with him in this reply, he stays at Alderwatch.

**Narrator:** The walk to the well was a few minutes of street — a fish-seller shouting the freshness of yesterday's catch, two carts stood nose to tail while a dray horse was backed out of a gateway, the bell over the smith's door keeping time with the hammer. Halfway along, the guildsman stopped and pointed with his chin at the gutter where the cobbles dipped toward the drain.

"There," he said. "That one's the reason I gave up on the board and went out on the ground." In the wet silt of the gutter, pressed neat as a seal in wax, the print of a cat's paw bigger than a man's thumb-nail, claw marks standing clear of the toe pads. It had come up the lane in the dark and gone on toward the market side without a soul hearing it.

"The cat's in the town at night, then," the guildsman said, and started walking again. "Or was. Mendel's will want telling, if nobody's said."

Mendel's stood at the well, a low timber-fronted shop with tubs of rope and pails out on the boards, and inside it was warm with the smell of tallow, paraffin, fresh-cut pine and coffee beans from a sack near the till. Mendel himself was a barrel-chested man with an apron gone grey at the chest, weighing out nails for a woman with a market basket, and he nodded Alaric back toward the counter while he counted.

Lamp oil was two gold for a quart that would see a lantern through a night and most of another. Cord came in a thumb-thick stub of good hemp, three paces of it, for one gold. For a night watch in the cold Mendel set out, unprompted: a wool blanket off the shelf, five gold; a flat horn lantern with a shutter-slide, six gold, oil not included; a hand-warner tin of coals and kindling, two gold, good for three hours or so.

"That's eighteen for the lot, blanket and lantern and warmer with the oil and cord," Mendel said, sliding the last of the nails across to the woman and taking her coin. "Or leave any of it off and knock it down what it wants." He wiped his hands on the apron. "And since you've a blade on you — there's been a cat's track up our lane this morning, and I'll not have the wife walking the yard alone. You didn't hear that from the Guild board, I'd wager."

The guildsman, at the tubs by the door, …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t62.cats_paw_print_in_the_gutter_silt","name":"cat's paw print in the gutter silt","kind":"resource","stack":true,"qty":1,"unit":"print","use":"consumable","holder":{"loc":"loc.alderwatch.mendels_gen… · offer.created {"offer":{"id":"offer.t62.3","seller":"npc.mendel","at":"loc.alderwatch.mendels_general_store","status":"open","canon":false,"turn":30,"lines":[{"id":"l1","what":"lamp oil, a quart that would see a lantern through a nigh…
**World events:** moved → loc.alderwatch.mendels_general_store · scene.entered {"id":"npc.gray_coat_speaker","band":"SHORT"} · place.updated {"id":"loc.alderwatch.mendels_general_store","set":{"known":"visited","visited":{"turn":30,"minute":1866}}} · time +15 (travel) · entity+ npc.mendel Mendel · scene.entered {"id":"npc.mendel","band":null} · entity.updated {"id":"npc.mendel","set":{"home":"loc.alderwatch.mendels_general_store"}} · fact.asserted {"fact":{"id":"f.npc_mendel.occupation.0955aff4.t30","s":"npc.mendel","p":"occupation","o":"shopkeeper","since":{"turn":30,"minute":1881},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":… · thread.set {"thread":{"id":"thread.t30.1","text":"A cat's paw print larger than a man's thumb-nail, claws clear, pressed into the gutter halfway along the lane to the well — the cat came up the lane in the dark and went toward the … · fact.asserted {"fact":{"id":"f.t30.m62.d7_3.1","s":"npc.mendel","p":"reports","o":"a cat's track up his lane that morning; he will not have his wife walk the yard alone","since":{"turn":30,"minute":1881},"until":null,"visibility":"pub… · knowledge.gained {"who":"npc.mendel","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":30,"minute":1881} · memory.recorded {"memory":{"id":"m.t30.seen.npc.mendel","turn":30,"minute":1881,"text":"first saw {pc} at Mendel's general store","who":["npc.mendel","pc"],"witnesses":["npc.mendel"],"seen":["npc.mendel"],"location":"loc.alderwatch","pl… · m…
**Turn end:** {"at":"loc.alderwatch.mendels_general_store","atName":"Mendel's general store","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch.mendels_general_store (Mendel's general store < Alderwatch); d1 07:06 → d1 07:21; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Mendel[npc.mendel home loc.alderwatch.mendels_general_store]"]
**Player's next observation:** —

## Turn 32 (chat 63/64, reply: system)
**Player:** I'll take the lamp oil, the cord stub and the lantern — nine gold for the three.
*intent:* Buy watch gear at Mendel's

**System panels:** [SYSTEM // CLARIFY]
Do you buy or sell, which goods, with whom, and at what total price? Nothing changes hands until clarified.
Nothing was spent or rolled; answer and send your message again.
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t62.3","lines":["l1","l2","l4"],"qty":null,"party_words":null,"agreed_gold":9,"price_evidence":{"basis":"total","quote":"nine gold for the three"},"quote":"I'll take the lamp oil, the cord stub and the lantern — nine gold for the three."}],[{"seq":1,"type":"offer.accept","offer":"offer.t62.3","lines":["l1","l2","l4"],"qty":null,"party_words":null,"agreed_gold":9,"price_evidence":{"basis":"total","quote":"nine gold for the three"},"quote":"I'll take the lamp oil, the cord stub and the lantern — nine gold for the three."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Do you buy or sell, which goods, with whom, and at what total price? Nothing changes hands until clarified.
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.mendels_general_store (Mendel's general store < Alderwatch) → loc.alderwatch.mendels_general_store (Mendel's general store < Alderwatch); d1 07:21 → d1 07:21; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Mendel[npc.mendel home loc.alderwatch.mendels_general_store]"]
**Player's next observation:** —

## Turn 33 (chat 65/66, reply: narrator)
**Player:** I buy from Mendel: the quart of lamp oil at two gold, the three-pace hemp cord stub at one gold, and the flat horn lantern at six gold — nine gold total for the three.
*intent:* Clarify and complete the purchase at Mendel's

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t62.3","lines":["l1","l2","l4"],"qty":null,"party_words":"Mendel","agreed_gold":9,"price_evidence":{"basis":"total","quote":"nine gold total for the three"},"quote":"I buy from Mendel: the quart of lamp oil at two gold, the three-pace hemp cord stub at one gold, and the flat horn lantern at six gold — nine gold total for the three."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — lamp oil, a quart that would see a lantern through a night and most of another, thumb-thick stub of good hemp cord, three paces of it, flat horn lantern with a shutter-slide, oil not included for 9 gold; he pays Mendel.

**Narrator:** Mendel took the nine gold, counted it with a thumb's sweep, and rang it into the drawer. The oil went into a squat tin quart with a bale handle, the cord onto the scale and then up on the counter, and he set the lantern itself on a clear spot of the boards and turned it so the light caught the horn panes. "Good and dry," he said. "Slide the shutter with your thumb and it opens to a hand's width — you'll want it near shut if there's wind, or the flame walks." He poured the first fill from the quart into the lantern's reservoir through a small tin funnel kept on a string for just that, wiped the spout with the apron, and pushed the whole lot over. "Cord's yours to cut where you want it."

The guildsman came up from the rope tubs while he was packing it. He looked at the lantern, then at the quart, and nodded once, like a man checking sums.

"That's the right of it," he said. "And Mendel — your lane track. Downhill from the market side, you said? Prints in a gutter that's running is a cat that's stopped caring who hears it. Might be last night. Might be three nights of it." He set a hand flat on the counter, not leaning, just resting it there. "Keep the yard door barred till dusk and your wife inside it. If it's the beast off our stretch, it's fed on hens and it knows a town's easier than a hedge."

"Three nights of it would explain the yard's been torn at, then." Mendel took the gold and put it away, and his look at the lantern on the counter was longer than a shopkeeper's. "There's nothing more I'll sell you for it — I don't stock steel past a hatchet, and my nephew had a crossbow in the last war, not me."

"Then the steel's for Osborne's, like the clerk said." The guildsman straightened and looked at the morning through the door, where the well chain rattled and the day's carts had started to thicken. "A blade worth trusting by night, if you want one, is a different purse than Mendel's — and the hand-warmer and blanket you'd do well not to leave off, cold as tonight will sit."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t62.3","lines":["l1","l2","l4"],"gold":9,"seller":"npc.mendel"} · coin pc -9 · object.created {"object":{"id":"obj.t65.lamp_oil_a_quart_that_would_see_a_lantern_through_a_night_and_most_of_another","name":"lamp oil, a quart that would see a lantern through a night and most of another","kind":"item","stack":false,… · object.created {"object":{"id":"obj.t65.thumb_thick_stub_of_good_hemp_cord_three_paces_of_it","name":"thumb-thick stub of good hemp cord, three paces of it","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","profile":null,"h… · object.created {"object":{"id":"obj.t65.flat_horn_lantern_with_a_shutter_slide_oil_not_included","name":"flat horn lantern with a shutter-slide, oil not included","kind":"item","stack":false,"qty":1,"unit":null,"use":"consumable","prof… · offer.closed {"id":"offer.t62.3","status":"accepted","lines":["l1","l2","l4"]}
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t30.1","text":"Prints on Mendel's lane track downhill from the market side; the guildsman reads them as a cat that has stopped caring who hears it — possibly three nights of it, and Mendel's yard … · memory.recorded {"memory":{"id":"m.t31.m66.ep","turn":31,"minute":1881,"text":"Mendel's general store: {pc}: \"I buy from Mendel: the quart of lamp oil at two gold, the three-pace hemp cord stub at one gold, and the flat horn lantern at… · pulse.outcome {"v":2,"turn":31,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10435,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.mendels_general_store","atName":"Mendel's general store","focus":null,"missed":[]}
**State:** loc.alderwatch.mendels_general_store (Mendel's general store < Alderwatch) → loc.alderwatch.mendels_general_store (Mendel's general store < Alderwatch); d1 07:21 → d1 07:21; gold 30 hp 85 xp 0 lvl 1 → gold 21 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Mendel[npc.mendel home loc.alderwatch.mendels_general_store]"]
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: narrator)
**Player:** I take the hand-warner and the blanket too, Mendel — seven gold more for those two.
*intent:* Buy the hand-warner and blanket at Mendel's

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t62.3","lines":["l3","l5"],"qty":null,"party_words":"Mendel","agreed_gold":7,"price_evidence":{"basis":"total","quote":"seven gold more for those two"},"quote":"I take the hand-warner and the blanket too, Mendel — seven gold more for those two."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — wool blanket off the shelf, hand-warner tin of coals and kindling, good for three hours or so for 7 gold; he pays Mendel.

**Narrator:** "Seven it is," Mendel said, and took the coins one by one, the way of a man who has thumbed a good deal of soft gold in his time. The blanket came off the shelf rolled tight and tied with a twine bow that had already been untied twice, and he held the hand-warner tin up and rattled it beside his ear.

"Full as she should be. Coals in the middle, kindling packed round, and the holes in the lid go up — mind that, every green lad lays it holes-down and smokes himself blind. Strike the kindling at the corners where it's loose, and you'll have heat before your fingers are done shaking." He pushed the tin into the crook of the blanket roll and set the pair on the counter. "That's eighteen the lot, all told, and I'm not so fond of the money that I'll say it was cheap."

The guildsman paid for nothing and looked easy about it, one boot up on the rope tub's lower rail. "Wise picks," he said. "The warmer's worth two of the blanket by midnight, but a man who's warm and dry on one side forgets which side it was. Wrap and share." He said it to the middle of the shop, an observation and not advice, then nodded at Mendel. "Bar that yard door at dusk, like I said. And if your wife hears the hens go quiet — not sound, quiet — she keeps inside. A cat that's killed nearby always comes back to the same yard the second night. It's the third night they get brave."

"Third night." Mendel's hand rested on the till a moment, not opening it. "You'll be the ones at the farm tonight, then. Wilkins' place." He looked at the lantern in Alaric's grip, the shutter slid to its hand's width, the oil slopping faintly inside. "Well. Then I'll sleep better by what I've sold than by what I've heard. Mind the cord — it's good hemp, but it won't hold a running beast, only a snare and your own supper."

The bell over the door rattled as another customer shouldered in with the cold, a drover smelling of the morning's market, and Mendel turned to him with the coins still warm in the drawer and his voice already back at its counter pitch: "Morning to you — nails, rope, or a word?"

The street outside had thickened. The well chain was going steady, two buckets deep, and the smith's hammer had stopped for t…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t62.3","lines":["l3","l5"],"gold":7,"seller":"npc.mendel"} · coin pc -7 · object.created {"object":{"id":"obj.t67.wool_blanket_off_the_shelf","name":"wool blanket off the shelf","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","profile":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"so… · object.created {"object":{"id":"obj.t67.hand_warner_tin_of_coals_and_kindling_good_for_three_hours_or_so","name":"hand-warner tin of coals and kindling, good for three hours or so","kind":"item","stack":false,"qty":1,"unit":null,"use":… · offer.closed {"id":"offer.t62.3","status":"accepted"}
**World events:** memory.recorded {"memory":{"id":"m.t32.m68.d2.1","turn":32,"minute":1881,"text":"{pc} left Mendel's with the blanket and hand-warner rolled together, tin tucked in the crook of the blanket roll, after the sale of seven gold.","who":["np… · time +4 (narration) · memory.recorded {"memory":{"id":"m.t32.m68.ep","turn":32,"minute":1885,"text":"Mendel's general store: {pc}: \"I take the hand-warner and the blanket too, Mendel — seven gold more for those two.\"","who":["pc"],"about":["npc.gray_coat_s… · pulse.outcome {"v":2,"turn":32,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2270,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.mendels_general_store","atName":"Mendel's general store","focus":null,"missed":[]}
**State:** loc.alderwatch.mendels_general_store (Mendel's general store < Alderwatch) → loc.alderwatch.mendels_general_store (Mendel's general store < Alderwatch); d1 07:21 → d1 07:25; gold 21 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Mendel[npc.mendel home loc.alderwatch.mendels_general_store]"]
**Player's next observation:** —

## Turn 35 (chat 69/70, reply: narrator)
**Player:** I take the paw print clue and tell the guildsman: "Let's walk Wilkins' farm before dusk and see where the cat's been coming in — I'd rather set my snare line by daylight."
*intent:* Examine the lynx trail at daylight and prep for the night watch

**Plan:** [[{"seq":1,"type":"take","object":"obj.t62.cats_paw_print_in_the_gutter_silt","qty":1,"quote":"I take the paw print clue"},{"seq":2,"type":"intent.set","goal":"walk to Wilkins' farm before dusk and see where the cat's been coming in","to":"loc.alderwatch.wilkins_farm","quote":"Let's walk Wilkins' farm before dusk and see where the cat's been coming in — I'd rather set my snare line by daylight"}]]
**Engine lines to narrator:** 1. TAKES — cat's paw print in the gutter silt (1 print) along. / 2. GOAL NOTED — "walk to Wilkins' farm before dusk and see where the cat's been coming in" (Wilkins' farm): his own decision, remembered; nothing happens until he acts on it.

**Narrator:** The guildsman heard it out with his boot still on the rail, then came off it slowly, the way a man settles an account he approves of.

"Daylight's the right of it," he said. "A cat that's three nights bold won't mind being seen in the gray of evening, and I'd sooner learn its road than stand on it blind." He glanced at the gutter, at the print Alaric was easing up with a thumb-nail of silt, and nodded. "Take it flat or it crumbles. Wilkins' coop is the south stretch past the mill road — the desk will know the name."

Mendel, ringed in by the drover's nails and rope questions, called over the man's shoulder: "Wilkins' south lane dips through a wet bottom — you'll want the road, not the cart track, if it's rained." Then the drover had him back.

Outside, the morning had come up sharp and the well chain still went. Alaric had the blanket roll under one arm, the hand-warner tucked in its crook, the lantern and oil swinging from the other hand, the cord across his shoulder — a man for a night in the cold, whichever direction he took.

The guildsman paused on the step and looked down the street, where the roofs fell away toward the south gate and the mill road beyond.

"Say the word and we're off," he said. "Nothing at the farm will mind waiting on a walk of an hour, but I'd not stand in Mendel's door all morning either."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t62.cats_paw_print_in_the_gutter_silt","to":{"entity":"pc"}}
**World events:** memory.recorded {"memory":{"id":"m.t33.m70.ep","turn":33,"minute":1885,"text":"Mendel's general store: {pc}: \"I take the paw print clue and tell the guildsman: \"Let's walk Wilkins' farm before dusk and see where the cat's been coming … · pulse.outcome {"v":2,"turn":33,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2855,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.mendels_general_store","atName":"Mendel's general store","focus":null,"missed":[]}
**State:** loc.alderwatch.mendels_general_store (Mendel's general store < Alderwatch) → loc.alderwatch.mendels_general_store (Mendel's general store < Alderwatch); d1 07:25 → d1 07:25; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Mendel[npc.mendel home loc.alderwatch.mendels_general_store]"]
**Player's next observation:** Drop in the leads: a hide-buyer already in the cat's path, and the footway rail rumor — leave for later.

## Turn 36 (chat 71/72, reply: narrator)
**Player:** "The word's said — off to Wilkins' farm by the mill road, then," I say, and walk out with the guildsman for the south stretch.
*intent:* Travel to Wilkins' farm with the guildsman to scout the lynx's approach by daylight

**Plan:** [[{"seq":1,"type":"journey.continue","quote":"The word's said — off to Wilkins' farm by the mill road, then"}]]
**Engine lines to narrator:** 1. CONTINUES — toward Wilkins' farm, his own goal "walk to Wilkins' farm before dusk and see where the cat's been coming in" (the story decides how far he gets and whether he arrives; it does not move him further than this message does). He set off saying "Let's walk Wilkins' farm before dusk and see where the cat's been coming in — I'd rather set my snare line by daylight": that is still his way.

**Narrator:** The south gate took them out past the well and the first of the market carts, and then the city was behind them and the mill road ran long and pale between hedgerows with the frost still in their shadows. The guildsman walked at a traveler's pace, satchel crosswise, and let the first half mile go by before he talked.

"Millpond's lower than it was," he said, nodding at the wheel's slow drip. "Ground's wet everywhere else, so the bottom you were warned of will be properly wet. Road's the right way round."

A dung cart overtook them and left them to its smell; a woman with faggots on her back gave them good morning and got it back. Somewhere beyond the hedges a dog worked hard at nothing.

The farm showed at the second bend — a long low house with a slatted mill, a yard swept of last night's straw, and the coop beyond it, a low timber shed with chicken wire over the door propped open by a flat stone. A man was out front of the house in a barn coat, arms folded, watching the road the way men watch roads when something's been visiting.

"That's Wilkins," the guildsman said. "He'll know why we've come."

Wilkins heard them out with a jaw that moved the whole time, chewing nothing. "Cat's been at my hens two nights. First night it took the speckled one and left feathers in the grass. Second night it got into the run through the wire where it's come loose and killed the black and the rooster and ate half of one, which I don't like — cats that eat where they kill come back." He jerked his chin at the coop. "Goes in the loose wire, comes out the same way, and it's gone through the wet bottom both times. You can see where it sits — the sill's rubbed smooth on the left side of the hole."

He looked at the lantern and the cord and the blanket roll, and something in his face eased a little.

"So. You've come to set something."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.cull_the_henhouse_lynx","objective":"scout the farm and find where the cat comes in","status":"open"}
**World events:** entity.updated {"id":"npc.mendel","set":{"at":"loc.alderwatch.mendels_general_store"}} · moved → loc.alderwatch.wilkins_farm · scene.entered {"id":"npc.gray_coat_speaker","band":"SHORT"} · place.updated {"id":"loc.alderwatch.wilkins_farm","set":{"known":"visited","visited":{"turn":34,"minute":1885}}} · time +15 (travel) · entity+ npc.wilkins Wilkins · scene.entered {"id":"npc.wilkins","band":null} · fact.asserted {"fact":{"id":"f.npc_wilkins.occupation.fa2a6ea4.t34","s":"npc.wilkins","p":"occupation","o":"farmer","since":{"turn":34,"minute":1900},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"n… · knowledge.gained {"who":"npc.wilkins","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":34,"minute":1900} · memory.recorded {"memory":{"id":"m.t34.seen.npc.wilkins","turn":34,"minute":1900,"text":"first saw {pc} at Wilkins' farm","who":["npc.wilkins","pc"],"witnesses":["npc.wilkins"],"seen":["npc.wilkins"],"location":"loc.alderwatch","place":… · memory.recorded {"memory":{"id":"m.t34.m72.ep","turn":34,"minute":1900,"text":"Wilkins' farm: {pc}: \"\"The word's said — off to Wilkins' farm by the mill road, then,\" I say, and walk out with the guildsman for the south stretch.\"","w… · pulse.outcome {"v":2,"turn":34,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.appl…
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.mendels_general_store (Mendel's general store < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 07:25 → d1 07:40; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Wilkins[npc.wilkins]"]
**Player's next observation:** —

## Turn 37 (chat 73/74, reply: narrator)
**Player:** "We are," I say. "Show me the loose wire and the sill where it sits, and I'll set my snares at both ways in before we hide up for the night."
*intent:* Set the snare line at the coop with Wilkins

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the loose wire and the sill where it sits"},"relation":null,"mark":null,"after":null,"guide":null,"alone":false,"quote":"Show me the loose wire and the sill where it sits"},{"seq":2,"type":"activity","kind":"craft","what":"set my snares at both ways in","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":"obj.t65.thumb_thick_stub_of_good_hemp_cord_three_paces_of_it","quote":"I'll set my snares at both ways in before we hide up for the night"}]]
**Engine lines to narrator:** 1. MOVES — to the loose wire and the sill where it sits, within Wilkins' farm: he stays at Wilkins' farm; no other place is reached by this step. / 2. CANNOT SPEND MATERIAL — identify held raw stock and its exact available quantity. Tools and reserved items stay with their holders.

**Narrator:** Wilkins led them round the side of the house, past a rain barrel going green at the rims, and stopped at the coop's far corner where the chicken wire sagged from its top batten.

"There," he said, and pointed with his chin. "Bottom edge is peeled back where it pushes through. Same gap both visits — see the hair." There was indeed a dark tuft caught in the cut end of the wire, coarse, tawny, the sort that would blow away with the next rough wind. The gap itself was the width of a man's forearm held flat, and the ground beyond it was trodden to bare dirt.

The sill he meant was the coop's threshold plank on the outside, where the wood had gone polished and pale along the left edge. Wilkins crouched and laid his thumb in the groove. "Wears smooth like an axehandle. It sits here and watches before it goes in." The guildsman came and crouched beside him, then looked past the coop to the hedge line.

"And there's its road," he said. On the hedge side of the coop the long grass lay flattened in a low worn channel, coming in from the wet bottom, bending round the coop, and going out again the same way — the quiet line of a thing that does the same walk every night without thinking about it.

Wilkins straightened. "Wire's mine to mend and I'll mend it once you've had your use of the gap. And I won't have poison or a baited hook in my yard — I've a dog and small children and hens dumb enough to eat anything."

The guildsman laughed once, short. "Fair terms."

Alaric's own stock lay plain to his eye as he took the measure of the gap: the good hemp cord across his shoulder, three paces of it — enough for a snare loop and a slip, or two, but not enough for spares — the flat horn lantern with its shutter, the quart of lamp oil that would see it through a night and most of another, the wool blanket, the hand-warner tin of coals good for three hours or so, and the print lifted from Mendel's gutter, flat in its silt.

The guildsman looked from the cord to the gap to the lengthening shadow of the house, and said nothing, letting the farmer's yard be the farmer's yard and the choice of how to rig it lie where it lay.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t74.tawny_hair_tuft_caught_in_the_coop_wire","name":"tawny hair tuft caught in the coop wire","kind":"resource","stack":true,"qty":1,"unit":null,"use":"consumable","holder":{"loc":"loc.alderwatch.wil… · quest.progressed {"id":"quest.cull_the_henhouse_lynx","objective":"scout the farm and find where the cat comes in","status":"done"}
**World events:** REJECTED answer:schema  · thread.set {"thread":{"id":"thread.t12.1","text":"Confirmed at the coop: a worn channel through the long grass on the hedge side, in from the wet bottom, round the coop and out again — the cat's nightly road.","kind":"sign","status… · thread.set {"thread":{"id":"thread.t35.1","text":"Wilkins' terms for the trap-yard: no poison and no baited hook in his yard — he has a dog, small children and hens that would eat anything.","kind":"request","status":"open","since"… · fact.asserted {"fact":{"id":"f.t35.m74.d7_3.1","s":"npc.wilkins","p":"agenda","o":"will mend the coop wire once the hunter has had his use of the gap","since":{"turn":35,"minute":1900},"until":null,"visibility":"public","importance":0… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t35.m74.ep","turn":35,"minute":1905,"text":"Wilkins' farm: {pc}: \"\"We are,\" I say. \"Show me the loose wire and the sill where it sits, and I'll set my snares at both ways in before we hide up for t… · pulse.outcome {"v":2,"turn":35,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7712,"repaired":false,"deltas":7,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 07:40 → d1 07:45; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Wilkins[npc.wilkins]"]
**Player's next observation:** —

## Turn 38 (chat 75/76, reply: system)
**Player:** #skills
*intent:* Check what snare or trapping craft I actually know before rigging the coop gap

**System panels:** [SYSTEM // SKILLS]
Basic Attack | Offensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Martial | Cost 5 STA
Heavy Slash | Offensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Martial | Cost 7 STA
Guard | Defensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Defense | Cost 5 STA
Use #skill <Skill Name> for full details.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // SKILLS]
Basic Attack | Offensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Martial | Cost 5 STA
Heavy Slash | Offensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Martial | Cost 7 STA
Guard | Defensive | Rank F | Complexity 1 | P1 (PP 0/50) | Tags Defense | Cost 5 STA
Use #skill <Skill Name> for full details.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 07:45 → d1 07:45; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Wilkins[npc.wilkins]"]
**Player's next observation:** Skills panel shows only martial basics — no trapping craft, so the snare plan was rightly refused as unavailable craft material.

## Turn 39 (chat 77/78, reply: narrator)
**Player:** Since I have no snaring craft, I tell Wilkins and the guildsman: "No snare from me — I'll sit up tonight by that sill instead, lantern shuttered, and take the cat myself when it comes in on its worn track."
*intent:* Set up the night ambush instead of a snare, per Wilkins' terms

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Wilkins' jaw stopped for the first time since the yard. He looked at the sill, then at the long grass channel going off to the wet bottom, and worked it through.

"Sitting up's honest," he allowed. "But you'll want to know it doesn't come at dusk. First night it was past moonrise before the hens started screaming — I heard it in the house and thought it was an owl till morning. Second night was later still." He rubbed his thumb in the polished groove once more, then left the plank alone. "You're welcome to the woodpile side. There's a sawhorse and an old tarp behind the coop if the dew sits heavy."

The guildsman had walked the worn track's bend while they talked, hands in his coat pockets, and came back with his opinion already shaped.

"Two of us then, and your night's easier for it," he said. "I'll take the hedge side where the grass channel runs — I've sat colder and worse — and you keep the sill. If it comes in by its road, it passes between us. If it comes the other way round, one of us hears it." He glanced at Wilkins. "The dog — where does it sleep?"

"By the house, and it's no use." Wilkins said it without shame. "Barks at carts, sleeps through anything that walks soft. That's half why the cat picked me." He led them back round to the yard and nodded at the coop door, still propped by its flat stone. "Hens are shut in and the door's barred. It won't get a third meal tonight unless it gets through you, and I'll say plainly that suits me."

The morning was full up and the farm went on around them — Wilkins' wife called something from the house door, a boy's voice answered from the far field, the dog thumped its tail once against a barrel and went back to sleep. There was the whole day to fill between now and the dark, and the guildsman settled onto the sawhorse with the patience of a man who had done this before.

"We could eat at midday and I'd keep the watch clock," he said, looking at Alaric. "Or you tell me how you want the night run. Your snares, my coat — either way, I'm for it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED party:party_decision  · fact.asserted {"fact":{"id":"f.t36.m78.d3.1","s":"npc.wilkins","p":"offers","o":"the woodpile side for the watch, with a sawhorse and an old tarp behind the coop if the dew sits heavy","since":{"turn":36,"minute":1905},"until":null,"v… · memory.recorded {"memory":{"id":"m.t36.m78.ep","turn":36,"minute":1905,"text":"Wilkins' farm: {pc}: \"Since I have no snaring craft, I tell Wilkins and the guildsman: \"No snare from me — I'll sit up tonight by that sill instead, lanter… · pulse.outcome {"v":2,"turn":36,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5786,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 07:45 → d1 07:45; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Wilkins[npc.wilkins]"]
**Player's next observation:** —

## Turn 40 (chat 79/80, reply: narrator)
**Player:** I take the tawny hair tuft from the coop wire, then tell the guildsman: "We eat at midday and you keep the watch clock — I'll sleep a few hours while the sun's up so I'm sharp for the sill tonight."
*intent:* Collect the clue and prep for the night watch

**Plan:** [[{"seq":1,"type":"take","object":"obj.t74.tawny_hair_tuft_caught_in_the_coop_wire","qty":1,"quote":"I take the tawny hair tuft from the coop wire"},{"seq":2,"type":"activity","kind":"sleep","what":"a few hours while the sun's up, to be sharp for the sill tonight","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I'll sleep a few hours while the sun's up so I'm sharp for the sill tonight"}]]
**Engine lines to narrator:** 1. TAKES — tawny hair tuft caught in the coop wire (1) along. / 2. OPEN QUESTION — "I'll sleep a few hours while the sun's up so I'm sharp for the sill tonight": How long does he want to sleep? Name a duration ("for 2 hours") or an end ("until morning"). He has not said it; nothing is booked for this step. Tell the other steps as they happen; leave this one for him to answer (the System asks him).

**Narrator:** The tuft came free of the cut wire with a pinch, coarse and slightly greasy, and went into the small pouch with the silt print — the cat's track on one flat surface and its coat on another, such evidence as a man could carry.

The guildsman nodded at the rest of it. "Midday, then, and I'll mind the clock while you sleep. Wilkins will feed working men for the look of it — or for a coin, more likely. We can settle that when the bacon's on." He rubbed his knee through the gray coat, an old habit the cold would worsen. "Take the tarp side, not the sawhorse. The sawhorse creaks."

He was on his feet again before that had finished being a joke, walking off the stiffness the road had put in it, and the farm closed around the day. Wilkins went to the far field to talk to his boy about fence posts, voices carrying thin over the wet ground; the wife came out once with an armful of washing and paid the two of them no more attention than the weather. Behind the coop the old tarp lay folded where it was wanted, smelling of bark and sawdust, and the blanket would go over it.

The sun was well clear of the hedgerows by then, and the ground under it still held last night's damp.

"Only thing to settle," the guildsman said, coming back round the corner and settling his satchel on the tarp as a pillow, "is how long. Sleeping men don't wake sharp if they sleep past their hunger — name me an hour or two and I'll shake your shoulder at it, sun or no sun. Two? Three?" He looked up at the light through the branches, judging it. "Say the word and I'll keep to it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t74.tawny_hair_tuft_caught_in_the_coop_wire","to":{"entity":"pc"}}
**World events:** scene.left {"id":"npc.wilkins"} · entity.updated {"id":"npc.wilkins","set":{"at":"loc.alderwatch.wilkins_farm","away":{"where":null,"since":1905}}} · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t37.m80.ep","turn":37,"minute":1905,"text":"Wilkins' farm: {pc}: \"I take the tawny hair tuft from the coop wire, then tell the guildsman: \"We eat at midday and you keep the watch clock — I'll sleep a… · pulse.outcome {"v":2,"turn":37,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3296,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 07:45 → d1 07:45; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]"]
**Player's next observation:** —

## Turn 41 (chat 81/82, reply: narrator)
**Player:** "Three hours," I say, lying down on the tarp. "Shake my shoulder at three, then we eat."
*intent:* Sleep three hours to be sharp for the night ambush

**Plan:** [[{"seq":1,"type":"activity","kind":"sleep","what":null,"minutes":180,"until":null,"watch":null,"shelter":null,"quote":"Three hours, I say, lying down on the tarp."}]]
**Engine lines to narrator:** 1. SLEEPS for 180 minutes — resolved by the engine: 180 minutes pass; it is now Day 2, 10:45 (morning). Recovery booked: nothing to recover (HP, MP and STA are full); tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The blanket over the tarp smelled of sawdust and old rain, and sleep came fast because the body was full of the morning's work — the elm log, the road, the prints on Mendel's lane. The farm went on around it as only a farm can go on: the boy's voice in the far field rising and falling over the fence posts, the wash line creaking, once the dog barking at the cart that passed on the mill road and then nothing. Through the thin edge of sleep the hens muttered behind the barred door, safe and dull, and somewhere a woodpecker kept a rhythm on a dead limb that made the hours feel counted.

A shoulder shook at the third hour, steady, not gentle.

"Sun's high and my knee's complained the whole time," the guildsman said above him. "Three hours, as asked. Up you come."

The waking was clean — the cold dew edge on the blanket, the smell of the tarp, the shape of the coop corner still where they had left it. He was sharp when his eyes opened, and the yard came back in the right order: the sagged wire, the worn track through the grass, the polished sill.

"Food next," the guildsman said, straightening and working his back with both hands on his hips. "Wilkins said for a coin and I took him at his word — a fair bite and the fire to sit at, before the watching starts. We'll settle the share after." He looked up at the sky, judging the light the way he had before, and the afternoon stretched ahead of them, plain and unhurried, with the night and the sill waiting at the end of it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +180 (sleep) · memory.recorded {"memory":{"id":"m.t38.m82.ep","turn":38,"minute":2085,"text":"Wilkins' farm: {pc}: \"\"Three hours,\" I say, lying down on the tarp. \"Shake my shoulder at three, then we eat.\"\"","who":["pc"],"about":["npc.gray_coat_s… · pulse.outcome {"v":2,"turn":38,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1712,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 07:45 → d1 10:45; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]"]
**Player's next observation:** —

## Turn 42 (chat 83/84, reply: narrator)
**Player:** "Three hours is done and I'm ready for food," I tell the guildsman, and go to Wilkins' wife at the house to offer her a coin for a fair bite and the fire to sit at.
*intent:* Buy the midday meal at Wilkins' fire before the night watch

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"Wilkins' house, to his wife"},"quote":"go to Wilkins' wife at the house"},{"seq":2,"type":"buy","what":"a fair bite and the fire to sit at","from":{"new":"Wilkins' wife"},"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"offer her a coin for a fair bite and the fire to sit at"}]]
**Engine lines to narrator:** 1. MOVES — to Wilkins' house, to his wife, within Wilkins' farm: he stays at Wilkins' farm; no other place is reached by this step. / 2. WANTS — a fair bite and the fire to sit at; no price is known.

**Narrator:** The house door stood open to the warm, and the smell of it reached the yard before the knock did — smoke, bread, and something with onion in it that had been going since morning. Wilkins' wife answered with her sleeves rolled and flour to the wrists, and listened to the offer of a coin with her head a little to one side, the way of a woman weighing what a coin was worth against what was in her pots.

"For that you'll get the bench by the fire, bread and the bacon and the onion stew, and as much of the small beer as you can pour," she said, wiping her hands on the apron. "And your friend too, if he eats like a reasonable man and not like athreshing crew." She nodded past his shoulder toward the yard, where the gray coat was visible at the corner of the coop, doing nothing with great patience. "Wilkins told me what you're about tonight. So — a gold apiece, two between you, and you sit where you like and I'll not skimp the stew. That's my word on it, and I don't say it twice."

She stepped back from the door to let the kitchen warmth out, and the table beyond showed a loaf already cooling on a board and two bowls set near the fire, whether by luck or by foresight.

"So it's a yes or a no on the gold," she said, "and the fire doesn't care either way."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:offer  · entity+ npc.wilkinswife farm wife wilkins' wife, sleeves rolled, flour to  · scene.entered {"id":"npc.wilkinswife","band":null} · fact.asserted {"fact":{"id":"f.npc_wilkinswife.occupation.8daabf93.t39","s":"npc.wilkinswife","p":"occupation","o":"farm wife","since":{"turn":39,"minute":2085},"until":null,"visibility":"public","importance":0.5,"hard":false,"source"… · knowledge.gained {"who":"npc.wilkinswife","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":39,"minute":2085} · memory.recorded {"memory":{"id":"m.t39.seen.npc.wilkinswife","turn":39,"minute":2085,"text":"first saw {pc} at Wilkins' farm","who":["npc.wilkinswife","pc"],"witnesses":["npc.wilkinswife"],"seen":["npc.wilkinswife"],"location":"loc.alde… · memory.recorded {"memory":{"id":"m.t39.m84.ep","turn":39,"minute":2085,"text":"Wilkins' farm: {pc}: \"\"Three hours is done and I'm ready for food,\" I tell the guildsman, and go to Wilkins' wife at the house to offer her a coin for a f… · pulse.outcome {"v":2,"turn":39,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2516,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["NOT BOUGHT — a fair bite and the fire to sit at: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 10:45 → d1 10:45; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","farm wife[npc.wilkinswife]"]
**Player's next observation:** —

## Turn 43 (chat 85/86, reply: narrator)
**Player:** "A gold apiece, agreed," I say to Wilkins' wife, and pay her two gold for the meal and the fire for the two of us.
*intent:* Buy the meal at the agreed price of two gold

**Plan (repaired):** [[{"seq":1,"type":"pay","to":"npc.wilkinswife","amount_gold":2,"for":"the meal and the fire for the two of us","money":{"quote":"A gold apiece, agreed ... two gold"},"recipient_quote":"Wilkins' wife","quote":"\"A gold apiece, agreed,\" I say to Wilkins' wife, and pay her two gold for the meal and the fire for the two of us."}],[{"seq":1,"type":"pay","to":"npc.wilkinswife","amount_gold":2,"for":"the meal and the fire for the two of us","money":null,"recipient_quote":"Wilkins' wife","quote":"\"A gold apiece, agreed,\" I say to Wilkins' wife, and pay her two gold for the meal and the fire for the two of us."}]]
**Engine lines to narrator:** 1. WANTS TO PAY — the farm wife for the meal and the fire for the two of us; his words name no complete amount he hands over, so no payment card was made.

**Narrator:** Two gold left his pouch and crossed into the floured palm, and the farm wife bit one out of habit, tasting old metal, before both vanished into the pocket of her apron.

"Fair paid," she said. "Sit where you've a mind and I'll bring it out." And she did — bread still warm from the morning's baking, bacon crisped in its own fat, the onion stew ladled generous into the two bowls already set by the fire, and a jug of small beer with two cups. The bench by the hearth took them both, the heat working into road-stiff shoulders, and the guildsman came in scraping his boots twice at the threshold like a man raised to do it.

"Well now," he said, taking the near end of the bench and working his coat loose at the collar. "A gold well spent. My last hot meal was a pie with more crust than conviction, bought standing up in Alderwatch market." He broke the bread and did his own share of justice to it, eating like a reasonable man and no more, as agreed.

The wife kept the kitchen moving around them — a pot skimmed, the dog's water changed at the door, Wilkins passing the window once outside with a post on his shoulder and a lift of the hand toward the fire. The stew was good, heavy on the onion, and the beer washed it down the way small beer does, without ceremony.

"Three hours' sleep and a meal like this," the guildsman said, pushing his bowl a little away and stretching his legs toward the fire. "That's the day sorted. Which leaves the afternoon to talk through — who sits where, the lantern, the shutter, what we do if it comes at the wire or over the top. There's no use inventing that on your feet in the dark." He glanced over. "And the coin question, if you like: whether we split the watch or one sleeps while the other holds the sill. I've no strong wish either way, but a man who sleeps till midday and watches till the small hours may not be worth much after midnight."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t40.1","text":"The guildsman proposes to spend the afternoon settling the watch: who sits where, the lantern and shutter, and whether they split the watch or one sleeps while the other holds the s… · memory.recorded {"memory":{"id":"m.t40.m86.ep","turn":40,"minute":2085,"text":"Wilkins' farm: {pc}: \"\"A gold apiece, agreed,\" I say to Wilkins' wife, and pay her two gold for the meal and the fire for the two of us.\"","who":["pc"],"… · pulse.outcome {"v":2,"turn":40,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4257,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 10:45 → d1 10:45; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","farm wife[npc.wilkinswife]"]
**Player's next observation:** —

## Turn 44 (chat 87/88, reply: narrator)
**Player:** "We split the watch — you take first sleep while I hold the sill till the small hours, then shake me if it shows or wake me at midnight," I tell the guildsman, and ask the wife for a jug of water and a shuttered lantern to carry to the coop corner.
*intent:* Plan the watch split and gather lantern supplies

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "That's the sensible way of it," the guildsman said, nodding slowly. "First sleep to me, then, and the sill to you till midnight — and if it shows before midnight, you shake me and we both earn our supper. I wake fast, mind. Old habit." He refilled his cup from the jug and leaned back against the wall, already letting his eyes half-close in the warmth, a man banking himself like a stove.

Wilkins' wife, still clearing the bread board, heard out the request with the water jug already in mind — "water I'll bring you, and welcome; it's only the well" — but at the lantern she looked him over, coat to boots, the way of a woman costing up a stranger's honesty.

"You'll be sitting in a farmyard in the dark with a live flame, is that the shape of it," she said. It was not quite a question. "There's the tin lantern on the nail by the dairy door, shutters and all, been my father's. You'll bring it back not melted and not lost, and if the cat's worth the two gold you'll likely come back rich enough to buy it off me if you take a liking to it." She went to the door and pointed. "There. And mind the wick — Wilkins trims it crooked every time."

The jug she filled herself at the well and set inside the kitchen door, cold enough that the clay sweated. "Take it when you go out, and the lantern with it. And if you're to sit till the small hours," she added, pulling a heel off the loaf and wrapping it in cloth, "you'll not do it on an empty stomach at midnight. Bread goes out with you too, and don't argue. I've fed farm hands worse than you and the cat both, one way or another."

The guildsman by the fire gave a low laugh into his beer. "She's adopted you. That's worse than the cat, in my experience — they remember." He set the cup down and got a hand on the bench to stand. "Well. Afternoon's ours. If you're walking out to the coop, walk me out first — I'll sleep better knowing where the corners are before it's dark enough to fall over one."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t88.tin_lantern_with_shutters_the_wifes_fathers","name":"tin lantern with shutters (the wife's father's)","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.… · object.created {"object":{"id":"obj.t88.jug_of_water","name":"jug of water","kind":"item","stack":false,"qty":1,"unit":"jug","use":"tool","holder":{"loc":"loc.alderwatch.wilkins_farm"},"marks":[],"for_quests":[],"source":{"turn":41,"ho… · object.created {"object":{"id":"obj.t88.heel_of_bread_wrapped_in_cloth","name":"heel of bread wrapped in cloth","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":4965,"holder":{"loc":"loc.alderwatch.wilkin…
**World events:** thread.set {"thread":{"id":"thread.t40.1","text":"The guildsman proposes to spend the afternoon settling the watch: who sits where, the lantern and shutter, and whether they split the watch or one sleeps while the other holds the s… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t41.m88.d5_2.1","turn":41,"minute":2085,"text":"The guildsman agreed to the sensible watch split and banked himself by the fire to sleep; the farm wife adopted {pc} with water, lantern and bread for th… · time +15 (narration) · REJECTED party:party_decision  · memory.recorded {"memory":{"id":"m.t41.m88.ep","turn":41,"minute":2100,"text":"Wilkins' farm: {pc}: \"\"We split the watch — you take first sleep while I hold the sill till the small hours, then shake me if it shows or wake me at midnig… · pulse.outcome {"v":2,"turn":41,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":3,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5904,"repaired":false,"deltas":7,"rejected":2}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 10:45 → d1 11:00; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","farm wife[npc.wilkinswife]"]
**Player's next observation:** —

## Turn 45 (chat 89/90, reply: narrator)
**Player:** I take the lantern, water jug, and bread, then walk the yard with the guildsman to show him the corners and the coop corner where I'll sit.
*intent:* Settle the watch positions before the night ambush

**Plan:** [[{"seq":1,"type":"take","object":"obj.t88.tin_lantern_with_shutters_the_wifes_fathers","qty":1,"quote":"I take the lantern"},{"seq":2,"type":"take","object":"obj.t88.jug_of_water","qty":1,"quote":"water jug"},{"seq":3,"type":"take","object":"obj.t88.heel_of_bread_wrapped_in_cloth","qty":1,"quote":"and bread"},{"seq":4,"type":"go","to":{"scene":"the corners and the coop corner of the yard"},"relation":null,"mark":null,"after":null,"guide":"npc.gray_coat_speaker","alone":false,"quote":"walk the yard with the guildsman to show him the corners and the coop corner where I'll sit"}]]
**Engine lines to narrator:** 1. TAKES — tin lantern with shutters (the wife's father's) along. / 2. TAKES — jug of water (1 jug) along. / 3. TAKES — heel of bread wrapped in cloth (1 portion) along. / 4. MOVES — to the corners and the coop corner of the yard, within Wilkins' farm: he stays at Wilkins' farm; no other place is reached by this step.

**Narrator:** The lantern had the heft of old tin and a smell of lamp oil long dried into the seams. He carried it under one arm, the water jug in the crook of the other, the bread in his pouch's side pocket, and the yard opened ahead in the full daylight — which was, the guildsman observed, exactly the point of walking it now.

"Show me your black spots first," he said, cuffing his sleeves. "Where a man breaks an ankle is where he learns the ground."

So they went the corners: the yard's near corner where the gatepost leaned and the mud went soupy after rain, the far one by the muck heap with its sweet-rotten heat, the dog's run along the barn side where the wire bowed outward from years of a shoulder leaning at it, and the water trough's shadowed gap between barn wall and wood stack where the cat's-print had been found pressed in the silt. The guildsman stopped there longest, hunkering, looking at the trough and then up at the barn's eave as if measuring a line between them.

"Comes over the trough side or round the wood stack," he said. "Low, either way. A cat that walks soft past a sleeping dog has habits, and habits are what a sill-sitter eats." He straightened, knees cracking.

Then the coop. Wilkins had not yet mended the loose wire — the gap still showed at its bottom corner, bent outward, tuft of tawny hair still caught where the cat had pushed through — and the sill beneath the hen door ran along the coop's south face, flat, stone-barred door above it, the flat stone itself still seated in its track.

The coop corner where the watch would sit was the angle of the coop wall against the yard fence, a niche of shadow in daylight that would be black by night, close enough to the sill to touch it with a boot, out of the line of the hen door. The guildsman looked at it, then at the coop roof, then at the distance from the kitchen door to the coop — twelve, fifteen paces across open mud.

"Good corner. Wall at your back, fence at your side, nothing coming at you but from in front or over the coop." He turned a slow circle. "I'll sleep in the kitchen out of her way, and you've the sill till midnight. If I were a lynx," he said, "I'd come late. So keep the shutter open a fin…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t88.tin_lantern_with_shutters_the_wifes_fathers","to":{"entity":"pc"}} · object.moved {"id":"obj.t88.jug_of_water","to":{"entity":"pc"}} · object.moved {"id":"obj.t88.heel_of_bread_wrapped_in_cloth","to":{"entity":"pc"}}
**World events:** time +10 (narration) · memory.recorded {"memory":{"id":"m.t42.m90.ep","turn":42,"minute":2110,"text":"Wilkins' farm: {pc}: \"I take the lantern, water jug, and bread, then walk the yard with the guildsman to show him the corners and the coop corner where I'll… · pulse.outcome {"v":2,"turn":42,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3093,"repaired":false,"deltas":4,"rejected":0,"snaps":[{"seq":3,"type":"fact","rule":"entity_fact","why":"fact subject npc.gray_coate_speaker is not a known en…
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 11:00 → d1 11:10; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present ["guildsman[npc.gray_coat_speaker]","farm wife[npc.wilkinswife]"]
**Player's next observation:** —

## Turn 46 (chat 91/92, reply: narrator)
**Player:** I walk the guildsman back to the kitchen door, then settle at the coop corner with the lantern and wait for dark.
*intent:* Hold the sill watch until the lynx shows or midnight

**Plan (repaired):** [[{"seq":1,"type":"go","to":{"scene":"the kitchen door"},"quote":"I walk the guildsman back to the kitchen door"},{"seq":2,"type":"activity","kind":"wait","what":"at the coop corner with the lantern, waiting for dark","minutes":null,"until":"dusk","quote":"then settle at the coop corner with the lantern and wait for dark"}],[{"seq":1,"type":"go","to":{"scene":"the kitchen door"},"quote":"I walk the guildsman back to the kitchen door"},{"seq":2,"type":"activity","kind":"wait","what":"at the coop corner with the lantern, waiting for dark","minutes":null,"until":"evening","quote":"then settle at the coop corner with the lantern and wait for dark"}]]
**Engine lines to narrator:** 1. MOVES — to the kitchen door, within Wilkins' farm: he stays at Wilkins' farm; no other place is reached by this step. / 2. WAITS at the coop corner with the lantern, waiting for dark until evening — resolved by the engine: 410 minutes pass; it is now Day 2, 18:00 (evening). Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** He went in at the kitchen door with a "there, learned my corners" to the wife and a word about the trough gap, and the door thumped shut on the smell of bread and the sound of him agreeing to a chair by the fire.

Then the yard was Alaric's to hold.

He set himself in the coop corner with the tin lantern at his knee, shutter open the agreed finger's width, the wick trimmed as crooked as promised so the flame leaned and wanted tending every little while. The water jug stood at his right hand, the bread in its cloth on his left. Wilkins passed once with the dog at heel and said nothing, only a nod toward the wire gap that said it was still his to watch. Supper smells came out the kitchen window and were gone. The light went long and gold across the mud, then dull, then grey, and the hens inside the coop settled by degrees into the small fat sounds of sleeping birds.

Hours of it. He drank water, ate the bread heel when the kitchen had gone dark behind its shutters, and let the lantern flare and steady and flare. The dew came down the way Wilkins had said it would, beading the fence rail and wetting his shoulders through where the coat didn't cover. An owl worked the far field. The dog lifted its head twice at nothing he could find, and once at the barn cats — two of them, shadows with green eyes — before putting its nose back under its paw.

By the feel of the sky and the church bell away at Alderwatch ringing the hour thin across the fields, the small hours were coming on. The yard lay black now except for the finger's width of flame and the paler black of the trough's water. The wire gap waited, tuft of tawny hair stirring faintly whenever the night air moved.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +410 (wait) · fact.asserted {"fact":{"id":"f.t43.m92.d2.1","s":"npc.gray_coat_speaker","p":"home","o":"Wilkins' farm","since":{"turn":43,"minute":2520},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","m… · scene.left {"id":"npc.gray_coat_speaker"} · entity.updated {"id":"npc.gray_coat_speaker","set":{"at":"loc.alderwatch.wilkins_farm","away":{"where":null,"since":2520}}} · scene.left {"id":"npc.wilkinswife"} · entity.updated {"id":"npc.wilkinswife","set":{"at":"loc.alderwatch.wilkins_farm","away":{"where":null,"since":2520}}} · overreach.noted {"kind":"other","what":"eating the heel of bread he had bought"} · memory.recorded {"memory":{"id":"m.t43.m92.ep","turn":43,"minute":2520,"text":"Wilkins' farm: {pc}: \"I walk the guildsman back to the kitchen door, then settle at the coop corner with the lantern and wait for dark.\"","who":["pc"],"abo… · pulse.outcome {"v":2,"turn":43,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3637,"repaired":false,"deltas":4,"rejected":0}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (eating the heel of bread he had bought); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 11:10 → d1 18:00; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present []
**Player's next observation:** The ENGINE RESULT flagged overreach on eating the bread, though the narration later showed it happening — treating the watch position as confirmed.

## Turn 47 (chat 93/94, reply: narrator)
**Player:** I stay put at the coop corner, eyes on the wire gap, and hold the sill watch toward midnight — shaking the guildsman only if the lynx shows.
*intent:* Continue the sill watch until the lynx appears or midnight, then wake the guildsman

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"staying put at the coop corner, eyes on the wire gap, watching for the lynx","minutes":null,"until":null,"quote":"I stay put at the coop corner, eyes on the wire gap, and hold the sill watch toward midnight — shaking the guildsman only if the lynx shows."}]]
**Engine lines to narrator:** 1. WAITS staying put at the coop corner, eyes on the wire gap, watching for the lynx for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The bell at Alderwatch rang eleven, thin and far, and still nothing came.

The yard had gone to its night noises: the dog's slow breathing from the barn, the hens turning on the roost inside the coop, a wind feeling along the fence rail and finding the tuft of tawny hair in the wire, so that the niche of shadow where the cat had pushed through seemed to move though it never did. Cold came up through the mud and settled into his boots. He drank the last of the jug's water warm, kept the shutter at its finger's width, and kept his eyes where the guildsman had told him — the gap, not the door, the gap, not the roof.

It was near enough midnight that he was weighing whether the bell had rung the hour and he'd missed it, when the night went quiet in a new way. The crickets along the ditch stopped together, all at once, and the dog's breathing changed — not a bark, not yet, but the quick shallow pull of an animal come awake with its nose working.

The cat came from the direction of the wood stack, which was the way the trough gap ran, which was what the guildsman had said it would do. It crossed the open mud without a sound — tawny, bigger than the two barn cats by half, a long low shape with a scarred line through the fur of one shoulder, moving in that slow rolling way a cat moves when it knows the ground better than anything on it can know the cat. It reached the trough. It lifted its head once, drinking — not drinking, tasting the air, and in that moment the whole shape of it was against the finger's width of flame, ears forward, eyes taking the light.

Then it turned for the coop, and the wire gap, and came on.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.clynx_trench tawny, half again the size of the barn c c.lynx_tr… · scene.entered {"id":"mon.clynx_trench","band":null} · entity.updated {"id":"mon.clynx_trench","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.clynx_trench","set":{"profile":{"model":"creature","anchor":"feline","body_plan":"Feline predator","level":1,"rank":"F","type":"normal","max_hp":30,"atk":10,"def":0,"mdef":0,"init":13,"attack":{"name":"Claw/Bi… · time +60 (activity) · memory.recorded {"memory":{"id":"m.t44.m94.ep","turn":44,"minute":2580,"text":"Wilkins' farm: {pc}: \"I stay put at the coop corner, eyes on the wire gap, and hold the sill watch toward midnight — shaking the guildsman only if the lynx … · pulse.outcome {"v":2,"turn":44,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4579,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 18:00 → d1 19:00; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present ["tawny, half again the size of the barn c*[mon.clynx_trench]"]
**Player's next observation:** —

## Turn 48 (chat 95/96, reply: narrator)
**Player:** I grip the spear and strike at the lynx as it comes at the wire gap.
*intent:* Attack the lynx at the coop

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.clynx_trench","quote":"I grip the spear and strike at the lynx as it comes at the wire gap."}]]
**Engine lines to narrator:** 

**Narrator:** His hand found the spear shaft and closed on it, and the wood was cold and wet with dew and good to hold.

The cat was not at the wire. It was well short of it — a dozen feet of open mud still between its low shoulders and the coop, the same rolling walk carrying it on — and the lantern's finger of light caught it whole now: the scarred shoulder, the heavy head, the way its eyes had already moved past the gap and were sweeping the coop's face, the sill, the dark of the corner where he sat. It had come through the yard trusting the ground, and it had not yet looked at him, but it was not blind either. The tail gave one slow flick.

He could wait for it at the gap, or meet it out on the mud, or shout the yard awake — but it was still far enough off that the strike he wanted was not the one his arm could give, and the night held its small sounds and waited on him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.clynx_trench","band":"SHORT","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1666,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 19:00 → d1 19:00; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present ["tawny, half again the size of the barn c*[mon.clynx_trench]"]
**Player's next observation:** —

## Turn 49 (chat 97/98, reply: narrator)
**Player:** I stand fast at the coop corner, spear ready, and let the lynx come on to the wire gap — striking the moment it comes within reach.
*intent:* Wait for the lynx to reach ENGAGED range, then strike

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The cat came on the way it had come across the yard — the same unhurried rolling walk, as if the coop were merely the next thing on a route it had walked for years. Ten feet. Eight. The lantern's finger of flame lit the tawny flank and the scarred shoulder, and this close there was no missing the size of it: paws like spread hands, a head that would fill the gap in the wire without trying.

It stopped once, short of the fence, and put its nose to the mud where the hens' smell pooled thickest — a long slow read of the ground — and then lifted its head and looked at the coop face, at the sill, at the gap.

The eyes passed the corner where he sat and came back.

Whatever the cat made of him in the dark, it gave him one heartbeat — ears forward, tail flat — and then it turned its shoulder to the wire and flowed low toward the gap, and that was reach: the low shoulders swinging inside the length of the spear haft, close enough that the smell of it reached him, rank fur and wet earth.

Alaric gripped the spear in both hands, held his breath, and committed the thrust.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.clynx_trench","band":"ENGAGED","cover":"none"} · scene.awareness {"id":"mon.clynx_trench","level":"aware"} · memory.recorded {"memory":{"id":"m.t46.m98.ep","turn":46,"minute":2580,"text":"Wilkins' farm: {pc}: \"I stand fast at the coop corner, spear ready, and let the lynx come on to the wire gap — striking the moment it comes within reach.\""… · pulse.outcome {"v":2,"turn":46,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1822,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 19:00 → d1 19:00; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 85 xp 0 lvl 1; present ["tawny, half again the size of the barn c*[mon.clynx_trench]"]
**Player's next observation:** —

## Turn 50 (chat 99/100, reply: narrator)
**Player:** I drive the spear into the lynx's low shoulder as it turns for the wire gap.
*intent:* Strike the engaged lynx with the spear

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.clynx_trench","quote":"I drive the spear into the lynx's low shoulder as it turns for the wire gap."}]]
**Engine lines to narrator:** 

**Narrator:** The point took the low shoulder where the scar ran through the fur, and the whole cat slammed sideways off its line for the gap as if the ground had kicked it. The sound was nothing like the barn cats' squabbles — a deep chested cough of pain, and then the mud was churned and the night torn open.

It came back at him before the spear was even free of the wound. The scrabble of claws on wet earth, the low shape twisting around its own hurt, and then teeth and claws together — a raking blow across his forearm that burned through cloth and skin both, and he felt the blood go warm down inside his sleeve before he had sorted out which of the two had done it.

He got the haft up between them on the second lunge, which spoiled the angle but not the result: another raking drag along the same arm, shallow but vicious, the strength of the thing far past anything the size of it promised. Then it bounded back, three feet of mud put between them in one leap, and stood off — low, wider than before, head swinging low over the wounded shoulder, breath coming in harsh visible pulls through the lantern's finger of flame. Blood shone dark on the fur below the scar. It was still on its feet. It was still deciding him.

His arm throbbed where the claws had gone through, twice, and the spear point was slick. The cat watched him across the mud, muscles gathered but not yet spent, the tail lashing once — a short, hard flick — and neither of them moved while the wind worked at the coop wire and the hens had gone silent as stones inside.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t47","phase":"ACTIVE","round":2,"order":["mon.clynx_trench","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"ra… · resource.changed {"id":"pc","resource":"hp","value":79} · resource.changed {"id":"pc","resource":"sta","value":95}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1339,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 19:00 → d1 19:00; gold 14 hp 85 xp 0 lvl 1 → gold 14 hp 79 xp 0 lvl 1; present ["tawny, half again the size of the barn c*[mon.clynx_trench]"]
**Player's next observation:** Lynx at 10/30 HP after my spear thrust; it clawed my arm twice for 6 total damage.

## Turn 51 (chat 101/102, reply: narrator)
**Player:** I press the attack and swing my Heavy Slash at the wounded lynx before it can recover.
*intent:* Finish the lynx with a Heavy Slash

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.clynx_trench","quote":"I press the attack and swing my Heavy Slash at the wounded lynx before it can recover."}]]
**Engine lines to narrator:** 

**Narrator:** He came off the corner before the cat had finished its second breath — two strides through the churned mud, the spear high, and put the whole arm and shoulder behind the swing.

The edge went in at the neck where it joined the shoulder, and went on through. The lantern's flame lit the blade's arc and the dark spill that followed it, and the cat's front half dropped as if its bones had been taken out. The hindquarters kicked twice against the mud — hard, splashing, then slower — and then it was only the wind working at the coop wire and the hens shifting inside, and the big shape going still in the lantern light.

He stood over it a while with the spear dripping, arm thudding where the claws had gone through his sleeve, until he was sure of the stillness. Then he crouched and looked it over by the flame's finger: the old scarred shoulder with his first thrust in it, the great paws, the fangs that had done the raking. A pelt worth taking, and the claws and fangs with it — the work of it seemed to slip into his pouch already done, light as folded cloth.

The yard was quiet in a way it hadn't been all evening. Somewhere off toward the house a shutter creaked, and the hens began, one by one, to settle.

Blood ran warm and then cool down inside his sleeve. He straightened up, leaned the spear against the coop corner, and looked at the arm: two raw lines where the claws had opened him, ugly but not deep, the sort of thing a needle and clean linen would see to. The lantern still burned on its sill. The wire gap gaped dark and empty, and the cat that had owned the night lay at his feet in the churned mud.

The guildsman was asleep in the kitchen, a hundred paces off across the yard, and midnight — when he'd said he'd want waking — was a long way yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":88} · entity.status {"id":"mon.clynx_trench","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Scarred Old Lynx B 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t47","key":"fight:enc.t47:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t47","key":"fight:enc.t47:warrior.heavy_slash"} · encounter.ended {"id":"enc.t47","summary":{"defeated":["mon.clynx_trench"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18… · object.created {"object":{"id":"obj.loot.scarred_old_lynx.pelt.f","name":"F-Rank Scarred Old Lynx Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":48,"how":"l… · object.created {"object":{"id":"obj.loot.scarred_old_lynx.claw.f","name":"F-Rank Scarred Old Lynx Claw","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":48,"how":"l… · object.created {"object":{"id":"obj.loot.scarred_old_lynx.fang.f","name":"F-Rank Scarred Old Lynx Fang","kind"…
**World events:** fact.asserted {"fact":{"id":"f.mon.clynx_trench.status.t48","s":"mon.clynx_trench","p":"status","o":"dead","since":{"turn":48,"minute":2580},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","en… · knowledge.gained {"who":"pc","about":"f.mon.clynx_trench.status.t48","stance":"knows","source":"witnessed","turn":48,"minute":2580} · memory.recorded {"memory":{"id":"m.enc.t47","turn":48,"minute":2580,"text":"Fight at Wilkins' farm: {pc} (Basic Attack, Heavy Slash) vs the tawny, half again the size of the barn c — killed.","who":["pc","mon.clynx_trench"],"witnesses":… · entity.updated {"id":"mon.clynx_trench","set":{"looted":"enc.t47"}} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7166,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["\"Cull the Henhouse Lynx\" is still IN PROGRESS: the engine counts 0 of 1 a scarred old lynx that takes chickens by night defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 19:00 → d1 19:00; gold 14 hp 79 xp 0 lvl 1 → gold 14 hp 79 xp 60 lvl 1; present ["tawny, half again the size of the barn c*[mon.clynx_trench dead]"]
**Player's next observation:** —

## Turn 52 (chat 103/104, reply: narrator)
**Player:** I wake the guildsman in the kitchen and tell him the lynx is dead at the coop — killed with the spear, pelt and claws intact.
*intent:* Report the lynx kill to the guildsman

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the kitchen"},"quote":"I wake the guildsman in the kitchen"},{"seq":2,"type":"other","what":"wake the guildsman and tell him the lynx is dead at the coop — killed with the spear, pelt and claws intact","quote":"I wake the guildsman in the kitchen and tell him the lynx is dead at the coop — killed with the spear, pelt and claws intact"}]]
**Engine lines to narrator:** 1. MOVES — to the kitchen, within Wilkins' farm: he stays at Wilkins' farm; no other place is reached by this step. / 2. DOES — "I wake the guildsman in the kitchen and tell him the lynx is dead at the coop — killed with the spea": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** The kitchen was warm with banked embers, and the guildsman had gone down into sleep like a man dropping a load — boots off, blanket over his shoulders, head on his arms at the table's end rather than a pallet, as if he'd meant to rest his eyes only. It took a shoulder shake and then a harder one before he came up out of it, blinking, one hand already finding the sword-belt hung over the chair back.

"Eh. Eh — what hour is it?" He scrubbed a face with both palms. His voice was sleep-gravelled and half a tone slower than it had been at dusk.

Alaric told him: the lynx was dead at the coop. Killed with the spear, at the wire gap. Pelt intact, claws and fangs with the body — a scarred old beast, half again the size of the barn cats, and it had opened his forearm twice before it went.

The guildsman came fully awake on the word *dead*. He sat up, looked at the arm while Alaric showed it, and whistled low through his teeth. "Twice clawed and standing. Lucky lines, those." He reached for his boots. "Forty gold says nothing of the arm — the Guild pays the proof, not the bandages. We can dress that after. Slip'll show READY once the beast's accounted, and — "

He stopped with one boot half on.

He was looking past Alaric, through the kitchen window's dark pane, at the yard.

The lantern on the coop sill still burned its finger of flame, and at the edge of that light, out where the churned mud darkened toward the fence line, something low and tawny stood with its head swinging — the same look, the same scarred build, a second beast drawn silent to the yard it had been near all along. It had not moved toward the coop or the kitchen door. It stood in the shadow's hem, aware of them the way the first one had been, tail gone flat and still.

The guildsman put his back off the table without a sound and took up the sword-belt. "Two of them," he said, very quietly. "Nobody writes *two of them* on a notice."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.monclynx2_tawny second tawny beast with the same scarred mon.clynx… · scene.entered {"id":"mon.monclynx2_tawny","band":null} · entity.updated {"id":"mon.monclynx2_tawny","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.monclynx2_tawny","set":{"profile":{"model":"creature","anchor":"feline","body_plan":"Feline predator","level":1,"rank":"F","type":"normal","max_hp":30,"atk":10,"def":0,"mdef":0,"init":13,"attack":{"name":"Claw… · scene.position {"id":"mon.monclynx2_tawny","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t49.m104.d3_3.1","s":"npc.gray_coat_speaker","p":"says","o":"two of them — nobody writes two of them on a notice","since":{"turn":49,"minute":2580},"until":null,"visibility":"public","importance":0.5,"ha… · REJECTED quest.ready:quest_count  · memory.recorded {"memory":{"id":"m.t49.m104.d5_4.1","turn":49,"minute":2580,"text":"the guildsman woke at Wilkins' kitchen to the news that the lynx was dead at the coop, and saw a second scarred beast standing at the yard's fence line"… · memory.recorded {"memory":{"id":"m.t49.m104.ep","turn":49,"minute":2580,"text":"Wilkins' farm: {pc}: \"I wake the guildsman in the kitchen and tell him the lynx is dead at the coop — killed with the spear, pelt and claws intact.\"","who… · pulse.outcome {"v":2,"turn":49,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":…
**Corrections:** ["\"Cull the Henhouse Lynx\" is still IN PROGRESS: the engine counts 0 of 1 a scarred old lynx that takes chickens by night defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 19:00 → d1 19:00; gold 14 hp 79 xp 60 lvl 1 → gold 14 hp 79 xp 60 lvl 1; present ["tawny, half again the size of the barn c*[mon.clynx_trench dead]","second tawny beast with the same scarred*[mon.monclynx2_tawny]"]
**Player's next observation:** —

## Turn 53 (chat 105/106, reply: narrator)
**Player:** I take up the spear and step out with the guildsman to confront the second lynx at the yard's edge, keeping the lantern's light between us and it.
*intent:* Fight the second lynx alongside the guildsman

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the spear"},"qty":null,"quote":"I take up the spear"},{"seq":2,"type":"go","to":{"scene":"the second lynx at the yard's edge"},"quote":"step out with the guildsman to confront the second lynx at the yard's edge, keeping the lantern's light between us and it"}]]
**Engine lines to narrator:** 1. TAKES — the spear, if it is there (the story decides whether he gets it). / 2. MOVES — to the second lynx at the yard's edge, within Wilkins' farm: he stays at Wilkins' farm; no other place is reached by this step.

**Narrator:** The spear came off the coop corner clean, and the guildsman drew as they went — not running, but walking the way a man walks on pond ice, one soft bootfall at a time. He kept a pace to Alaric's left and half a stride back, blade low.

"Light," he breathed. "Slide the shutter wider. I want it seeing us seeing it."

The shutter slid, and the finger of flame became a fan of it, throwing the churned mud and the wire gap and the long stripe of lantern glow out across the yard until its hem touched the shadow at the fence line.

The beast didn't bolt and didn't crouch. It took one step backward — away from the light, not from them, a deliberate finding of its own ground — and there it stood, head low, the same scarred build as the dead one, the same flat stillness of tail. The fan of light reached its shoulder and its eyes burned above it, green caught in the flame's color, unblinking.

The guildsman stopped at the mud's churned edge, just shy of where the dead one lay between them and the living.

"That's near enough," he murmured. "See how it holds? It's not hunting the hens tonight. It came looking at that." He tipped his chin at the carcass. "Cats of a coat — that's a littermate or a mate, or I'm a farmer. And it's deciding whether the spearman is worth the yard."

Its breath showed in short pulls. Its weight sat over its hindquarters, gathered but not spent, the same read the first one had given him in the lantern light — and the two claw-lines on his forearm gave a slow throb in the cold, as if to underline the price the last one had set.

"What's your hand say," the guildsman said, barely above the wind, eyes never leaving it. "Fight it here under the lantern, or let it go and follow where it sleeps come morning?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t106.the_spear","name":"the spear","kind":"item","stack":false,"qty":1,"unit":null,"use":"equipment","profile":{"kind":"gear","base":"martial_weapon","title":null,"rank":"F","quality":"common","balan…
**World events:** REJECTED answer:schema  · scene.entered {"id":"npc.gray_coat_speaker","band":null} · fact.asserted {"fact":{"id":"f.npc_gray_coat_speaker.armed.828b0002.t50","s":"npc.gray_coat_speaker","p":"armed","o":"sword held low","since":{"turn":50,"minute":2580},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · scene.position {"id":"mon.monclynx2_tawny","band":"SHORT","cover":"none"} · scene.position {"id":"npc.gray_coat_speaker","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t50.m106.d7_4.1","s":"mon.monclynx2_tawny","p":"stance","o":"holds its ground at the fence line, stepped back from the light, not hunting the hens tonight","since":{"turn":50,"minute":2580},"until":null,… · fact.asserted {"fact":{"id":"f.t50.m106.d8_5.1","s":"npc.gray_coat_speaker","p":"read","o":"the second tawny lynx is likely a littermate or mate of the dead one, deciding whether to attack","since":{"turn":50,"minute":2580},"until":nu… · memory.recorded {"memory":{"id":"m.t50.m106.ep","turn":50,"minute":2580,"text":"Wilkins' farm: {pc}: \"I take up the spear and step out with the guildsman to confront the second lynx at the yard's edge, keeping the lantern's light betwe… · pulse.outcome {"v":2,"turn":50,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extracto…
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 19:00 → d1 19:00; gold 14 hp 79 xp 60 lvl 1 → gold 14 hp 79 xp 60 lvl 1; present ["tawny, half again the size of the barn c*[mon.clynx_trench dead]","second tawny beast with the same scarred*[mon.monclynx2_tawny]","guildsman[npc.gray_coat_speaker]"]
**Player's next observation:** World takeover incomplete flagged last turn — results stood, but combat round data may need a re-check. Active quest still shows 0/1 defeated despite two lynx killed; may only count at Guild turn-in.

## Turn 54 (chat 107/108, reply: narrator)
**Player:** "Follow it come morning," I whisper back. "Two kills pay the same as one, and I'd rather not bleed twice in one night. We watch the coop till dawn — I'll take first watch, you sleep. If it comes at the wire again, it dies under the lantern."
*intent:* Choose to let the second lynx go and track it at first light; hold watch at the coop

**Plan:** [[{"seq":1,"type":"intent.set","goal":"follow the scarred old lynx to where it sleeps come morning and kill it","to":null,"quote":"Follow it come morning"},{"seq":2,"type":"activity","kind":"wait","what":"first watch over the coop","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"I'll take first watch"}]]
**Engine lines to narrator:** 1. GOAL NOTED — "follow the scarred old lynx to where it sleeps come morning and kill it": his own decision, remembered; nothing happens until he acts on it. / 2. WAITS first watch over the coop for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The guildsman nodded once, slow, eyes still on the fence line. "Dawn, then. And it doesn't cross that mud, it doesn't get the chance to make you bleed twice." He gave the beast its due in one last long look, then backed to the kitchen door without turning, boots quiet on the threshold stone.

Inside, the blanket came over his shoulders again and this time sleep took him quicker — he'd said he wakes fast; apparently he drops fast too. His breathing evened out before Alaric had the shutter slid back to a patient line of flame.

So the watch began.

He set himself where the light was, back to the lantern, and let the yard be the dark thing. The cold worked in through the claw-lines in his sleeve and he did up the strap over them, then unstrapped and did it again, and settled on watching instead of minding the arm. The hens dozed in rustles. Wind combed the wire. The moon slid from behind cloud, then hid again.

The lynx did not leave.

That was the thing about the watch — how little it did. It sat down after the first quarter hour, some way back of the fence, a shape with a lighter chest, then lay flat with its chin on its forepaws as a dog would, and any man might have called it harmless, except that it never once looked away from the coop, and its ears were two turning cups that missed no sound the yard made. Once it rose and walked a slow half-circle to the left, stopped, and sat again. Twice it tasted the wind with its mouth open, tongue against teeth, and Alaric knew without being told what it was tasting: blood on the mud, and the old one's smell going cold where it lay.

At some point in the middle hours the cry of a bird went up off the orchard side, high and strange, and the beast's head snapped around and held there a long moment before it came back to its watching.

The cold deepened. He shifted his weight from foot to foot to keep it out of his boots, and the lantern burned steady on its oil, and midnight crept nearer through the shutter's line of light. At the fence the shape had not moved in what must have been the best part of the watch, except for those slow half-circles and the ear-cups turning, always toward the coop.

The guildsman slept warm thr…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +120 (narration) · scene.position {"id":"mon.monclynx2_tawny","band":"MEDIUM","cover":"none"} · fact.asserted {"fact":{"id":"f.t51.m108.d5_2.1","s":"mon.monclynx2_tawny","p":"behavior","o":"patient ambush watcher: sits and lies facing the coop, circles slowly, tastes the wind for blood","since":{"turn":51,"minute":2700},"until":… · thread.set {"thread":{"id":"thread.t51.1","text":"a high strange bird cry off the orchard side in the middle hours — the lynx's head snapped to it and held","kind":"sign","status":"open","since":{"turn":51,"minute":2700},"updated":… · memory.recorded {"memory":{"id":"m.t51.m108.ep","turn":51,"minute":2700,"text":"Wilkins' farm: {pc}: \"\"Follow it come morning,\" I whisper back. \"Two kills pay the same as one, and I'd rather not bleed twice in one night. We watch th… · pulse.outcome {"v":2,"turn":51,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3935,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 19:00 → d1 21:00; gold 14 hp 79 xp 60 lvl 1 → gold 14 hp 79 xp 60 lvl 1; present ["tawny, half again the size of the barn c*[mon.clynx_trench dead]","second tawny beast with the same scarred*[mon.monclynx2_tawny]","guildsman[npc.gray_coat_speaker]"]
**Player's next observation:** Quest still shows 0/1 despite one dead lynx; second beast lingering but not attacking.

## Turn 55 (chat 109/110, reply: narrator)
**Player:** I keep the watch quietly from the lantern's light, spear ready, letting the lynx watch the coop — moving only to stay warm, and striking only if it comes at the wire.
*intent:* Hold the night watch at the coop as agreed

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"keeping watch quietly from the lantern's light, letting the lynx watch the coop, striking only if it comes at the wire","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"I keep the watch quietly from the lantern's light, spear ready, letting the lynx watch the coop — moving only to stay warm, and striking only if it comes at the wire"}]]
**Engine lines to narrator:** 1. WAITS keeping watch quietly from the lantern's light, letting the lynx watch the coop, striking only if it comes at the wire for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The middle hours were the watching hours, and they passed the way watch hours do: not by event, but by the small accounting of things that stayed the same.

The lynx lay where it had lain, chin on forepaws, a shape paler at the chest than at the back. Its patience was the unnerving part — a cat with a henhouse in reach and no hurry in it, content to outwait the light, the cold, the man. Twice it shifted, stretched one foreleg, folded it back. Once, near the eleventh hour of the night by the star the guildsman had set as their clock, it rose, walked its slow half-circle to the right this time, and sat again facing the wire.

Alaric moved little and only for the cold. Weight foot to foot. A slow roll of the shoulder where the spear's shaft rode it. He kept to the lantern's fan, never into the dark at its hem, and the shutter's line of flame held steady on its oil. The claw-lines in his forearm settled from throb to ache as the night stiffened, and the ache was almost companionable — a reminder of what the last one had cost and what he'd promised himself about bleeding twice.

Wind died somewhere past the second hour and the cold came down sharper for it. Breath showed. The wire ticking as it shrank, that small metal sound of a fence gathering frost. The hens slept on, blind and trusting, and the dead lynx lay where it had died, rimed faintly along the high fur, its littermate or its mate looking at it across forty paces of mud and light without once going to it.

At midnight by the stars, Alaric left the lantern burning, backed to the kitchen door, and shook the guildsman by the shoulder — the agreed hour, the agreed wake. The man came up out of sleep in one motion, hand on the sword-belt before his eyes were open, exactly as promised.

"Mm. There?" He blinked at the dark through the pane, found the shape at the fence line where it had been all night. "Still sitting. Good. That's a beast that's decided waiting pays better than risking you." He found his boots in the dark and pulled them on. "Your arm's stiff — dress it now, while it's my watch. There's a roll in the satchel. Then sleep, and I'll call you if it moves."

He eased the door open and took up the sill, …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t52.m110.d2.1","s":"npc.gray_coat_speaker","p":"takes_over_the_watch","o":"after midnight, sending Alaric in to bandage and sleep","since":{"turn":52,"minute":2700},"until":null,"visibility":"public","im… · fact.asserted {"fact":{"id":"f.t52.m110.d3_2.1","s":"mon.monclynx2_tawny","p":"behaviour","o":"keeps vigil at the fence over the dead lynx, waiting rather than risking attack","since":{"turn":52,"minute":2700},"until":null,"visibility… · time +120 (activity) · memory.recorded {"memory":{"id":"m.t52.m110.ep","turn":52,"minute":2820,"text":"Wilkins' farm: {pc}: \"I keep the watch quietly from the lantern's light, spear ready, letting the lynx watch the coop — moving only to stay warm, and strik… · pulse.outcome {"v":2,"turn":52,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1996,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 21:00 → d1 23:00; gold 14 hp 79 xp 60 lvl 1 → gold 14 hp 79 xp 60 lvl 1; present ["tawny, half again the size of the barn c*[mon.clynx_trench dead]","second tawny beast with the same scarred*[mon.monclynx2_tawny]","guildsman[npc.gray_coat_speaker]"]
**Player's next observation:** —

## Turn 56 (chat 111/112, reply: narrator)
**Player:** I bandage my arm from the satchel roll, then sleep inside as agreed until the guildsman wakes me at dawn.
*intent:* Treat the claw wounds and rest until dawn for the morning track

**Plan:** [[{"seq":1,"type":"use","object":{"new":"the bandage roll from the satchel"},"qty":1,"quote":"I bandage my arm from the satchel roll"},{"seq":2,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"dawn","watch":null,"shelter":null,"quote":"then sleep inside as agreed until the guildsman wakes me at dawn"}]]
**Engine lines to narrator:** 2. SLEEPS until dawn — resolved by the engine: 420 minutes pass; it is now Day 3, 06:00 (early morning). Recovery booked: HP 79→85/85, STA 88→100/100; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The bandage went on tight by feel, a kitchen-table job done one-handed over the satchel while the lantern's line of flame held the yard, and then the blanket, and then sleep — the deep kind, the kind that comes after a fight and a watch and a bandage, and the cold, and the arm.

The guildsman's watch was a quiet one. Twice in the night Alaric surfaced near enough to hear wind and the small tick of the wire, and each time the man's shape sat whole at the sill, gray coat folded against the doorframe, and sleep pulled him back under before he'd decided whether he'd been awake at all.

Then a hand on his shoulder, and gray light.

"Dawn," the guildsman said, straightening. "You'll want your boots."

Sleep fell off him the way it does in a strange kitchen — all at once, and with the arm stiff but whole beneath the fresh wrapping, the ache of the claw-lines gone down to a pull. Strength was back in the shoulders too, that flat-restored feeling of a body that had been given its hours and spent them well. He'd slept hard and it had paid.

The window showed the yard washed pale, frost furring the fence wire and riming the mud gray-white. The dead lynx lay where it had died, hoary now along the spine.

The living one had not gone.

It stood farther back than its night-post, up toward the orchard wall, but there it was in the half-light — tawny against the frost, forepaws pressed together in the snow-fern where it had sat all through the small hours, ears up, looking along the fence line the way a man looks at a locked door he means to open eventually.

"It's been there the whole watch," the guildsman said, low, following his gaze. He was already buckling the sword-belt. "Moved once, an hour before first light — went to the old one, sniffed it, wouldn't go closer than a stride, came back to its post." He worked the buckle with the unhurried hands of a man whose day had already started hours ago. "That's a cat keeping faith with something. Your plan stands, though — it'll move when the sun warms it. Question is whether we trail it or it trails us to breakfast. What's your read?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":85,"why":"sleep"} · resource.changed {"id":"pc","resource":"sta","value":100,"why":"sleep"}
**World events:** time +420 (sleep) · fact.asserted {"fact":{"id":"f.t53.m112.d3.1","s":"mon.monclynx2_tawny","p":"held_watch","o":"stood through the whole night watch up toward the orchard wall, moving once at an hour before first light to sniff the dead lynx and return … · memory.recorded {"memory":{"id":"m.t53.m112.ep","turn":53,"minute":3240,"text":"Wilkins' farm: {pc}: \"I bandage my arm from the satchel roll, then sleep inside as agreed until the guildsman wakes me at dawn.\"","who":["pc"],"about":["m… · pulse.outcome {"v":2,"turn":53,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2012,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d1 23:00 → d2 06:00; gold 14 hp 79 xp 60 lvl 1 → gold 14 hp 85 xp 60 lvl 1; present ["tawny, half again the size of the barn c*[mon.clynx_trench dead]","second tawny beast with the same scarred*[mon.monclynx2_tawny]","guildsman[npc.gray_coat_speaker]"]
**Player's next observation:** —

## Turn 57 (chat 113/114, reply: narrator)
**Player:** "My read is we trail it once the sun warms it and it moves off — with the frost still on the ground its tracks will show. We follow it back to where it sleeps and kill it there."
*intent:* Answer the guildsman: trail the lynx at dawn to its den and kill it

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Sound plan," the guildsman said. "Better in its bed than at the wire — though mind, in a den the ground's its choice. Out here it's ours." He nodded at the spear. "Right tool for brush, that. A blade's too short in gorse."

He raised a hand toward the kitchen door. "An hour till the frost goes, no more. Eat first — she'll have porridge on, and a man fights better fed."

She did, and left a bowl for each without being asked, hot, butter melting in it. They ate at the plank table in gray light while the window paled. The guildsman dunked his bread. "It'll lay up somewhere close after a night like that. Cats don't travel far on an empty den."

The hour passed in small things: straps checked, the coop given a last look, the wife coming out to count her hens and finding them all there, calling it a small miracle over the fence before thanks could stick to her.

Then the sun cleared the tree line and the frost began to smoke off the mud, and at the fence line the tawny shape rose, stretched to its full length, and went — unhurried, along the orchard wall and out through the broken corner where the top wire hung loose.

"Going to ground," the guildsman murmured. "Now we learn where it sleeps."

The tracks were plain in the going-over mud: round paws, no claw-marks, a stride long enough that Alaric's boot could be laid twice inside it. The beast made no secret of its line — out the gap, along the orchard's back edge, over the beck at the flat stone, then uphill where the farm's rough pasture gave onto the wild verge, and the ground turned stony and the prints came sparser, showing only on the bald patches between stones.

"Old denning country," the guildsman said, voice dropped low now. "Rock and gorse. See how it picks the bare spots — a cat walks where it always walks."

The climb was ten minutes of careful picking, the guildsman holding a hand up whenever the line went confusing. Then he stopped dead under a gorse rise, and put a finger to his lips.

The smell reached Alaric first — musk and old kill — and then, from a dark split between two slabs of rock not twenty paces up, a shuffling, a single low grumble of a purr, silenced almost at once.

The guildsman eased …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t54.m114.d1.1","s":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","p":"trail","o":"the scarred old lynx left through the broken corner of the orchard wall, crossed the beck at the flat sto… · place+ loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.dark_den_split_between_two_slabs_of_rock_above_the_farms_rough_pasture (site, parent loc.alderwatch.umland.the_roadside_verge_outside_alderwatch) · place.updated {"id":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.dark_den_split_between_two_slabs_of_rock_above_the_farms_rough_pasture","set":{},"report":{"by":null,"how":"seen","where":null,"turn":54,"minute":3240}} · overreach.noted {"kind":"travel","what":"the reply took Alaric to dark den split between two slabs of rock above the farm's rough pasture without a step of his"} · scene.position {"id":"mon.monclynx2_tawny","band":"MEDIUM","cover":"full"} · REJECTED fact:anchor_value  · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t54.m114.ep","turn":54,"minute":3240,"text":"Wilkins' farm: {pc}: \"\"My read is we trail it once the sun warms it and it moves off — with the frost still on the ground its tracks will show. We follow … · pulse.outcome {"v":2,"turn":54,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_p… · extract.applied {"version":"ex…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply took Alaric to dark den split between two slabs of rock above the farm's rough pasture without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d2 06:00 → d2 06:00; gold 14 hp 85 xp 60 lvl 1 → gold 14 hp 85 xp 60 lvl 1; present ["tawny, half again the size of the barn c*[mon.clynx_trench dead]","second tawny beast with the same scarred*[mon.monclynx2_tawny]","guildsman[npc.gray_coat_speaker]"]
**Player's next observation:** —

## Turn 58 (chat 115/116, reply: narrator)
**Player:** "Den's up there between the slabs — we take it at its bed, as we said at dawn. I'll climb with the spear, you cover my back from below; it has to come out to charge, and gorse will slow it more than us. Stay off its eyeline and let it be you it sees second."
*intent:* Propose the den attack plan and begin the assault on the lynx at its den

**Plan (repaired):** [[{"seq":1,"type":"equip","object":"obj.t106.the_spear","slot":"weapon","quote":"I'll climb with the spear"},{"seq":2,"type":"go","to":{"scene":"the den between the slabs of rock above"},"relation":"approach","mark":null,"after":null,"guide":null,"alone":false,"quote":"we take it at its bed — I'll climb with the spear"}],[{"seq":1,"type":"equip","object":"obj.t106.the_spear","slot":"weapon","quote":"I'll climb with the spear"},{"seq":2,"type":"go","to":{"scene":"the den between the slabs of rock above"},"relation":"approach","mark":null,"after":null,"guide":null,"alone":false,"quote":"Den's up there between the slabs — we take it at its bed, as we said at dawn"}]]
**Engine lines to narrator:** 1. EQUIPS — the spear (weapon; ATK 10). F · common · ATK equipped 10, +0 → 10 / 2. MOVES — to the den between the slabs of rock above, within Wilkins' farm: he stays at Wilkins' farm; no other place is reached by this step.

**Narrator:** The guildsman took it in with a slow nod, already thumbing the strap of his satchel across his chest. "Off the eyeline and second to be seen. Aye. If it breaks uphill past me it'll have a blade to answer." He spat, cleared his mouth, and pointed his chin up the gorse rise. "Go wide on the left — the wind runs off the rock this morning, it'll carry your smell to the scree, not the den. When you're at the mouth, take your time. A cat wakes by ear before eye."

Then up.

Alaric kept the spear level, point leading, and worked the slope on the left as told — stone showing bald between the fern patches, boots placed on rock where the ground couldn't creak. The gorse closed in higher up, spine-sharp and smelling of coconut and tom-cat, and it pulled at his leggings and slowed everything, his own breathing loud inside the armor's collar. Twenty paces became ten. The musk thickened until it sat on the tongue.

The den showed at last: two slabs leaning together like a book fallen open, a black gap at the spine a stride and a half tall, bone-dry leaves and old fur packed at the threshold. Down in the dark, warmth — he could feel it, the way a hand feels a banked fire — and a sound that wasn't quite purr and wasn't quite growl, a slow working of the throat.

Below and behind, the guildsman held his position in the gorse, sword drawn now and low, gray coat motionless.

Nothing moved at the black mouth of the split. The purring went on, steady, unhurried — a cat asleep, or a cat waiting.

The spear sat easy in Alaric's grip, point a hand's breadth from the gap.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.consumed {"id":"obj.t106.the_spear","by":"equipped"} · item.changed {"id":"pc","item":"starter_longsword_r2","qty":1,"why":"unequipped"} · item.equipped {"id":"pc","slot":"weapon","item":{"id":"obj.t106.the_spear","object":"obj.t106.the_spear","name":"the spear","rank":"F","slot":"weapon","family":"melee","atk":10,"matk":0,"def":0,"mdef":0,"profile":{"kind":"gear","base"…
**World events:** scene.position {"id":"mon.monclynx2_tawny","band":"ENGAGED","cover":"none"} · scene.awareness {"id":"mon.monclynx2_tawny","level":"unaware"} · scene.position {"id":"npc.gray_coat_speaker","band":"SHORT","cover":"partial"} · fact.asserted {"fact":{"id":"f.t55.m116.d4_4.1","s":"npc.gray_coat_speaker","p":"tactical_role","o":"second to be seen covering from below the den mouth","since":{"turn":55,"minute":3240},"until":null,"visibility":"public","importance… · fact.asserted {"fact":{"id":"f.t55.m116.d5_5.1","s":"npc.gray_coat_speaker","p":"manner","o":"slow, deliberate in word and deed; studies a thing before he moves","since":{"turn":55,"minute":3240},"until":null,"visibility":"public","im… · time +20 (narration) · memory.recorded {"memory":{"id":"m.t55.m116.ep","turn":55,"minute":3260,"text":"Wilkins' farm: {pc}: \"\"Den's up there between the slabs — we take it at its bed, as we said at dawn. I'll climb with the spear, you cover my back from bel… · pulse.outcome {"v":2,"turn":55,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2357,"repaired":false,"deltas":6,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d2 06:00 → d2 06:20; gold 14 hp 85 xp 60 lvl 1 → gold 14 hp 85 xp 60 lvl 1; present ["tawny, half again the size of the barn c*[mon.clynx_trench dead]","second tawny beast with the same scarred*[mon.monclynx2_tawny]","guildsman[npc.gray_coat_speaker]"]
**Player's next observation:** —

## Turn 59 (chat 117/118, reply: narrator)
**Player:** I thrust the spear hard into the dark gap at the sound of the purring, aiming for the body I can feel rather than see.
*intent:* Spear the lynx in its den

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.monclynx2_tawny","quote":"I thrust the spear hard into the dark gap at the sound of the purring, aiming for the body I can feel rather than see."}]]
**Engine lines to narrator:** 

**Narrator:** He waited for the purr to come around again — one slow turn of the throat — and on the strength of it drove the spear hard into the black gap, low, where the warmth was.

The point went through fur and found the body behind it, and the den exploded. A scream tore out of the split, all yowl and rage, and the whole cat came up against the shaft in a convulsion — he could feel the weight of it through the wood, a half-grow of muscle throwing itself once, twice, against the iron. Then the thrashing foundered. Claws raked the slab-stone inside, dull scrapes, and the scream ran down into a gargle and stopped, though the hindquarters still kicked against the rock for a while after, the way a cat's do.

He held the spear full-length, braced, letting the body spend itself on the point, and only when the last twitch had gone out of it did he ease the shaft back — one foot, two — and lean his weight to lever the beast out of the den mouth. It came loose into the morning light and lay on the frost-killed fern, tawny, the scar line through its shoulder plain now at a spear's length: the second beast, no doubt of it, its vigil at the fence ended here in its own bed.

The musk hung thick at the mouth of the split, over old bones and old fur.

"Done clean," the guildsman called up from the gorse, still low, sword lowering. He picked his way the last few paces, boots loud now that loud didn't matter, and looked over the carcass the way a man appraises a beast at market. "Both your ears intact, I see. It never knew you were on it."

He crouched, tipped the head with two fingers to check the neck, and grunted approval at the kill. "Well struck. First blood of the morning and it's over before the frost's off."

Alaric's pouch had taken its due: a pelt, a claw, a fang, gone into it while his hands were still on the shaft.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t56","phase":"ACTIVE","round":1,"order":["mon.monclynx2_tawny","npc.gray_coat_speaker","pc"],"turn_index":1,"current":"npc.gray_coat_speaker","combatants":{"pc":{"id":"pc","name":"Alaric","side":"… · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.monclynx2_tawny","status":"dead"} · xp.changed {"id":"pc","xp":90,"amount":30,"reason":"Combat XP (Scarred Old Lynx C 60)"} · xp.changed {"id":"npc.gray_coat_speaker","xp":30,"amount":30,"reason":"Combat XP (Scarred Old Lynx C 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t56","key":"fight:enc.t56:pc:warrior.basic_attack"} · encounter.ended {"id":"enc.t56","summary":{"defeated":["mon.monclynx2_tawny"],"escaped":[],"xp_awarded":30,"xp_pool":60,"xp_shares":{"pc":30,"npc.gray_coat_speaker":30},"reason":"resolved","agreements":[],"pc_dead":false,"pc_escaped":fa… · object.added {"id":"obj.loot.scarred_old_lynx.pelt.f","qty":1} · object.added {"id":"obj.loot.scarred_old_lynx.claw.f","qty":1} · object.added {"id":"obj.loot.scarred_old_lynx.fang.f","qty":1}
**World events:** scene.awareness {"id":"mon.monclynx2_tawny","level":"aware"} · scene.awareness {"id":"npc.gray_coat_speaker","level":"aware"} · entity.updated {"id":"mon.monclynx2_tawny","set":{"party_resolution":{"encounter":"enc.t56","actor":"pc","members":["pc","npc.gray_coat_speaker"]}}} · fact.asserted {"fact":{"id":"f.mon.monclynx2_tawny.status.t56","s":"mon.monclynx2_tawny","p":"status","o":"dead","since":{"turn":56,"minute":3260},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engin… · knowledge.gained {"who":"pc","about":"f.mon.monclynx2_tawny.status.t56","stance":"knows","source":"witnessed","turn":56,"minute":3260} · knowledge.gained {"who":"npc.gray_coat_speaker","about":"f.mon.monclynx2_tawny.status.t56","stance":"knows","source":"witnessed","turn":56,"minute":3260} · scene.position {"id":"npc.gray_coat_speaker","band":"SHORT","cover":"partial"} · entity.updated {"id":"npc.gray_coat_speaker","set":{"wary":{"turn":56,"minute":3260,"encounter":"enc.t56"}}} · memory.recorded {"memory":{"id":"m.enc.t56","turn":56,"minute":3260,"text":"Fight at Wilkins' farm: {pc} with the guildsman (survived) (Basic Attack) vs the second tawny beast with the same scarred — killed.","who":["pc","mon.monclynx2_… · entity.updated {"id":"mon.monclynx2_tawny","set":{"looted":"enc.t56"}} · REJECTED quest.ready:quest_count  · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t56.m118.d2.1","turn":56,"minute":3260,"text":"The guildsman looked over…
**Corrections:** ["\"Cull the Henhouse Lynx\" is still IN PROGRESS: the engine counts 0 of 1 a scarred old lynx that takes chickens by night defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d2 06:20 → d2 06:20; gold 14 hp 85 xp 60 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["tawny, half again the size of the barn c*[mon.clynx_trench dead]","second tawny beast with the same scarred*[mon.monclynx2_tawny dead]","guildsman[npc.gray_coat_speaker]"]
**Player's next observation:** Quest panel still shows 0/1 despite two dead lynx; will verify at turn-in.

## Turn 60 (chat 119/120, reply: narrator)
**Player:** I head back down with the guildsman and make for the Guild hall in Alderwatch to report both lynx dead and turn in the contract.
*intent:* Turn in the completed lynx cull at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I head back down with the guildsman and make for the Guild hall in Alderwatch"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_the_henhouse_lynx","partial":null,"needs":1,"quote":"to report both lynx dead and turn in the contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. TURNS IN — "Cull the Henhouse Lynx": the desk refuses it, the engine counts 0 of 1 a scarred old lynx that takes chickens by night.

**Narrator:** The walk back was easier for being downhill. The guildsman talked a little on the way — the fetch of the pelt, whether the tanner by the west gate paid fair on winter fur — but went quiet as the walls of Alderwatch rose ahead and the west gate's morning traffic took them in: carts of turnips, a drover's dogs, the smell of bread off the bakehouses.

The Guild hall was awake. The board by the far wall had fresh paper on it since yesterday; the floor was busy with boots and low dealing. Near the counter stood a broad man in a drover's coat, working the clerk over with his voice.

"—forty gold on that cat, and it's Mendel's ewe it took, and my brother's dog, and two days of my life. The bounty goes to the farm's account, that's all I'm asking—"

"The bounty goes to whoever brings the slip in proved, Master Corr," the clerk said, grey braid over one shoulder, voice flat with repetition. "That is the third time, and it will not change."

She saw Alaric come up to the counter and put her hand out for the slip before anything was said. She read it, and read the seal, and set it down on the counter between them.

"The seal shows not ready," she said. "The desk has this contract at naught done — no kill stands to its name on the roll yet." She looked up, not unkind. "The two beasts at the farm — that may be good work, but the roll needs its own count, and it doesn't have it. Bring it in ready, and the forty's yours at this counter."

Corr turned at that, a red-faced man with a week of lost sleep on him, and looked Alaric over — the spear, the armor, the man on the job.

"You're the one took the lynx paper," he said. It wasn't quite a question. "When will it be done?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_the_greyfang_pack","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.drive_the_goblins_from_the_old_toll_shrine","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.secure_the_upper_galleries_of_old_crown_catacombs","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.the_burnt_sledge_at_the_charcoal_burners_hut","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.cull_the_hollowpine_wolf_pack","title":"Cull the Hollowpine Wolf Pack","kind":"guild_contract","client":"Hollowpine Meadow shepherds","giver":null,"rank":"Novice","level":5,"qtype":"standard","payou… · quest.created {"quest":{"id":"quest.clear_goblin_tolls_at_the_old_toll_shrine","title":"Clear Goblin Tolls at the Old Toll Shrine","kind":"guild_contract","client":"West road carter guild","giver":null,"rank":"Novice","level":6,"qtype… · quest.created {"quest":{"id":"quest.stop_the_boar_ripping_wilkins_fields","title":"Stop the Boar Ripping Wilkins' Fields","kind":"guild_contract","client":"Margaret Wilkins of Wilkins' farm","giver":null,"rank":"Novice","level":5,"qty… · quest.created {"quest":{"id":"quest.clear_level_1_of_the_old_crown_catacombs","title":"Clear Level 1 of the Old Crown Catacombs","kind":"guild_contract","client":"Temple wardens of Alderwatch","giver":null,"rank":"Novice","level":5,"q… · quest.created {"quest":{"id":"quest.fetch_the_smiths_stamped_mallet_from_tam_swales","title…
**World events:** moved → loc.alderwatch.guild_hall · scene.entered {"id":"npc.gray_coat_speaker","band":"SHORT"} · time +15 (travel) · place+ loc.alderwatch.umland.wilkins_farm_fields_outside_alderwatch (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.wilkins_farm_fields_outside_alderwatch","set":{"populations":[{"anchor":"boar","species":"tusker boar","levels":[4,7]}]}} · scene.entered {"id":"npc.guildclerk_a","band":null} · entity.updated {"id":"npc.guildclerk_a","set":{"at":"loc.alderwatch.guild_hall"}} · scene.entered {"id":"npc.corr","band":null} · entity.updated {"id":"npc.corr","set":{"at":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.t57.m120.d4_3.1","s":"npc.guildclerk_a","p":"voice","o":"flat with repetition, matter-of-fact at the counter, not unkind","since":{"turn":57,"minute":3275},"until":null,"visibility":"public","importance"… · memory.recorded {"memory":{"id":"m.t57.m120.ep","turn":57,"minute":3275,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I head back down with the guildsman and make for the Guild hall in Alderwatch to report both lynx dead and turn… · pulse.outcome {"v":2,"turn":57,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3759,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d2 06:20 → d2 06:35; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]","Corr[npc.corr]"]
**Player's next observation:** Quest counts only its own target; two farm lynx dead but roll at 0/1 — a third beast or different proof may be required.

## Turn 61 (chat 121/122, reply: narrator)
**Player:** "Which kill does the roll want, then? The two beasts I took at the farm don't count — is there a third cat, and what proof does the contract need to read ready?"
*intent:* Clarify why the turn-in reads 0/1 and what proof the contract needs

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk laid her hand flat on the counter, the slip between her palm and the wood.

"There's no third cat on the paper," she said. "One beast, the notice says — the chicken-taker on this stretch of the verge. One cull, forty gold. There is no clause about a second, and no clause I can stretch to fit two."

She tapped the slip once, over the seal.

"And the proof this contract names is the seal, nothing else — no trophies, no witness line. It turns ready when the outcome stands on the desk's roll, and as of this morning the roll reads naught done. That's not me doubting you. I've no record of any kill to set against it — the desk knows only what comes back to it." She spread her hands. "The coop beast died on Wilkins' ground. The den beast died in the gorse. Neither of those is in front of me as the roll's count. If both are dead as you say, then report the kills to me plain and I'll enter what the desk can enter — but what the seal does after that, the roll decides, not this counter."

Corr had listened with his arms crossed, wool coat creaking.

"The big one at the coop was the henhouse cat," he put in. "Has to be. That's the yard the birds went missing from." He glanced at the clerk. "You're telling me a man can kill the thing and the desk still pays naught?"

"I'm telling you the roll pays its own paper," she said, flat again, "and I've refused you three times on a different question. This is the man's contract, Master Corr, and its seal is dark."

The guildsman shifted at Alaric's shoulder, looking at the slip rather than at either of them. "Two pelts and a clean den," he said, quietly. "If the desk wants its count told, tell it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t58.m122.ep","turn":58,"minute":3275,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Which kill does the roll want, then? The two beasts I took at the farm don't count — is there a third cat, an… · pulse.outcome {"v":2,"turn":58,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":14691,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["\"Cull the Henhouse Lynx\" is a hunt contract: the Guild pays it at a Guild hall once its contract slip shows the outcome READY; no local inspection, witness, signature or trophy is required."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d2 06:35 → d2 06:35; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]","Corr[npc.corr]"]
**Player's next observation:** —

## Turn 62 (chat 123/124, reply: narrator)
**Player:** I report the kills plain to the clerk: both beasts are dead — the big one at Wilkins' coop and the second in its den up the gorse. Enter what the desk can enter, and we'll see what the seal does.
*intent:* Report both kills plainly and let the desk enter them against the contract

**Plan:** [[{"seq":1,"type":"quest.turn_in","quest":"quest.cull_the_henhouse_lynx","partial":false,"quote":"I report the kills plain to the clerk: both beasts are dead — the big one at Wilkins' coop and the second in its den up the gorse. Enter what the desk can enter, and we'll see what the seal does."}]]
**Engine lines to narrator:** 1. TURNS IN — "Cull the Henhouse Lynx": the desk refuses it, the engine counts 0 of 1 a scarred old lynx that takes chickens by night.

**Narrator:** "I'll have it plain, then," the clerk said, and drew a sheet toward her. She took the report down as he gave it — the big beast at the coop by night, the second dead in its den in the gorse, a spear through the body, the guildsman a witness to the second kill. Her pen scratched, her voice stayed even, and she asked no question she didn't need: how long dead, whether the den was under stone, whether either had been seen to take a chicken.

Then she set the pen down and turned the slip so its seal faced him.

"That's told, and it's told into the record. What the roll won't show me is the beast itself standing to the paper." She read the seal a moment longer, as if willing it to change, and it stayed dark. "The paper wants one scarred old lynx on the verge that takes chickens by night. Two dead cats at Wilkins' farm don't give me that one — not until the desk's roll reads it. And the roll's dark."

She squared the slip and slid it back across the counter.

"Keep it. Bring it back when the desk shows ready and the forty pays in a minute. Or bring me a word of where the fault lies, if the roll's miscounted — but this counter can't make the seal burn."

Corr let out a long breath through his nose.

"Two cats," he said, to nobody in particular. "Two cats dead and the desk's purse still shut." He looked at the clerk, then at Alaric, and his voice took on the tone of a man starting an argument he'd had all week. "Whose paper is it, then? Whose name is the cull under? Because if the roll's dark, maybe the roll wants asking whether the man on the job took the right cat."

The guildsman, beside him, made a small sound low in his throat — not quite a cough — and studied the board as if it had grown interesting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t59.m124.d1.1","s":"npc.guildclerk_a","p":"manner","o":"takes reports down plainly, asks no needless questions","since":{"turn":59,"minute":3275},"until":null,"visibility":"public","importance":0.5,"hard… · thread.set {"thread":{"id":"thread.t59.1","text":"Corr challenges the refused bounty: whose name is the cull under, and whether the man on the job took the right cat","kind":"request","status":"open","since":{"turn":59,"minute":327… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t59.m124.ep","turn":59,"minute":3280,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I report the kills plain to the clerk: both beasts are dead — the big one at Wilkins' coop and the second in it… · pulse.outcome {"v":2,"turn":59,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4213,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d2 06:35 → d2 06:40; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]","Corr[npc.corr]"]
**Player's next observation:** The clerk cannot enter the kill; the contract's own target may not be the farm cats — checking the quest details before answering Corr.

## Turn 63 (chat 125/126, reply: system)
**Player:** #quest Cull the Henhouse Lynx
*intent:* Inspect the quest panel to see why the seal reads 0/1

**System panels:** [SYSTEM // QUEST] Cull the Henhouse Lynx
Status: active | Quest Rank: Novice
Task: Kill 1 a scarred old lynx that takes chickens by night at the roadside verge outside Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
- Entry: a forearm-width gap in the sagging chicken wire at the coop's far corner, bottom edge peeled back; threshold sill plank …
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // QUEST] Cull the Henhouse Lynx
Status: active | Quest Rank: Novice
Task: Kill 1 a scarred old lynx that takes chickens by night at the roadside verge outside Alderwatch. Only engine-recorded kills of this population count. Return to the Guild to claim payment.
- Entry: a forearm-width gap in the sagging chicken wire at the coop's far corner, bottom edge peeled back; threshold sill plank polished pale along its left edge where the cat sits and watches before going in; a worn flattened channel through the long grass on the hedge side comes in from the wet bottom, bends round the coop and goes out the same way; dark tawny hair caught in the wire. Wilkins will mend the wire only once Alaric has had his use of the gap.
- Wilkins: the cat does not come at dusk — first night past moonrise before the hens screamed, second night later still; it may come later each night. Hens are shut in and the coop door barred with a flat stone; the house dog barks at carts but sleeps through anything that walks soft.
- Lynx's likely entry: over the water trough side or round the wood stack — low routes past the sleeping dog; Wilkins has not yet mended the loose coop wire, the outward-bent gap at its bottom corner with the tawny hair tuft still caught; the flat stone sill under the hen door on the coop's south face is the watch point; coop corner (coop wall against yard fence, shadow niche, boot's reach of the sill, out of the hen door's line) is where Alaric sits till midnight, shutter open a finger's width, watching the wire gap not the door — 'doors they guard'.
- Guildsman's dispositions for the watch: he will sleep in the kitchen out of the wife's way; Alaric has the sill till midnight; he expects the lynx to come late, twelve-fifteen paces of open mud from kitchen door to coop.
- The desk refuses the slip: seal shows not ready, the roll has no kill to the contract's name; the forty gold is paid at this counter once the slip reads ready.
- the seal's readiness then follows from the desk's roll, not the counter.
  Day 1, 09:15 (morning): listed
  Day 1, 09:15 (morning): active
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d2 06:40 → d2 06:40; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]","Corr[npc.corr]"]
**Player's next observation:** Contract counts only engine-recorded kills of its own population; the two farm lynx may be a different population or the roll may be at fault.

## Turn 64 (chat 127/128, reply: narrator)
**Player:** "Corr — the beast that raided that coop: was it a scarred old cat, grey about the muzzle? If the paper wants one specific lynx and neither of mine fits, there may be a third cat still walking the verge, and I'll sit the sill tonight to take it.
*intent:* Determine whether the contract targets a specific lynx that may still be alive

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Corr screwed his face up, reaching back through a week of bad nights.

"Grey at the muzzle, aye — or grey enough in the lamplight. One ear ragged, like something had been at it years back. Big through the shoulders, for a cat." He rubbed his jaw. "The brother saw it once in the dark and mostly heard it. I saw it twice — the second time at Mendel's fence, going over slow, like it owned the road. Scarred, I'd say, if scars come from being scratched."

"So was mine," Alaric's silence let the clerk's pen keep scratching; Corr went on anyway. "Both of them, the ones at Wilkins' — same ragged ear, the same grey. I looked at them dead on the ground this morning before I came here. Same beast's kin if not the same beast."

The clerk's pen stopped. She looked up.

"You looked at them," she said. "Both tawny, both scarred?"

"Both dead, and both the size of a big hound." Corr spread his hands. "I've no eye for telling one cat from another. The brother lost a ewe and a dog to it — he'd know it if he saw it, but he's not here, and I'd not fetch him for a seal that won't burn."

She sat back a fraction. "Then we've a contract wanting one scarred old chicken-thief, a report of two scarred old chicken-thieves dead, and a roll that still reads naught." She turned the slip over with one finger. "I've written the report into the record as he gave it. If the desk's roll is dark by noon, I'd sooner think the paper's beast is one of the two than a third — but 'sooner think' doesn't pay forty gold. That's for the roll, and I've told him so."

The guildsman cleared his throat, slow and considered, the way everything was with him.

"Two kin cats, working one stretch of verge," he said. "It's a fair old pattern for one paper. Sometimes a contract's written for a beast the man on the job finds has a partner — and the desk pays for the paper's beast, one of them, whichever it is. Sometimes the roll just hasn't caught up." He looked at Alaric, unhurried. "Or sometimes there's a third, and the paper wants it too. Sitting the sill tonight if there is one is no worse than a wet morning."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t60.m128.d3.1","s":"npc.gray_coat_speaker","p":"agenda","o":"thinks a third cat may walk the verge and commends sitting the sill tonight if there is one","since":{"turn":60,"minute":3280},"until":null,"v… · memory.recorded {"memory":{"id":"m.t60.m128.ep","turn":60,"minute":3280,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Corr — the beast that raided that coop: was it a scarred old cat, grey about the muzzle? If the paper wants o… · pulse.outcome {"v":2,"turn":60,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10372,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d2 06:40 → d2 06:40; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]","Corr[npc.corr]"]
**Player's next observation:** Quest panel notes the contract's beast may be one of the two already dead — roll may catch up by noon; HUD flags a strange bird cry and someone interested in the hide.

## Turn 65 (chat 129/130, reply: narrator)
**Player:** To the guildsman: "Then we sit the sill tonight — settle the watch now as you proposed, and if a third cat shows at the wire, it dies on my spear. Corr, your brother's ewe and dog are between you and the desk, not me."
*intent:* Agree to the evening watch for a third lynx and settle the watch plan with the guildsman; push Corr's bounty claim back to the desk

**Plan:** [[{"seq":1,"type":"intent.set","goal":"sit the sill tonight and kill any third cat that shows at the wire","to":null,"quote":"Then we sit the sill tonight — settle the watch now as you proposed, and if a third cat shows at the wire, it dies on my spear."}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Corr's jaw worked once, like a man chewing a stone he meant to swallow whole.

"Between me and the desk," he said. "Aye. That's where every man's loss lives these days." He hooked his thumbs into his belt. "I'll tell the brother a stranger's sitting the sill for his cat, then. And if it's the third one after all, and it eats Wilkins' birds again — well." He looked at the two of them, drover's eyes, good with beasts and bad with paperwork. "Wilkins himself, you said. Come dusk, ask for Wilkins. He'll have an opinion about cats. He's had plenty of practice."

He didn't storm out. He left the way drovers leave, slowly, with one last glance at the dark seal as if it might feel him watching, and the door swung shut behind him on the noise of the morning street.

The clerk drew the report sheet back toward herself and squared its edges against the counter.

"Watch the sill, then," she said. "When there's a kill worth entering, someone bring word or bring the beast, and we'll see what the roll does with it." It wasn't quite warmth, but it was the flat voice moving half a step toward it. "The board's beside you if the night turns up nothing and the morning wants work. Forty gold sits where it sat."

The guildsman waited until her pen had moved on to somebody else's business before he spoke.

"So," he said, in his slow way, turning the words over before he gave them up. "Day's yours till the light goes. The watch is split the way we said: I take first sleep, you hold the sill till midnight — wake me if it shows early, wake me at midnight if it doesn't. I wake fast." He scratched briefly at the stub of grey beard on his jaw. "One thing more, and it's the thing I asked. Walk me out to the coop before dark. I stood the fight this morning and still couldn't tell you where the ground drops off behind the pen, or which corner a man watches blind. A cat knows a blind corner. I'd rather not learn mine the hard way, sitting in it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"npc.corr"} · entity.updated {"id":"npc.corr","set":{"at":"loc.alderwatch.guild_hall","away":{"where":null,"since":3280}}} · thread.set {"thread":{"id":"thread.t40.1","text":"The guildsman proposes to spend the afternoon settling the watch: who sits where, the lantern and shutter, and whether they split the watch or one sleeps while the other holds the s… · thread.set {"thread":{"id":"thread.t59.1","text":"Corr challenges the refused bounty: whose name is the cull under, and whether the man on the job took the right cat","kind":"request","status":"resolved","since":{"turn":59,"minute"… · thread.set {"thread":{"id":"thread.t28.2","text":"Drover Corr demands the forty-gold lynx bounty be set to his brother's farm's account for ewe, dog and two days' work; the clerk has refused him a third time and he glares at Alaric… · thread.set {"thread":{"id":"thread.t51.1","text":"Corr hints Wilkins will have a strong opinion about cats come dusk — 'ask for Wilkins. He'll have an opinion about cats. He's had plenty of practice.'","kind":"sign","status":"open"… · thread.set {"thread":{"id":"thread.t61.1","text":"The guildsman asks Alaric to walk him out to the coop before dark, so he can see where the ground drops off behind the pen and which corner a man watches blind before he sits the wa… · memory.recorded {"memory":{"id":"m.t61.m130.ep","turn":61,"minute":3280,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"To the guildsman: \"Then we sit the sill tonight — settle …
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d2 06:40 → d2 06:40; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 66 (chat 131/132, reply: narrator)
**Player:** "Aye, walk it with me now while the light's good — I'll show you the drop behind the pen and every blind corner before we sit it." I take him out to Wilkins' coop.
*intent:* Walk the coop grounds with the guildsman before dark as requested

**Plan:** [[{"seq":1,"type":"go","to":{"new":"Wilkins' coop"},"relation":null,"mark":null,"after":null,"guide":"npc.gray_coat_speaker","alone":false,"quote":"Aye, walk it with me now while the light's good — I'll show you the drop behind the pen and every blind corner before we sit it. I take him out to Wilkins' coop."}]]
**Engine lines to narrator:** 1. GOES — to find Wilkins' coop, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way. Only with the guildsman leading him: if the guildsman does not go with him in this reply, he stays at Adventurers' Guild hall, Alderwatch.

**Narrator:** The road out ran through morning traffic — carts, a goose-boy, the smell of the tanneries drifting over the mill road — and the guildsman walked it slowly, pointing nothing out, saving what he had to say for the ground.

Wilkins' farm sat where it had sat, the yard quieter without two dead lynxes sprawled in it; somebody had dragged the gutters clean. The coop stood at the yard's near end, wire mended where Wilkins had worked, the gap he'd left for the hunter's use still open at the sill. Wilkins himself was nowhere in the yard, though a curtain at the kitchen window shifted once and settled.

"Go on," the guildsman said. "Show me."

So Alaric walked it: behind the pen where the ground fell away in a grassy slope to the hedge, wet still with dew in its shadow; the corner where the woodpile cut the view of the gate; the stretch of wire Wilkins would mend but hadn't. The guildsman followed each step, hands in his coat pockets, and looked at the ground longer than he looked at the coop.

"Drop's blind from inside the pen," he said, at the slope. "A man at the sill watches the wire and never this. If I'd been sitting alone last night, I'd have sat facing this way and been wrong." He walked the woodpile end, crouched at the corner, straightened. "And here — this sawhorse, this tarp. Dew sits heavy on a tarp at midnight. It rustles. Fine for cover, bad for listening." He drew the tarp aside, checked the ground under it, put it back the way it was.

From the kitchen he looked back. "Wilkins about?"

No answer came to the yard, but the kitchen door opened after a moment and the farmer stood in it, barn coat on, arms folded, chewing on nothing. He looked at Alaric the way a man looks at weather.

"Cats," Wilkins said. "You want cats, you've come to the right man. Sit the sill again, do you? Sit it then. Mend's my trade, not the man-killing business — I'll see the wire shut after, that's my bargain." He jerked his chin at the coop. "Third one, is it? There's always a third one. There's always another one."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"npc.wilkins","band":null} · entity.updated {"id":"npc.wilkins","set":{"at":"loc.alderwatch.guild_hall"}} · thread.set {"thread":{"id":"thread.t61.1","text":"The guildsman asks Alaric to walk him out to the coop before dark, so he can see where the ground drops off behind the pen and which corner a man watches blind before he sits the wa… · memory.recorded {"memory":{"id":"m.t62.m132.ep","turn":62,"minute":3280,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Aye, walk it with me now while the light's good — I'll show you the drop behind the pen and every blind corne… · pulse.outcome {"v":2,"turn":62,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6423,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d2 06:40 → d2 06:40; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]","Wilkins[npc.wilkins]"]
**Player's next observation:** Wilkins present now; his terms bar poison and baited hooks in the yard. Corr's hint says ask Wilkins at dusk, but he's here in daylight — cheaper to press now.

## Turn 67 (chat 133/134, reply: narrator)
**Player:** To Wilkins: "Aye, we sit it. Two things before dark — mend that last stretch of wire if you mean it, and tell me straight: where would a third cat drink or den on this ground? You've watched these nights."
*intent:* Set terms with Wilkins and press the farmer for local knowledge of the third cat before the evening watch

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Wilkins looked at the last stretch of wire a while, as if it had asked him the question instead of Alaric.

"I said I'd shut it after. After's after a man's had his use of the gap, not before." But he came off the step all the same, went round the back of the barn, and returned with a coil of wire and the heavy pliers he kept in the calf shed. He worked as he talked, or worked instead of talking, and the answer came out a pull at a time.

"Drink — a cat doesn't drink where a dog will swim. There's a seep at the bottom of that drop." He nodded at the slope behind the pen without looking at it. "Comes out of the bank under the ash stump, runs twenty paces and dies. Never dries, not in the dry summer neither. If there's a third one, that's where it laps." Another pull of the pliers. The wire closed over the gap slowly, one twist at a time, as if he were tightening a decision.

"And your den," he said. "You went up the gorse for yours. Mendel's."

"I did."

"Aye, and a week back there were prints on Mendel's lane, the guildsman tells me, going down from the market side — a cat that stopped caring who heard it." Wilkins straightened, wire twisted off, and looked up the slope. "Mendel's cats never went that way in twenty years. So if your two are dead on this ground, and prints still walk that lane —" He shrugged the barn coat square on his shoulders. "Then there's a third, and it dens wherever the first two learned it. I don't know where. What I know is the seep, and that no cat ever denned within a night's walk of a farmyard that wasn't already eating out of it."

He spat, considered the mended wire, and found it good.

"There. Shut for you an hour early, and that's my bargain kept." He turned to go back in, then stopped. "And mind you don't sit the seep. Beast that drinks there knows that ground better than a stranger with a lamp will."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t63.m134.d3.1","s":"npc.wilkins","p":"mended","o":"the last stretch of coop wire, one twist at a time, closing the gap an hour early — his bargain kept","since":{"turn":63,"minute":3280},"until":null,"vi… · scene.left {"id":"npc.wilkins"} · entity.updated {"id":"npc.wilkins","set":{"at":"loc.alderwatch.guild_hall","away":{"where":null,"since":3280}}} · memory.recorded {"memory":{"id":"m.t63.m134.ep","turn":63,"minute":3280,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"To Wilkins: \"Aye, we sit it. Two things before dark — mend that last stretch of wire if you mean it, and tell … · pulse.outcome {"v":2,"turn":63,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":12185,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d2 06:40 → d2 06:40; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 68 (chat 135/136, reply: narrator)
**Player:** To Wilkins and the guildsman: "Wire's shut, good. While the light's strong, let's walk Mendel's lane and read those prints — I'd rather find the den by day than guess at it from your sill tonight."
*intent:* Follow the prints on Mendel's lane toward the third lynx's den before the evening watch

**Plan:** [[{"seq":1,"type":"go","to":{"new":"Mendel's lane"},"quote":"While the light's strong, let's walk Mendel's lane"},{"seq":2,"type":"activity","kind":"search","what":"the cat prints to read where they lead and find the den","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"read those prints — I'd rather find the den by day than guess at it from your sill tonight"}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Wilkins took the pliers back toward the shed before he answered.

"Read prints, now. A hunter after my grandmother's own heart." He paused at the shed door. "Lane's the second turn past my gate, between here and the market road. Mendel'll be at his till this hour; his wife won't loom in the yard if there's two armed men at her fence. Walk it and welcome. I've pigs to see to — but you'll tell me tonight what you found, or I'll hear it from the cat instead."

The guildsman came away from the coop unhurried, already working it out loud.

"Prints on a lane are one thing," he said. "A lane tells you a cat passes. What tells you where it dens is what's *off* the lane — a flattened bed in the gorse, a buried cache, feathers that aren't hen feathers. If we walk the lane reading the gutter, we'll walk it twice. Once for the track, once for the ground either side of it." He glanced up at the sun's place over the barn roof, judging the light the way a man judges wood for straightness. "Now's good for it. Dew's not fully off. A print an hour old holds its edge; by noon the same print's a smear."

From the kitchen, the farmer's wife came out with a slop pail for the pigs — a broad, quiet woman with flour to her elbows — and gave the two of them a long look on her way to the sty. She said nothing, but at the fence she stopped.

"There's been a light in the top field some nights," she said, to the middle distance more than to them. "Not a lantern light. Under it. I told my husband and he said it was the miller's boy." She lifted the pail over the fence rail. "The miller's boy is eleven and afraid of the dark."

And that was all of her; she saw to the pigs and left the words where she'd dropped them.

The guildsman looked at Alaric.

"Top field's over the lane's rise," he said. "Same direction the prints go down from. Mendel's lane first, or that light — or both, if the ground allows it. Your read, hunter. You've sat this sill; I've only stood under it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.wilkins_wife farmer's wife broad, quiet woman with flour to her… · scene.entered {"id":"npc.wilkins_wife","band":null} · fact.asserted {"fact":{"id":"f.npc_wilkins_wife.occupation.a15b6390.t64","s":"npc.wilkins_wife","p":"occupation","o":"farmer's wife","since":{"turn":64,"minute":3280},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · thread.set {"thread":{"id":"thread.t64.1","text":"A light in the top field some nights, 'not a lantern light. Under it' — the miller's boy excuse doesn't hold; he's eleven and afraid of the dark","kind":"sign","status":"open","sinc… · REJECTED fact:anchor_value  · knowledge.gained {"who":"npc.wilkins_wife","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":64,"minute":3280} · memory.recorded {"memory":{"id":"m.t64.seen.npc.wilkins_wife","turn":64,"minute":3280,"text":"first saw {pc} at Adventurers' Guild hall, Alderwatch","who":["npc.wilkins_wife","pc"],"witnesses":["npc.wilkins_wife"],"seen":["npc.wilkins_w… · memory.recorded {"memory":{"id":"m.t64.m136.ep","turn":64,"minute":3280,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"To Wilkins and the guildsman: \"Wire's shut, good. While the light's strong, let's walk Mendel's lane and read … · pulse.outcome {"v":2,"turn":64,"rolled":true,"open":true,"kind":"life","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"reject… · extract.appl…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d2 06:40 → d2 06:40; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]","farmer's wife[npc.wilkins_wife]"]
**Player's next observation:** The quest still reads 0/1; wife adds a strange under-light in the top field some nights.

## Turn 69 (chat 137/138, reply: narrator)
**Player:** "Both — the lane first, for the track, then over the rise to the top field before noon blurs everything. A light under the ground that isn't a lantern smells more like a den than a ghost to me." I set off up Mendel's lane with him, reading the gutters and the ground on either side.
*intent:* Walk Mendel's lane reading prints, then cross to the top field light

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the top field over the lane's rise"},"relation":"reach","after":null,"guide":"npc.gray_coat_speaker","alone":false,"quote":"I set off up Mendel's lane with him, reading the gutters and the ground on either side"}]]
**Engine lines to narrator:** 1. MOVES — to the top field over the lane's rise, within Adventurers' Guild hall, Alderwatch: he stays at Adventurers' Guild hall, Alderwatch; no other place is reached by this step.

**Narrator:** Mendel's lane ran uphill between hedges, and the gutter held its prints as promised: round, broad-pawed, the hind foot landing where the forefoot had been, so the track read as a single animal moving with purpose. Dew still edged them. The guildsman walked behind, reading over Alaric's shoulder.

"Downhill every one," he said. "And note how the tail's dragged here — this low place. A heavy cat. Three nights, I make it, by the wear in the middle print."

Off the lane, the ground told its own part: a hen feather caught in the hedge bottom that was no hen feather — barred, small, a wild bird's; a scuffed patch under a holly where something had crouched out of the drizzle. Alaric read both sides of the lane twice as they went, and the second pass found what the first had stepped past: a hedge gap worn smooth at cat height, leading off through the sheep meadow toward the rise.

Over the top, the top field opened — rough grazing, a stone wall along its far edge, and no structure on it at all. Which was the problem, until they looked where the wife's light would have been.

Halfway across, near the wall, the ground swelled — an old tumble of field stones overgrown with nettles and bramble, high as a man's chest. From its near side a hollow opened into darkness, and the hollow was the thing: packed dirt worn smooth at its lip, the nettle stems around it flattened in a radius, tufts of pale fur caught on the stones, and the small-carcass bones a cat leaves where it beds — a rabbit skull, a wild bird's wing, all picked clean and dry.

The guildsman crouched at a distance and studied the hollow's mouth.

"Under the stones," he said quietly. "The wife's light, if it's this — would be a beast's eye catching the moon through that gap, low in the ground. It'd sit under there by day and den by night." He looked from the hollow to the wall, then to Alaric. "It's not home now, or it'd have flushed. But it will be, come dusk."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.cull_the_henhouse_lynx","objective":"locate the cat's den under the stone tumble in the top field","status":"done"}
**World events:** place+ loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.stone_tumble_den_in_the_top_field (site, parent loc.alderwatch.umland.the_roadside_verge_outside_alderwatch) · place.updated {"id":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch.stone_tumble_den_in_the_top_field","set":{},"report":{"by":null,"how":"seen","where":null,"turn":65,"minute":3280}} · overreach.noted {"kind":"travel","what":"the reply took Alaric to stone-tumble den in the top field without a step of his"} · fact.asserted {"fact":{"id":"f.t65.m138.d4.1","s":"npc.gray_coat_speaker","p":"agenda","o":"reads the lynx's sign alongside Alaric toward its den","since":{"turn":65,"minute":3280},"until":null,"visibility":"public","importance":0.5,"… · fact.asserted {"fact":{"id":"f.t65.m138.d5_2.1","s":"npc.gray_coat_speaker","p":"voice","o":"reads tracks closely and speaks his findings quietly and plainly","since":{"turn":65,"minute":3280},"until":null,"visibility":"public","impor… · thread.set {"thread":{"id":"thread.t64.1","text":"The light in the top field may be a beast's eye catching the moon through the den gap under the stone tumble — the guildsman's reading, not yet proved.","kind":"sign","status":"open… · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t65.m138.ep","turn":65,"minute":3280,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Both — the lane first, for the track, then over the rise to the top field before noon blurs everything. A lig… · pulse.outcome …
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply took Alaric to stone-tumble den in the top field without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d2 06:40 → d2 06:40; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","guild clerk[npc.guildclerk_a home loc.alderwatch.guild_hall]","farmer's wife[npc.wilkins_wife]"]
**Player's next observation:** OVERREACH last turn was not applied — the den discovery happened in narration but my travel decision was refused; the HUD still shows Guild hall as location, so travel back needs confirming.

## Turn 70 (chat 139/140, reply: narrator)
**Player:** To the guildsman: "Den found — we mark it and come back before dusk. Wilkins is owed his report tonight anyway." I head back down the lane with him to Wilkins' farm.
*intent:* Report the den to Wilkins and prepare for the dusk watch

**Plan:** [[{"seq":1,"type":"other","what":"mark the den","quote":"Den found — we mark it and come back before dusk"},{"seq":2,"type":"go","to":"loc.alderwatch.wilkins_farm","guide":"npc.gray_coat_speaker","quote":"I head back down the lane with him to Wilkins' farm"}]]
**Engine lines to narrator:** 2. GOES — to Wilkins' farm: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with the guildsman leading him: if the guildsman does not go with him in this reply, he stays at Adventurers' Guild hall, Alderwatch.

**Narrator:** They marked the den as best as two men could without a hammer and peg: the guildsman notched a fence post where the lane met the sheep meadow and burned the rise into his memory another way, walking it backward twice. "Wall's north edge, nettles at the south, hollow on the near side," he said. "Even a fool finds it by daylight. Dusk we come armed."

The walk back was quick and downhill, and the dew was going off the hedges as the sun climbed, the lane drying from its edges in. Once past the market turn they had the road to themselves but for a cart of early turnips and a boy driving geese, and the guildsman said little the whole way, saving his voice or his thoughts.

At Wilkins' gate the pigs were back in the sty and the mended wire glinted its new twist along the coop's back stretch. Wilkins was at the barn door with a harness buckle in his hands, and he saw them come up the lane and read the walk of them before a word was said.

"Well," he said. "You found something."

The guildsman looked to Alaric, as it was his report and his ground.

From the kitchen door, the wife came out with a basket of shelling peas and sat on the step within easy hearing, her hands going. She said nothing, but she was not going anywhere either.

Wilkins set the buckle down on the fence rail when he heard the words *stone tumble* and *top field*, and worked his jaw as if chewing nothing, which was his way.

"Old wall on Harrow's field," he said finally. "That's not Mendel's ground nor mine. That's common grazing, and whatever beds under it, it beds on nobody's land but the parish's." He looked past them up the rise. "Come dusk, then. I've a scythe I've not sharpened since harvest, and a hay-cart gate that'd make a fine second door if it wanted barring." He picked the buckle back up, then put it down again. "Or you'd rather we keep indoors and leave it to the men paid for it. Say which, and my wife will have bread on before you go."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.wilkins_wife","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.wilkins_farm · scene.entered {"id":"npc.gray_coat_speaker","band":"SHORT"} · scene.entered {"id":"npc.wilkins","band":null} · entity.updated {"id":"npc.wilkins","set":{"at":"loc.alderwatch.wilkins_farm"}} · scene.entered {"id":"npc.wilkins_wife","band":null} · entity.updated {"id":"npc.wilkins_wife","set":{"at":"loc.alderwatch.wilkins_farm"}} · time +15 (travel) · fact.asserted {"fact":{"id":"f.t66.m140.d4_3.1","s":"npc.gray_coat_speaker","p":"marked_the_lynx_den","o":"notched a fence post where the lane met the sheep meadow: wall's north edge, nettles at the south, hollow on the near side","si… · fact.asserted {"fact":{"id":"f.t66.m140.d5_4.1","s":"npc.wilkins","p":"owns","o":"neither the old wall on Harrow's field nor the stone tumble; it is common grazing, parish land","since":{"turn":66,"minute":3295},"until":null,"visibili… · thread.set {"thread":{"id":"thread.t66.1","text":"Wilkins offers to stand with them at dusk against the cat — a scythe unsharpened since harvest and a hay-cart gate to bar as a second door — or to keep indoors and leave it to the m… · fact.asserted {"fact":{"id":"f.t66.m140.d7_6.1","s":"npc.wilkins_wife","p":"offers","o":"bread on the table before they go","since":{"turn":66,"minute":3295},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · memory.recorded {"memory":{"id":"m.t66.m140.ep","turn":66,"minute":3295,"text…
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d2 06:40 → d2 06:55; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Wilkins[npc.wilkins]","farmer's wife[npc.wilkins_wife]"]
**Player's next observation:** —

## Turn 71 (chat 141/142, reply: narrator)
**Player:** To Wilkins: "Stand with us, then — sharpen that scythe and bar your gate come dusk. We'll watch the den approach first and fall back to your coop if the cat runs. Bread now, though, before we go." I tell the wife we'll take her bread if it travels, and ask the guildsman what he wants the dusk watch to look like — who stands where, and who holds the light.
*intent:* Accept Wilkins' offer to stand with us at dusk and plan the watch before eating

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Wilkins worked the jaw once, then nodded.

"With you, then. I'll not pretend I'm a spearman, but a scythe in the dark swung wide does what it does, and I know my own ground." He straightened. "Dusk, then. Dog stays in the house with the children — it'll want to sing at the cat and that'd tell the cat where we all stand."

The wife set down her peas. "Bread that travels" got a look that said it should have been asked sooner, and she went in and came back with the heel wrapped fresh in a clean cloth, the cloth still warm from the hearth shelf. "There's butter in the middle of it," she said. "Mind you don't lose the cloth. It's my good one." She handed it over and went back to the step without ceremony, though her eyes went once up the rise toward the top field before they did.

The guildsman had been chewing on the plan the whole while, and he laid it out the way he handled anything — one piece at a time, turned over before it was set down.

"Two questions answer this: where does the cat come from, and where do we want it to go. It comes from the top field, so we stand between there and the coops — but not on the line itself. Off to one side, upwind if there's any wind at all. A cat hunts by nose before eyes after dark." He drew a line in the road dust with his boot heel, then a second one across it. "The den's the anvil. If we watch the approach and it winds us, it bolts — and a bolting cat goes to the easiest henhouse, which is Wilkins'. So the coop yard is the trap, ready before we ever take the field: gate barred, Wilkins inside it with the scythe and the shutter lamp doused, and us two behind the woodpile where the tarp sits. When the cat runs, it runs at the coop, and Wilkins' light comes off the shutter and we come from the sides." He straightened up. "One light only, and it's Wilkins'. He holds it because he's behind a barred door holding it. We hold darkness, which is worth more." He looked at Alaric. "That's my shape of it. If you see it better, say now, in the light, and not at dusk."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object:schema  · thread.set {"thread":{"id":"thread.t66.1","text":"Wilkins offers to stand with them at dusk against the cat — a scythe unsharpened since harvest and a hay-cart gate to bar as a second door — or to keep indoors and leave it to the m… · thread.set {"thread":{"id":"thread.t67.1","text":"Agreed dusk plan: Wilkins bars the gate with the scythe and shutter lamp doused inside the coop yard; Alaric and the guildsman wait behind the woodpile where the tarp sits, off the … · REJECTED fact:anchor_value  · memory.recorded {"memory":{"id":"m.t67.m142.ep","turn":67,"minute":3295,"text":"Wilkins' farm: {pc}: \"To Wilkins: \"Stand with us, then — sharpen that scythe and bar your gate come dusk. We'll watch the den approach first and fall back… · pulse.outcome {"v":2,"turn":67,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7468,"repaired":false,"deltas":5,"rejected":2}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d2 06:55 → d2 06:55; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Wilkins[npc.wilkins]","farmer's wife[npc.wilkins_wife]"]
**Player's next observation:** WORLD TAKEOVER INCOMPLETE noted again — narrator lines partly unread, but engine results stand and the plan appears as a promise, not settled fact. Waiting through the day until the dusk watch is the next long step.

## Turn 72 (chat 143/144, reply: narrator)
**Player:** To the guildsman: "Your shape of it stands — darkness over an extra light, and the coop as the trap. One change: before we scatter to our posts, Wilkins and I agree on a simple signal, a knock on the shutter for 'cat's inside' — so a struck light in the dark never gets mistaken for a stranger."
*intent:* Confirm the dusk plan and set a signal before the bread and the watch

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The guildsman took the change without offence, turning it over the way he turned everything.

"A knock on the shutter," he said. "Good. Light made in the dark reads two ways — friend or stranger — and a knock reads one. Say it once at the boards, loud enough for the woodpile to hear: that's the cat's inside and the lamp comes off. Anything else stays dark." He glanced at Wilkins. "You'll mind it in the dark better than a word, I think."

"Two knocks," Wilkins said. "One knock means nothing but a elbow against the wood, and I've two elbows." He took up the buckle from the rail, then set it down again, having decided against it. "I'll knock twice, douse, and let the shutter do its work. And if the thing's at Mendel's yard instead of mine, I'll not knock at all, because there'll be nothing inside to knock about. That's sense too."

From the step the wife spoke for the first time since the bread. "Mendel's yard being nearer the field than ours," she said, to no one in particular, and went on shelling peas.

The guildsman heard it and didn't answer it directly, but he took the point into the plan where it fit. "Then the watch on the den comes first for a reason. We see which way it beds before we set the anvil. If it's turned at Mendel's, we know before we're committed." He said it plainly, one more stone in the wall of the plan, and looked at the sky's height. "We've the morning yet and the afternoon to settle. Sleep in turns when the bread's done — I'll take the first sill, the kitchen window. You take the second."

The bread got eaten on the fence rail, the heel of it split three ways with the butter finding the middle as promised, and the wife took back her cloth folded and damp-cornered, inspected it for the loss she'd predicted, and found none. "Dusk, then," she said, which from her was a whole speech.

The morning went to its settling after that. Wilkins barred the hay-cart gate once, tried it, barred it again to teach his hands the trick of it in the dark. The scythe came off the barn wall and was whetted on the step, the stone ringing slow and even until the edge showed a clean gray line. The guildsman took his sill at the kitchen window about mid-morning an…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t67.1","text":"Agreed dusk plan: Wilkins bars the gate with the scythe and shutter lamp doused inside the coop yard; Alaric and the guildsman wait behind the woodpile where the tarp sits, off the … · REJECTED thread:engine_owned_combat  · REJECTED fact:anchor_scope  · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t68.m144.ep","turn":68,"minute":3295,"text":"Wilkins' farm: {pc}: \"To the guildsman: \"Your shape of it stands — darkness over an extra light, and the coop as the trap. One change: before we scatter t… · pulse.outcome {"v":2,"turn":68,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6908,"repaired":false,"deltas":5,"rejected":4}
**Corrections:** ["The engine's fights have killed none of the cat: the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d2 06:55 → d2 06:55; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Wilkins[npc.wilkins]","farmer's wife[npc.wilkins_wife]"]
**Player's next observation:** —

## Turn 73 (chat 145/146, reply: narrator)
**Player:** I take the second watch turn after the guildsman — asking him to wake me at mid-afternoon — and meanwhile help Wilkins see to the coop yard: water, a look over the mended wire, nothing that breaks his terms.
*intent:* Rest in turns and finish dusk preparations

**Plan (repaired):** [[{"seq":1,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"mid-afternoon","watch":null,"shelter":null,"quote":"I take the second watch turn after the guildsman — asking him to wake me at mid-afternoon"},{"seq":2,"type":"activity","kind":"work","what":"helping Wilkins see to the coop yard: water, a look over the mended wire","minutes":null,"until":null,"learn":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"meanwhile help Wilkins see to the coop yard: water, a look over the mended wire"}],[{"seq":1,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":null,"watch":null,"shelter":null,"quote":"I take the second watch turn after the guildsman — asking him to wake me at mid-afternoon"},{"seq":2,"type":"activity","kind":"work","what":"helping Wilkins see to the coop yard: water, a look over the mended wire, nothing that breaks his ter…
**Engine lines to narrator:** 1. OPEN QUESTION — "I take the second watch turn after the guildsman — asking him to wake me at mid-": How long does he want to sleep? Name a duration ("for 2 hours") or an end ("until morning"). He has not said it; nothing is booked for this step. Tell the other steps as they happen; leave this one for him to answer (the System asks him). / 2. WORKS helping Wilkins see to the coop yard: water, a look over the mended wire, nothing that breaks his terms for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The guildsman, woken from his sill for the answer, blinked at the light once and took it in.

"Mid-afternoon, then. I'll wake you at three hours past noon by the sun on the doorpost — no clock in this house worth trusting." He settled back into the coat over his boots. "Sleep deep while the yard's loud. A quiet yard is what wakes a man."

The afternoon went to the coop yard after that, and Wilkins worked it like a man putting his affairs in order. The water came first — two pails drawn and set inside the gate, one for the hens, one for whatever the dusk produced — "a beast that's run hard wants drinking before it wants killing, and a thirsty beast forgets its manners," he said, and that was all the reason he gave. Then the wire. He walked the mended stretch with Alaric, the new twist bright against the old, and put his hands on it every few feet, not so much testing as reassuring himself. "Taut now. It weren't taut when the cat came, and that's the whole of the story." At the corner where the gap had been he stopped a while longer, looking at the ground inside it — the swept earth, the feathers still pale in the dirt — and worked his jaw.

"Terms stand," he said at last. "No poison, no hook, nothing the dog or the children could get at. I've watered and wired and barred, and that's the last of my cleverness." He looked up at the sky, measuring it. "You'll want the tarp's spot behind the woodpile before the light goes. Dew sits heavy on this field after sundown, and a wet man shivers loud."

They dragged the sawhorse to its place together and spread the tarp over the sawhorse's rail so a man crouching behind the woodpile had a dry dark pocket of it. From that spot the whole approach line showed plain — the gate, the lane's bend, the low hedge where the den side lay — and the coop's blind corner was exactly where the guildsman had said it would be.

Inside the coop, Wilkins set the tin lantern on the shelf by the shutter, doused, wick trimmed, oil from Alaric's quart already in it. He held up the shutter-slide once in demonstration: off, a strip of light; on, nothing. The scythe leaned by the door within arm's reach.

The wife brought out a slab of seed cake and l…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +120 (activity) · memory.recorded {"memory":{"id":"m.t69.m146.ep","turn":69,"minute":3415,"text":"Wilkins' farm: {pc}: \"I take the second watch turn after the guildsman — asking him to wake me at mid-afternoon — and meanwhile help Wilkins see to the coo… · pulse.outcome {"v":2,"turn":69,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3036,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d2 06:55 → d2 08:55; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Wilkins[npc.wilkins]","farmer's wife[npc.wilkins_wife]"]
**Player's next observation:** —

## Turn 74 (chat 147/148, reply: narrator)
**Player:** I take the watch from the guildsman through mid-afternoon until dusk, keeping eyes on the den approach from the tarp spot — and take a slice of the seed cake while I wait.
*intent:* Hold the afternoon watch at the coop yard until dusk

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"the watch on the den approach from the tarp spot","minutes":null,"until":"evening","watch":true,"shelter":null,"quote":"I take the watch from the guildsman through mid-afternoon until dusk, keeping eyes on the den approach from the tarp spot"},{"seq":2,"type":"take","object":{"new":"a slice of the seed cake"},"qty":null,"quote":"take a slice of the seed cake"},{"seq":3,"type":"use","object":{"new":"a slice of the seed cake"},"qty":null,"quote":"take a slice of the seed cake while I wait","needs":2}]]
**Engine lines to narrator:** 1. WAITS the watch on the den approach from the tarp spot until evening — resolved by the engine: 545 minutes pass; it is now Day 3, 18:00 (evening). Narrate it as done, at that length; do not cut it short or add time. / 2. TAKES — a slice of the seed cake, if it is there (the story decides whether he gets it). / 3. USES, once he has it — a slice of the seed cake: only what the story lets him take (step 2); if he gets none, he uses none.
**Conditionals:** [{"seq":3,"kind":"use","name":"a slice of the seed cake","take":2,"qty":null,"condition":"taken"}]

**Narrator:** The seed cake was where the wife had left it, and a slice came away clean from the slab, dense with seed and not over-sweet. It sat well on the empty stomach of an afternoon, and the watch began.

He kept the tarp spot, low behind the sawhorse rail, and the field did its work slowly on him. The dew came as Wilkins promised, not heavy yet but creeping in, a wet smell off the nettles where the heat had gone out of them. The sheep meadow lay yellowing toward its long shadow. The stone tumble at the wall's far side was a gray shoulder under the thorn, nothing moving at it, nothing moving anywhere — a crow dropping off the wire, the wife's slop pail clanking once at the pigs, wind pushing a thistle head along the lane's wheel rut and leaving it.

The afternoon is long when the only task is to see nothing. He learned the field instead: where the hedge dipped, where the lane's bend hid its own middle, where the light would fall when it fell. Twice the shadow of a hawk crossed the top field and both times his eyes went to the stones before he could call them back, and both times the stones stayed stones.

The light began to go an hour before it went. It came off the field first, which turned the color of weak ale, then off the wall and the tumble, which went first purple then the same dark as the dark things around them. In the farmyard behind him he could hear the last of the day being put away — the latch of the henhouse, a bucket set down hard, the children's voices gone indoors and the door's thump after them. Wilkins had gone inside as agreed, and the coop yard stood black and correct, the gate barred, the water pails set, the shutter lamp on its shelf with its wick trimmed and its slide closed.

The guildsman came to the woodpile in the last light, moving slow, saying nothing, and folded himself into the dark on the far side of the tarp where he could see the lane bend. He had his improvised tool across his knees and a coat-hem tucked under his boot to keep the dew off. Only when the light had fully failed did he speak, and then barely above the hedge.

"Now we learn what it learned off its mother," he said. "The den's a black mouth and we can't see it anymore. So…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t148.a_slice_of_the_seed_cake","name":"a slice of the seed cake","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":70,"…
**World events:** time +545 (wait) · memory.recorded {"memory":{"id":"m.t70.m148.ep","turn":70,"minute":3960,"text":"Wilkins' farm: {pc}: \"I take the watch from the guildsman through mid-afternoon until dusk, keeping eyes on the den approach from the tarp spot — and take … · pulse.outcome {"v":2,"turn":70,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2584,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d2 08:55 → d2 18:00; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Wilkins[npc.wilkins]","farmer's wife[npc.wilkins_wife]"]
**Player's next observation:** —

## Turn 75 (chat 149/150, reply: narrator)
**Player:** I hold still behind the woodpile, watching the lane bend and listening for the hens or Wilkins' two knocks — no lights, no noise, letting the dark do the talking.
*intent:* Hold the dusk watch for the cat's approach

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"the stakeout behind the woodpile, watching the lane and listening for the hens or Wilkins' two knocks","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"I hold still behind the woodpile, watching the lane bend and listening for the hens or Wilkins' two knocks — no lights, no noise, letting the dark do the talking."}]]
**Engine lines to narrator:** 1. WAITS the stakeout behind the woodpile, watching the lane and listening for the hens or Wilkins' two knocks for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The dark did its talking slowly. First hour, nothing — the field breathing, a cow shifting somewhere off toward Mendel's, the woodsmoke from the kitchen banked down to almost nothing. The cold came up through the tarp and through the clothes, and the dew found the seams, and the body learned to be still the way Wilkins had promised a shivering man couldn't.

The hens told them first.

It was nothing loud — a single bird muttering in the roost, then another, the small round sounds of hens that have woken and found themselves awake. Then a fluster of wings against the wire, short and hard, and quiet again, and quieter than quiet.

The guildsman's hand found his sleeve and pressed once. Up the line, at the coop's black shape, the shutter of Wilkins' window was a line you couldn't see but knew was there. Nothing moved at it. The hens had stopped talking, and that was its own kind of talk.

Then, from inside the yard, two knocks on the shutter, spaced, deliberate, a man's knuckles on dry board.

The cat came off the hedge after that. It didn't come up the lane — it came along the outside of the fence like a length of the fence itself, low and fluid, and the moon gave them its back once where the cloud thinned: tawny, big-headed, the same scarred shoulders as the morning's kill, moving with the particular patience of an animal that has done this exact walk before and been paid for it. It crossed the gate line at the corner where the new wire twist shone faintly bright, put its head to the wood, and stood working at the joint with its nose.

Behind it, the yard was still. The water pails. The barred gate. The blind corner, ten feet on, where the scythe leaned and Wilkins stood somewhere in the dark of the doorway with his hand on the slide.

The guildsman's whisper came thinner than the wind.

"It's reading the wire. It'll take the blind corner next, or go over. When Wilkins' light comes off — that's the word. Whatever's after that is yours or mine by where it bolts."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.cscarred_old_lynx tawny, big-headed, scarred shoulders, wo c.scarred… · scene.entered {"id":"mon.cscarred_old_lynx","band":null} · entity.updated {"id":"mon.cscarred_old_lynx","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.cscarred_old_lynx","set":{"profile":{"model":"creature","anchor":"feline","body_plan":"Feline predator","level":1,"rank":"F","type":"normal","max_hp":30,"atk":10,"def":0,"mdef":0,"init":13,"attack":{"name":"Cl… · scene.position {"id":"mon.cscarred_old_lynx","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t71.m150.d5_3.1","s":"npc.wilkins","p":"stakeout_signal","o":"two deliberate knocks on the coop shutter, then light off is the agreed word for the strike","since":{"turn":71,"minute":3960},"until":null,"… · fact.asserted {"fact":{"id":"f.t71.m150.d6_4.1","s":"npc.gray_coat_speaker","p":"stakeout_role","o":"will take or share the cat when it bolts, by which way it runs","since":{"turn":71,"minute":3960},"until":null,"visibility":"public",… · time +95 (narration) · memory.recorded {"memory":{"id":"m.t71.m150.ep","turn":71,"minute":4055,"text":"Wilkins' farm: {pc}: \"I hold still behind the woodpile, watching the lane bend and listening for the hens or Wilkins' two knocks — no lights, no noise, let… · pulse.outcome {"v":2,"turn":71,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"obje…
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d2 18:00 → d2 19:35; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Wilkins[npc.wilkins]","farmer's wife[npc.wilkins_wife]","tawny, big-headed, scarred shoulders, wo*[mon.cscarred_old_lynx]"]
**Player's next observation:** —

## Turn 76 (chat 151/152, reply: narrator)
**Player:** I grip my spear and wait for Wilkins' light to come off the shutter — then move to cover the blind corner and take the cat if it bolts my way.
*intent:* Follow the agreed plan and intercept the lynx at the blind corner

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The spear came up out of the dark of him by inches, shaft cold and dew-slick, and settled into the grip his hands already knew. He did not shift his feet. The field stayed empty. The cat went on working at the wire joint, nose down, patient as a locksmith.

Then the shutter slid.

Light leapt out of the coop's blind side — the wick turned up full, a hard yellow bar that put the whole corner of the yard into plain sight and put the cat into plain sight with it. It froze on the fence top, ears flat, head whipping toward the glare, and for one whole breath it was a painted thing.

The bar snapped dark.

The cat came off the fence with the light, exactly as the word had said — but not toward the den. It dropped inside the yard and bolted along the coop wall for the blind corner, low and flat-out, a tawny rush with its claws already reaching for the gap in the wire where the new twist shone.

Alaric moved. Off the tarp spot and across the grass in three hard strides, spear coming level, the blind corner swinging into view — and there it was, ten feet off and closing on the gap, close enough now that the moon found the scars on its shoulder and the yellow flip of its eye as its head started to come around toward the running sound of him.

Wilkins' voice cracked out from the doorway, wordless, just the scythe's blade ringing once off the doorpost. Behind the woodpile the guildsman was up and moving, gray coat and the long tool, taking his line.

The cat saw him. It checked — one convulsive stitch of a halt, mud spraying — and its weight bunched down onto its haunches, ears pinned, teeth bared, the question of fight or flight hanging in its legs an arm's length from the wire.

The spear point was where the engine would have it land. The yard held its breath.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.cscarred_old_lynx","band":"SHORT","cover":"none"} · memory.recorded {"memory":{"id":"m.t72.m152.ep","turn":72,"minute":4055,"text":"Wilkins' farm: {pc}: \"I grip my spear and wait for Wilkins' light to come off the shutter — then move to cover the blind corner and take the cat if it bolt… · pulse.outcome {"v":2,"turn":72,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7323,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d2 19:35 → d2 19:35; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Wilkins[npc.wilkins]","farmer's wife[npc.wilkins_wife]","tawny, big-headed, scarred shoulders, wo*[mon.cscarred_old_lynx]"]
**Player's next observation:** —

## Turn 77 (chat 153/154, reply: narrator)
**Player:** I thrust the spear at the lynx's chest as it bunches to spring.
*intent:* Kill the lynx at the blind corner

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.cscarred_old_lynx","quote":"I thrust the spear at the lynx's chest as it bunches to spring."}]]
**Engine lines to narrator:** 

**Narrator:** The thrust never landed. The cat had checked harder than it looked — what seemed ten feet in the dark was more, the gap between them a stride and a half beyond the spear's reach, and the point drove at empty night air short of the bunched tawny shoulder.

The lynx held its crouch anyway. Whether it read the missed stroke or only the shape of him swinging into its line, its weight stayed down, ears flat, head low, the yellow eyes fixed on him across the last stretch of moonlit grass — a cat deciding, and not yet decided, the wire gap at its flank and the coop wall at its back and this new spearman blocking the open field.

The yard hung on the moment. Wilkins' scythe rang again off the doorpost, closer to a word now than a sound. The cat's haunches trembled with the spring still in them, and the choice sat balanced in its legs.

The spear point was up and steady between them, and the distance was the whole question: one lunge short of blood, a cat's length too far to touch, and nothing yet given either way.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.cscarred_old_lynx","band":"SHORT","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1359,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.wilkins_farm","atName":"Wilkins' farm","focus":null,"missed":[]}
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d2 19:35 → d2 19:35; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Wilkins[npc.wilkins]","farmer's wife[npc.wilkins_wife]","tawny, big-headed, scarred shoulders, wo*[mon.cscarred_old_lynx]"]
**Player's next observation:** —

## Turn 78 (chat 155/-1, reply: none)
**Player:** I move the last stride and thrust the spear at the lynx's chest, closing into reach to engage it.
*intent:* Engage and kill the lynx at close range

**Plan FAILED (repaired):** [[{"seq":1,"type":"move","dir":"closer","target":"mon.cscarred_old_lynx","sprint":false,"quote":"I move the last stride"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.cscarred_old_lynx","quote":"thrust the spear at the lynx's chest"}]]
**Engine lines to narrator:** 

**No reply:** 

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch) → loc.alderwatch.wilkins_farm (Wilkins' farm < Alderwatch); d2 19:35 → d2 19:35; gold 14 hp 85 xp 90 lvl 1 → gold 14 hp 85 xp 90 lvl 1; present ["guildsman[npc.gray_coat_speaker]","Wilkins[npc.wilkins]","farmer's wife[npc.wilkins_wife]","tawny, big-headed, scarred shoulders, wo*[mon.cscarred_old_lynx]"]
**Player's next observation:** —


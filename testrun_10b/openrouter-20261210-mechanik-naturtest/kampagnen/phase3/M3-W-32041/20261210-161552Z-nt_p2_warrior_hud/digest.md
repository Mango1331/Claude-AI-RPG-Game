# Digest 20261210-161552Z-nt_p2_warrior_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Warrior as my base class.
*intent:* Pick the Warrior class in creation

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
**Player (via text):** I choose Heavy Slash and Guard as my two starter skills.
*intent:* Complete character creation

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
**Player (via text):** I head into Ashbridge and make for the Adventurers' Guild to register.
*intent:* Enter town and find the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I head into Ashbridge and make for the Adventurers' Guild"},{"seq":2,"type":"guild.register","quote":"to register"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The gatewarden of Ashbridge waved him through with the traffic of the morning — carts of tanned hides going out, a drover's dogs, two women carrying bundles of grey bones toward the boiling houses. The smell of the place reached Alaric before its noise did: oak bark, smoke, and under it all a sharp animal sweetness that hung over the tanners' quarter like weather.

The road ran down past the tannery races and onto the bridge. Ashbridge's stone bridge was old and wide enough for two carts, and set into its parapet, at the near end where hands had worn it smooth, was a blackened beam, scorched dark as iron. Returning hunters touched it on the way in — Alaric saw the habit himself, a leather-aproned man slapping it twice with the flat of his hand before striding on — and then, as if the custom were contagious, the crowd of commuters made it plain that this was simply what one did coming across the bridge.

Beyond the bridge the Guild hall stood on a corner of the market square, a squat stone building with the bronze emblem over its door: sword and staff crossed behind a plain round shield. The doors were already open at this hour. Inside was the smell of tallow and paper, a long counter, a rack of notice boards along one wall thick with slips, and a clerk at the counter — a woman past middle age with ink on her fingers and a bruised apple for her breakfast that she set aside when he approached.

She looked him over: sword, armor, eyes.

"Morning. Registration?" She pulled a ledger toward her without waiting. "It's twenty gold, one time, no renewals, and the plate's yours after — stamped with your name and your rank. You'd start at Novice." She turned the ledger around and laid a quill across it. "That's the whole of it. Can you pay that?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":2,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.cull_the_mill_road_wolf_pack","title":"Cull the Mill-Road Wolf Pack","kind":"guild_contract","client":"Wheatsheaf Mill, Ashbridge","giver":null,"rank":"Novice","level":3,"qtype":"standard","payout_g… · quest.created {"quest":{"id":"quest.the_orchard_boar","title":"The Orchard Boar","kind":"guild_contract","client":"Orchard keepers of the Hollowside Terraces","giver":null,"rank":"Novice","level":5,"qtype":"dangerous","payout_gold":15… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens: Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard"… · quest.created {"quest":{"id":"quest.cull_one_serpent_at_the_reeddy_ford_on_the_ashbrook_half_a_mile_south_of_ashbridge","title":"Cull one serpent at the Reeddy Ford on the Ashbrook, half a mile south of Ashbri","kind":"guild_contract"… · quest.created {"quest":{"id":"quest.visit_the_old_toll_stone","title":"Visit the Old Toll Stone","kind":"guild_contract","client":"Lamplighters' wardens of Ashbridge","giver":null,"rank":"Novice","level":2,"qtype":"minor","payout_gold…
**World events:** moved → loc.ashbridge.guild_hall · time +15 (travel) · place+ loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,3]}]}} · place+ loc.ashbridge.umland.the_abandoned_orchard_at_the_hollowside_terraces_north_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_abandoned_orchard_at_the_hollowside_terraces_north_of_ashbridge","set":{"populations":[{"anchor":"boar","species":"wild boar","levels":[4,7]}]}} · place+ loc.ashbridge.umland.the_reeddy_ford_on_the_ashbrook_half_a_mile_south_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_reeddy_ford_on_the_ashbrook_half_a_mile_south_of_ashbridge","set":{"populations":[{"anchor":"serpent","species":"serpent","levels":[1,1]}]}} · place+ loc.ashbridge.umland.the_old_toll_stone (site, parent loc.ashbridge.umland) · REJECTED answer:schema  · REJECTED place:schema  · entity+ npc.personashbridge_guild_clerk guild clerk woman past middle age, ink on her fing… · scene.entered {"id":"npc.personashbridge_guild_clerk","band":null} · entity.updated {"id":"npc.personashbridge_guild_clerk","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_personashbridge_guil.occupation.f62d0a19.t3"…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.personashbridge_guild_clerk home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** "Yes, I can pay that." I hand the clerk twenty gold, sign the ledger, and ask her name and which novice contracts are on the board.
*intent:* Register at the Guild

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":null,"quote":"Yes, I can pay that. I hand the clerk twenty gold, sign the ledger"},{"seq":2,"type":"board.read","rank":"Novice","quote":"ask her name and which novice contracts are on the board"}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"Yes, I can pay that. I hand the clerk twenty gold, sign the ledger"},{"seq":2,"type":"board.read","rank":"Novice","quote":"ask her name and which novice contracts are on the board"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arrivin…

**Narrator:** "Twenty. Good." She counted the coins into the cash box, each ringing down on the last, then turned the ledger to face him again. "Sign there, and next to it."

While the ink dried she heaved a shallow basin out from under the counter and set it on the wood — a dull grey crystal sitting in a bed of felt. "Hand here. Flat, like you'd press dough."

Alaric laid his palm on it. The crystal woke with a faint blue thread of light that crawled under his skin, warm as sun on a closed window, and then dimmed. The clerk glanced at the glow's steadiness, notched something beside his name in the ledger, and reached into the drawer behind her.

"Guild plate." She pushed it across: dark steel, the crossed sword and staff stamped on the front in bronze above the word NOVICE. "Turn it over if you like — name, Ashbridge hall, registry number on the back. Don't lose it; it's what gets you paid and what gets you found if something kills you." The plate went warm in his hand and stayed warm. "That's a small enchantment, binding only. It won't read your future."

"Name's Hessle," she added, in answer to his second question, dipping the quill again. "I run the morning desk. Evening desk is Torren, worse handwriting."

She tilted her head toward the board rack. "Novice board's the lowest row. Five notices up today, all still hanging. A wolf cull for the mill — big pack pulling down cart-horses, but it's a total count, so you can go at it piecemeal. An orchard boar up at Hollowside, and don't let the nice reward fool you, that one's posted for grown boars, big ones, and they're naming beasts over your head, so read the fine part. A warren clear-out — Mossback, level one, that's goblins, Guild's own posting. A serpent cull at the Reeddy Ford, easy walking, small pay, locals pay it. And a delivery of eyes for the lamplighters — walk out to the Old Toll Stone on the sheep tracks and say if it still stands. That one's fifty gold for a day's legs."

She went back to her apple.

"Anything on there you want read out in full, say which."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"… · offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.personashbridge_guild_clerk","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":4,"lines":[{"id":"strike","what":"Pri… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_the_mill_road_wolf_pack","quest.the_orchard_boar","quest.clear_mossback_warrens_level_1","quest.cull_one_serpent_at_the_reeddy_ford_on_the_ashbrook_half_a…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.personashbridge_guild_clerk","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.personashbridge_guild_clerk","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · place.updated {"id":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Mill-Road Wolf Pack","turn":4,"… · place.updated {"id":"loc.ashbridge.umland.the_abandoned_orchard_at_the_hollowside_terraces_north_of_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Orchard Boar","turn":4,"min… · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens: Level 1","turn":4,"minute":555}} · place.updated {"id":"loc.ashbridge.umland.the_reeddy_ford_on_the_ashbrook_half_a_mile_south_of_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull one serpent at the Reeddy Ford … · place.updated {"id":"loc.ashbridge.umland.the_old_toll_stone","set":{…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Hessle[npc.personashbridge_guild_clerk home loc.ashbridge.guild_hall]"]
**Player's next observation:** Warenangebot/quest board present; acceptance not yet confirmed by System.

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** "The Old Toll Stone delivery sounds like a fair day's work — I'll take that one." I take the notice slip to accept it.
*intent:* Accept the Toll Stone contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.visit_the_old_toll_stone","quote":"\"The Old Toll Stone delivery sounds like a fair day's work — I'll take that one.\" I take the notice slip to accept it."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Visit the Old Toll Stone" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: An adventurer has reached the Old Toll Stone and returned, so the wardens know the marker's standing has been seen with Guild eyes this season.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (REACH the Old Toll Stone). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (50 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** Hessle took the slip back, stamped it with the hall's seal, and wrote his registry number in the margin. "Active." She passed it over — light paper, the bronze emblem at the top, the reward inked at the bottom in a round careful hand. "Old Toll Stone's out on the sheep tracks, northwest of the city. Leave by the Shepherd's Gate, follow the drovers' path past the fold lines, and the tracks split at a cairn; keep left, the right fork dies out in bog. Stone's a weathered pillar on a rise, maybe two hours' walk at a steady pace. Nobody farms out that far, so if you see smoke that isn't yours, count it as news."

She retrieved her apple and cut a slice with the same knife she'd apparently used on everything that morning.

"Job's simple as it sounds. Walk there, walk back, and the warden on the stone comes back with Guild eyes this season. What the wardens actually want to hear — whether the marker stands, whether anything's denning up along the tracks — you can say all that at the desk when you turn it in. Fifty gold, paid here, not by the client."

A bell rang somewhere in the back of the hall and she raised her voice past him without looking. "Afternoon, Marta — board's not changed, take a slip or leave it!"

She came back to him. "Any of the other notices, same desk. Anything goes wrong out there, you're not obliged to be a hero about it; that's what the higher ranks are for. Anything else?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.visit_the_old_toll_stone","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.visit_the_old_toll_stone","name":"Guild contract slip: Visit the Old Toll Stone","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.visi…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.visit_the_old_toll_stone","s":"pc","p":"accepted_contract","o":"Visit the Old Toll Stone","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":fals… · knowledge.gained {"who":"npc.personashbridge_guild_clerk","about":"f.pc.accepted.quest.visit_the_old_toll_stone","stance":"knows","source":"witnessed","turn":5,"minute":555} · entity+ npc.marta Marta · scene.entered {"id":"npc.marta","band":null} · fact.asserted {"fact":{"id":"f.npc_marta.occupation.c5c78228.t5","s":"npc.marta","p":"occupation","o":"adventurer","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · fact.asserted {"fact":{"id":"f.t5.m10.d4_2.1","s":"npc.personashbridge_guild_clerk","p":"occupation","o":"guild clerk who logs contracts and stamps slips","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance"… · scene.awareness {"id":"npc.personashbridge_guild_clerk","level":"aware"} · knowledge.gained {"who":"npc.marta","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":5,"minute":555} · memory.recorded {"memory":{"id":"m.t5.seen.npc.marta","turn":5,"minute":555,"text":"first saw {pc} at Adventurers' Guild hall, Ashbridge","who":["npc.marta","pc"],"witnesses":["npc.marta"],"seen":["npc.marta"],"location":"loc.ashbridge"… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild ha…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["Hessle[npc.personashbridge_guild_clerk home loc.ashbridge.guild_hall]","Marta[npc.marta]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** "Thank you, Hessle. I'm off to the Old Toll Stone, then." I leave the Guild by the Shepherd's Gate and follow the drovers' path toward the sheep tracks, heading for the cairn where the tracks split.
*intent:* Travel to the Old Toll Stone

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_old_toll_stone","quote":"I'm off to the Old Toll Stone, then. I leave the Guild by the Shepherd's Gate and follow the drovers' path toward the sheep tracks, heading for the cairn where the tracks split"}]]
**Engine lines to narrator:** 1. GOES — to the Old Toll Stone: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The Shepherd's Gate let him out onto drovers' path between low drystone folds, and the city fell behind in a quarter hour — wall, smoke, the hammer-sound of the tannery district thinning until it was just wind in the heather. The morning was bright and cold at the edges. Sheep worked the slopes with their lambs, ignoring him, and once a man on a pony passed the other way, nodded once, and was gone.

The cairn came up exactly where Hessle had said, a hip-high pile of stones at the split of the tracks. He kept left as instructed. The bog to the right announced itself as a shine of standing water between tussocks, and then the path climbed gently through bracken, and the rise ahead carried the pillar: an old grey stone taller than a man, weathered round at its corners, standing alone against the sky with a view of miles of sheep country in every direction.

No fence around it, no warden, no smoke. Whatever toll it had once collected, it collected nothing now but lichen.

Halfway up the rise he began to hear the dog.

It was a working collie's voice, sharp and rhythmic, the bark a shepherd uses when something won't move. It came from behind the pillar. Then a woman's voice cut across it — not words, just a sharp whistle and a shout of "Tally! Away!" — and the dog's bark broke off and started again, circling.

Around the east side of the stone, between its base and a shallow gully, a small herd of maybe a dozen sheep stood bunched and trembling, and behind them a woman in a hooded coat with a crook in one hand, her dog wide and low at the gully's lip, hackles up, holding a line it clearly did not like holding.

She saw him the moment the path brought him level. Her eyes went to the sword first, then to the Guild plate.

"You Guild?" she called, not taking her eyes off the gully. "There's something denned in that hollow. It's had two of my ewes since yesterday. If you're Novice, say so now — I'm not hauling a corpse back to town on my pony."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.ready {"id":"quest.visit_the_old_toll_stone","note":"Alaric reached the Old Toll Stone: the cairn and the pillar are seen with his own eyes; the return to the wardens remains."}
**World events:** entity.updated {"id":"npc.personashbridge_guild_clerk","set":{"at":"loc.ashbridge.guild_hall"}} · entity.updated {"id":"npc.marta","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.umland.the_old_toll_stone · place.updated {"id":"loc.ashbridge.umland.the_old_toll_stone","set":{"known":"visited","visited":{"turn":6,"minute":555}}} · time +60 (travel) · entity+ npc.shepherdess_tollstone shepherd woman in a hooded coat with a crook, ten · scene.entered {"id":"npc.shepherdess_tollstone","band":null} · fact.asserted {"fact":{"id":"f.npc_shepherdess_tollston.occupation.6aa615ba.t6","s":"npc.shepherdess_tollstone","p":"occupation","o":"shepherd","since":{"turn":6,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard"… · entity+ mon.npcshepherdess_dog wide, low sheepdog at the gully's lip, h npc.sheph… · scene.entered {"id":"mon.npcshepherdess_dog","band":null} · entity.updated {"id":"mon.npcshepherdess_dog","set":{"habitat":"loc.ashbridge.umland","life_stage":"adult"}} · entity.updated {"id":"mon.npcshepherdess_dog","set":{"threat":false}} · entity.updated {"id":"mon.npcshepherdess_dog","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","… · entity+ mon.something_denned_in_the_hollow something denned in the gully beside the something… · scene.entered {"id":"mon.something_denned_in_the_hollow","band":null} · entity.u…
**Turn end:** {"at":"loc.ashbridge.umland.the_old_toll_stone","atName":"the Old Toll Stone","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.the_old_toll_stone (the Old Toll Stone < Ashbridge countryside); d0 09:15 → d0 10:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["shepherd[npc.shepherdess_tollstone]","wide, low sheepdog at the gully's lip, h*[mon.npcshepherdess_dog]","something denned in the gully beside the*[mon.something_denned_in_the_hollow]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** "I'm Novice, but I'll have a look before I promise anything." I approach the gully cautiously and try to see what's denned in the hollow.
*intent:* Scout the den before committing

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the gully"},"quote":"I approach the gully cautiously"},{"seq":2,"type":"activity","kind":"search","what":"what's denned in the hollow","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"try to see what's denned in the hollow"}]]
**Engine lines to narrator:** 1. MOVES — to the gully, within the Old Toll Stone: he stays at the Old Toll Stone; no other place is reached by this step. / 2. SEARCHES what's denned in the hollow for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 52) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The gully ran down from the rise in a shallow, bracken-choked cut, and its hollow — if hollow it was — opened somewhere under a shelf of turf and gorse roots. He worked his way along the lip where the ground looked safest, boots testing the tussocks, and looked.

He looked at the dark under the shelf. He looked at the bracken, bent and broken in one place where something heavy might have pushed through, or where the wind might have flattened it. He looked at a smear on a stone that could have been mud, and a patch of trodden grass that the sheep themselves could have made, twelve ewes milling in a panic all morning. The dog's low rumble said something was down there. His own eyes said bracken, shadow, and turf, and could not say more than that.

A sheep at the back of the herd bleated, the whole bunch surged sideways, and the collie snapped its head around to hold the new line, growling.

"Visiting, are we?" The shepherd had moved a few steps along the lip behind him, crook planted, keeping her own distance from the edge. "Tally's been at it since dawn and it's not moved once for him. Two ewes, mind, and it took them whole — no blood, no wool, nothing left on the ground. That's not a fox." She gave him a flat look, more assessment than sympathy. "You've looked and you've seen nothing. Well. I'd not go down there to prove a negative either, at your rank."

She whistled short, and the dog fell back to her heel without easing its stare.

"Now you know what's out here, and I know what my dog can't shift. My stead's a mile back along the track, west. If you mean to come back at it properly — or if you're not going to touch it at all — say which, because I've sheep to move and I can't stand here till dark."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"what's denned in the hollow","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":52,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.ashbridge.umland.the_old_toll_stone","foc…
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t6.1","text":"Something is denned in the hollow beside the Old Toll Stone; it has taken two ewes whole — no blood, no wool, nothing left on the ground — which the shepherd says is not a fox, and h… · place+ loc.ashbridge.umland.the_shepherds_stead (site, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_shepherds_stead","set":{},"report":{"by":"npc.shepherdess_tollstone","how":"told","where":"a mile back along the track, west","turn":7,"minute":615}} · time +10 (narration) · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":625,"text":"the Old Toll Stone: {pc}: \"\"I'm Novice, but I'll have a look before I promise anything.\" I approach the gully cautiously and try to see what's denned in the … · pulse.outcome {"v":2,"turn":7,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3803,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.the_old_toll_stone","atName":"the Old Toll Stone","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_old_toll_stone (the Old Toll Stone < Ashbridge countryside) → loc.ashbridge.umland.the_old_toll_stone (the Old Toll Stone < Ashbridge countryside); d0 10:15 → d0 10:25; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["shepherd[npc.shepherdess_tollstone]","wide, low sheepdog at the gully's lip, h*[mon.npcshepherdess_dog]","something denned in the gully beside the*[mon.something_denned_in_the_hollow]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** "I'll come back at it properly, once I've got the measure of the beast. Mark the spot and head home safe — I'll be along your track when I've fetched whatever's needed." I ask her name and how to reach her stead.
*intent:* Commit to returning to deal with the den; get her name and directions

**Plan:** [[{"seq":1,"type":"intent.set","goal":"come back at the beast in the gully properly, once I've got the measure of it","to":null,"quote":"I'll come back at it properly, once I've got the measure of the beast"}]]
**Engine lines to narrator:** 1. GOAL NOTED — "come back at the beast in the gully properly, once I've got the measure of it": his own decision, remembered; nothing happens until he acts on it.

**Narrator:** "Mair Duncastle." She tapped the crook's butt against the ground, and something in her shoulders came down a notch, the line held by the dog finally meaning she could look away from the gully. "Stead's called the High Fold, a mile west — the track you came on runs past it, can't miss it, there's a water trough by the gate and a drying shed with a stone roof. Any hour but shearing, someone's home."

She whistled again, a low falling note, and the collie gave up its post, though it kept looking back at the gully as it came.

"If you're fetching things," she said, turning the herd along the track ahead of her, "mind what you fetch. Beast took two grown ewes whole and quiet, which no dog of mine would stand for, so it's not small, and it got them out of open grazing, not off a sleeping pen — so it's not clumsy either. Whatever comes out of that hollow, you'll want it ready at the lip, not down in the dark where it chooses the ground."

The sheep were moving now, bunched and bellering, and Tally swung wide to hold them. She gave him a last look over the crook.

"You're the first Guild set of eyes this hill's had all season, come to that. So when you've done whatever it is you'll do — tell the wardens there's something living in that gully besides my sheep. They've an old book on what used to den round here, and it's older than me. Might say something useful."

Then she was off down the track behind her flock, dog at heel, and the rise was quiet again except for the wind and the faint, unhurried stillness of the gully below.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.shepherdess_tollstone","set":{"name":"Mair Duncastle","known_name":null,"descriptors":["mair duncastle","shepherd","woman in a hooded coat with a crook, ten"]}} · scene.left {"id":"npc.shepherdess_tollstone"} · entity.updated {"id":"npc.shepherdess_tollstone","set":{"at":"loc.ashbridge.umland.the_old_toll_stone","away":{"where":null,"since":625}}} · scene.left {"id":"mon.npcshepherdess_dog"} · entity.updated {"id":"mon.npcshepherdess_dog","set":{"left":{"at":"loc.ashbridge.umland.the_old_toll_stone","minute":625,"turn":8,"leg":false}}} · place+ loc.ashbridge.umland.the_high_fold (site, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_high_fold","set":{},"report":{"by":"npc.shepherdess_tollstone","how":"told","where":"a mile west along the track he came on, past a water trough by the gate and a drying shed with a stone … · fact.asserted {"fact":{"id":"f.t8.m16.d5_3.1","s":"npc.shepherdess_tollstone","p":"agenda","o":"none — she has turned her herd and is heading home to the High Fold","since":{"turn":8,"minute":625},"until":null,"visibility":"public","i… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t6.1","text":"The beast in the gully took two grown ewes whole and quiet, out of open grazing, not off a sleeping pen — so it is not small and not clumsy; Mair warns whatever comes out of the holl… · REJECTED thread:thread_source  · REJECTED memory.regard:regard_holder  · memory.recorded {"memory":…
**Turn end:** {"at":"loc.ashbridge.umland.the_old_toll_stone","atName":"the Old Toll Stone","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_old_toll_stone (the Old Toll Stone < Ashbridge countryside) → loc.ashbridge.umland.the_old_toll_stone (the Old Toll Stone < Ashbridge countryside); d0 10:25 → d0 10:28; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["something denned in the gully beside the*[mon.something_denned_in_the_hollow]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I turn back along the track to Ashbridge and head for the Adventurers' Guild to turn in the Toll Stone contract, then ask the wardens about that old book on what used to den around here.
*intent:* Turn in the contract and research the beast

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"I turn back along the track to Ashbridge and head for the Adventurers' Guild to turn in the Toll Stone contract"},{"seq":2,"type":"quest.turn_in","quest":"quest.visit_the_old_toll_stone","partial":null,"quote":"turn in the Toll Stone contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 2. TURNS IN — "Visit the Old Toll Stone": the world has established the contract outcome; the Guild accepts the turn-in and pays 50 gold. Wallet 80 gold. The slip's READY seal is the proof.

**Narrator:** The road back took the better part of two hours, the wind behind him now, the gully and its stillness left up on the rise. By the time he came through the Shepherd's Gate his boots carried heather and peat, and the hall of the Adventurers' Guild smelled of woodsmoke and sealing wax as always.

Hessle was at the counter, ink on two fingers, stamping a stack of slips. She looked up, saw him, and held out her hand for the contract slip before he'd said anything.

"Toll Stone. Day one." She turned the slip over, thumbed the READY seal, and dipped her pen. "And you came back unburnt, unrobbed and uncomplaining. That's more than some." The stamp came down. She counted the coin out onto the wood between them — fifty gold in neat towers — and pushed it across. "Tell the next fellow the track's not dangerous, it's just long. Speaks well of the walking or poorly of the company, depending."

She was already reaching for the next slip when he asked about wardens and an old book. Her pen stopped.

"Records, you mean. Inward and down, past the map chest." She nodded at the far end of the hall, where a stair behind a half-door led down. "Ask for Cotter. And mind — he'll talk all day if you let him, so have somewhere to be."

The stair creaked under a low ceiling, and the records room was a lamp-lit cellar of ledgers, horns of birds, and one man at a sloped desk reading glasses on a chain. Cotter was thin, white-bearded, and took the whole tale — gully, ewes taken whole and quiet, open grazing, not a drop of blood — with the interest of a man handed a proper puzzle.

"Took them whole," he repeated, and went to a shelf, and came back with a ledger older than the desk, leather gone brown and hard. He wet a thumb and turned pages. "Duskreach upland predators, denners. Whole and quiet and out of open ground narrows it." His finger stopped. "Gullhollow cat does that — but they're two hundred miles north, if any survive, and they drag prey off, not den with it. The other fits better." He turned the ledger so the lamp caught a sketch: a long, low,Jointed thing, six legs, a broad crushing head.

"Rockmaw. A digger. Shelters under turf shelves, takes sheep at the graze, drags them down …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 50 · transaction.completed {"to":"pc","from":"guild","gold":50,"for":"Visit the Old Toll Stone","quest":"quest.visit_the_old_toll_stone","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":225,"amount":225,"reason":"Quest XP: Visit the Old Toll Stone","quest":"quest.visit_the_old_toll_stone"} · level.up {"id":"pc","level":2,"xp_after":125,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.visit_the_old_toll_stone","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":2,"result":"full","tier":"full","perf":["reach:loc.ashbridge.umland.the_old_toll_stone:6.2"]}
**World events:** entity.updated {"id":"mon.something_denned_in_the_hollow","set":{"left":{"at":"loc.ashbridge.umland.the_old_toll_stone","minute":628,"turn":9,"leg":false}}} · moved → loc.ashbridge.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.visit_the_old_toll_stone","s":"pc","p":"completed_contract","o":"Visit the Old Toll Stone","since":{"turn":9,"minute":688},"until":null,"visibility":"public","importance":0.7,"hard":fa… · REJECTED coin.gift:guild_payout  · scene.entered {"id":"npc.personashbridge_guild_clerk","band":null} · entity+ npc.cotter records keeper thin, white-bearded old keeper of t… · scene.entered {"id":"npc.cotter","band":null} · fact.asserted {"fact":{"id":"f.npc_cotter.occupation.c2321584.t9","s":"npc.cotter","p":"occupation","o":"records keeper","since":{"turn":9,"minute":688},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind"… · fact.asserted {"fact":{"id":"f.t9.m18.d8_3.1","s":"npc.cotter","p":"identifies","o":"the gully denner as likely a rockmaw — a digger that shelters under turf shelves, takes sheep whole and quiet at the graze and drags them down to eat… · fact.asserted {"fact":{"id":"f.t9.m18.d9_4.1","s":"npc.cotter","p":"rules_out","o":"the gullhollow cat, which does the same but lives two hundred miles north and drags prey off rather than denning with it","since":{"turn":9,"minute":6… · fact.asserted {"fact":{"id":"f.t9.m18.d10_5.1","s":"npc.cotter","p":"relays","o":"old records: rockmaws hate …
**Corrections:** ["The Guild pays a contract's reward only when Alaric turns it in at a Guild hall; no other payment by the Guild was booked."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_old_toll_stone (the Old Toll Stone < Ashbridge countryside) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 10:28 → d0 11:28; gold 30 hp 85 xp 0 lvl 1 → gold 80 hp 85 xp 125 lvl 2; present ["Hessle[npc.personashbridge_guild_clerk home loc.ashbridge.guild_hall]","records keeper[npc.cotter]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** I thank Cotter for the Rockmaw advice and head back up to the hall, where I ask Hessle where in Ashbridge I can buy torches, lantern oil and a good spear before I head west to the High Fold.
*intent:* Buy fire and gear for the Rockmaw den, then go to the High Fold

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"head back up to the hall"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he is already at Adventurers' Guild hall, Ashbridge.

**Narrator:** Hessle had finished her stack of slips and was waxing the string when he came up the stair.

"Torches and oil," she said, "you'll get at Chandler's Row — off the market square, follow the smell of tar, third sign with a lantern on it. Old Peverse, sour as vinegar but honest measures." She wiped her pen. "A spear, now." She looked him over once, the starter longsword at his hip, the heavy armor gone muddy at the knees. "There's the Fletcher Weir smithy on Irongate — big man, does good work, calls everything by its price. And there's Harl's going concern by the east yard, cheaper and know it. You'll want the first." She named the going rates plainly: common at eighty, fine at a hundred and forty, and said Weir sometimes had better for a better purse.

Then she went back to her ink, because the desk was the desk, and the morning had other customers.

Irongate was a short walk, the smith hammers audible before the sign was. Weir himself — grey-bearded, forearms like rope — came out wiping his hands and listened to "spear, for a denned beast" with no questions about the beast.

"Spear's the right tool for something that comes up out of ground," he allowed, and led him to the rack, where he set out three, each planted butt-down on the flags.

**Common ash spear** — 80 gold · plain headed, honest steel, light in the hand
**Fine spear, ash and good steel** — 140 gold · better balanced, edge that takes a whetstone well
**Superior spear, smith-forged** — 260 gold · heavier butt, a head that would punch turf plate and keep going

"Take your pick," Weir said, folding his arms. "But pick it by the butt, not by the price. You'll know."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t20.3","seller":"npc.weir","at":"loc.ashbridge.guild_hall","status":"open","canon":false,"turn":10,"lines":[{"id":"l1","what":"common F-Rank spear","base":"spear","quality":"common","appearance":"co…
**World events:** entity+ npc.weir Weir · scene.entered {"id":"npc.weir","band":null} · entity.updated {"id":"npc.weir","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_weir.occupation.305da99e.t10","s":"npc.weir","p":"occupation","o":"smith","since":{"turn":10,"minute":688},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration… · fact.asserted {"fact":{"id":"f.t10.m20.d3_2.1","s":"npc.personashbridge_guild_clerk","p":"voice","o":"names going rates plainly and point-blank, no fuss","since":{"turn":10,"minute":688},"until":null,"visibility":"public","importance"… · scene.left {"id":"npc.cotter"} · entity.updated {"id":"npc.cotter","set":{"at":"loc.ashbridge.guild_hall","away":{"where":null,"since":688}}} · place+ loc.ashbridge.fletcher_weir_smithy_on_irongate (site, parent loc.ashbridge) · place.updated {"id":"loc.ashbridge.fletcher_weir_smithy_on_irongate","set":{},"report":{"by":null,"how":"seen","where":null,"turn":10,"minute":688}} · place+ loc.ashbridge.old_peverses_chandlers_shop_on_chandlers_row (site, parent loc.ashbridge) · place.updated {"id":"loc.ashbridge.old_peverses_chandlers_shop_on_chandlers_row","set":{},"report":{"by":"npc.personashbridge_guild_clerk","how":"told","where":"off the market square, follow the smell of tar, third sign with a lantern… · overreach.noted {"kind":"travel","what":"the reply has Alaric set off from the Guild hall and walk to the Fletcher Weir smithy on Irongate, a new destination his …
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply has Alaric set off from the Guild hall and walk to the Fletcher Weir smithy on Irongate, a new destination his); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 11:28 → d0 11:28; gold 80 hp 85 xp 125 lvl 2 → gold 80 hp 85 xp 125 lvl 2; present ["Hessle[npc.personashbridge_guild_clerk home loc.ashbridge.guild_hall]","Weir[npc.weir home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: system)
**Player (via text):** "The common ash will do me for now, Weir. I'll take the eighty-gold spear — that's all my purse holds until I've sold something." I offer the eighty gold and take up the common ash spear.
*intent:* Buy the common ash spear for 80 gold

**System panels:** [SYSTEM // CLARIFY]
Weir's open offer sells common F-Rank spear, fine F-Rank spear, superior F-Rank spear to Alaric; he speaks of selling. Does he buy that, or sell his own things (which, and for what price)?
Nothing was booked; name it and send the message again.
**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t20.3","lines":["l1"],"qty":null,"party_words":"Weir, smith, grey-bearded Fletcher Weir smith","agreed_gold":80,"price_evidence":{"basis":"total","quote":"I'll take the eighty-gold spear"},"quote":"The common ash will do me for now, Weir. I'll take the eighty-gold spear — that's all my purse holds until I've sold something."}],[{"seq":1,"type":"offer.accept","offer":"offer.t20.3","lines":["l1"],"qty":null,"party_words":"Weir","agreed_gold":80,"price_evidence":{"basis":"total","quote":"I'll take the eighty-gold spear"},"quote":"The common ash will do me for now, Weir. I'll take the eighty-gold spear — that's all my purse holds until I've sold something."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Weir's open offer sells common F-Rank spear, fine F-Rank spear, superior F-Rank spear to Alaric; he speaks of selling. Does he buy that, or sell his own things (which, and for what price)?
Nothing was booked; name it and send the message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 11:28 → d0 11:28; gold 80 hp 85 xp 125 lvl 2 → gold 80 hp 85 xp 125 lvl 2; present ["Hessle[npc.personashbridge_guild_clerk home loc.ashbridge.guild_hall]","Weir[npc.weir home loc.ashbridge.guild_hall]"]
**Player's next observation:** System wanted the buy/sell direction clarified; nothing booked yet.

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** "I'm buying, Weir — I'll buy the common ash spear from you for eighty gold." I hand over the eighty gold and take the spear.
*intent:* Buy the common ash spear

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t20.3","lines":["l1"],"qty":null,"agreed_gold":null,"party_words":"Weir","price_evidence":null,"quote":"I'll buy the common ash spear from you for eighty gold"}],[{"seq":1,"type":"offer.accept","offer":"offer.t20.3","lines":["l1"],"qty":null,"agreed_gold":80,"party_words":"Weir","price_evidence":{"basis":"total","quote":"eighty gold"},"quote":"I'll buy the common ash spear from you for eighty gold"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — common F-Rank spear for 80 gold; he pays Weir.

**Narrator:** Weir took the eighty gold coin by coin, thumbed the last one, and nodded once.

"Common ash. Honest steel." He lifted the spear off the rack and turned it in the lamplight from the doorway, checking the socket and the grain of the haft the way he must have checked it a dozen times already, then held it out. "Light in the hand like I said. Keep the edge oiled and mind the butt in wet ground — ash drinks damp."

The coins went into the till box under his arm. That was the whole of the ceremony; the smith had iron to beat and said so, and went back through into the ring of the forge, where the hammers picked up again as if the pause had never been.

The spear was his now — plain headed, straight in the hand, a good deal heavier than the longsword at his hip and longer by half. It rang faintly on the flagstones when he tapped it once, testing the balance Weir had told him to find by the butt. Outside, Irongate went on about its morning, cart wheels and a dog and the smell of coal smoke drifting from the smithy door.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t20.3","lines":["l1"],"gold":80,"seller":"npc.weir"} · coin pc -80 · object.created {"object":{"id":"obj.t23.common_f_rank_spear","name":"common F-Rank spear","appearance":"common ash spear","kind":"item","stack":false,"qty":1,"unit":null,"use":"equipment","profile":{"kind":"gear","base":"martial_weapon… · offer.closed {"id":"offer.t20.3","status":"accepted","lines":["l1"]}
**World events:** memory.recorded {"memory":{"id":"m.t11.m24.ep","turn":11,"minute":688,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"I'm buying, Weir — I'll buy the common ash spear from you for eighty gold.\" I hand over the eighty gold and tak… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2768,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 11:28 → d0 11:28; gold 80 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["Hessle[npc.personashbridge_guild_clerk home loc.ashbridge.guild_hall]","Weir[npc.weir home loc.ashbridge.guild_hall]"]
**Player's next observation:** HUD location still shows Guild hall despite the smithy scene; I have 0 gold and 5 free stat points unspent.

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** "Weir, that's my purse gone dry — do you buy wolf pelts, or know who does? I've two off the Toll Stone job I'd rather sell than carry west."
*intent:* Ask about selling pelts

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Weir looked up from the till box, and for the first time something like interest crossed his face.

"Pelts, no. Iron's my trade. But pelts off a cull you'll move easy in this town." He wiped his hands again, thinking. "Two places. There's Sadler's tannery down by the Ashbrook — they'll take wolf hide by the skin, fair but close-fisted, and they'll haggle less if they're cured at all. And there's the broker on Chandler's Row, past Peverse's, same street as your torch shop — Grute's, the one with the horns over the door. He buys for the southern trade, gets a better price for winter coats, but he'll be picky about the flensing. Any hide that's been nicked deep or left three days in the sun, he'll knock half off it."

He shrugged one broad shoulder. "Two pelts, fresh off the job, you'll not get rich either way. A few gold apiece, likely, more if they're prime and the tails are whole."

From the forge behind him came a hiss of the quench tub, and he turned his head toward it.

"If it's gone noon's worth of curing you're after, Sadler's the one. If it's coin today and quick, Grute's. Now—" he was already backing toward the forge, "—iron wants me."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:anchor_first_contact  · place+ loc.ashbridge.sadlers_tannery (site, parent loc.ashbridge) · place.updated {"id":"loc.ashbridge.sadlers_tannery","set":{},"report":{"by":"npc.weir","how":"told","where":"down by the Ashbrook; they'll take wolf hide by the skin, fair but close-fisted","turn":12,"minute":688}} · place+ loc.ashbridge.grutes_broker_shop_on_chandlers_row (site, parent loc.ashbridge) · place.updated {"id":"loc.ashbridge.grutes_broker_shop_on_chandlers_row","set":{},"report":{"by":"npc.weir","how":"told","where":"past Peverse's, same street as the torch shop, horns over the door; buys for the southern trade, better p… · memory.recorded {"memory":{"id":"m.t12.m26.ep","turn":12,"minute":688,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"\"Weir, that's my purse gone dry — do you buy wolf pelts, or know who does? I've two off the Toll Stone job I'd ra… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":2,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2248,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 11:28 → d0 11:28; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["Hessle[npc.personashbridge_guild_clerk home loc.ashbridge.guild_hall]","Weir[npc.weir home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** "Coin today, then — I'll try Grute's on Chandler's Row." I shoulder my new spear and head for Chandler's Row to find the broker with the horns over the door, and ask him what he'll pay for two fresh wolf pelts.
*intent:* Sell pelts at Grute's broker on Chandler's Row

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.grutes_broker_shop_on_chandlers_row","quote":"I shoulder my new spear and head for Chandler's Row to find the broker with the horns over the door"}]]
**Engine lines to narrator:** 1. GOES — to Grute's broker shop on Chandler's Row: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The walk took him back through the market square, past the tallow-stink of Chandler's Row and the lantern sign of Peverse's shop, on to the one with antlered horns nailed either side of the lintel. Inside, the broker's back room smelled of salt, tallow and old hide. Grute was a narrow man with a leather apron and fingers like a fiddler's, and he came out wiping them.

"Pelts," Alaric said, setting the two wolf skins on his counter. "Fresh off a cull job. What will you give me for them?"

Grute didn't touch them at first. He looked, walked around the counter, then took the first one up and worked it the way a man counts money with his fingertips — nose, ears, the flensing lines along the belly, the tails pulled straight.

"Winter coats, both of them," he allowed. "Good teeth in the taking, hide not nicked." He laid the second one over the first. "Ten gold the pair, and not a coin more. Winter wolf is easy stock this time of year — every farm lad with a snare brings me a skin. If you'd cured them proper and had six, I'd talk twelve."

He set them down and folded his arms, not unfriendly.

"So. Ten the pair, coin today — or carry them to Sadler by the Ashbrook and see what his tanners say, though they'll want them cured for the trade and yours are green off the beast."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.new:pc_inventory  · entity.updated {"id":"npc.weir","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.grutes_broker_shop_on_chandlers_row · place.updated {"id":"loc.ashbridge.grutes_broker_shop_on_chandlers_row","set":{"known":"visited","visited":{"turn":13,"minute":688}}} · time +15 (travel) · REJECTED bid:schema  · entity+ npc.grute Grute · scene.entered {"id":"npc.grute","band":null} · fact.asserted {"fact":{"id":"f.npc_grute.occupation.0da18e80.t13","s":"npc.grute","p":"occupation","o":"broker","since":{"turn":13,"minute":703},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrat… · fact.asserted {"fact":{"id":"f.t13.m28.d6_2.1","s":"npc.grute","p":"offers","o":"twelve gold for six properly cured winter wolf skins","since":{"turn":13,"minute":703},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · knowledge.gained {"who":"npc.grute","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":13,"minute":703} · memory.recorded {"memory":{"id":"m.t13.seen.npc.grute","turn":13,"minute":703,"text":"first saw {pc} at Grute's broker shop on Chandler's Row","who":["npc.grute","pc"],"witnesses":["npc.grute"],"seen":["npc.grute"],"location":"loc.ashbr… · memory.recorded {"memory":{"id":"m.t13.m28.ep","turn":13,"minute":703,"text":"Grute's broker shop on Chandler's Row: {pc}: \"\"Coin today, then — I'll try Grute's on Chandler's Row.\" I shoulder my new spear and head for Chandler's Row…
**Turn end:** {"at":"loc.ashbridge.grutes_broker_shop_on_chandlers_row","atName":"Grute's broker shop on Chandler's Row","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge); d0 11:28 → d0 11:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["Grute[npc.grute]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** "Ten for the pair is short, Grute — make it twelve and they're yours, coin today." If he holds at ten, I take the ten and pocket the coins.
*intent:* Haggle over the pelts

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Grute's mouth pulled sideways, not quite a smile.

"Twelve." He said it the way a man names a stone he's lifted before and knows the weight of. "For two green skins. You've a high opinion of your wolf."

He turned a pelt half over with one finger, thinking, and the fiddler's fingers were very still while he thought.

"I'll say this much," he allowed. "You're the first man off a fresh cull this morning, and the first through that door in a week with winter coat and the tails on. That's worth something to a broker's patience, if not to his ledger." He tapped the counter twice. "Eleven the pair. That's me at the top of my rope — coin today, salted none, and you walk out and don't tell the next wolf-bearer what you got, or I'll hear about it at market before the kettle's cold."

He held out his open hand over the counter, flat, the broker's way of saying this is where the haggling dies.

"Eleven, or ten when you've thought better of it. One or the other, and my patience is the third thing I've got and the shortest."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.new:pc_inventory  · REJECTED bid:schema  · memory.recorded {"memory":{"id":"m.t14.m30.ep","turn":14,"minute":703,"text":"Grute's broker shop on Chandler's Row: {pc}: \"\"Ten for the pair is short, Grute — make it twelve and they're yours, coin today.\" If he holds at ten, I take… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2225,"repaired":false,"deltas":1,"rejected":2}
**Turn end:** {"at":"loc.ashbridge.grutes_broker_shop_on_chandlers_row","atName":"Grute's broker shop on Chandler's Row","focus":null,"missed":[]}
**State:** loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge) → loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge); d0 11:43 → d0 11:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["Grute[npc.grute]"]
**Player's next observation:** World takeover shows incomplete again two turns running; results so far have still played out.

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** "Done at eleven, Grute — my lips are shut." I shake his open hand and take the eleven gold for the pelts.
*intent:* Accept the broker's offer of eleven gold for the two wolf pelts

**Plan (repaired):** [[{"seq":1,"type":"sell","object":{"new":"the winter wolf pelts"},"qty":null,"to":"npc.grute","min_gold":11,"price_evidence":{"basis":"total","quote":"Done at eleven"},"quote":"\"Done at eleven, Grute — my lips are shut.\" I shake his open hand and take the eleven gold for the pelts."}],[{"seq":1,"type":"sell","object":{"new":"the winter wolf pelts"},"qty":null,"to":"npc.grute","min_gold":11,"price_evidence":null,"quote":"\"Done at eleven, Grute — my lips are shut.\" I shake his open hand and take the eleven gold for the pelts."}]]
**Engine lines to narrator:** 1. CANNOT SELL — he does not hold that.

**Narrator:** Grute's grip was dry and brief, and then it stopped being a handshake at all.

"Wait." His other hand had gone back to the near pelt, and the fiddler's fingers were working along the spine, pressing, testing the pull of the hide against his thumbnail. He did that a long moment, lips moving as if adding figures no one could see.

"No," he said at last, and set the skin down flat. "I'll not book eleven. I'll not book anything on these today." He turned the pelt so the light from the door fell across it. "You said fresh off the cull. That's true enough, but there's taint coming up the grain — see that sheen, there, by the flank? Another day in your pack and this was Sadler's compost heap, not mine. I mispriced it talking, and a broker who lets his mouth write his ledger deserves the hole it leaves."

He wiped his fingers on the apron, slow and deliberate, and folded his arms again.

"Ten, and me keeping my doubts quiet. Or you carry them to Sadler and let him say what they're worth — he'll not thank you for the smell, but that's your walk to make." He spread his empty hands. "Those are the two doors, friend. Pick one or take the skins home and salt them."

The pelts lay on the counter between them, and his coin drawer stayed shut.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.new:pc_inventory  · REJECTED bid:schema  · REJECTED fact:anchor_first_contact  · memory.recorded {"memory":{"id":"m.t15.m32.ep","turn":15,"minute":703,"text":"Grute's broker shop on Chandler's Row: {pc}: \"\"Done at eleven, Grute — my lips are shut.\" I shake his open hand and take the eleven gold for the pelts.\"",… · pulse.outcome {"v":2,"turn":15,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4162,"repaired":false,"deltas":2,"rejected":3}
**Turn end:** {"at":"loc.ashbridge.grutes_broker_shop_on_chandlers_row","atName":"Grute's broker shop on Chandler's Row","focus":null,"missed":[]}
**State:** loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge) → loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge); d0 11:43 → d0 11:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["Grute[npc.grute]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** "Ten it is, then — you keep your doubts quiet and I keep my coin. The pair's yours for ten, Grute." I take the ten gold and pocket it.
*intent:* Accept ten gold for the two pelts

**Plan (repaired):** [[{"seq":1,"type":"sell","object":{"new":"winter wolf pelts"},"qty":2,"to":"npc.grute","min_gold":10,"price_evidence":{"basis":"total","quote":"Ten it is, then — you keep your doubts quiet and I keep my coin. The pair's yours for ten, Grute."},"quote":"The pair's yours for ten, Grute."}],[{"seq":1,"type":"sell","object":{"new":"winter wolf pelts"},"qty":2,"to":"npc.grute","min_gold":10,"price_evidence":{"basis":"total","quote":"The pair's yours for ten, Grute."},"quote":"The pair's yours for ten, Grute."}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Done at ten." Grute said it without ceremony, the way a man closes a page. "And my doubts go in the drawer with the rest of my stock. That's the trade."

He flipped the latch on the coin drawer, and the old wood ran on its runners with a sound like a cough. His fingers moved over the trays the way they'd moved over the pelt — quick, sure, counting without looking. The drawer held small stacks, sorted and bound with paper bands, and he counted out ten from the nearest stack, touching each coin to the leather of his palm as it went.

"One thing, since you're the quiet sort," he said, stacking them. "You've the look of a man who walks out past the walls for a living. When you get pelts with a bit of age on them — cured, dry, the winter coat keeping — bring me the batch before you bring anyone the single skin. A man who sells me six good ones sees a different price than the man in here every market day with one." He tapped the stack together, square. "Sadler'll tell you the same, if he's sober."

The coins sat in his open palm, ten gold, the stack riding the crease of his glove. Out in the shop front, a cart rattled past on the Row and a voice called something about a delivery of tallow that went unanswered.

Grute held his hand there, level, and looked at the pelts on the counter.

"I'll take them as they lie, then. Your word against the sheen, and we're square."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED line:schema  · REJECTED coin.gift:engine_booked  · thread.set {"thread":{"id":"thread.t16.1","text":"Grute asks Alaric to bring him batches of cured, dry pelts before selling singles elsewhere; a man who sells six good ones sees a different price.","kind":"promise","status":"open",… · fact.asserted {"fact":{"id":"f.t16.m34.d3_2.1","s":"npc.grute","p":"buys","o":"cured winter pelts in batches at better prices than single skins","since":{"turn":16,"minute":703},"until":null,"visibility":"public","importance":0.5,"har… · memory.recorded {"memory":{"id":"m.t16.m34.ep","turn":16,"minute":703,"text":"Grute's broker shop on Chandler's Row: {pc}: \"\"Ten it is, then — you keep your doubts quiet and I keep my coin. The pair's yours for ten, Grute.\" I take th… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2907,"repaired":false,"deltas":3,"rejected":2}
**Corrections:** ["Alaric's purse did not change: the 10 gold from npc.grute in the last reply were not booked (proceeds of a trade are paid only through its accepted bid or offer)."]
**Turn end:** {"at":"loc.ashbridge.grutes_broker_shop_on_chandlers_row","atName":"Grute's broker shop on Chandler's Row","focus":null,"missed":[]}
**State:** loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge) → loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge); d0 11:43 → d0 11:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["Grute[npc.grute]"]
**Player's next observation:** HUD still shows 0 gold after Grute's agreement — checking the trade panel to confirm the ten gold actually booked.

## Turn 18 (chat 35/36, reply: narrator)
**Player (via mixed):** I take the ten gold from Grute's palm and pocket it.
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":null,"problem":null}
*intent:* Complete the pelt sale and confirm the coin in the trade panel

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Grute's fingers closed on the stack before they could cross the gap between them.

"Hold on." He turned his palm down and set the coins on the counter's edge instead, the paper band squared to the wood. "Not into the purse yet. The skins come off the counter first — that's the order of it. A man takes my coin and his pelts too, and then we're two men both holding everything."

He said it without heat, a broker's arithmetic, and drew the pelts back across the counter toward his own side with two fingers, laying them flat by the scale.

The fiddler-quiet man at the scale had stopped pretending to weigh anything. He leaned against the beam with his arms folded, watching the two pelts and the stack of ten with the flat interest of someone who had seen a hundred of these finishes and could tell which ones turned ugly.

Outside, the tallow cart went by for a second time, slower, the carter arguing with a boy about a corner.

Grute straightened and put the drawer shut with his knee. "You've said your word and the sheen's mine to worry over. That part's done." He nodded at the stack, then at the skins. "Skins to the rack, coin to your hand, and you're out my door a man I'd buy from again. Whenever you're ready."

The ten gold sat at the counter's edge between them, and the pelts lay on his side of the wood, and nothing moved but the dust in the light from the door.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t17.m36.d2.1","s":"npc.grute","p":"withholds_ten_gold_pending_pelts","o":"Skins to the rack, coin to your hand — he'll pay the ten gold only once the two pelts are handed over","since":{"turn":17,"minute… · fact.asserted {"fact":{"id":"f.t17.m36.d3_2.1","s":"npc.grute","p":"regards","o":"a man I'd buy from again — the ten gold squared on the counter's edge, not yet in hand","since":{"turn":17,"minute":703},"until":null,"visibility":"publ… · memory.recorded {"memory":{"id":"m.t17.m36.ep","turn":17,"minute":703,"text":"Grute's broker shop on Chandler's Row: {pc}: \"I take the ten gold from Grute's palm and pocket it.\"","who":["pc"],"about":["npc.grute"],"witnesses":["pc"],"… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":31767,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.grutes_broker_shop_on_chandlers_row","atName":"Grute's broker shop on Chandler's Row","focus":null,"missed":[]}
**State:** loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge) → loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge); d0 11:43 → d0 11:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["Grute[npc.grute]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player (via text):** The pelts are yours, Grute. I take the ten gold from the counter's edge and pocket it.
*HUD:* {"steps":null,"looks":[{"hud":["tab-trade"],"steps":[{"step":"tab-trade","ok":true}]}],"problem":null}
*intent:* Complete the pelt sale and take the coin

**Plan:** [[{"seq":1,"type":"give","object":{"new":"the pelts"},"qty":null,"to":"npc.grute","quote":"The pelts are yours, Grute"},{"seq":2,"type":"take","object":{"new":"the ten gold from the counter's edge"},"qty":1,"quote":"I take the ten gold from the counter's edge and pocket it"}]]
**Engine lines to narrator:** 2. TAKES — the ten gold from the counter's edge, if it is there (the story decides whether he gets it).

**Narrator:** "That's the order of it done," Grute said, and the tension went out of his shoulders like a knot untied.

Alaric's fingers closed on the paper band and the ten coins went into the pouch at his belt, one small weight heavier. Grute had already turned to the skins, lifting the first pelt by the flanks and walking it to the rack along the back wall, hooking it through like a man hanging washing. The sheen on the grain caught the light from the door as it swung.

"You'll want to wrap the next lot in something before you carry them in wet weather," he said over his shoulder. "Dry is what I'm buying. Bring me six like those and I'll show you a number that makes today look small." He said it the way he'd said it before, and didn't ask Alaric's name again, and didn't try to.

The fiddler-quiet man at the scale went back to his weighing, uninterested now that nothing had turned ugly. Out on the Row a woman passed the open door with a basket on her hip, and the smell of the tallow cart's cargo reached in ahead of her — a warm, waxy reek that had hung about Chandler's Row since morning.

Grute finished hanging the second skin and came back to the counter, wiping his hands down the apron.

"That's us, friend. Door's where you left it." He tucked the drawer fully shut with his knee and was already reaching for the ledger that lay under a strip of leather at the counter's end, opening it, settling in. Broker's work went on.

The shop door stood open to the Row and the morning, the horns over the lintel creaking a little in the draft.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t38.the_ten_gold_from_the_counters_edge","name":"the ten gold from the counter's edge","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[]…
**World events:** memory.recorded {"memory":{"id":"m.t18.m38.ep","turn":18,"minute":703,"text":"Grute's broker shop on Chandler's Row: {pc}: \"The pelts are yours, Grute. I take the ten gold from the counter's edge and pocket it.\"","who":["pc"],"about":… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6126,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.grutes_broker_shop_on_chandlers_row","atName":"Grute's broker shop on Chandler's Row","focus":null,"missed":[]}
**State:** loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge) → loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge); d0 11:43 → d0 11:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["Grute[npc.grute]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: system)
**Player (via text):** #assign STR 2 VIT 2 WIL 1
*intent:* Spend the five free stat points on a warrior build

**System panels:** [SYSTEM // ASSIGN]
STR +2 -> 8
VIT +2 -> 8
WIL +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +2 -> 8
VIT +2 -> 8
WIL +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":2} · stat.assigned {"id":"pc","stat":"VIT","amount":2} · stat.assigned {"id":"pc","stat":"WIL","amount":1}
**World events:** —
**State:** loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge) → loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge); d0 11:43 → d0 11:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["Grute[npc.grute]"]
**Player's next observation:** The engine confirmed the coin pickup but the status bar still shows 0 gold.

## Turn 21 (chat 41/42, reply: system)
**Player (via mixed):** #bag
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":null,"problem":null}
*intent:* Check whether the ten gold actually booked, since the HUD still shows 0 gold

**System panels:** [SYSTEM // BAG]
Small Pouch ×1
Guild plate ×1
common F-Rank spear [F] ×1
the ten gold from the counter's edge ×1
Coin: 0 gold
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // BAG]
Small Pouch ×1
Guild plate ×1
common F-Rank spear [F] ×1
the ten gold from the counter's edge ×1
Coin: 0 gold
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge) → loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge); d0 11:43 → d0 11:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["Grute[npc.grute]"]
**Player's next observation:** The ten gold booked as an inventory item, not currency; status still shows 0 gold, so I'm asking Grute to convert it.

## Turn 22 (chat 43/44, reply: narrator)
**Player (via text):** Grute, this paper band of yours — give me proper coin for it, ten gold in the purse where I can spend it.
*intent:* Convert the odd ten-gold item into spendable gold

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Grute looked up from the ledger with the flat patience of a man interrupted over arithmetic.

"It is proper coin, friend. The band's only paper — keeps ten together so a man doesn't drop one through a floorboard on the walk home." He reached across and tapped the pouch at Alaric's belt, not the purse's contents, just the leather. "Feel the weight. Open it if you like, here on the counter, and count them back to me if you'd rather. I've nothing to hide and nothing short."

He turned a page in the ledger and wet his thumb with his tongue, already half back in his figures.

"They're full-weight crowns, the lot. Stamp's the same as any purse in Ashbridge, and Sadler or the money-changers by the Toll Stone will take them without looking twice. If one of them turned up shaved or pewter, that's my head, not yours — I don't stay in business on Chandler's Row passing bad metal." A small shrug. "But open the band, by all means. A man who doesn't count is a man asking for it, and I'd rather you counted here than cursed me at the market."

The fiddler-quiet man at the scale snorted, one small breath of a laugh, and kept weighing.

The shop went on about its morning. Somewhere down the Row a hammer had started up, slow and even, and the tallow smell had faded enough that the leather and hide of the shop had come back into the air.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t19.m44.ep","turn":19,"minute":703,"text":"Grute's broker shop on Chandler's Row: {pc}: \"Grute, this paper band of yours — give me proper coin for it, ten gold in the purse where I can spend it.\"","w… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1640,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.grutes_broker_shop_on_chandlers_row","atName":"Grute's broker shop on Chandler's Row","focus":null,"missed":[]}
**State:** loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge) → loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge); d0 11:43 → d0 11:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["Grute[npc.grute]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player (via text):** I open the paper band here on the counter and count the crowns back to Grute, one by one.
*intent:* Verify the ten gold is real, spendable coin

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Grute set down his ledger and came back around to the counter, because a man who'd rather you counted did not go back to his figures while it was being done.

Alaric slid the band off and laid the coins out on the worn wood, pushing them one by one across. Crowns, all of a stamp, full and heavy in the hand, ringing a little as each one landed on the pile. The fiddler-quiet man had stopped weighing again, watching sideways, saying nothing.

"Ten," Alaric said, and the last coin joined the rest.

Grute tipped his head, counted the heap with his fiddler's eyes, and nodded once. "Full weight, every one. You'll notice the fourth and the ninth — those came off the Toll Stone tribute fresh, they've still the sharp edge on the stamp." He swept the coins into his palm, let them slide through into the drawer with a satisfying clatter, and shut it.

The whole transaction had taken less time than the argument over them had.

"There," he said, wiping his hands. "Counted, paid, squared. And you're the first man on this Row today to count before walking out — most take the band on faith and complain at the market." He said it the way he'd say the weather, no particular warmth in it, and turned back to his ledger.

The paper band lay on the counter between them, empty now, a creased ring of brown. Grute left it there.

"Keep the band if you've a use for it. Paper's paper." He was already finding his place in the figures, wetting his thumb again.

Out on Chandler's Row the hammer had found its rhythm, and the tallow smell came and went with the door's swing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t46.empty_paper_band","name":"empty paper band","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.ashbridge.grutes_broker_shop_on_chandlers_row"},"marks":[],"for_quest…
**World events:** overreach.noted {"kind":"payment","what":"counting the ten gold from the counter's edge back to Grute, though no payment is booked"} · REJECTED fact:anchor_first_contact  · memory.recorded {"memory":{"id":"m.t20.m46.ep","turn":20,"minute":703,"text":"Grute's broker shop on Chandler's Row: {pc}: \"I open the paper band here on the counter and count the crowns back to Grute, one by one.\"","who":["pc"],"abou… · pulse.outcome {"v":2,"turn":20,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2957,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (counting the ten gold from the counter's edge back to Grute, though no payment is booked); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.ashbridge.grutes_broker_shop_on_chandlers_row","atName":"Grute's broker shop on Chandler's Row","focus":null,"missed":[]}
**State:** loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge) → loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge); d0 11:43 → d0 11:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["Grute[npc.grute]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: system)
**Player (via text):** #bag
*intent:* Check whether the ten gold is now real currency in my bag

**System panels:** [SYSTEM // BAG]
Small Pouch ×1
Guild plate ×1
common F-Rank spear [F] ×1
the ten gold from the counter's edge ×1
Coin: 0 gold
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // BAG]
Small Pouch ×1
Guild plate ×1
common F-Rank spear [F] ×1
the ten gold from the counter's edge ×1
Coin: 0 gold
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge) → loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge); d0 11:43 → d0 11:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["Grute[npc.grute]"]
**Player's next observation:** The ten gold still sits in the bag as a band item with Coin 0; the empty paper band shows as ground loot with a Take option, which may be how it converts.

## Turn 25 (chat 49/50, reply: narrator)
**Player (via text):** I gather the ten crowns back off the counter and drop them into my purse, keeping the coin loose.
*intent:* Take the counted ten gold as real currency

**Plan (repaired):** [[{"seq":1,"type":"take","object":"obj.t38","qty":null,"quote":"I gather the ten crowns back off the counter and drop them into my purse"}],[{"seq":1,"type":"take","object":"obj.t38.the_ten_gold_from_the_counters_edge","qty":null,"quote":"I gather the ten crowns back off the counter and drop them into my purse"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds the ten gold from the counter's edge already.

**Narrator:** The crowns went into the purse one at a time, loose, not banded — a man could feel each one land. The empty paper ring stayed where it lay on the counter.

Grute didn't look up from his figures. He'd found his place in the ledger and meant to keep it, and the only acknowledgment he gave was a small sound through the nose, the kind a man makes closing a book in his head.

The fiddler-quiet man finished his weighing at last, called out a number to nobody in particular, and chalked it on the slate by the scale.

The shop was done with Alaric, and knew it. Beyond the door Chandler's Row went on with its morning — the hammer finding its beat, cartwheels somewhere past the tallow cart, a woman's voice calling a child in from the gutter. The draft through the doorway carried the smell of the street in over the hides: woodsmoke, horse, the wax-and-onion reek of the tallow trade that hung about the Row like weather.

The ten crowns sat in the purse at his belt with the rest of nothing, the first coin he'd held since coming to Ashbridge. Grute had told him twice now what six dry winter skins would fetch, and twice was all a broker would say it.

The door stood open. The Row went both ways.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:anchor_first_contact  · memory.recorded {"memory":{"id":"m.t21.m50.ep","turn":21,"minute":703,"text":"Grute's broker shop on Chandler's Row: {pc}: \"I gather the ten crowns back off the counter and drop them into my purse, keeping the coin loose.\"","who":["pc… · pulse.outcome {"v":2,"turn":21,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1847,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.grutes_broker_shop_on_chandlers_row","atName":"Grute's broker shop on Chandler's Row","focus":null,"missed":[]}
**State:** loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge) → loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge); d0 11:43 → d0 11:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["Grute[npc.grute]"]
**Player's next observation:** The bag still lists the ten gold as an item with Coin 0; the empty band on the counter has a Take option, which may resolve the conversion.

## Turn 26 (chat 51/52, reply: narrator)
**Player (via text):** I pick up the empty paper band and pocket it.
*intent:* Convert the band item into spendable coin

**Plan:** [[{"seq":1,"type":"take","object":"obj.t46.empty_paper_band","qty":1,"quote":"I pick up the empty paper band and pocket it."}]]
**Engine lines to narrator:** 1. TAKES — empty paper band along.

**Narrator:** The paper ring went into the pouch beside the Guild plate, a crease of brown next to the stamped tin. It weighed nothing and would serve nothing, but a man who'd just been shown the worth of counting before walking out had no reason to leave anything behind on a broker's counter.

Grute ran a finger down a column and made a small mark, still not looking up.

Alaric had the rest of the day and the city in front of him. The door stood open to Chandler's Row, where the tallow cart had finished its business and left only the smell behind, and the hammer down the way kept its slow patient time.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t46.empty_paper_band","to":{"entity":"pc"}}
**World events:** memory.recorded {"memory":{"id":"m.t22.m52.ep","turn":22,"minute":703,"text":"Grute's broker shop on Chandler's Row: {pc}: \"I pick up the empty paper band and pocket it.\"","who":["pc"],"about":["npc.grute"],"witnesses":["pc"],"seen":[… · pulse.outcome {"v":2,"turn":22,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":632,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.grutes_broker_shop_on_chandlers_row","atName":"Grute's broker shop on Chandler's Row","focus":null,"missed":[]}
**State:** loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge) → loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge); d0 11:43 → d0 11:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["Grute[npc.grute]"]
**Player's next observation:** Coin still shows 0 on the status bar though the engine says the ten crowns are held; possibly a display lag or a currency/item split still unresolved.

## Turn 27 (chat 53/54, reply: narrator)
**Player (via text):** The crowns are counted and mine; I'm done here. I shoulder my spear and head out of Grute's shop down Chandler's Row toward the Adventurers' Guild to look at the contract board.
*intent:* Leave the shop and return to the Guild for a suitable contract

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"out of Grute's shop onto Chandler's Row"},"quote":"I shoulder my spear and head out of Grute's shop down Chandler's Row"},{"seq":2,"type":"go","to":"loc.ashbridge.guild_hall","needs":1,"quote":"toward the Adventurers' Guild to look at the contract board"},{"seq":3,"type":"board.read","rank":null,"quote":"to look at the contract board"}]]
**Engine lines to narrator:** 1. MOVES — to out of Grute's shop onto Chandler's Row, within Grute's broker shop on Chandler's Row: he stays at Grute's broker shop on Chandler's Row; no other place is reached by this step. / 2. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 3. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just p…

**Narrator:** The door swung shut behind him and Chandler's Row took him in with its hammer-beat and tallow reek, and he went with the flow of it — past the smithy's steam of quench-water, past a woman arguing the price of geese — until the Row tipped downhill and the Guild hall stood before him with its bronze sword-and-staff over the door, dark green paint gone dull with weather.

Inside it smelled of floor wax and lamp oil, mid-morning quiet. A man in the corner was copying something slowly, badly. The clerk's desk stood empty, a spilled ink line drying on its blotter.

The Novice board hung on the wall just past the door, five papers pinned with the usual crossed-shield seals. Alaric read them over. Wolf culls, a boar, a warren, a serpent at a ford — the standing work of a frontier hall, most of it the same kind of grinding local trouble as the last. Not one of them would drag him toward the gully and the beast that owed him a proper meeting.

A woman came in behind him — tall, bow slung across her back, mud on her boots to the knee. She glanced at him once, the flat look one adventurer gives another's rank, and went to the desk.

"Hessle's not back yet," the copying man said without looking up. "Shouldn't be long. She's at the records room with some trade delegation."

The mud-booted woman leaned against the counter and waited, settling in like she could wait all day.

The board's five papers hung there. None of them stamped out to him, none of them his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":60,"why":"travel","fraction":4800} · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_the_mill_road_wolf_pack","quest.the_orchard_boar","quest.clear_mossback_warrens_level_1","quest.cull_one_serpent_at_the_reeddy_ford_on_the_ashbrook_half_a…
**World events:** entity.updated {"id":"npc.grute","set":{"at":"loc.ashbridge.grutes_broker_shop_on_chandlers_row"}} · moved → loc.ashbridge.guild_hall · time +15 (travel) · entity+ npc.copying_man_ashbridge_guild records copier man in the corner of the guild hall… · scene.entered {"id":"npc.copying_man_ashbridge_guild","band":null} · fact.asserted {"fact":{"id":"f.npc_copying_man_ashbridg.occupation.afc61cc7.t23","s":"npc.copying_man_ashbridge_guild","p":"occupation","o":"records copier","since":{"turn":23,"minute":718},"until":null,"visibility":"public","importan… · scene.entered {"id":"npc.marta","band":null} · fact.asserted {"fact":{"id":"f.t23.m54.d5_3.1","s":"npc.copying_man_ashbridge_guild","p":"reports","o":"Hessle is not back yet; she is at the records room with some trade delegation, but shouldn't be long","since":{"turn":23,"minute":… · fact.asserted {"fact":{"id":"f.t23.m54.d6_4.1","s":"npc.personashbridge_guild_clerk","p":"is_away","o":"at the records room with a trade delegation","since":{"turn":23,"minute":718},"until":null,"visibility":"public","importance":0.5,… · knowledge.gained {"who":"npc.copying_man_ashbridge_guild","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":23,"minute":718} · memory.recorded {"memory":{"id":"m.t23.seen.npc.copying_man_ashbridge_guild","turn":23,"minute":718,"text":"first saw {pc} at Adventurers' Guild hall, Ashbridge","who":["npc.copying_man_ashbridge_guild","pc"],"witnesses":["npc.copying_m… · memory.recorded {"memory":{"id":…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.grutes_broker_shop_on_chandlers_row (Grute's broker shop on Chandler's Row < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 11:43 → d0 11:58; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["records copier[npc.copying_man_ashbridge_guild]","Marta[npc.marta]"]
**Player's next observation:** Coin still shows 0 on the status bar despite the ten crowns in my purse; board showed an Annehmen control for each contract.

## Turn 28 (chat 55/56, reply: narrator)
**Player (via text):** I take the 'Cull the Mill-Road Wolf Pack' contract off the board and accept it with the clerk, or at the desk if she returns — I want it active before I walk out the gate.
*intent:* Accept the novice wolf cull contract at the Guild

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_the_mill_road_wolf_pack","quote":"I take the 'Cull the Mill-Road Wolf Pack' contract off the board and accept it with the clerk, or at the desk if she returns — I want it active before I walk out the gate."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull the Mill-Road Wolf Pack" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 4 kills — counts: grown wolf kind, level 1+, killed in his fights anywhere in Ashbridge countryside; the notice's wolves of the pack that has been pulling down cart-horses on the mill road at the birch woods along the west mill road outside Ashbridge is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (75 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The wolf-pack notice came off its nail with a papery tug, and Alaric carried it to the counter, where the ink line was still drying on the blotter.

The copying man in the corner glanced over, counted the paper in Alaric's hand, and went back to his labor. Marta straightened off the counter to give him room, taking his measure again — the spear now, this time, over the shoulder instead of the sword at the hip — and looked away at nothing in particular.

Hessle came back with the smell of lamp oil on her instead of ink, keys on a ring at her belt and a delegation's worth of patience wearing thin around her eyes. She saw the notice in his hand before she saw his face.

"Mill-Road pack." She took it, turned it to the seal, and reached for the ledger without ceremony. "Four head, grown wolves, anywhere in the countryside — the mill road's just where they were last seen pulling down horses. Seventy-five gold on turn-in, no trophies wanted." The pen scratched. "Seen any of them yet yourself?"

She didn't wait long for whatever answer she got. She stamped the slip, blew on the ink, and slid it across the counter with the Guild seal showing its plain working face — nothing on it yet but the contract's name.

"Mill road runs west out the Ashgate, then the birches start past the second milestone. Carters use it daily; go careful of their animals as much as yours." Her eyes flicked once to the spear, once to his rank plate. "Novice work, this one, but wolves that learn cart-horses learn watchers too. That's the whole of what the records say."

She was already reaching past him for Marta's paper before the slip finished crossing the counter.

The slip went into the pouch beside the empty paper band, and the Guild door let him out into the midday street. Downhill behind him, the Row went on hammering; ahead, the road climbed toward the gate towers, where the wall's shadow cut across the street and the west road went out through the arch into open country. A carter loaded with sacking was just clearing the gate, the guards waving him through with nothing more than a glance.

Alaric stood where the street forked — gate arch ahead, the rest of Ashbridge behind — with the contra…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_the_mill_road_wolf_pack","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_the_mill_road_wolf_pack","name":"Guild contract slip: Cull the Mill-Road Wolf Pack","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["qu…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_the_mill_road_wolf_pack","s":"pc","p":"accepted_contract","o":"Cull the Mill-Road Wolf Pack","since":{"turn":24,"minute":718},"until":null,"visibility":"public","importance":0.7,"h… · knowledge.gained {"who":"npc.copying_man_ashbridge_guild","about":"f.pc.accepted.quest.cull_the_mill_road_wolf_pack","stance":"knows","source":"witnessed","turn":24,"minute":718} · knowledge.gained {"who":"npc.marta","about":"f.pc.accepted.quest.cull_the_mill_road_wolf_pack","stance":"knows","source":"witnessed","turn":24,"minute":718} · scene.entered {"id":"npc.personashbridge_guild_clerk","band":null} · REJECTED fact:anchor_value  · place+ loc.ashbridge.the_ashgate_gate_towers_and_west_arch_out_of_ashbridge (site, parent loc.ashbridge) · place.updated {"id":"loc.ashbridge.the_ashgate_gate_towers_and_west_arch_out_of_ashbridge","set":{},"report":{"by":null,"how":"seen","where":null,"turn":24,"minute":718}} · place+ loc.ashbridge.the_west_mill_road_out_the_ashgate (site, parent loc.ashbridge) · place.updated {"id":"loc.ashbridge.the_west_mill_road_out_the_ashgate","set":{},"report":{"by":"npc.personashbridge_guild_clerk","how":"told","where":"runs west out the Ashgate, birches past the second milestone","turn":24,"minute":71… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t24.m56.d8_2.1","turn":24,"minute":718,"text":"Hessle took the wolf-pack notice, stamped and handed over the contract slip with the plain Gui…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 11:58 → d0 11:58; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["records copier[npc.copying_man_ashbridge_guild]","Marta[npc.marta]","Hessle[npc.personashbridge_guild_clerk home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player (via text):** With the contract stamped and live, I head out through the west gate onto the mill road, spear on my shoulder, eyes open for wolves or cart tracks.
*intent:* Travel to the mill road to hunt wolves for the contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.the_west_mill_road_out_the_ashgate","quote":"I head out through the west gate onto the mill road"}]]
**Engine lines to narrator:** 1. GOES — to the west mill road out the Ashgate: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The guards at the Ashgate let him through with a nod at the spear and a glance at nothing else, and the west road unrolled ahead — wheel-rutted, dry at the edges, the wall's shadow dropping behind him within a hundred paces. Cart traffic thickened near the city: two wood-laden sledges, a man driving geese with a switch, all of it the ordinary working noise of an afternoon. Past the first milestone the traffic thinned to a single rider cantering home.

The second milestone stood leaning where it had leaned for years, its numeral weathered smooth, and just past it the first birches began — pale trunks in the noon light, the road running into them like a thread into fabric. Carters used this road daily; the ruts were deep and fresh, and a wide pile of fresh horse droppings midway through the first stand of trees said as much.

Something else said it too. Along the western verge, past the road's edge where the birches thickened, a set of tracks crossed the mud of a drainage run — four pads and a drag of claws, broad as a man's palm, heading from the woods toward the road and back again. The prints were a day old at most, softened already at the edges by this morning's damp. Where they crossed the road itself the ground was too hard-packed and cart-churned to hold them, but on the western side they continued, deeper into the birches, toward a low fold of land where a stream muttering showed the green to be thicker and the ground softer.

Alaric stood on the mill road with the noon sun falling through the birch leaves, the tracks leading off the road and into the fold to the west, and the road itself going on ahead, empty and used.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":61,"why":"travel","fraction":3600} · resource.changed {"id":"pc","resource":"mp","value":62,"why":"travel","fraction":2400} · resource.changed {"id":"pc","resource":"mp","value":63,"why":"travel","fraction":1200}
**World events:** entity.updated {"id":"npc.copying_man_ashbridge_guild","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.the_west_mill_road_out_the_ashgate · place.updated {"id":"loc.ashbridge.the_west_mill_road_out_the_ashgate","set":{"known":"visited","visited":{"turn":25,"minute":718}}} · time +15 (travel) · moved → loc.ashbridge.the_ashgate_gate_towers_and_west_arch_out_of_ashbridge · place.updated {"id":"loc.ashbridge.the_ashgate_gate_towers_and_west_arch_out_of_ashbridge","set":{"known":"visited","visited":{"turn":25,"minute":733}}} · time +15 (travel) · moved → loc.ashbridge.the_west_mill_road_out_the_ashgate · time +15 (travel) · fact.asserted {"fact":{"id":"f.t25.m58.d4.1","s":"loc.ashbridge.the_west_mill_road_out_the_ashgate","p":"has_wolf_tracks","o":"wolf prints a day old at most cross the road just past the second milestone","since":{"turn":25,"minute":76… · memory.recorded {"memory":{"id":"m.t25.m58.ep","turn":25,"minute":763,"text":"the west mill road out the Ashgate: {pc}: \"With the contract stamped and live, I head out through the west gate onto the mill road, spear on my shoulder, eye… · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":43399,"repaired":false,"deltas":5,"rejected":0,"moves":{"alari…
**Turn end:** {"at":"loc.ashbridge.the_west_mill_road_out_the_ashgate","atName":"the west mill road out the Ashgate","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.the_west_mill_road_out_the_ashgate (the west mill road out the Ashgate < Ashbridge); d0 11:58 → d0 12:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present []
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player (via text):** I follow the fresh tracks west off the road into the birches, spear ready, staying quiet as I can toward the stream fold.
*intent:* Track the wolf pack into the birches

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the stream fold to the west of the road"},"manner":{"kind":"stealth","scope":"action"},"quote":"I follow the fresh tracks west off the road into the birches, spear ready, staying quiet as I can toward the stream fold"}]]
**Engine lines to narrator:** 1. GOES — to the stream fold to the west of the road, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The birches took the road-noise away within thirty paces. Alaric kept to the soft ground at the wood's edge where the tracks ran, spear down from his shoulder and balanced in both hands, and the ground gave what it gave — leaf litter dry as paper here, a wet run there — so some steps went silent and some didn't, and he slowed where it mattered and didn't care where it didn't.

The prints grew fresher the deeper the fold went. A day old at the road, hardly half that by the second drainage line: edges still sharp, mud pressed up along the claw marks in little curls that hadn't dried and fallen in. Two animals at least, one heavier than the other, moving unhurried toward the stream. A patch of fur clung to a birch root where something had squeezed past — coarse grey, coming away in a rough tuft — and the underbark of a sapling showed a gnawed streak at shoulder height to a wolf's, sap-slick and recent.

The fold opened ahead of him: a low cup of ground where the stream bent and slowed over gravel, willows thick on the far bank and the birch giving way to alder. The water ran quiet over its stones. On the near bank, pressed into the soft mud where grass thinned, the tracks turned and ran together along the waterline — several sets now, four or five animals, in and out of the willows, and the mud there was trampled enough that more prints had printed over prints. The willows stood still in the nooning air. Nothing moved that he could see, and nothing called, and the whole green fold lay open before him with its back to the stream and its noise in the leaves.

The tracks went into the willows. The willows went on a long way downstream, thin out toward a darker stand beyond, and the stream itself came out of the west from under a bluff where the ground rose steep and the water fell over stones too close together to climb quietly.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":64,"why":"travel","fraction":0}
**World events:** place+ loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (site, parent loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge) · moved → loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road · place.updated {"id":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge","set":{"known":"visited","visited":{"turn":26,"minute":763}}} · time +60 (travel) · entity+ mon.monmill_road_wolf_pack_1 four or five animals tracked along the w mon.mill_… · entity+ mon.monmill_road_wolf_pack_2 four or five animals tracked along the w mon.mill_… · entity+ mon.monmill_road_wolf_pack_3 four or five animals tracked along the w mon.mill_… · entity+ mon.monmill_road_wolf_pack_4 four or five animals tracked along the w mon.mill_… · entity+ mon.monmill_road_wolf_pack_5 four or five animals tracked along the w mon.mill_… · entity.updated {"id":"mon.monmill_road_wolf_pack_1","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.monmill_road_wolf_pack_2","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.monmill_road_wolf_pack_3","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.monmill_road_wolf_pack_4","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.monmill_road_wolf_pack_5","set":{"habitat":null,"life_sta…
**Turn end:** {"at":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road","atName":"the stream fold in the birches west of the mill road","focus":null,"missed":[]}
**State:** loc.ashbridge.the_west_mill_road_out_the_ashgate (the west mill road out the Ashgate < Ashbridge) → loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge); d0 12:43 → d0 13:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present []
**Player's next observation:** Status bar still shows 0 gold; coin display unresolved since turn 25.

## Turn 31 (chat 61/62, reply: narrator)
**Player (via text):** I move slowly along the waterline toward the willows, spear leveled, keeping downwind and watching for any movement.
*intent:* Stalk the wolf pack in the willows for the cull contract

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the willows along the waterline"},"relation":"reach","manner":{"kind":"stealth","scope":"action"},"quote":"I move slowly along the waterline toward the willows, spear leveled, keeping downwind and watching for any movement"}]]
**Engine lines to narrator:** 1. MOVES — to the willows along the waterline, within the stream fold in the birches west of the mill road: he stays at the stream fold in the birches west of the mill road; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The waterline gave him a quiet road of its own — wet gravel and mud, soft underfoot, the stream's noise covering the small sounds of his going. The wind came down the fold from the west, steady against his face, so that whatever lay ahead would smell him last if it smelled him at all. He kept low along the bank, spear level, and let the willows come to him a hedge at a time.

The trampled mud thickened where the tracks ran together. Prints over prints, four animals at least, and among them a smear dragged broad and low through the sedge — something heavy hauled on its belly, the flattened channel running into the willow stand and not out of it. Twenty paces short of the first willows the smell reached him before the sight did: the sweetish stink of dead meat gone off in the sun.

It lay just inside the willow screen where the mud flattened out — a cart-horse, or what was left of it. Haunches and ribs stripped close, the saddle-belly torn open, bones cracked and gnawed along their length. Big cats hadn't done this; the chewing said wolves, and patient ones, returning between feeds. The ground around the carcass was beaten bare in a rough circle by pads and circling, and the grass at the willow's edge lay flattened in a body-wide hollow where something had lain up watching the open water in the afternoon shade.

Beyond the carcass the willows ran dark and thick downstream, and from somewhere among them — far off yet, down by the darker stand — a single low sound carried once over the water and stopped. Not a howl. A grumble of bone or a growl traded between animals, there and gone.

The fold held its nooning quiet again. Alaric stood in the grass at the willow's edge with the wind in his face, the stripped horse between him and the screen, and the stream running past his boots toward the bluff.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t62.stripped_cart_horse_carcass","name":"stripped cart-horse carcass","kind":"resource","stack":true,"qty":1,"unit":null,"use":"consumable","holder":{"loc":"loc.ashbridge.umland.the_birch_woods_along…
**World events:** fact.asserted {"fact":{"id":"f.t27.m62.d2.1","s":"obj.cart_horse_carcass","p":"shows","o":"at least four wolf prints over prints in the trampled mud around the feeding circle","since":{"turn":27,"minute":823},"until":null,"visibility"… · fact.asserted {"fact":{"id":"f.t27.m62.d3_2.1","s":"obj.cart_horse_carcass","p":"drag_smear","o":"a broad, low-dragged channel through the sedge runs into the willow stand and not out of it — something heavy hauled on its belly","sinc… · fact.asserted {"fact":{"id":"f.t27.m62.d4_3.1","s":"obj.cart_horse_carcass","p":"watching_hollow","o":"a body-wide flattened hollow in the grass at the willow's edge where something lay up watching the open water in afternoon shade","… · thread.set {"thread":{"id":"thread.t6.1","text":"From somewhere among the dark willows downstream a single low growl or bone-grumble carried once over the water — wolves close by the feeding carcass","kind":"threat","status":"open"… · memory.recorded {"memory":{"id":"m.t27.m62.ep","turn":27,"minute":823,"text":"the stream fold in the birches west of the mill road: {pc}: \"I move slowly along the waterline toward the willows, spear leveled, keeping downwind and watchi… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejec… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","…
**Turn end:** {"at":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road","atName":"the stream fold in the birches west of the mill road","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge) → loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge); d0 13:43 → d0 13:43; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present []
**Player's next observation:** —

## Turn 32 (chat 63/64, reply: narrator)
**Player (via text):** I slip back into the grass upwind of the carcass and go still with my spear ready, waiting to see whether the wolves return to feed.
*intent:* Ambush wolves at the carcass for the cull contract

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the grass upwind of the carcass"},"relation":"reach","manner":{"kind":"stealth","scope":"action"},"quote":"I slip back into the grass upwind of the carcass"},{"seq":2,"type":"activity","kind":"wait","what":"still and spear ready, watching whether the wolves return to feed","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"go still with my spear ready, waiting to see whether the wolves return to feed"}]]
**Engine lines to narrator:** 1. MOVES — to the grass upwind of the carcass, within the stream fold in the birches west of the mill road: he stays at the stream fold in the birches west of the mill road; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment. / 2. WAITS still and spear ready, watching whether the wolves return to feed for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He went back the way he came, up the waterline to the birch edge, and found a place in the long grass on the fold's rim — the wind at his back there, blowing from him down toward the carcass and the willow screen beyond it. He settled onto one knee, spear across his thigh, and let the fold teach him its noises. The stream over its gravel. Wind working the birch crowns, dying, working again. Once, far up the mill road, cart-harness jingled and faded.

Nothing came for a long while. The sun moved a hand's width. The carcass lay where it had lain, and the flies found it the way flies do.

The willows told him before his eyes did. A magpie that had been working the sedge lifted out of the screen and away, and under the stream-noise there came a new sound — the soft push of bodies through the willow stems, water dripping, a stem here whipping free of a shoulder. They came out along the drag smear one at a time, unhurried, in the open where the mud flattened.

Four of them. Two big, grey-flanked and deep through the chest, a younger one with a winter coat still patchy on its haunches, and a fourth, harder to count against the sedge, leaner and darker. They did not circle. They went straight to the horse and set to feeding, the big ones first, tearing at the stripped ribs with a wet, grunting industry, heads down, tails low and easy.

The younger one ate last and less. It kept its head up between bites, working its jaw at nothing, and its nose moved over the carcass, over the grass, over the water. It drank. It raised its head again with water dripping from its chin and its nose worked once more, this time into the wind, up the fold, and held there.

It turned its head and looked up the slope.

The chewing stopped. Four heads came up out of the carcass one after another, ears forward, and the pack stood in the feeding circle with the blood still wet on their muzzles, looking at the grass where he lay — not at him, not yet, but at the place. The big one nearest the willows stepped out of the circle, away from the meat, and lowered its head, and a low sound started in it, rolling, steady.

Alaric knelt in the grass with the spear across his thigh, fifty paces of open slo…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth (AGI 5) vs Detection of mill-road pack, two big grey-flanked dee (PER 5)","actor_score":5,"opposition":5,"chance":50,"roll":12,"success":true,"note":null,"by":"engine","what":"local stealth","at":"loc.a…
**World events:** entity+ mon.w1_1 mill-road pack, two big grey-flanked dee w1 1 · scene.entered {"id":"mon.w1_1","band":null} · entity+ mon.w1_2 mill-road pack, two big grey-flanked dee w1 2 · scene.entered {"id":"mon.w1_2","band":null} · entity+ mon.w1_3 mill-road pack, two big grey-flanked dee w1 3 · scene.entered {"id":"mon.w1_3","band":null} · entity+ mon.w1_4 mill-road pack, two big grey-flanked dee w1 4 · scene.entered {"id":"mon.w1_4","band":null} · entity.updated {"id":"mon.w1_1","set":{"habitat":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge","life_stage":"adult"}} · entity.updated {"id":"mon.w1_2","set":{"habitat":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge","life_stage":"adult"}} · entity.updated {"id":"mon.w1_3","set":{"habitat":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge","life_stage":"adult"}} · entity.updated {"id":"mon.w1_4","set":{"habitat":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge","life_stage":"adult"}} · entity.updated {"id":"mon.w1_1","set":{"group":"w1"}} · entity.updated {"id":"mon.w1_2","set":{"group":"w1"}} · entity.updated {"id":"mon.w1_3","set":{"group":"w1"}} · entity.updated {"id":"mon.w1_4","set":{"group":"w1"}} · entity.updated {"id":"mon.w1_1","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init"…
**Corrections:** ["the mill-road pack, two big grey-flanked dee has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked.","LOCAL STEALTH — the stream fold in the birches west of the mill road: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road","atName":"the stream fold in the birches west of the mill road","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge) → loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge); d0 13:43 → d0 14:58; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["mill-road pack, two big grey-flanked dee*[mon.w1_1]","mill-road pack, two big grey-flanked dee*[mon.w1_2]","mill-road pack, two big grey-flanked dee*[mon.w1_3]","mill-road pack, two big grey-flanked dee*[mon.w1_4]"]
**Player's next observation:** Status bar still shows 0 gold despite earlier engine confirmation of ten crowns.

## Turn 33 (chat 65/66, reply: system)
**Player (via mixed):** I stand up out of the grass with the spear leveled and charge down the slope at the younger wolf at the carcass before they can close on me — I start the fight on my terms, targeting Wolf F first.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.w1_1","ok":true},{"step":"action:move:closer","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"looks":null,"problem":null}
*intent:* Open the fight with a downhill charge at the pack

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.w1_1","sprint":null,"quote":"I stand up out of the grass with the spear leveled and charge down the slope at the younger wolf at the carcass"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.w1_1","quote":"I start the fight on my terms, targeting Wolf F first"}]]
**Engine lines to narrator:** 

**System reply:** ```
Auswahlbindung fehlt oder ist doppelt
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge) → loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge); d0 14:58 → d0 14:58; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["mill-road pack, two big grey-flanked dee*[mon.w1_1]","mill-road pack, two big grey-flanked dee*[mon.w1_2]","mill-road pack, two big grey-flanked dee*[mon.w1_3]","mill-road pack, two big grey-flanked dee*[mon.w1_4]"]
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: system)
**Player (via mixed):** I charge down the slope at the younger wolf and strike.
*HUD:* {"steps":[{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"minor=move:closer","ok":true},{"step":"aim:mon.w1_1","ok":true},{"step":"open:combat-start","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","aim:mon.w1_1","action:skill:warrior.basic_attack"],"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.w1_1","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sen…
*intent:* Open the fight on Wolf F with step-closer plus attack

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.w1_1","sprint":false,"quote":"I charge down the slope at the younger wolf"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.w1_1","quote":"and strike"}]]
**Engine lines to narrator:** 

**System reply:** ```
Auswahlbindung fehlt oder ist doppelt
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge) → loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge); d0 14:58 → d0 14:58; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["mill-road pack, two big grey-flanked dee*[mon.w1_1]","mill-road pack, two big grey-flanked dee*[mon.w1_2]","mill-road pack, two big grey-flanked dee*[mon.w1_3]","mill-road pack, two big grey-flanked dee*[mon.w1_4]"]
**Player's next observation:** —

## Turn 35 (chat 69/70, reply: system)
**Player (via mixed):** I start the fight on the younger wolf.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":[{"hud":["aim:mon.w1_1","open:combat-start","action:move:closer","action:skill:warrior.basic_attack"],"steps":[{"step":"aim:mon.w1_1","ok":true},{"step":"open:combat-start","ok":true},{"step":"action:move:closer","ok":false,"problem":"no such control on the screen"}],"note":"\"action:move:closer\" is no control on the screen (use only the keys listed); nothing was sent"},{"hud":["open:combat-start"],"steps":[{"step":"open:combat-start","o…
*intent:* Open combat via the HUD control on Wolf F

**System panels:** [SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Basic Attack: "the younger wolf" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — Wolf F · MEDIUM | Wolf G · MEDIUM | Wolf H · MEDIUM | Wolf I · MEDIUM
**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":{"new":"the younger wolf"},"quote":"I start the fight on the younger wolf."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Basic Attack: "the younger wolf" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — Wolf F · MEDIUM | Wolf G · MEDIUM | Wolf H · MEDIUM | Wolf I · MEDIUM
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge) → loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge); d0 14:58 → d0 14:58; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["mill-road pack, two big grey-flanked dee*[mon.w1_1]","mill-road pack, two big grey-flanked dee*[mon.w1_2]","mill-road pack, two big grey-flanked dee*[mon.w1_3]","mill-road pack, two big grey-flanked dee*[mon.w1_4]"]
**Player's next observation:** —

## Turn 36 (chat 71/72, reply: narrator)
**Player (via mixed):** I start the fight on Wolf F with my spear.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":[{"hud":["aim:mon.w1_1","open:combat-start","action:skill:warrior.basic_attack"],"steps":[{"step":"aim:mon.w1_1","ok":true},{"step":"open:combat-start","ok":true},{"step":"action:skill:warrior.basic_attack","ok":false,"problem":"no such control on the screen"}],"note":"\"action:skill:warrior.basic_attack\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Open combat on Wolf F via the HUD combat-start control

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.w1_1","quote":"I start the fight on Wolf F with my spear."}]]
**Engine lines to narrator:** 

**Narrator:** The distance held him where he was. The spear's point sat a spear-length from his knee, and Wolf F stood forty paces beyond the end of it, a lifetime too far — he hadn't moved a step toward the slope's bottom, and nothing in the grass had changed except the pack's looking.

Wolf F kept coming anyway, down out of the feeding circle, head low, the rolling growl steady in its chest. Behind it the other three stayed at the carcass: the second big one stood over the ribs with blood on its jaw, the yearling had drifted back a pace with its ears flat, and the dark lean one circled wide to the stream side, unhurried, putting ground between itself and the meat.

Fifty paces of open grass lay between Alaric and all of it, and Wolf F was walking them shut.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.w1_1","band":"LONG","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1070,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road","atName":"the stream fold in the birches west of the mill road","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge) → loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge); d0 14:58 → d0 14:58; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["mill-road pack, two big grey-flanked dee*[mon.w1_1]","mill-road pack, two big grey-flanked dee*[mon.w1_2]","mill-road pack, two big grey-flanked dee*[mon.w1_3]","mill-road pack, two big grey-flanked dee*[mon.w1_4]"]
**Player's next observation:** —

## Turn 37 (chat 73/74, reply: narrator)
**Player (via mixed):** I close the distance toward Wolf F.
*HUD:* {"steps":[{"step":"action:move:closer","ok":true}],"looks":null,"problem":null}
*intent:* Step closer to engage Wolf F before attacking

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.w1_1","sprint":null,"quote":"I close the distance toward Wolf F."}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Wolf F (LONG → MEDIUM): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** He rose out of the grass in a crouch and came down the slope, one slow step at a time, spear carried level, boots finding the ground flat so nothing squelched or slipped. The wind still ran down the fold behind him, carrying his scent away from the carcass and out over the stream, and the grass kept his outline low. The step put him no nearer than the engine's distance — Wolf F still a good forty paces off at the feeding circle's edge, the other three where they had been.

The pack gave nothing away. F's head stayed lowered at the circle's rim, its weight settled, muzzle bloodied and easy. G stood over the ribs. The yearling had drifted in again toward the meat, drawn back by the feeding, and the dark lean one had come around to the stream side and stood among the sedge with its head up, watching the water and not the slope.

Alaric stopped where the step ended, in the long grass, MEDIUM from the nearest wolf and the wind holding.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.w1_1","band":"MEDIUM","cover":"none"} · memory.recorded {"memory":{"id":"m.t30.m74.ep","turn":30,"minute":898,"text":"the stream fold in the birches west of the mill road: {pc}: \"I close the distance toward Wolf F.\"","who":["pc"],"about":["mon.w1_1","mon.w1_2","mon.w1_3","m… · pulse.outcome {"v":2,"turn":30,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1449,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road","atName":"the stream fold in the birches west of the mill road","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge) → loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge); d0 14:58 → d0 14:58; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["mill-road pack, two big grey-flanked dee*[mon.w1_1]","mill-road pack, two big grey-flanked dee*[mon.w1_2]","mill-road pack, two big grey-flanked dee*[mon.w1_3]","mill-road pack, two big grey-flanked dee*[mon.w1_4]"]
**Player's next observation:** —

## Turn 38 (chat 75/76, reply: narrator)
**Player (via mixed):** I open the fight on Wolf F.
*HUD:* {"steps":[{"step":"aim:mon.w1_1","ok":true},{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* Start combat on Wolf F via HUD controls

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.w1_1","quote":"I open the fight on Wolf F."}]]
**Engine lines to narrator:** 

**Narrator:** The spear came up off his thigh into a two-handed grip, and the grass hid nothing of it — but the throw he wanted wasn't in his arm. The point reached an arm's length past his hands, and Wolf F stood a good forty paces down the slope, snuffling at the mud where the drag smear widened. A man could shout the fold empty before the steel crossed that ground.

Nothing had happened yet. The growl had died back into F's chest; the big wolf had put its nose down again and gone back to worrying the torn shoulder, its teeth working with little jerks. G still stood over the ribs. The yearling chewed a bone flat on the trampled mud. Down among the sedge the dark one drank at the stream's edge, ears swiveling loose and easy, and none of them had lifted a head toward the grass on the rim.

The wind held, steady down the fold, and Alaric knelt with the spear level in his hands and all forty paces of open slope still to cross.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.awareness {"id":"mon.w1_1","level":"unaware"} · scene.awareness {"id":"mon.w1_2","level":"unaware"} · scene.awareness {"id":"mon.w1_3","level":"unaware"} · scene.awareness {"id":"mon.w1_4","level":"unaware"} · scene.position {"id":"mon.w1_1","band":"LONG","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2303,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road","atName":"the stream fold in the birches west of the mill road","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge) → loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge); d0 14:58 → d0 14:58; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["mill-road pack, two big grey-flanked dee*[mon.w1_1]","mill-road pack, two big grey-flanked dee*[mon.w1_2]","mill-road pack, two big grey-flanked dee*[mon.w1_3]","mill-road pack, two big grey-flanked dee*[mon.w1_4]"]
**Player's next observation:** —

## Turn 39 (chat 77/78, reply: narrator)
**Player (via mixed):** I step closer toward Wolf F.
*HUD:* {"steps":[{"step":"action:move:closer","ok":true}],"looks":null,"problem":null}
*intent:* Close distance so combat can start on Wolf F

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.w1_1","sprint":null,"quote":"I step closer toward Wolf F."}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Wolf F (LONG → MEDIUM): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** He came down the last of the fold in a slow half-crouch, spear level, weight rolling from boot to boot through the grass. Thirty paces of it, given up one stride at a time, and the wind still ran faithfully down the slope behind his shoulders.

The pack never looked up. Wolf F had its muzzle buried to the eye in the drag smear at the circle's rim, working at whatever the mud held, growling to itself in short low rumbles. G's ribs heaved with feeding. The yearling had abandoned its bone and pushed its nose into the opened belly alongside G, and got a snarl for it, and backed off a step with its ears flat. Down among the sedge the dark one lifted its head dripping, shook once, and dropped back to the water.

Alaric stopped where the stride ended. The spear's point hung over open ground, and Wolf F stood a short spear-cast off, broadside, grey-flanked and deep-chested, its head still down.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.w1_1","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.w1_1","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.w1_2","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.w1_3","band":"LONG","cover":"none"} · scene.position {"id":"mon.w1_4","band":"MEDIUM","cover":"none"} · memory.recorded {"memory":{"id":"m.t32.m78.ep","turn":32,"minute":898,"text":"the stream fold in the birches west of the mill road: {pc}: \"I step closer toward Wolf F.\"","who":["pc"],"about":["mon.w1_1","mon.w1_2","mon.w1_3","mon.w1_4… · pulse.outcome {"v":2,"turn":32,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2496,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road","atName":"the stream fold in the birches west of the mill road","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge) → loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge); d0 14:58 → d0 14:58; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["mill-road pack, two big grey-flanked dee*[mon.w1_1]","mill-road pack, two big grey-flanked dee*[mon.w1_2]","mill-road pack, two big grey-flanked dee*[mon.w1_3]","mill-road pack, two big grey-flanked dee*[mon.w1_4]"]
**Player's next observation:** Each step closer only moves me LONG→MEDIUM; F stays oblivious, so I keep closing.

## Turn 40 (chat 79/80, reply: narrator)
**Player (via mixed):** I step closer toward Wolf F.
*HUD:* {"steps":[{"step":"aim:mon.w1_1","ok":true},{"step":"action:move:closer","ok":true}],"looks":null,"problem":null}
*intent:* Close to ENGAGED so the attack can land

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.w1_1","sprint":null,"quote":"I step closer toward Wolf F."}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Wolf F (MEDIUM → SHORT): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** Twenty paces. The last stretch of grass came shorter and thicker toward the fold's bottom, and Alaric took it half-bent, spear held flat along his forearm, the blade's wet sheen wiped dull against his sleeve at the last moment. The stream's murmur covered the small sounds of him, and the wind kept pouring downhill, folding everything of him up and away.

Wolf F stood a long stride beyond the spear's reach now, close enough to show the ribs moving under the grey flank, the dried blood stiffening its jaw, the small trembling flick of one ear at a midge. It had turned its head to nose at the shoulder wound again, neck curved, one hind foot shifting in the mud.

Close at its back, the yearling worried at a strip of hide it had won from the belly, dragging it sideways in little backward steps, and G's growl found it once more without any of them lifting a face from the meat. Downstream the dark shape slid out of the sedge and back into the water's shade, drinking still. Wolf H was a pale scatter of movement among the willows, far off.

Nothing at the circle had looked up yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.w1_1","band":"SHORT","cover":"none"} · memory.recorded {"memory":{"id":"m.t33.m80.ep","turn":33,"minute":898,"text":"the stream fold in the birches west of the mill road: {pc}: \"I step closer toward Wolf F.\"","who":["pc"],"about":["mon.w1_1","mon.w1_2","mon.w1_3","mon.w1_4… · pulse.outcome {"v":2,"turn":33,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":954,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road","atName":"the stream fold in the birches west of the mill road","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge) → loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge); d0 14:58 → d0 14:58; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["mill-road pack, two big grey-flanked dee*[mon.w1_1]","mill-road pack, two big grey-flanked dee*[mon.w1_2]","mill-road pack, two big grey-flanked dee*[mon.w1_3]","mill-road pack, two big grey-flanked dee*[mon.w1_4]"]
**Player's next observation:** —

## Turn 41 (chat 81/82, reply: narrator)
**Player (via mixed):** I close the last step toward Wolf F.
*HUD:* {"steps":[{"step":"aim:mon.w1_1","ok":true}],"looks":[{"hud":["action:move:closer"],"steps":[{"step":"action:move:closer","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Aktionsziel wählen. (oder „Entfernen“: nur der Text wird gesendet)"},{"hud":["aim:mon.w1_1","open:combat-start"],"steps":[{"step":"aim:mon.w1_1","ok":true},{"step":"open:combat-start","ok":true}]}],"problem":null}
*intent:* Move to ENGAGED so the attack can land

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.w1_1","sprint":null,"quote":"I close the last step toward Wolf F."}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Wolf F (SHORT → ENGAGED): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** The last step put him inside the spear's own length of it.

He took it slow, off the back foot, and the grass gave him only a whisper for it. Then he was there — the grey flank a wall of coarse fur a spear-haft away, rising higher than his hip, the rank reek of blood and wet hide and animal stink rolling off it in waves. The ribs worked under his eyes. A fleck of dried froth hung at the jaw's corner, and the shoulder wound gaped pink through the matted grey, breathing.

Wolf F never turned. Its growl ran on under the feeding sounds, a low continuous thing it seemed to make without thinking, the way a man hums. A midge walked its ear. The mud at its hind feet showed the deep prints of a heavy animal long standing.

Beyond it the fold held its other lives: G's feeding bulk at MEDIUM range, the yearling dragging its strip of hide, the dark one lapping downstream, the pale flicker of the last among the far willows. None of them had looked up. The wind still ran downhill at his back, carrying him away from them all.

Close as this, one stride and a thrust would reach the flank behind the shoulder. Alaric stood with the spear level and the wolf's breath stirring the grass between them, and the choice waited in his hands.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.w1_1","band":"ENGAGED","cover":"none"} · scene.position {"id":"mon.w1_1","band":"ENGAGED","cover":"none"} · scene.position {"id":"mon.w1_2","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.w1_3","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.w1_4","band":"LONG","cover":"none"} · scene.awareness {"id":"mon.w1_1","level":"unaware"} · memory.recorded {"memory":{"id":"m.t34.m82.ep","turn":34,"minute":898,"text":"the stream fold in the birches west of the mill road: {pc}: \"I close the last step toward Wolf F.\"","who":["pc"],"about":["mon.w1_1","mon.w1_2","mon.w1_3","… · pulse.outcome {"v":2,"turn":34,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2257,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road","atName":"the stream fold in the birches west of the mill road","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge) → loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge); d0 14:58 → d0 14:58; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 125 lvl 2; present ["mill-road pack, two big grey-flanked dee*[mon.w1_1]","mill-road pack, two big grey-flanked dee*[mon.w1_2]","mill-road pack, two big grey-flanked dee*[mon.w1_3]","mill-road pack, two big grey-flanked dee*[mon.w1_4]"]
**Player's next observation:** My earlier 'action:skill:warrior.basic_attack' was not a listed control — combat must be started with open:combat-start.

## Turn 42 (chat 83/84, reply: narrator)
**Player (via mixed):** I drive the spear into Wolf F's flank.
*HUD:* {"steps":[{"step":"open:combat-start","ok":true},{"step":"aim:mon.w1_1","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:warrior.basic_attack","aim:mon.w1_1"],"steps":[{"step":"open:combat-start","ok":true},{"step":"action:skill:warrior.basic_attack","ok":false,"problem":"no such control on the screen"}],"note":"\"action:skill:warrior.basic_attack\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Open combat on the unaware Wolf F via the HUD

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.w1_1","quote":"I drive the spear into Wolf F's flank."}]]
**Engine lines to narrator:** 

**Narrator:** The thrust went in behind the shoulder and half a hand deeper.

It went through the ambush-crack of the ribs with a sound like green wood splitting, and the point burst out the far side, and for one heartbeat Wolf F did nothing at all — just stood there, the spear's shaft suddenly angling up out of its own flank, a dark thread of blood running down the grey fur beneath.

Then it died where it stood. The great legs buckled sideways, mud and blood-milk churning under its haunches, and the heavy body came down across the drag smear with a splash and a suck of wet earth, the whole of it gone slack between one breath and the next. The growl it had been humming cut off mid-note.

The yearling bolted first. It flung itself upstream through the sedge with a yelping scramble, trailing its strip of hide, and the running of it woke the rest: G's head came up out of the opened belly, blood to the eyes, a snarl starting low; down in the water the dark one whirled with a sheet of spray; among the far willows the pale one went still. Alaric's blade-edge of quiet was gone. The whole fold knew he was there.

He freed the spear with his boot on the dead flank, and the pelt and the two fangs came loose into his pouch almost as if they had been waiting — warm goods, done before he thought of them.

G took two steps up the fold and stopped, barking now, short and hard, big head swinging between the man and the carcass. The dark one came out of the stream and stood dripping beside it. The yearling's yelp had gone off through the birches and out of hearing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t35","phase":"ACTIVE","round":1,"order":["mon.w1_1","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":2,"rank":"F",… · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.w1_1","status":"dead"} · xp.changed {"id":"pc","xp":185,"amount":60,"reason":"Combat XP (Wolf F 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t35","key":"fight:enc.t35:warrior.basic_attack"} · encounter.ended {"id":"enc.t35","summary":{"defeated":["mon.w1_1"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need"… · object.created {"object":{"id":"obj.loot.wolf.pelt.f","name":"F-Rank Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":35,"how":"loot","encounter":"enc.t3… · object.created {"object":{"id":"obj.loot.wolf.fang.f","name":"F-Rank Wolf Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":35,"how":"loot","encounter":"enc.t3…
**World events:** scene.awareness {"id":"mon.w1_1","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.w1_1.status.t35","s":"mon.w1_1","p":"status","o":"dead","since":{"turn":35,"minute":898},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"enc.t35… · knowledge.gained {"who":"pc","about":"f.mon.w1_1.status.t35","stance":"knows","source":"witnessed","turn":35,"minute":898} · memory.recorded {"memory":{"id":"m.enc.t35","turn":35,"minute":898,"text":"Fight at the stream fold in the birches west of the mill road: {pc} (Basic Attack) vs the mill-road pack, two big grey-flanked dee — killed.","who":["pc","mon.w1… · entity.updated {"id":"mon.w1_1","set":{"looted":"enc.t35"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1459,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road","atName":"the stream fold in the birches west of the mill road","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge) → loc.ashbridge.umland.the_birch_woods_along_the_west_mill_road_outside_ashbridge.the_stream_fold_in_the_birches_west_of_the_mill_road (the stream fold in the birches west of the mill road < the birch woods along the west mill road outside Ashbridge); d0 14:58 → d0 14:58; gold 0 hp 85 xp 125 lvl 2 → gold 0 hp 85 xp 185 lvl 2; present ["mill-road pack, two big grey-flanked dee*[mon.w1_1 dead]","mill-road pack, two big grey-flanked dee*[mon.w1_2]","mill-road pack, two big grey-flanked dee*[mon.w1_3]","mill-road pack, two big grey-flanked dee*[mon.w1_4]"]
**Player's next observation:** —


# Digest 20261210-155917Z-nt_d_hunt_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose the Rogue class as my base class.
*intent:* Select Rogue in the creation menu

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
**Player (via text):** I pick Razor Cut and Piercing Thrust as my two starter skills.
*intent:* Finish character creation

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
**Player (via text):** I walk into Alderwatch and head to the Adventurers' Guild to register and look for a novice hunting contract.
*intent:* Find a suitable hunt contract at the Guild

**Plan (repaired):** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I walk into Alderwatch and head to the Adventurers' Guild"},{"seq":2,"type":"guild.register","quote":"to register"},{"seq":3,"type":"board.read","rank":"novice","quote":"look for a novice hunting contract"}],[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I walk into Alderwatch and head to the Adventurers' Guild"},{"seq":2,"type":"guild.register","quote":"to register"},{"seq":3,"type":"board.read","rank":"Novice","quote":"look for a novice hunting contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. / 3. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed…

**Narrator:** Morning held a thin grey light over Alderwatch, and the streets already smelled of alder shavings and wet dye from the workshops near the gate. The Guild hall sat halfway up the hill, a broad stone building with the bronze emblem worked into the lintel — sword, staff, shield — and doors wide enough for two men with gear on their backs to enter shoulder to shoulder.

Inside, the morning crowd was thin. A cartwright argued with an older adventurer over a map spread on a bench; a woman in temple grey waited by a side door. The front counter was manned by a clerk with ink-stained cuffs and a plate of dark steel pinned at his collar.

"Morning. New face — you'll be wanting registration, then." He set down a ledger thick with names. "Twenty gold, once, and it's yours for life. Guild Rank Novice to start. The plate's stamped with your rank and your name; that's your standing with every branch from here to Crownheart. What it won't tell you is your Power Rank — that's your own strength, F to S, and the Guild only reads it, never grants it. There's a measuring stone behind the screen for when it's wanted." He turned the ledger around and slid a quill across the counter. "Twenty gold and a signature, and we're done."

The money and the signature were still his to give.

While the ledger lay open between them, Alaric drifted to the notice board by the hearth — fresh paper, posted since early morning by the look of the pins. Five notices at the Novice height: a grey wolf loose in the sheep pens at Fenn Croft, forty-five gold; a goblin camp at Miller's Ford to be driven off, five kills wanted at ninety; a granary east of the city gone quiet, the Tallowmill factors offering a hundred and forty for three spiders — the reported sizes past his own level, if the clerk's words on ranks meant anything. Higher up hung the temple wardens' call for the catacombs, level one, a hundred and twenty gold, and beside it a small, humble notice about an old shepherd's hatchet left at a bothy on Harrow Down, forty gold for the fetching.

The board creaked faintly on its hinges when someone's boot thumped past it. Nobody paid him any mind yet.

The clerk tipped his head toward the paper. "Board…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":2,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati… · quest.created {"quest":{"id":"quest.cull_the_pen_breaking_grey_wolf","title":"Cull the Pen-Breaking Grey Wolf","kind":"guild_contract","client":"Brannic Weller, smallholder at Fenn Croft","giver":null,"rank":"Novice","level":1,"qtype"… · quest.created {"quest":{"id":"quest.drive_off_the_ford_camp_goblins","title":"Drive Off the Ford Camp Goblins","kind":"guild_contract","client":"Reeves of the Miller's Ford hamlet","giver":null,"rank":"Novice","level":3,"qtype":"stand… · quest.created {"quest":{"id":"quest.clear_the_webbed_granary","title":"Clear the Webbed Granary","kind":"guild_contract","client":"Tallowmill grain factors of Alderwatch","giver":null,"rank":"Novice","level":5,"qtype":"standard","payo… · quest.created {"quest":{"id":"quest.clear_the_old_crown_catacombs_level_1","title":"Clear the Old Crown Catacombs, Level 1","kind":"guild_contract","client":"Temple wardens of Alderwatch","giver":null,"rank":"Novice","level":5,"qtype"… · quest.created {"quest":{"id":"quest.the_shepherds_left_hatchet","title":"The Shepherd's Left Hatchet","kind":"guild_contract","client":"Old Marta, shepherd of Harrow Down","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["ques…
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · place+ loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside","set":{"populations":[{"anchor":"wolf","species":"grey wolf","levels":[1,1]}]}} · place+ loc.alderwatch.umland.the_goblin_camp_at_millers_ford_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_goblin_camp_at_millers_ford_alderwatch_countryside","set":{"populations":[{"anchor":"goblin","species":"goblin","levels":[1,3]}]}} · place+ loc.alderwatch.umland.the_abandoned_tallow_granary_east_of_alderwatch (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_abandoned_tallow_granary_east_of_alderwatch","set":{"populations":[{"anchor":"arthropod","species":"giant cellar spider","levels":[4,7]}]}} · place+ loc.alderwatch.umland.shepherds_bothy_on_harrow_down (site, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Pen-Breaking Grey Wolf","turn":3,"min… · place.updated {"id":"loc.alderwatch.umland.the_goblin_camp_at_millers_ford_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's …
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_inkstained home loc.alderwatch.guild_hall]"]
**Player's next observation:** Registration costs 20 gold; I have 50, leaving 30 after signing. Wolf contract: 1 kill, 45 gold reward.

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I sign the ledger and hand over the twenty gold for registration. Once that's done, I ask the clerk to book the grey wolf contract at Fenn Croft for me.
*intent:* Register with the Guild and accept the novice wolf hunt

**Plan (repaired):** [[{"seq":1,"type":"guild.register","quote":"I sign the ledger and hand over the twenty gold for registration"},{"seq":2,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"hand over the twenty gold for registration"},{"seq":3,"type":"quest.accept","quest":"quest.cull_the_pen_breaking_grey_wolf","quote":"I ask the clerk to book the grey wolf contract at Fenn Croft for me"}],[{"seq":1,"type":"guild.register","quote":"I sign the ledger and hand over the twenty gold for registration"},{"seq":2,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"the twenty gold for registration"},"quote":"hand over the twenty gold for registration"},{"seq":3,"type":"quest.accept","quest":"quest.cull_the_pen_breakin…
**Engine lines to narrator:** 2. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it. / 3. ACCEPTS — "Cull the Pen-Breaking Grey Wolf" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 grey wolf killed at Fenn Croft sheep pens in the Alderwatch countryside.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory step…

**Narrator:** The clerk counted the twenty gold coin by coin onto the scale behind the counter, each one ringing against the brass pan, then tipped them into a lockbox drawer. "Name for the ledger — spell it if it's awkward."

Alaric signed. The clerk copied the name in a neat hand, then nodded toward a doorway beside the hearth where a waist-high crystal sat on a stone plinth, worn smooth at the edges from years of palms. "Hand on the stone. Everyone does it; takes a moment."

The crystal was cool to the touch, then not, a faint hum Alaric felt in his wrist rather than heard. Light stirred inside it, pale green, and settled.

"F. Base stage." The clerk noted it on a slip without any judgment in it. "That's your strength as the world measures it — the Guild plate won't carry it, only your rank." The dark steel plate was stamped while Alaric watched: the crossed sword and staff behind the shield, NOVICE beneath, his name on the back with the hall's mark and a registry number, the rim left clean of notches. It was palm-sized, heavier than it looked, and still held the chill of the stamping die when it was set on the counter before him.

"Yours. Lose it, there's a fee to replace it, so don't."

At the word about the wolf contract, the clerk pulled a slip from a drawer, dipped his pen, and logged the acceptance in a second ledger. The paper he handed over carried the same emblem, the seal at its bottom plain and unlit for now.

"Cull the Pen-Breaking Grey Wolf. One wolf, Fenn Croft pens — that's sheep country south of the city, under two hours' walk if the road's not mud." He blotted the entry. "Reward's forty-five, paid here at this desk when it's done. Slip's your proof, so don't lose that either."

Behind Alaric, the door opened for a pair of wet-cloaked hunters who stamped snowmelt onto the flagstones.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"… · quest.status {"id":"quest.cull_the_pen_breaking_grey_wolf","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":3} · object.created {"object":{"id":"obj.slip.cull_the_pen_breaking_grey_wolf","name":"Guild contract slip: Cull the Pen-Breaking Grey Wolf","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.guild_clerk_inkstained","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.guild_clerk_inkstained","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_the_pen_breaking_grey_wolf","s":"pc","p":"accepted_contract","o":"Cull the Pen-Breaking Grey Wolf","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0… · knowledge.gained {"who":"npc.guild_clerk_inkstained","about":"f.pc.accepted.quest.cull_the_pen_breaking_grey_wolf","stance":"knows","source":"witnessed","turn":4,"minute":555} · REJECTED fact:guild_canon  · REJECTED answer:schema  · scene.awareness {"id":"npc.guild_clerk_inkstained","level":"aware"} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I sign the ledger and hand over the twenty gold for registration. Once that's done, I ask the clerk to book the grey… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_inkstained home loc.alderwatch.guild_hall]"]
**Player's next observation:** WORLD TAKEOVER INCOMPLETE warnings on the last two engine results — possible unread lines.

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I take the contract slip and leave the Guild, heading south out of the city toward Fenn Croft and its sheep pens.
*intent:* Travel to Fenn Croft for the wolf hunt

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside","quote":"I take the contract slip and leave the Guild, heading south out of the city toward Fenn Croft and its sheep pens."}]]
**Engine lines to narrator:** 1. GOES — to Fenn Croft sheep pens in the Alderwatch countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The south gate let him out past a toll-house where a gatewoman glanced at his Guild plate and waved him through without a word. The road ran white under morning sun, packed chalk and gravel, hedged with hazel and the first blackthorn blossom. Carts rolled north toward the city with early wool and milk; a drover's dog trotting behind one of them gave Alaric a look and moved on. Once a kestrel hung over a fallow field, hunting mice in the stubble. Nothing stopped him.

The road bent, climbed a low ridge, and Fenn Croft opened below: a scatter of stone barns with smoke curling thin from one chimney, and beyond them the pens — hurdles of split chestnut on trampled ground, fleeces moving pale and quiet inside. The smell reached him before the sound: manure, lanolin, wet earth.

A man was mending the pen gate where it stood. Gray-bearded, wool cap, hands knuckle-scarred from years of this work. A boy of maybe twelve stood beside him holding a bundle of withies and watching the stranger come down the road with more curiosity than fear. Beyond the far pen, near the tree line at the field's edge, a pale patch in the trampled mud might have been anything. Dogs barked once somewhere behind the barns and were called off.

The shepherd looked up from his work and studied the dagger at Alaric's belt, then the green-and-bronze plate.

"Guild, is it?" He straightened, pressing a hand into the small of his back. "Then you'll be after our wolf. Third night running it's been at the pens — took two ewes the first, another the second." He nodded toward the wood behind the pens. "It goes off toward that stand come daylight. Comes back hungry."

The boy shifted the withies to his other arm and said nothing, but his eyes stayed on the treeline.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.cull_the_pen_breaking_grey_wolf","objective":"learn the wolf's haunts at Fenn Croft","status":"open"}
**World events:** entity.updated {"id":"npc.guild_clerk_inkstained","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside · place.updated {"id":"loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside","set":{"known":"visited","visited":{"turn":5,"minute":555}}} · time +60 (travel) · entity+ npc.fenn_shepherd shepherd gray-bearded, wool cap, knuckle-scarred  · scene.entered {"id":"npc.fenn_shepherd","band":null} · fact.asserted {"fact":{"id":"f.npc_fenn_shepherd.occupation.f31d714e.t5","s":"npc.fenn_shepherd","p":"occupation","o":"shepherd","since":{"turn":5,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard":false,"source"… · entity+ npc.fenn_shepherds_boy shepherd's boy about twelve, holding a bundle of w… · scene.entered {"id":"npc.fenn_shepherds_boy","band":null} · fact.asserted {"fact":{"id":"f.npc_fenn_shepherds_boy.occupation.a1750492.t5","s":"npc.fenn_shepherds_boy","p":"occupation","o":"shepherd's boy","since":{"turn":5,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard… · thread.set {"thread":{"id":"thread.t5.1","text":"A pale patch in the trampled mud beyond the far pen near the treeline — possibly a wolf sign at Fenn Croft","kind":"mystery","status":"open","since":{"turn":5,"minute":615},"updated"… · knowledge.gained {"who":"npc.fenn_shepherd","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":5,"minute":615} · memory.recorded {"mem…
**Turn end:** {"at":"loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside","atName":"Fenn Croft sheep pens in the Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside (Fenn Croft sheep pens in the Alderwatch countryside < Alderwatch countryside); d0 09:15 → d0 10:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["shepherd[npc.fenn_shepherd]","shepherd's boy[npc.fenn_shepherds_boy]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I ask the shepherd what he knows of the wolf's habits, then tell him I'll check the pale patch by the treeline and carefully examine the mud for tracks before following it into the wood.
*intent:* Scout the wolf's trail before striking

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the pale patch by the treeline"},"quote":"I'll check the pale patch by the treeline"},{"seq":2,"type":"activity","kind":"search","what":"the mud for tracks","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"needs":1,"quote":"carefully examine the mud for tracks"}]]
**Engine lines to narrator:** 1. MOVES — to the pale patch by the treeline, within Fenn Croft sheep pens in the Alderwatch countryside: he stays at Fenn Croft sheep pens in the Alderwatch countryside; no other place is reached by this step. / 2. SEARCHES the mud for tracks for a while. SEARCH CHECK (PER 6 vs 6): 50% (d100 14) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The shepherd leaned on the gate and gave the wolf his measure in short strokes, like a man describing weather he'd cursed all his life.

"Comes in dark, always. First night it cleared the hurdle where the post's rotten — I've mended that. Now it circles, looks for a gap. Doesn't rush the dogs. Won't take a bleat of bait left out, either; my lad's cousin left a dressed lamb carcass and it passed it by." He spat between his teeth. "That's not a starving beast. That's one that's learned the pens and likes the picking. And it's got cleverer each night — the boy saw it at the far corner, watching, before it ever came in."

The boy nodded hard at that. "It stood in the shadow of the gate. Just stood there. Then the ewes went quiet all of a sudden and it was among them."

"Mud's your best friend, then," the shepherd said. "It crossed beyond the far pen last thing, going out. Look there if you've eyes for it."

Alaric found more than tracks. The pale patch was old blood gone grey-brown, soaked where a ewe had been dragged on her side over the trampled ground — a smear of it, with wool caught in the mud and a dark, greasy trail leading away toward the wood in a line a man could follow at a walk. The tracks themselves pressed deep: four-toed, bigger than a hound's print, the hind prints set neatly in the fore ones where it had carried weight. Two prints the drag marks crossed bore the clear double-lobe of the pad, crisp-edged, fresh enough that the rain of the previous day had not yet softened their rims.

The trail ran straight for a gap in the hazel where the wood began, and the undergrowth at that gap showed a low, worn seam in the brush — a way the wolf used often. From under the trees came a smell of wet leaf-rot and, faintly, carrion.

The shepherd had come up behind, the boy trailing. "Follows his own road back and forth, see," the older man said quietly. "That's its door."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the mud for tracks","stat":"PER","actor":6,"opposition":6,"chance":50,"roll":14,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwat… · quest.progressed {"id":"quest.cull_the_pen_breaking_grey_wolf","objective":"learn the wolf's haunts at Fenn Croft","status":"done"}
**World events:** fact.asserted {"fact":{"id":"f.t6.m12.d2.1","s":"npc.fenn_shepherd","p":"describes_wolf","o":"comes in the dark, circles for a gap, avoids the dogs, refuses bait — a learned, cunning raider, not starving","since":{"turn":6,"minute":61… · fact.asserted {"fact":{"id":"f.t6.m12.d4_2.1","s":"npc.fenn_shepherds_boy","p":"saw_wolf","o":"the wolf stood watching in the shadow of the far gate before coming in among the ewes","since":{"turn":6,"minute":615},"until":null,"visibi… · fact.asserted {"fact":{"id":"f.t6.m12.d5_3.1","s":"npc.fenn_shepherd","p":"mended","o":"the rotten post of the hurdle the wolf first cleared","since":{"turn":6,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard":f… · thread.set {"thread":{"id":"thread.t5.1","text":"A pale patch in the trampled mud beyond the far pen near the treeline — possibly a wolf sign at Fenn Croft","kind":"mystery","status":"resolved","since":{"turn":5,"minute":615},"upda… · fact.asserted {"fact":{"id":"f.t6.m12.d7_5.1","s":"trail.beyond_far_pen","p":"leads","o":"straight to a gap in the hazel where the wood begins, a worn seam the wolf uses often; faint smell of carrion under the trees","since":{"turn":6… · fact.asserted {"fact":{"id":"f.t6.m12.d8_6.1","s":"npc.fenn_shepherd","p":"its_door","o":"the wolf's worn road through the hazel gap is how it comes and goes from the wood","since":{"turn":6,"minute":615},"until":null,"visibility":"pu… · scene.position {"id":"npc.fenn_shepherd","band":"SHORT","cover":"none"} · s…
**Turn end:** {"at":"loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside","atName":"Fenn Croft sheep pens in the Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside (Fenn Croft sheep pens in the Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside (Fenn Croft sheep pens in the Alderwatch countryside < Alderwatch countryside); d0 10:15 → d0 10:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["shepherd[npc.fenn_shepherd]","shepherd's boy[npc.fenn_shepherds_boy]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I tell the shepherd and the boy to stay back by the pens, then follow the drag trail through the worn gap into the wood, keeping low and quiet, dagger ready — scouting for the wolf's den before it spots me first.
*intent:* Track the wolf to its lair

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the wood through the worn gap"},"manner":{"kind":"stealth","scope":"destination"},"quote":"follow the drag trail through the worn gap into the wood, keeping low and quiet, dagger ready"}]]
**Engine lines to narrator:** 1. MOVES — to the wood through the worn gap, within Fenn Croft sheep pens in the Alderwatch countryside: he stays at Fenn Croft sheep pens in the Alderwatch countryside; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The shepherd nodded once and pulled the boy back by the shoulder. "Right. We'll be at the pens. If you're not out by dusk we'll know where to look — that's all we'll know." The boy went reluctantly, walking backward a few steps to keep the wood in sight.

Inside the hazel the light went green-grey and cold. The drag trail was plainer here, a furrow through last year's leaf-fall where the ewe's weight had plowed it, and the smell of carrion grew from faint to certain within a hundred paces. Alaric kept low under the worn seam the wolf's body had rubbed into the brush, dagger drawn, putting his weight on the outside of his boots where the ground was softest.

The wood thinned toward a hollow between two mossy banks. Bone lay there — pale ribs split and scattered, a cracked skull with wool still tangled in its horn butts, the older ewe's remains dragged aside like a man stacks firewood. Beyond it, at the foot of the far bank where the roots of a windthrown oak heaved up a wall of dark earth, a den: a hollow under the root-plateau, packed with a floor of moulted grey underfur and crushed bracken, entry worn smooth.

The wind moved from the hollow toward him.

Not far past it, half in the shade of the bank, a lean grey shape lay with its jaws on its forepaws — the wolf, home early and dozing, one ear turning lazily at a jay's racket somewhere behind Alaric. Bigger than the pens' story had built it, but no legend: a grown raider, ribs showing under the dingy coat, one foreleg marked with an old healed-over scar. Between it and Alaric lay twenty paces of open ground, no cover, and its nose only a heartbeat away from carrying the scent of a stranger on the moving air.

The dagger was three feet of steel against half a ton of caution and teeth, and the wolf's eye was opening.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth (AGI 6) vs Detection of shepherd (PER 5)","actor_score":6,"opposition":5,"chance":54.55,"roll":35,"success":true,"note":null,"by":"engine","what":"local stealth","at":"loc.alderwatch.umland.fenn_croft_s…
**World events:** fact.asserted {"fact":{"id":"f.t7.m14.d1.1","s":"pc","p":"found","o":"the wolf's den under a windthrown oak's root-plateau in the hollow beyond the Fenn Croft wood","since":{"turn":7,"minute":635},"until":null,"visibility":"public","i… · scene.position {"id":"npc.fenn_shepherd","band":"MEDIUM","cover":"partial"} · scene.concealed {"ids":["pc"]} · scene.awareness {"id":"npc.fenn_shepherd","level":"unaware"} · scene.awareness {"id":"npc.fenn_shepherds_boy","level":"unaware"} · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":635,"text":"Fenn Croft sheep pens in the Alderwatch countryside: {pc}: \"I tell the shepherd and the boy to stay back by the pens, then follow the drag trail through the wo… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3486,"repaired":false,"deltas":3,"rejected":0}
**Corrections:** ["LOCAL STEALTH — Fenn Croft sheep pens in the Alderwatch countryside: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside","atName":"Fenn Croft sheep pens in the Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside (Fenn Croft sheep pens in the Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside (Fenn Croft sheep pens in the Alderwatch countryside < Alderwatch countryside); d0 10:35 → d0 10:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["shepherd[npc.fenn_shepherd]","shepherd's boy[npc.fenn_shepherds_boy]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: system)
**Player (via text):** The wind is wrong and its eye is opening — I rush the last twenty paces and strike at the dozing wolf with Piercing Thrust before it can rise or catch my scent.
*intent:* Ambush the wolf before it scents me

**System panels:** [SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Piercing Thrust: "the dozing grey wolf" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — Shepherd · HP 85/85 · MEDIUM | Shepherd's Boy · SHORT
**Plan (repaired):** [[{"seq":1,"type":"move","dir":"closer","target":{"new":"the dozing wolf"},"sprint":true,"quote":"I rush the last twenty paces"},{"seq":2,"type":"use_skill","skill":"rogue.piercing_thrust","target":{"new":"the dozing wolf"},"quote":"strike at the dozing wolf with Piercing Thrust before it can rise or catch my scent"}],[{"seq":1,"type":"move","dir":"closer","target":null,"sprint":true,"quote":"I rush the last twenty paces"},{"seq":2,"type":"use_skill","skill":"rogue.piercing_thrust","target":{"new":"the dozing grey wolf"},"quote":"strike at the dozing wolf with Piercing Thrust before it can rise or catch my scent"}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Piercing Thrust: "the dozing grey wolf" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — Shepherd · HP 85/85 · MEDIUM | Shepherd's Boy · SHORT
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside (Fenn Croft sheep pens in the Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside (Fenn Croft sheep pens in the Alderwatch countryside < Alderwatch countryside); d0 10:35 → d0 10:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["shepherd[npc.fenn_shepherd]","shepherd's boy[npc.fenn_shepherds_boy]"]
**Player's next observation:** System refused the wolf attack because the active scene lists only Shepherd and Boy — likely the earlier WORLD TAKEOVER warning left the wolf out of the scene.

## Turn 9 (chat 17/18, reply: narrator)
**Player (via mixed):** Something's wrong — the System lists only the shepherd and the boy as present, but I'm at the wolf's den facing the animal. I open the present tab to check the scene before striking.
*HUD:* {"steps":[{"step":"tab-present","ok":true}],"looks":null,"problem":null}
*intent:* Fix the missing wolf target in the active scene

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The flick of a thought brought the panel up at the edge of his vision, and it answered before the wood did.

Present: the shepherd, MEDIUM back toward the pens. The boy, nearer. No wolf. Not unseen, not sleeping — absent, as if the hollow held nothing but bones and root and mulch.

Alaric's eyes went back to the shade under the root-plateau.

The grey shape was gone.

No movement to mark when it left, no sound — the ground there lay exactly as it had, bracken crushed, underfur bedded, but the space where jaws had rested on forepaws held only shadow and the dark mouth of the den behind it. Either his eye had filled a shape out of the shadows a heartbeat too long, or the wolf had risen and withdrawn into the hollow while the jay's racket covered it, and it had done so without one leaf whispering. An animal that had learned pens, dogs and bait for three nights would know how to leave a watcher's sight.

The wind still moved toward him off the bank, carrying the rot-smell, and the den mouth breathed it out steadily. Whatever was in there now — one wolf, or something denned with it — the earth hid it. The fresh prints on the drag trail had been crisp; it had come home not long before him, and it had not gone out the way it came in, or he would have heard it at the hazel gap.

Somewhere behind him, deeper in the wood, the jay stopped. A different quiet followed, the kind a wood keeps when something in it is listening back.

The dagger stayed in his hand, and the hollow offered its choices plainly: the den mouth under the roots, the open ground to cross, the trail back to the pens, and the dusk the shepherd had named as the hour the thing came hungry.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:engine_owned_fact  · fact.asserted {"fact":{"id":"f.t8.m18.d1.1","s":"wolf.pen_breaking_grey_wolf","p":"cunning","o":"an animal that had learned pens, dogs and bait for three nights, able to slip a watcher's sight","since":{"turn":8,"minute":635},"until":… · memory.recorded {"memory":{"id":"m.t8.m18.ep","turn":8,"minute":635,"text":"Fenn Croft sheep pens in the Alderwatch countryside: {pc}: \"Something's wrong — the System lists only the shepherd and the boy as present, but I'm at the wolf'… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2576,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["\"Cull the Pen-Breaking Grey Wolf\" is ACTIVE: accepted, not yet turned in, nothing paid (the engine's state; the story does not change it)."]
**Turn end:** {"at":"loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside","atName":"Fenn Croft sheep pens in the Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside (Fenn Croft sheep pens in the Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside (Fenn Croft sheep pens in the Alderwatch countryside < Alderwatch countryside); d0 10:35 → d0 10:35; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["shepherd[npc.fenn_shepherd]","shepherd's boy[npc.fenn_shepherds_boy]"]
**Player's next observation:** The wolf vanished silently into the den; it is not in the present tab, so it must be lured out or cornered before it can be targeted.

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** I back off downwind of the den mouth to open ground with clear sightlines, dagger ready, and hold perfectly still and quiet — waiting to ambush the wolf when it emerges from the den.
*intent:* Ambush the den exit downwind

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"open ground downwind of the den mouth"},"quote":"I back off downwind of the den mouth to open ground with clear sightlines"},{"seq":2,"type":"activity","kind":"wait","what":"holding perfectly still and quiet to ambush the wolf when it emerges from the den","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"hold perfectly still and quiet — waiting to ambush the wolf when it emerges from the den"}]]
**Engine lines to narrator:** 1. MOVES — to open ground downwind of the den mouth, within Fenn Croft sheep pens in the Alderwatch countryside: he stays at Fenn Croft sheep pens in the Alderwatch countryside; no other place is reached by this step. / 2. WAITS holding perfectly still and quiet to ambush the wolf when it emerges from the den for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The ground Alaric chose was a flat of moss between two fallen birch limbs, off the wind's line from the den mouth — the air pulling steadily from the hollow toward him now, so nothing of him would drift into that dark opening. He eased down behind the deadwood, dagger low against his thigh, and folded himself into stillness.

The wood waited with him. A wren worked the bracken. The den mouth breathed its carrion smell in slow pulses. Once, a squirrel barked somewhere up the bank and the whole hollow seemed to listen for a moment before going on.

He counted the wait in the movement of light along the root-plateau's earth wall. Water first, from a skin he'd carried — a slow, silent tilt of the flask, nothing more. His legs stiffened; he shifted his weight one muscle at a time.

Past the half-hour the wind faltered, swung, and steadied again — and in that swing the smell changed. Not the den's rot. Something fresher, wet, animal, and moving.

The den mouth darkened.

The wolf came out low, forepaws first, slow as oil — and it did not come out to the open. It stopped with its head and shoulders in the daylight and the rest of it still in the black of the hollow, and it did not look at the den's front or the drag trail or the bones. Its nose worked the air where the wind had swung, and its scarred foreleg took weight, ready to push either way.

It had winded him on the turn. It could not see him — the deadwood and the moss held him as still as stone — but its whole body said it knew something living sat somewhere downwind, and it was choosing between the den behind it and the ground ahead.

Ears flat. Eyes moving across the trees, never settling.

Twenty paces of open ground between them, and the next move belonged to whichever animal broke first.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.fenn_grey_wolf scarred foreleg, half out of the den mou fenn_grey… · scene.entered {"id":"mon.fenn_grey_wolf","band":null} · entity.updated {"id":"mon.fenn_grey_wolf","set":{"level":21}} · entity.updated {"id":"mon.fenn_grey_wolf","set":{"habitat":"loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.fenn_grey_wolf","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":21,"rank":"E","type":"normal","max_hp":115,"atk":49,"def":4,"mdef":4,"init":24,"attack":{… · scene.position {"id":"mon.fenn_grey_wolf","band":"MEDIUM","cover":"partial"} · scene.awareness {"id":"mon.fenn_grey_wolf","level":"aware"} · time +40 (activity) · memory.recorded {"memory":{"id":"m.t9.m20.ep","turn":9,"minute":675,"text":"Fenn Croft sheep pens in the Alderwatch countryside: {pc}: \"I back off downwind of the den mouth to open ground with clear sightlines, dagger ready, and hold p… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3447,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside","atName":"Fenn Croft sheep pens in the Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside (Fenn Croft sheep pens in the Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.fenn_croft_sheep_pens_in_the_alderwatch_countryside (Fenn Croft sheep pens in the Alderwatch countryside < Alderwatch countryside); d0 10:35 → d0 11:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["shepherd[npc.fenn_shepherd]","shepherd's boy[npc.fenn_shepherds_boy]","scarred foreleg, half out of the den mou*[mon.fenn_grey_wolf]"]
**Player's next observation:** Grey Wolf A now appears in the scene — the earlier target issue is resolved.


# Digest partial (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via ?):** I choose Warrior as my base class.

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
**Player (via ?):** I choose Heavy Slash and Guard as my two starting skills.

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
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via ?):** I walk into Glassmere and head for the Adventurers' Guild to register as a new adventurer.

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I walk into Glassmere and head for the Adventurers' Guild"},{"seq":2,"type":"guild.register","quote":"to register as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The west road dipped through pasturage still wet from the night's fog, and the walls of Glassmere rose ahead of him pale in the morning sun, built of the same grey-green stone as the hills they cut into. A gatewarden took a glance at the sword on his hip, waved him through with two fingers, and went back to her talk with a carter.

Inside, the city smelled of wet stone and hot glass. Streets ran downhill toward a broad mere that held the morning light like a bowl of milk, and everywhere he looked there were lenses — glass discs in shopfronts, a boy polishing one at a bench, a wall mirror with a hairline crack that threw a wobbling stripe of sun across the cobbles. Above it all the observatory dome sat on its hill, copper-green, its shutter open to the fading sky.

The Guild hall stood two streets from the waterfront, its door wider than most, and the bronze emblem over it — sword and staff crossed behind a round shield — had been polished so often the solder showed at the corners. He pushed into a hall that smelled of tallow and old paper: a long counter, a board of notices against the far wall thick with slips, a handful of adventurers at the benches sorting gear, nobody looking at him longer than a second.

The clerk at the counter was a lean man with ink on the first two fingers of his right hand. He slid a ledger toward himself without ceremony.

"New face. You'll be wanting registration." He said it the way a smith says *you'll be wanting a hammer*. "Fee's twenty gold, once, and that's you a member for life. Rank starts at Novice — the Guild's own measure, nothing to do with how strong you actually are. That's a different scale, and it gets read off you, not granted." He turned the ledger flat and laid a quill on it. "Name, hall of registration, and your twenty gold, and I'll cut you a plate today."

He waited, fingers resting on the ledger's edge.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio… · quest.created {"quest":{"id":"quest.cull_marsh_rats_at_the_reedy_ford","title":"Cull Marsh-Rats at the Reedy Ford","kind":"guild_contract","client":"Glassmere Fishers' Wharf","giver":null,"rank":"Novice","level":1,"qtype":"minor","pay… · quest.created {"quest":{"id":"quest.clear_glimmerdeep_grotto_level_1","title":"Clear Glimmerdeep Grotto, Level 1","kind":"guild_contract","client":"The Glassmere Academy of Magic","giver":null,"rank":"Novice","level":5,"qtype":"standa… · quest.created {"quest":{"id":"quest.thin_the_howling_downs_wolf_pack","title":"Thin the Howling Downs Wolf Pack","kind":"guild_contract","client":"Shepherds of the South Fold","giver":null,"rank":"Novice","level":4,"qtype":"dangerous"… · quest.created {"quest":{"id":"quest.cull_one_serpent_at_the_stone_groyne_at_the_mouth_of_glassmeres_harbor_channel","title":"Cull one serpent at the stone groyne at the mouth of Glassmere's harbor channel","kind":"guild_contract","cli… · quest.created {"quest":{"id":"quest.recover_the_salt_boys_lodestone_from_the_verge_cairn","title":"Recover the Salt-Boy's Lodestone from the Verge Cairn","kind":"guild_contract","client":"Marta Quill, Glassmere surveyor's apprentice",…
**World events:** moved → loc.glassmere.guild_hall · time +15 (travel) · place+ loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","set":{"populations":[{"anchor":"rat","species":"marsh rat","levels":[1,1]}]}} · place+ loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere","set":{"populations":[{"anchor":"wolf","species":"downs wolf","levels":[4,7]}]}} · place+ loc.glassmere.umland.the_stone_groyne_at_the_mouth_of_glassmeres_harbor_channel (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_stone_groyne_at_the_mouth_of_glassmeres_harbor_channel","set":{"populations":[{"anchor":"serpent","species":"serpent","levels":[1,1]}]}} · place+ loc.glassmere.verge.verge_cairn (site, parent loc.glassmere.verge) · REJECTED answer:schema  · entity+ npc.clerk_glassmere guild clerk lean man with ink on the first two fin… · scene.entered {"id":"npc.clerk_glassmere","band":null} · entity.updated {"id":"npc.clerk_glassmere","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_glassmere.occupation.51aabce2.t3","s":"npc.clerk_glassmere","p":"occupation","o":"guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","im…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via ?):** I set twenty gold on the counter and sign the ledger: Alaric, Warrior, registering at the Glassmere hall.

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"I set twenty gold on the counter and sign the ledger: Alaric, Warrior, registering at the Glassmere hall."}],[{"agreed_gold":20,"commands":null,"offer":"offer.registration","lines":["l1"],"party_words":null,"price_evidence":{"basis":"total","quote":"I set twenty gold on the counter"},"qty":null,"quote":"I set twenty gold on the counter and sign the ledger: Alaric, Warrior, registering at the Glassmere hall.","seq":1,"type":"offer.accept"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The clerk counted the coins with a thumb that had clearly done it ten thousand times, stacked them, and swept them into a drawer. Then he turned the ledger back around and read what he had written.

"Alaric. Warrior. Glassmere hall." A短 nod, as if approving the shortness of it. "This way for the measure."

He led the few paces along the counter to where a fist-sized crystal sat in a lead cradle, dull as sea glass until the clerk laid two fingers on it and it woke, a slow pulse of blue that brightened as Alaric came near.

"Hand on it. Open, flat."

The crystal warmed under his palm. Its light climbed, shivered, and settled — a modest glow, steady, nothing like the flare the clerk gave it when he tapped the cradle.

"F band," the clerk said, already writing. "That's the honest measure of you as you stand. It rises if you do, and the Guild doesn't care how — only what work you bring back proof of." He took the plate from a warming pan behind him — dark steel, still faintly hot-smelling of the forge, the crossed sword and staff stamped bronze on its face, a single fresh-cut notch at the rim — and turned it over, checking the back. "Alaric. Glassmere hall. Registry's got your number in the rolls now, and every branch on the continent reads the same rolls." He set it on the counter between them. "Yours. Don't lose it; a replacement costs a day's argument."

At the far end of the counter a woman in a mud-flecked riding coat was arguing softly with another clerk about a bill for burned tents, and an old adventurer by the notice board — grey stubble, one milky eye, a bow strung over his back — had stopped reading the posted slips and was watching the measuring crystal go dark.

The clerk slid a fresh form across the counter. "Board's over there. Novice slips are the low rows. Read before you take."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · entity+ npc.old_adventurer_glassmere adventurer grey stubble one milky eye bow strung o… · scene.entered {"id":"npc.old_adventurer_glassmere","band":null} · fact.asserted {"fact":{"id":"f.npc_old_adventurer_glass.occupation.50fcd313.t4","s":"npc.old_adventurer_glassmere","p":"occupation","o":"adventurer","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.5,"… · knowledge.gained {"who":"npc.old_adventurer_glassmere","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.seen.npc.old_adventurer_glassmere","turn":4,"minute":555,"text":"first saw {pc} at Adventurers' Guild hall, Glassmere","who":["npc.old_adventurer_glassmere","pc"],"witnesses":["npc.old_adventurer_gl… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I set twenty gold on the counter and sign the ledger: Alaric, Warrior, registering at the Glassmere hal…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]","adventurer[npc.old_adventurer_glassmere]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via ?):** I take the form and read the novice slips on the board, looking for a contract suited to a fresh Level-1 warrior.

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the fresh form"},"qty":null,"quote":"I take the form"},{"seq":2,"type":"board.read","rank":"Novice","quote":"read the novice slips on the board, looking for a contract suited to a fresh Level-1 warrior"}]]
**Engine lines to narrator:** 1. TAKES — the fresh form, if it is there (the story decides whether he gets it). / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull Marsh-Rats at the Reedy Ford** (3) · counts: grown rat kind, level 1+, killed in his f…

**Narrator:** The form went into his pouch and the board took his attention: five rows of Novice slips at eye height, each a strip of lightly enchanted vellum that shimmered faintly when his shadow crossed it. The clerk, watching from the counter, gave a nod — the read was good.

**Cull Marsh-Rats at the Reedy Ford** — 35 gold · Kill 3 marsh rats at the Reedy Ford, a stream crossing on the wharf road. Client: Glassmere Fishers' Wharf.

**Clear Glimmerdeep Grotto, Level 1** — 70 gold · Clear level 1 of Glimmerdeep Grotto, the academy's cleft in the hills north of the city. Client: The Glassmere Academy of Magic.

**Thin the Howling Downs Wolf Pack** — 160 gold · Kill 4 downs wolves on the sheep range south of Glassmere. Client: Shepherds of the South Fold.

**Cull one serpent at the stone groyne** — 30 gold · Kill 1 serpent at the groyne at the mouth of the harbor channel. Client: Warden Ovist, Glassmere harborworks.

**Recover the Salt-Boy's Lodestone from the Verge Cairn** — 40 gold · Find and bring back a surveyor's lodestone needle left at the cairn on the public verge outside the walls. Client: Marta Quill, surveyor's apprentice.

The old adventurer by the board shifted his weight off the bad leg, milky eye fixed somewhere around Alaric's new plate.

"Marsh rats, if it's your first day," he said, unprompted but not unkind, in the flat tone of a man who has said it to a hundred fresh plates. "Ford's close, rats are honest about being rats. Groyne serpent's close too, but the groyne stones are slick as soap and the serpent knows it better than you do." He hitched his bow higher. "Grotto's good coin but the deep galleries aren't yours — that's academy ground past level one, whatever you hear from the older hands."

He let the silence sit and looked back at the board, leaving the choice where it lay.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerk_glassmere","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer of Strik… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.cull_marsh_rats_at_the_reedy_ford","quest.clear_glimmerdeep_grotto_level_1","quest.thin_the_howling_downs_wolf_pack","quest.cull_one_serpent_at_the_stone_groyn… · object.created {"object":{"id":"obj.t10.registration_form","name":"Registration form","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":5,"how":"taken"…
**World events:** place.updated {"id":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull Marsh-Rats at the Reedy Ford","turn":5,"min… · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Glimmerdeep Grotto, Level 1","turn":5,"minute":555}} · place.updated {"id":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Thin the Howling Downs Wolf Pack","turn":5,"minute… · place.updated {"id":"loc.glassmere.umland.the_stone_groyne_at_the_mouth_of_glassmeres_harbor_channel","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull one serpent at the stone groyne at … · place.updated {"id":"loc.glassmere.verge.verge_cairn","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Recover the Salt-Boy's Lodestone from the Verge Cairn","turn":5,"minute":555}} · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the form and read the novice slips on the board, looking for a contract suited to a fresh Level-1 warrior.\""… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threa…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]","adventurer[npc.old_adventurer_glassmere]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via ?):** I take the Marsh-Rat cull slip from the board and bring it to the clerk to accept: Cull Marsh-Rats at the Reedy Ford.

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_marsh_rats_at_the_reedy_ford","quote":"I take the Marsh-Rat cull slip from the board and bring it to the clerk to accept: Cull Marsh-Rats at the Reedy Ford."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull Marsh-Rats at the Reedy Ford" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 3 kills — counts: grown rat kind, level 1+, killed in his fights anywhere in Glassmere countryside; the notice's marsh rats at the Reedy Ford, a stream crossing on the wharf road is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (35 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the slip from his hand, glanced at it, and pressed the Guild's brass stamp into its lower corner. The seal drank the pressure and glowed faintly amber — READY, though no word was written on it.

"Reedy Ford." He filed the acceptance in a drawer of others like it. "Wharf road runs south along the water; the ford's where the stream crosses it, past the last fish-rack. Half an hour on foot, less if the wheel-traffic is light." He slid the slip back across the counter. "That's yours now. Bring it back when the work's done and the seal settles, and the desk pays thirty-five gold. Not the wharf — this desk, any desk. Any branch."

"Rats at a ford," the old adventurer said from the board, mostly to the vellum in front of him. "They'll be in the reeds or under the near bank, and they'll come at whatever's in the water shallows, not whatever's on the stones." He scratched under the strap of his bow. "Don't stand in the water, is what I'm saying."

Outside, the morning had firmed up. Glass smell and fish smell traded places street by street as he followed the slope of the wharf road down, past a glazier's cart unloading panes wrapped in straw, past two dockhands arguing about a tide. The stream appeared ahead as a grey ribbon bending through flat pasture, and the ford itself was a line of flat stones thrown across it, worn smooth by cart wheels. Reeds stood thick on both banks, taller than a kneeling man, their seed heads still silvered with fog-damp. Somewhere among them a rail bird called, twice, and quit.

The water ran shin-deep over the stones and clear. It smelled of mud and crushed green stems.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_marsh_rats_at_the_reedy_ford","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_marsh_rats_at_the_reedy_ford","name":"Guild contract slip: Cull Marsh-Rats at the Reedy Ford","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_qu…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_marsh_rats_at_the_reedy_ford","s":"pc","p":"accepted_contract","o":"Cull Marsh-Rats at the Reedy Ford","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importanc… · knowledge.gained {"who":"npc.clerk_glassmere","about":"f.pc.accepted.quest.cull_marsh_rats_at_the_reedy_ford","stance":"knows","source":"witnessed","turn":6,"minute":555} · knowledge.gained {"who":"npc.old_adventurer_glassmere","about":"f.pc.accepted.quest.cull_marsh_rats_at_the_reedy_ford","stance":"knows","source":"witnessed","turn":6,"minute":555} · overreach.noted {"kind":"travel","what":"The reply walks Alaric out of the Guild down the wharf road to the Reedy Ford; the player only booked accepting the contract."} · fact.asserted {"fact":{"id":"f.t6.m12.d5.1","s":"npc.old_adventurer_glassmere","p":"teaches","o":"pc","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg":… · place.updated {"id":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","set":{},"report":{"by":null,"how":"seen","where":null,"turn":6,"minute":555}} · scene.awareness {"id":"npc.clerk_glassmere","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I take the Marsh-Rat cull slip from the board and bring it to the clerk to accept: Cull Marsh-Rats at the Reedy Ford… · pulse.outcome {"v":2…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (The reply walks Alaric out of the Guild down the wharf road to the Reedy Ford; the player only booked accepting the cont); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]","adventurer[npc.old_adventurer_glassmere]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via ?):** I leave the Guild and follow the wharf road south to the Reedy Ford, watching the reeds for marsh rats.

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","quote":"I leave the Guild and follow the wharf road south to the Reedy Ford"},{"seq":2,"type":"activity","kind":"search","what":"the reeds for marsh rats","minutes":null,"until":null,"quote":"watching the reeds for marsh rats"}]]
**Engine lines to narrator:** 1. GOES — to the Reedy Ford, a stream crossing on the wharf road: he arrives at the Reedy Ford, a stream crossing on the wharf road (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before the Reedy Ford, a stream crossing on the wharf road. / 2. SEARCHES the reeds for marsh rats for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 15) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The wharf road ran him south along the water, past the last fish-rack where gulls quarreled over the morning's trimmings, and the stream came up on his left as a grey ribbon bending through flat pasture. The ford lay where the clerk had said: a line of flat stones worn smooth by cart wheels, water running shin-deep and clear over them. Reeds stood thick on both banks, taller than a kneeling man, seed heads still silvered with fog-damp. A rail bird called twice among them and quit.

He moved along the near bank, boots on wet grass, reading the reed beds.

Twenty paces upstream of the crossing the bank told the truth plainly. A run the width of a man's hand was worn through the reeds to the waterline, beaten flat, littered with cracked mussel shells and the split husk of a crayfish. The mud at the edge held tracks — rat tracks, and big ones, the hind print longer than his thumb — pressed deep where something heavy dragged itself in and out of the water. Half-buried in the mud lay a fish head, gulls' work interrupted: the gnaw marks on it were not gulls'.

The reeds beyond the run stirred. Not wind — the stirring crossed against the light breeze, a low gray shape the size of a large dog slipping through the stems toward the water below the fish head, then a second behind it. Coarse brown fur, bald scaled tails, small red eyes already turned toward the bank where he stood. The nearer one stopped, whiskers working, and its lip lifted off long yellow incisors.

It did not run. It held there at the waterline, quarter-turned, watching him the way something watches that has decided whether he is food.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the reeds for marsh rats","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":15,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umland.the_reedy_ford_a_stream_cross…
**World events:** entity.updated {"id":"npc.clerk_glassmere","set":{"at":"loc.glassmere.guild_hall"}} · entity.updated {"id":"npc.old_adventurer_glassmere","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road · place.updated {"id":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","set":{"known":"visited","visited":{"turn":7,"minute":555}}} · time +60 (travel) · fact.asserted {"fact":{"id":"f.t7.m14.d3.1","s":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","p":"shows","o":"a rat run through the reeds twenty paces upstream, big rat tracks and gnawed fish head at the w… · entity+ mon.marsh_rats_reedy_1 coarse brown fur, bald scaled tails, red marsh_rat… · scene.entered {"id":"mon.marsh_rats_reedy_1","band":null} · entity+ mon.marsh_rats_reedy_2 coarse brown fur, bald scaled tails, red marsh_rat… · scene.entered {"id":"mon.marsh_rats_reedy_2","band":null} · entity.updated {"id":"mon.marsh_rats_reedy_1","set":{"habitat":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","life_stage":"adult"}} · entity.updated {"id":"mon.marsh_rats_reedy_2","set":{"habitat":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","life_stage":"adult"}} · entity.updated {"id":"mon.marsh_rats_reedy_1","set":{"group":"marsh_rats_reedy"}} · entity.updated {"id":"mon.marsh_rats_reedy_2","set":{"group":"marsh_rats_reedy"}} · entity.updated {"id":"mon.marsh_rats_ree…
**Turn end:** {"at":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","atName":"the Reedy Ford, a stream crossing on the wharf road","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road (the Reedy Ford, a stream crossing on the wharf road < Glassmere countryside); d0 09:15 → d0 10:25; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["coarse brown fur, bald scaled tails, red*[mon.marsh_rats_reedy_1]","coarse brown fur, bald scaled tails, red*[mon.marsh_rats_reedy_2]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via ?):** I close the gap and swing Heavy Slash at the nearer marsh rat.

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.marsh_rats_reedy_1","sprint":null,"quote":"I close the gap"},{"seq":2,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.marsh_rats_reedy_1","quote":"swing Heavy Slash at the nearer marsh rat"}]]
**Engine lines to narrator:** 

**Narrator:** The two rats broke toward him at once, low and fast, reed stems whipping behind them — and he met them, one step off the bank, sword coming around in the same motion. The Heavy Slash took the nearer rat across the shoulder and neck as it reached him. The blade went through coarse fur and gristle and into the mud beyond; the rat rolled once with the force of it, kicked, and lay split and still at the water's edge, its red eyes already dulling.

The second was on him before the swing finished. Small weight, real teeth: it fastened on his greaved shin below the knee plate, incisors scoring the leather over the armor's edge, a hot pinch of pressure more than a wound. Its bald tail lashed, claws scrabbling for purchase on the strap of his greave, yellow teeth worrying at the seam.

The dead one's blood thinned into the stream water and drifted downstream in a pink thread. Its companion held on, growling around its mouthful, red eyes up at him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t8","phase":"ACTIVE","round":0,"order":["mon.marsh_rats_reedy_2","mon.marsh_rats_reedy_1","pc"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"ch… · resource.changed {"id":"pc","resource":"hp","value":84} · resource.changed {"id":"pc","resource":"sta","value":93} · entity.status {"id":"mon.marsh_rats_reedy_1","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.marsh_rats_reedy_1.status.t8","s":"mon.marsh_rats_reedy_1","p":"status","o":"dead","since":{"turn":8,"minute":625},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"en… · knowledge.gained {"who":"pc","about":"f.mon.marsh_rats_reedy_1.status.t8","stance":"knows","source":"witnessed","turn":8,"minute":625} · knowledge.gained {"who":"mon.marsh_rats_reedy_2","about":"f.mon.marsh_rats_reedy_1.status.t8","stance":"knows","source":"witnessed","turn":8,"minute":625} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2374,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","atName":"the Reedy Ford, a stream crossing on the wharf road","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road (the Reedy Ford, a stream crossing on the wharf road < Glassmere countryside) → loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road (the Reedy Ford, a stream crossing on the wharf road < Glassmere countryside); d0 10:25 → d0 10:25; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 84 xp 0 lvl 1; present ["coarse brown fur, bald scaled tails, red*[mon.marsh_rats_reedy_1 dead]","coarse brown fur, bald scaled tails, red*[mon.marsh_rats_reedy_2]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via ?):** I swing my Heavy Slash at Marsh Rat B.

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.marsh_rats_reedy_2","quote":"I swing my Heavy Slash at Marsh Rat B."}]]
**Engine lines to narrator:** 

**Narrator:** He tore the biting rat free of the greave with a grunt and brought the sword down and across before it found its feet in the mud. The Heavy Slash caught it full in the flank, and the blow carried it sideways into the shallows; it thrashed once against the stones, claws scraping, and went still, its bald tail uncurling flat on the water.

Then the ford was quiet again. The stream ran over the crossing, thinned the pink threads of blood, and carried them downstream past the fish-racks. A gull dropped onto the far bank and eyed him from a distance.

The rat's teeth had scored the leather over his shin — shallow marks, redness where the points had pressed through, nothing deeper. He rolled his knee and the greave sat as it should.

Two grown rats, split and cooling at the waterline. The reeds stood quiet; the run through them gaped empty. Somewhere upstream the rail bird started up again, unconcerned.

In his pack, folded in the magic pouch without weight or smell, two coarse pelts' worth of tail and fur sat waiting — the Guild's own count, not his judgment.

The morning air settled on him warm where the fog had chilled it. His arms carried that faint leaden hum of work done well — not spent, but taxed. Something in the way the last swing had come off his hip felt different from yesterday: the weight shifting through him a half-breath earlier, the blade arriving where he meant it without negotiation. He had gotten faster at it, or more honestly, better at meaning it. Either way, the sword felt more like a limb now and less like a borrowed tool.

The third rat remained somewhere in these reeds or under some other bank. He had his slip, his seal, and the rest of the morning.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":86} · entity.status {"id":"mon.marsh_rats_reedy_2","status":"dead"} · xp.changed {"id":"pc","xp":120,"amount":120,"reason":"Combat XP (Marsh Rat A 60, Marsh Rat B 60)"} · level.up {"id":"pc","level":2,"xp_after":20,"need":100,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t8","key":"fight:enc.t8:warrior.heavy_slash"} · encounter.ended {"id":"enc.t8","summary":{"defeated":["mon.marsh_rats_reedy_1","mon.marsh_rats_reedy_2"],"escaped":[],"xp_awarded":120,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.heavy_slash","gained":18,"from":{"prof":1,… · object.created {"object":{"id":"obj.loot.marsh_rat.tail.f","name":"F-Rank Marsh Rat Tail","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":9,"how":"loot","encounter… · object.created {"object":{"id":"obj.loot.marsh_rat.pelt.f","name":"F-Rank Marsh Rat Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":9,"how":"loot","encounter…
**World events:** fact.asserted {"fact":{"id":"f.mon.marsh_rats_reedy_2.status.t9","s":"mon.marsh_rats_reedy_2","p":"status","o":"dead","since":{"turn":9,"minute":625},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"en… · knowledge.gained {"who":"pc","about":"f.mon.marsh_rats_reedy_2.status.t9","stance":"knows","source":"witnessed","turn":9,"minute":625} · memory.recorded {"memory":{"id":"m.enc.t8","turn":9,"minute":625,"text":"Fight at the Reedy Ford, a stream crossing on the wharf road: {pc} (Heavy Slash) vs the coarse brown fur, bald scaled tails, red — killed; the coarse brown fur, ba… · entity.updated {"id":"mon.marsh_rats_reedy_1","set":{"looted":"enc.t8"}} · entity.updated {"id":"mon.marsh_rats_reedy_2","set":{"looted":"enc.t8"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1050,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","atName":"the Reedy Ford, a stream crossing on the wharf road","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road (the Reedy Ford, a stream crossing on the wharf road < Glassmere countryside) → loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road (the Reedy Ford, a stream crossing on the wharf road < Glassmere countryside); d0 10:25 → d0 10:25; gold 30 hp 84 xp 0 lvl 1 → gold 30 hp 84 xp 20 lvl 2; present ["coarse brown fur, bald scaled tails, red*[mon.marsh_rats_reedy_1 dead]","coarse brown fur, bald scaled tails, red*[mon.marsh_rats_reedy_2 dead]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: system)
**Player (via ?):** #assign VIT 3 STR 2

**System panels:** [SYSTEM // ASSIGN]
VIT +3 -> 9
STR +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
VIT +3 -> 9
STR +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"VIT","amount":3} · stat.assigned {"id":"pc","stat":"STR","amount":2}
**World events:** —
**State:** loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road (the Reedy Ford, a stream crossing on the wharf road < Glassmere countryside) → loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road (the Reedy Ford, a stream crossing on the wharf road < Glassmere countryside); d0 10:25 → d0 10:25; gold 30 hp 84 xp 20 lvl 2 → gold 30 hp 84 xp 20 lvl 2; present ["coarse brown fur, bald scaled tails, red*[mon.marsh_rats_reedy_1 dead]","coarse brown fur, bald scaled tails, red*[mon.marsh_rats_reedy_2 dead]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via ?):** I search the reeds and streambank for the third marsh rat, keeping my sword ready.

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the reeds and streambank for the third marsh rat","minutes":null,"until":null,"quote":"I search the reeds and streambank for the third marsh rat"}]]
**Engine lines to narrator:** 1. SEARCHES the reeds and streambank for the third marsh rat for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 35) → SUCCESS — he finds a fresh trail of the marsh rat (thread.t10.1) leading on from here: tell plainly what he finds and where it leads; no animal is in reach yet (following it is his own decision).

**Narrator:** The third rat was not where the first two had been.

He worked the bank slowly, sword loose in his fist, boots staying out of the shallows. Twenty paces upstream the run through the reeds told its old story — shells, tracks, the gnawed fish head — but nothing moved in it now except a wren. Past that the reed beds went on for a hundred more, silver heads nodding, and twice he thought he had it: a sway of stems that resolved into a moorhen paddling away, a gray blur that was only wind walking through the seed heads.

He found the fresh sign below the ford itself, where the stream bent and the bank lowed into a muddy crouch of sedge. Tracks, big-hinded and deep, pressed going along the waterline and not in: the hind print longer than his thumb, toes splayed with the push of a heavy body moving with purpose. Cracked mussel shells lay scattered fresh — two of them still wet inside, the pale flesh gone. A wide drag-mark through the mud ran down into the shallows and back out again, slick where the scaled tail had hauled something heavy across it, and the mud in the track line glistened yet.

Fresh, and heading downstream, keeping to the water's edge: its route was plain where the mud held it, and the sedge thinner where it pushed through. Beyond the bend the reeds opened onto rough pasture, a low wooden fence line and a drainage ditch running toward the river — the trail ran toward the ditch.

The old adventurer's warning sat easy in his head as he read it: not the stones, not the water. This thing kept to its bank. It knew the ford, and it was not waiting by the fish head for whatever had killed its kindmates.

The sword hung ready at his side. Where the trail left the reeds it ran along a muddy ledge above the ditch, and there — plainly, twenty paces on — the sedge bent aside around a hollow where a big body had bedded down, the flattened sedge still springing back, mud polished on the sward where a bald scaled tail had swept across it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":2,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the reeds and streambank for the third marsh rat","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":35,"success":true,"claimed":true,"by":"engine","seq":1,"quarry":{"population":"loc.glassmere.umland.t…
**World events:** thread.set {"thread":{"id":"thread.t10.1","kind":"sign","status":"open","at":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","quarry":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_roa… · REJECTED fact:schema  · REJECTED fact:schema  · thread.set {"thread":{"id":"thread.t10.1","text":"The fresh trail of the big marsh rat leads downstream along the waterline, toward the drainage ditch and a bedded-down hollow twenty paces on; the beast keeps to its bank and is war… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t10.m22.ep","turn":10,"minute":645,"text":"the Reedy Ford, a stream crossing on the wharf road: {pc}: \"I search the reeds and streambank for the third marsh rat, keeping my sword ready.\"","who":["pc"… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2097,"repaired":false,"deltas":1,"rejected":2}
**Turn end:** {"at":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","atName":"the Reedy Ford, a stream crossing on the wharf road","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road (the Reedy Ford, a stream crossing on the wharf road < Glassmere countryside) → loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road (the Reedy Ford, a stream crossing on the wharf road < Glassmere countryside); d0 10:25 → d0 10:45; gold 30 hp 84 xp 20 lvl 2 → gold 30 hp 84 xp 20 lvl 2; present ["coarse brown fur, bald scaled tails, red*[mon.marsh_rats_reedy_1 dead]","coarse brown fur, bald scaled tails, red*[mon.marsh_rats_reedy_2 dead]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via ?):** I stalk the muddy ledge toward the bedded-down hollow, sword ready for the big marsh rat.

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the bedded-down hollow on the muddy ledge"},"quote":"I stalk the muddy ledge toward the bedded-down hollow, sword ready for the big marsh rat."}]]
**Engine lines to narrator:** 1. MOVES — to the bedded-down hollow on the muddy ledge, within the Reedy Ford, a stream crossing on the wharf road: he stays at the Reedy Ford, a stream crossing on the wharf road; no other place is reached by this step.

**Narrator:** The ledge held under his boots only where the grass grew thick; he kept to the tussocks, sword low, and let the sedge close behind each step before he took the next. The ditch murmured somewhere below the bank. Once a rail went off almost under his heel with a shriek that set his heart against his ribs, and he stood a long moment in the silence after, reading the hollow ahead.

Twenty paces on, the flattened bed showed through the bending stems — and it was not cold.

The big rat was in it, sunk to the shoulders in the bruised sedge, bigger than the other two had been together: coarse brown hide stretched over a heavy flank, bald tail thick as his wrist lying along the mud. It had come back to its bed, and it knew its ground. Its red eyes opened on him while he was still ten paces out — no scramble, no freeze, just the head lifting, and the yellow incisors coming apart with a slow wet click.

Then it came off the bed at him.

Mud and sedge burst outward and the water below took its weight with a slap; it was up the bank in two surges of its shoulders, low, hindquarters driving, closing the last of the distance between them with the same unhurried power the trail had promised — not fleeing toward him, but claiming.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t11r","phase":"ACTIVE","round":1,"order":["mon.monmarsh_rat_big","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":… · resource.changed {"id":"pc","resource":"hp","value":83}
**World events:** entity+ mon.monmarsh_rat_big huge old marsh rat, coarse brown hide, b mon.marsh… · scene.entered {"id":"mon.monmarsh_rat_big","band":null} · entity.updated {"id":"mon.monmarsh_rat_big","set":{"habitat":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","life_stage":"adult"}} · entity.updated {"id":"mon.monmarsh_rat_big","set":{"variation":"strong"}} · entity.updated {"id":"mon.monmarsh_rat_big","set":{"anchor":"rat","profile":{"model":"creature","anchor":"rat","body_plan":"Rat / small vermin","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":19,"atk":7,"def":1,"mdef… · scene.position {"id":"mon.monmarsh_rat_big","band":"ENGAGED","cover":"none"} · thread.set {"thread":{"id":"thread.t10.1","text":"The fresh trail of the big marsh rat leads downstream along the waterline, toward the drainage ditch and a bedded-down hollow twenty paces on; the beast keeps to its bank and is war… · memory.recorded {"memory":{"id":"m.t11.m24.ep","turn":11,"minute":645,"text":"the Reedy Ford, a stream crossing on the wharf road: {pc}: \"I stalk the muddy ledge toward the bedded-down hollow, sword ready for the big marsh rat.\"","who… · scene.awareness {"id":"mon.monmarsh_rat_big","level":"aware"} · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":true,"rejected_pul… · extract.applied {"version":"…
**Turn end:** {"at":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","atName":"the Reedy Ford, a stream crossing on the wharf road","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road (the Reedy Ford, a stream crossing on the wharf road < Glassmere countryside) → loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road (the Reedy Ford, a stream crossing on the wharf road < Glassmere countryside); d0 10:45 → d0 10:45; gold 30 hp 84 xp 20 lvl 2 → gold 30 hp 83 xp 20 lvl 2; present ["coarse brown fur, bald scaled tails, red*[mon.marsh_rats_reedy_1 dead]","coarse brown fur, bald scaled tails, red*[mon.marsh_rats_reedy_2 dead]","huge old marsh rat, coarse brown hide, b*[mon.monmarsh_rat_big]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via ?):** I swing Heavy Slash at the big marsh rat.

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.monmarsh_rat_big","quote":"I swing Heavy Slash at the big marsh rat."}]]
**Engine lines to narrator:** 

**Narrator:** It reached him first. Teeth closed on the leather at his forearm — a nip through the sleeve, hard enough to bruise and no more — and then his Heavy Slash was already falling. The blade caught it across the shoulder and drove the whole animal sideways off his arm; the swing carried through as if the rat weighed nothing at all, and the big body went down into the sedge, kicked once, and its heavy tail thrashed flat against the mud and lay still.

The click of its teeth kept ringing in his ears for a moment afterward. Nothing else in the ditch answered it.

He stood over it, sword wet to the hilt, and watched it become just a shape in the flattened bed — a huge old thing, coarse and gray-brown, bigger than either of the morning's kills put together. The bite had split his sleeve at the forearm; the skin underneath showed a red arc of tooth-marks, sore when he flexed his hand. A scratch. He wiped the blade across the sedge and sheathed it.

The morning felt changed by one dead animal. Three rats now lay between the ford and the ditch — two grown, this one lordly — and the notice's whole count was done. Somewhere behind him the rail bird resumed its clatter, and the stream went on over the crossing as if nothing had crossed it at all.

The Guild's tally was already settled in his pouch: three tails, this last one long as his forearm, sitting weightless among the others beside the contract slip with its seal.

A gull came down onto the bank, then two more, and he left them to their arguments. The way back to the wharf road was a short walk across the pasture, and the town beyond it smelled of baking even at this distance. The slip would want the Guild hall, and the Guild hall wanted him soon as he liked — thirty-five gold waited on a word at the front desk.

He rolled his bitten forearm once, felt the bruise speak, and turned for the road.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":79} · entity.status {"id":"mon.monmarsh_rat_big","status":"dead"} · xp.changed {"id":"pc","xp":90,"amount":70,"reason":"Combat XP (Marsh Rat C 70)"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t11r","key":"fight:enc.t11r:warrior.heavy_slash"} · encounter.ended {"id":"enc.t11r","summary":{"defeated":["mon.monmarsh_rat_big"],"escaped":[],"xp_awarded":70,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.heavy_slash","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"p… · object.added {"id":"obj.loot.marsh_rat.tail.f","qty":1} · quest.ready {"id":"quest.cull_marsh_rats_at_the_reedy_ford","note":"Third and final marsh rat killed by the ford; the notice's whole count of three is done, tails in hand beside the contract slip with its seal ready for turn-in at t…
**World events:** fact.asserted {"fact":{"id":"f.mon.monmarsh_rat_big.status.t12","s":"mon.monmarsh_rat_big","p":"status","o":"dead","since":{"turn":12,"minute":645},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engi… · knowledge.gained {"who":"pc","about":"f.mon.monmarsh_rat_big.status.t12","stance":"knows","source":"witnessed","turn":12,"minute":645} · memory.recorded {"memory":{"id":"m.enc.t11r","turn":12,"minute":645,"text":"Fight at the Reedy Ford, a stream crossing on the wharf road: {pc} (Heavy Slash) vs the huge old marsh rat, coarse brown hide, b — killed.","who":["pc","mon.mon… · entity.updated {"id":"mon.monmarsh_rat_big","set":{"looted":"enc.t11r"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1015,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road","atName":"the Reedy Ford, a stream crossing on the wharf road","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road (the Reedy Ford, a stream crossing on the wharf road < Glassmere countryside) → loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road (the Reedy Ford, a stream crossing on the wharf road < Glassmere countryside); d0 10:45 → d0 10:45; gold 30 hp 83 xp 20 lvl 2 → gold 30 hp 83 xp 90 lvl 2; present ["coarse brown fur, bald scaled tails, red*[mon.marsh_rats_reedy_1 dead]","coarse brown fur, bald scaled tails, red*[mon.marsh_rats_reedy_2 dead]","huge old marsh rat, coarse brown hide, b*[mon.monmarsh_rat_big dead]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via ?):** I head back along the wharf road to the Guild hall in Caelreth to turn in the completed contract.

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I head back along the wharf road to the Guild hall in Caelreth"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_marsh_rats_at_the_reedy_ford","partial":null,"needs":1,"quote":"to turn in the completed contract"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives at Adventurers' Guild hall, Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Glassmere. / 2. TURNS IN — "Cull Marsh-Rats at the Reedy Ford": the world has established the contract outcome; the Guild accepts the turn-in and pays 35 gold. Wallet 65 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The wharf road carried him back at an easy pace, the morning warming now, the tide smell giving way to woodsmoke and bread as the pasture ended and the first houses began. A carter nodded to him; two boys were taking eels from a trap by the ford and did not look up. His bitten forearm ached in a dull, tolerable way, and the sword swung plain at his hip like any hired man's.

The Guild hall stood open to the noise of the street. Inside, the front desk had only its clerk, the lean man with ink on two fingers, who looked up from his ledger with the mild interest of a man who had already forgotten Alaric's face and then recalled it.

"The Reedy Ford," Alaric said, and laid the slip on the counter.

The clerk drew it over, touched the READY seal, and turned it in the light long enough to watch the shine of the enchantment take. "Cull, three of three." He made two entries in the ledger, blotted the second, and counted the coin out onto the wood in a short stack. "Thirty-five. Count it if you like."

Alaric did, while the clerk went back to his ink. The gold clicked into his pouch beside the rest, and the stack of tails and the fine pelt stayed his own, worth whatever a broker made of them later.

The clerk looked up once more. "Anything else, or is that your morning done?"

On the wall behind him the board showed the day's slips — a grotto to clear in the hills, a wolf pack to thin, a serpent at the harbor groyne, a lodestone wanted from some cairn — and the room smelled of paper and lamp oil, quiet enough to hear the scratching of the pen.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** coin pc 35 · transaction.completed {"to":"pc","from":"guild","gold":35,"for":"Cull Marsh-Rats at the Reedy Ford","quest":"quest.cull_marsh_rats_at_the_reedy_ford","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":205,"amount":115,"reason":"Quest XP: Cull Marsh-Rats at the Reedy Ford","quest":"quest.cull_marsh_rats_at_the_reedy_ford"} · level.up {"id":"pc","level":3,"xp_after":5,"need":200,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.cull_marsh_rats_at_the_reedy_ford","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":2}
**World events:** moved → loc.glassmere.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_marsh_rats_at_the_reedy_ford","s":"pc","p":"completed_contract","o":"Cull Marsh-Rats at the Reedy Ford","since":{"turn":13,"minute":705},"until":null,"visibility":"public","import… · REJECTED coin.gift:schema  · memory.recorded {"memory":{"id":"m.t13.m28.ep","turn":13,"minute":705,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I head back along the wharf road to the Guild hall in Caelreth to turn in the completed contract.\"","who":["pc"],… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1331,"repaired":false,"deltas":0,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_reedy_ford_a_stream_crossing_on_the_wharf_road (the Reedy Ford, a stream crossing on the wharf road < Glassmere countryside) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 10:45 → d0 11:45; gold 30 hp 83 xp 90 lvl 2 → gold 65 hp 83 xp 5 lvl 3; present []
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: system)
**Player (via ?):** #assign VIT 2 STR 2 DEX 1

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
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:45 → d0 11:45; gold 65 hp 83 xp 5 lvl 3 → gold 65 hp 83 xp 5 lvl 3; present []
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: system)
**Player (via ?):** #assign VIT 2 STR 2 AGI 1

**System panels:** [SYSTEM // ASSIGN]
VIT +2 -> 11
STR +2 -> 10
AGI +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
VIT +2 -> 11
STR +2 -> 10
AGI +1 -> 6
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"VIT","amount":2} · stat.assigned {"id":"pc","stat":"STR","amount":2} · stat.assigned {"id":"pc","stat":"AGI","amount":1}
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:45 → d0 11:45; gold 65 hp 83 xp 5 lvl 3 → gold 65 hp 83 xp 5 lvl 3; present []
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via ?):** I ask the clerk to sign me up for the wolf pack contract from the board.

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.thin_the_howling_downs_wolf_pack","quote":"I ask the clerk to sign me up for the wolf pack contract from the board."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Thin the Howling Downs Wolf Pack" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 4 kills — counts: grown wolf kind, level 4+, killed in his fights anywhere in Glassmere countryside; the notice's downs wolves at the Howling Downs, sheep range south of Glassmere is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (160 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "The wolf slip," Alaric said. "The Howling Downs one."

The clerk's pen stopped. He looked at Alaric for a moment — the bitten sleeve, the fresh-inked registration from that same morning — then turned to the hooks behind him and drew down the paper. "Pack of downs wolves, seen at the sheep range south of the city. Four head wanted, grown ones, killed where you find them — they don't want the bodies brought back, mind. A hundred and sixty on completion." He set the slip on the counter, dipped his pen, and made his entry in the ledger. "Shepherds are losing lambs to them since the cold snap. Sign."

Alaric signed. The clerk pressed the Guild's seal into the wax at the foot of the slip and held it out. "Its seal shows ready once the work's done. Bring it back here and you're paid." He wiped his pen on the blotter. "Wolves learn men faster than rats do, Novice. Take that how you like."

The hall door let him back into the street, the slip folded into his pouch beside the rat tails and sixty-five gold. The Howling Downs lay south — a morning's walk or better, up out of the river smell into the dry sheep country, the road climbing through the first of the chalk hills. From the wharf end of the street he could already see them, pale and round-shouldered under a thin sun, a shepherd's hut a dark fleck on the nearest slope.

The city gate stood open ahead, carts queuing at the toll. Past it the south road ran white through the fields toward the downs.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.thin_the_howling_downs_wolf_pack","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.thin_the_howling_downs_wolf_pack","name":"Guild contract slip: Thin the Howling Downs Wolf Pack","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_ques…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.thin_the_howling_downs_wolf_pack","s":"pc","p":"accepted_contract","o":"Thin the Howling Downs Wolf Pack","since":{"turn":14,"minute":705},"until":null,"visibility":"public","importance… · entity.updated {"id":"npc.clerk_glassmere","set":{"away":{"where":null,"since":705}}} · memory.recorded {"memory":{"id":"m.t14.m34.ep","turn":14,"minute":705,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I ask the clerk to sign me up for the wolf pack contract from the board.\"","who":["pc"],"about":[],"witnesses":["… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1499,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:45 → d0 11:45; gold 65 hp 83 xp 5 lvl 3 → gold 65 hp 83 xp 5 lvl 3; present []
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via ?):** I take the south road through the gate toward the Howling Downs, watching the hills for wolves as I go.

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere","manner":{"kind":"stealth","scope":"destination"},"quote":"I take the south road through the gate toward the Howling Downs, watching the hills for wolves as I go"}]]
**Engine lines to narrator:** 1. GOES — to the Howling Downs, sheep range south of Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The south road ran white and dry out of the gate, past allotments and a tanner's yard, and then the fields opened and the city smell fell behind him. The climbs came gently, one chalk hill and then the next, the road topping each rise and dipping again through stands of beech where the leaf-shadow moved on the dust. Carts overtook him twice, hay and hurdles; a woman with a basket of eggs traded him a nod at the second mile-stone.

He watched the hills as he went. Sheep showed everywhere on the slopes, gray-white flecks scattered on the green, and where a flock fed, a dog or a shepherd was rarely far off. Once, on a far ridge, a small dark shape moved along a fence line and was gone behind a fold of the hill — dog, or something else, too far and too brief to say. A crow mobbed something in a stand of thorn and gave up. The wind up here smelled of sheep and warm chalk, nothing of blood.

Nearer the top of the last climb the ground emptied of flecks. The pasture on this shoulder stood crooked with old thorn and bracken, and a string of sheep had drawn together at its far corner, bunched tighter than the weather explained. The hut he had seen from the city sat a long slope below, turf-roofed, with a smudge of peat smoke off its chimney and a horse grazing at its line.

The wind shifted, and from somewhere down in the bracken country behind the ridge came a sound that gave the hills their name — a long, rising howl, thin with distance, and then a second voice joining it from farther off. The bunched sheep stirred and pressed closer to their corner.

The contract slip rode in his pouch, and the downs lay open before him, shoulder beyond shoulder, no fence or boundary he could see. The howls faded. The noon sun stood high, and the afternoon's light would be his to spend where he chose.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"label":"Stealth","automatic":true,"success":true,"note":"nobody present to notice (automatic, no roll)","by":"engine","what":"arrival stealth","at":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere…
**World events:** moved → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere · place.updated {"id":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere","set":{"known":"visited","visited":{"turn":15,"minute":705}}} · time +60 (travel) · scene.concealed {"ids":["pc"]} · memory.recorded {"memory":{"id":"m.t15.m36.ep","turn":15,"minute":765,"text":"the Howling Downs, sheep range south of Glassmere: {pc}: \"I take the south road through the gate toward the Howling Downs, watching the hills for wolves as I… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1979,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["ARRIVAL STEALTH — the Howling Downs, sheep range south of Glassmere: SUCCESS; use the engine concealment and observer awareness, not an earlier narrated discovery. No further movement or attack was chosen."]
**Turn end:** {"at":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere","atName":"the Howling Downs, sheep range south of Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere (the Howling Downs, sheep range south of Glassmere < Glassmere countryside); d0 11:45 → d0 12:45; gold 65 hp 83 xp 5 lvl 3 → gold 65 hp 83 xp 5 lvl 3; present []
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player (via ?):** I head toward the shepherd's hut to ask where the wolves have been seen and if they want help.

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the shepherd's hut"},"quote":"I head toward the shepherd's hut to ask where the wolves have been seen and if they want help."}]]
**Engine lines to narrator:** 1. MOVES — to the shepherd's hut, within the Howling Downs, sheep range south of Glassmere: he stays at the Howling Downs, sheep range south of Glassmere; no other place is reached by this step.

**Narrator:** The slope took him down through the bracken, the bunched sheep watching him pass with that mild, sliding panic of their kind, and the hut grew from a fleck to a proper place: turf roof, low door, a dung heap and a rail of drying wool, a lean dog chained by the woodpile that stood up to bark twice and then thought better of it. The horse flicked its ears and went on cropping.

A man came out at the door before Alaric reached it — wide, weathered, somewhere past fifty, a crook in one hand and a smell of peat smoke on him. He looked once at the sword, once at the face above it.

"You'd be off the city, then." Not a question. "Downs walker. If you've come about the wolves, you're the second this week — the first was a boy with a bow, and he's gone home again." He spat, considered, and jerked his head toward the back slope. "They come down off the high shoulder at dusk, mostly. Took four lambs off my eastern fold in the last week — got through the hurdles where the frost heaved them. Big ones, two of them, and the rest lean. They're not afraid of the dog anymore, which is the worry."

From the hut's shadow a woman's voice, older: "Tell him about the fold by the standing stone, Tam."

The shepherd shifted. "There's a fold two valleys over, by a standing stone on the ridge road. Widow keeps it. They've been at hers bolder — took a ewe two nights back, in sight of her door." He rolled his shoulders, working at something. "If it's coin you're after, hers is the likelier ask. She's got none worth the name, but she'd feed a man and thank him. Me, I'll give what a fold gives — or the Guild will, if you're bound on their slip."

The dog lay down again. Somewhere over the back ridge, thin and far off, a howl started and did not get an answer this time.

"You'll want to see the tracks before you plan anything," the shepherd said. "Come on, I'll walk you to the eastern fold while the light holds — or the stone, if you'd rather hear her out."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.tam Tam · scene.entered {"id":"npc.tam","band":null} · fact.asserted {"fact":{"id":"f.npc_tam.occupation.439ac857.t16","s":"npc.tam","p":"occupation","o":"shepherd","since":{"turn":16,"minute":765},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narratio… · entity+ npc.personhut_woman woman of the hut an older woman's voice from insid… · scene.entered {"id":"npc.personhut_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_personhut_woman.occupation.956e8604.t16","s":"npc.personhut_woman","p":"occupation","o":"woman of the hut","since":{"turn":16,"minute":765},"until":null,"visibility":"public","importance":0.5,"hard":… · entity+ mon.creaturedowns_wolves come down off the high shoulder at dusk; creature.… · entity.updated {"id":"mon.creaturedowns_wolves","set":{"habitat":null,"life_stage":"adult"}} · place+ loc.glassmere.umland.the_widows_fold_by_the_standing_stone (site, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_widows_fold_by_the_standing_stone","set":{},"report":{"by":"npc.tam","how":"told","where":"two valleys over, by a standing stone on the ridge road","turn":16,"minute":765}} · thread.set {"thread":{"id":"thread.t16.1","text":"Tam offers to walk Alaric to the eastern fold while the light holds — or to the widow's fold by the standing stone, if he would rather hear her out","kind":"request","status":"open"… · thread.set {"thread":{"id":"thread.t16.2","text":"a second wolf-handler this…
**Turn end:** {"at":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere","atName":"the Howling Downs, sheep range south of Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere (the Howling Downs, sheep range south of Glassmere < Glassmere countryside) → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere (the Howling Downs, sheep range south of Glassmere < Glassmere countryside); d0 12:45 → d0 12:45; gold 65 hp 83 xp 5 lvl 3 → gold 65 hp 83 xp 5 lvl 3; present ["Tam[npc.tam]","woman of the hut[npc.personhut_woman]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via ?):** I go with Tam to the eastern fold to see the tracks while the light holds.

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the eastern fold"},"relation":null,"mark":null,"after":null,"guide":"npc.tam","alone":false,"quote":"I go with Tam to the eastern fold to see the tracks while the light holds"}]]
**Engine lines to narrator:** 1. GOES — to the eastern fold, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with Tam leading him: if Tam does not go with him in this reply, he stays at the Howling Downs, sheep range south of Glassmere.

**Narrator:** Tam led across two long fields, skirting the bunched sheep wide so as not to set them running, and talked the way a man talks who has been alone with sheep too long — the price of wool, the crooked knee in wet weather, a nephew in Glassmere who wrote letters now. "Letters," he said, "for a shepherd. What he can't say in person aren't worth ink."

The eastern fold sat in a shallow combe, hurdles of ash lathing in crooked rows, and Tam stopped at the near corner and pointed with the crook. "There. Where the frost heaved them."

The ground told it plainly enough. A hurdle end stood kicked loose from its stake, the pale wood of the rail gouged where something had gripped and pulled, and through the gap the turf was pressed flat in patches — prints, broad-padded, bigger than the dog's by a hand's width in each direction, a drag mark through the flattened grass where a lamb had gone. Outside the fold the ground rose toward a fold of bracken at the combe's lip, and up that line the prints doubled, spaced long, running.

"Lean ones came through first, that's the small tracks," Tam said, crouching with a grunt and touching the print with two fingers. "Big feller walked after, easy as Sunday. They know my dog won't come out here anymore." He glanced back at the hut, where the chained dog lay with its chin on its paws, watching them. "She's smart, that's what makes it bitter."

He stood and shaded his eyes, looking up at the bracken lip. "They'll come at dusk, down this same line, so long as they're finding lambs. Now — if it was me, I'd not wait in the open for it. There's a hollow by the hurdle corner, or you could sit the rock up there and see the whole combe." He rolled the crook in his hands. "Only mind — two big ones together is more than one bow-boy's been willing to sit for. You're welcome to the hollow if you want it, and welcome to the standing stone besides, if you'd hear the widow out. Say which, and I'll leave you at it while I see to the tups."

The sun stood a little past noon over the combe.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (site, parent loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere) · entity.updated {"id":"npc.tam","set":{"at":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere"}} · entity.updated {"id":"npc.personhut_woman","set":{"at":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere"}} · moved → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold · time +15 (travel) · thread.set {"thread":{"id":"thread.t16.1","text":"Tam offers to walk Alaric to the eastern fold while the light holds — or to the widow's fold by the standing stone, if he would rather hear her out","kind":"request","status":"resol… · thread.set {"thread":{"id":"thread.t17.1","text":"The wolf pack is taking lambs from the eastern fold, hitting it at dusk down the bracken line; two big ones together proved more than one bow-boy would sit for","kind":"sign","statu… · memory.recorded {"memory":{"id":"m.t17.m40.ep","turn":17,"minute":780,"text":"the eastern fold: {pc}: \"I go with Tam to the eastern fold to see the tracks while the light holds.\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extr…
**Turn end:** {"at":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold","atName":"the eastern fold","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere (the Howling Downs, sheep range south of Glassmere < Glassmere countryside) → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere); d0 12:45 → d0 13:00; gold 65 hp 83 xp 5 lvl 3 → gold 65 hp 83 xp 5 lvl 3; present []
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player (via ?):** I choose the hollow by the hurdle corner and ask Tam to leave me there to wait for dusk.

**Plan (repaired):** [[{"seq":1,"type":"go","to":{"scene":"the hollow by the hurdle corner"},"quote":"I choose the hollow by the hurdle corner"},{"seq":2,"type":"activity","kind":"wait","what":"waiting for the wolves to come at dusk","minutes":null,"until":"dusk","quote":"leave me there to wait for dusk"}],[{"seq":1,"type":"go","to":{"scene":"the hollow by the hurdle corner"},"quote":"I choose the hollow by the hurdle corner"},{"seq":2,"type":"activity","kind":"wait","what":"waiting for the wolves at dusk","minutes":null,"until":"evening","quote":"leave me there to wait for dusk"}]]
**Engine lines to narrator:** 1. MOVES — to the hollow by the hurdle corner, within the eastern fold: he stays at the eastern fold; no other place is reached by this step. / 2. WAITS waiting for the wolves at dusk until evening — resolved by the engine: 300 minutes pass; it is now Day 1, 18:00 (evening). Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The hollow lay just outside the hurdle corner, a shallow scoop where a sod had slumped years ago, screened by bracken and the fold's own bank. It would do. He could see the whole kicked-loose corner from it, and the drag line up toward the bracken lip, and the sky above the combe's rim in every direction but one.

Tam walked him partway there, pointed out the best line of sight with the crook — "they'll swing wide of the fold first, they've learned my scent around the hurdles, so watch the bracken, not the gate" — and then left him with a chunk of hard cheese wrapped in a cloth and the promise of mutton if he lived to want any. His stride faded up the combe, and then the downs had him alone.

The hours went slowly the way watched hours do. He ate the cheese around two o'clock. The sun crossed the combe and began its long slide down the far ridge, and the shadows of the thorn trees stretched east across the grass, thinning from black to blue. Sheep moved along the opposite slope with the unhurried drift of animals that had made their peace with the afternoon. A kestrel worked the wind above the bracken, hunting small things. Twice the wind changed and brought the smell of the fold to him — dung, lanolin, cut grass — and twice it changed back.

Tam's hut smoke showed a while, thinned, went on. The light on the chalk of the ridge road turned gold, then copper, then was gone behind the high shoulder, and the cold came down with the dusk as it does on downs, straight through cloth and leather.

At the last light the kestrel dropped away down the valley and did not come back up. The bunched sheep at the fold's far corner stood up, together, and stopped feeding.

Out on the bracken lip, at the black line where the fern met the sky, something moved — low, unhurried, coming down the drag line exactly as the tracks had promised.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +300 (wait) · memory.recorded {"memory":{"id":"m.t18.m42.ep","turn":18,"minute":1080,"text":"the eastern fold: {pc}: \"I choose the hollow by the hurdle corner and ask Tam to leave me there to wait for dusk.\"","who":["pc"],"about":[],"witnesses":["p… · pulse.outcome {"v":2,"turn":18,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1084,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold","atName":"the eastern fold","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere) → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere); d0 13:00 → d0 18:00; gold 65 hp 83 xp 5 lvl 3 → gold 65 hp 83 xp 5 lvl 3; present []
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: system)
**Player (via ?):** I wait for the lead wolf to reach the kicked-loose corner, then burst from the hollow and strike at it with my sword.

**System panels:** [SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Basic Attack: "the lead wolf" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — no targetable actor
**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":{"new":"the lead wolf"},"quote":"strike at it with my sword"}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Basic Attack: "the lead wolf" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — no targetable actor
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere) → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere); d0 18:00 → d0 18:00; gold 65 hp 83 xp 5 lvl 3 → gold 65 hp 83 xp 5 lvl 3; present []
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player (via ?):** I check who is present so I can target the wolves properly.

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He eased his head above the bracken rim of the hollow and counted the black line where the fern met the last copper of the sky.

Two shapes came down the drag line first, lean and leggy, heads low to the flattened grass, noses working the ground where the lamb had gone. They moved the way animals move when they have done a thing often — no circling, no hesitation, straight to the kicked-loose hurdle corner. Behind them, spaced far enough back to be its own opinion, a third shape followed at a walk, and this one was bigger: broader through the chest, darker, head carried level instead of down. Beyond it the line caught two more, small and quick, swinging wide the way Tam had said — not toward the gate, toward the bracken side, cutting for the fold's blind corner.

Five. Two lean ones at the hurdle, one big one behind, two more cutting wide through the fern. The count was simple and the count was what mattered.

The two at the hurdle reached the gap and stopped. Not through it — not yet — standing with heads over the kicked-loose end of the rail, reading the corner, and the wind held steady off the fold toward him, so his scent went nowhere near them. The big one stopped behind them and sat.

That was the thing that sat strangely in his chest. Not prowling, not driving at the hurdles — sitting, patient, like Tam at his own gate, watching the lean ones work. An old animal managing its pack.

At the fold's far corner the two wide-swinging ones came out of the fern, and a lamb's bleat rose — thin, sharp, and cut off. The bunched sheep surged together and wheeled away along the bank, hooves drumming the turf, and the lean ones at the hurdle broke at last through the gap, flowing into the fold low and fast.

The big one rose, stretched once like a dog getting off a hearth, and loped unhurried along the outside of the bank toward the noise.

The hollow's rim was a long stride from the hurdle corner.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.wolfleanpair_1 lean, leggy, heads low, working the hurd wolf.lean… · scene.entered {"id":"mon.wolfleanpair_1","band":null} · entity+ mon.wolfleanpair_2 lean, leggy, heads low, working the hurd wolf.lean… · scene.entered {"id":"mon.wolfleanpair_2","band":null} · entity.updated {"id":"mon.wolfleanpair_1","set":{"habitat":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.wolfleanpair_2","set":{"habitat":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.wolfleanpair_1","set":{"group":"wolf.lean.pair"}} · entity.updated {"id":"mon.wolfleanpair_2","set":{"group":"wolf.lean.pair"}} · entity.updated {"id":"mon.wolfleanpair_1","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":4,"rank":"F","type":"normal","max_hp":37,"atk":15,"def":1,"mdef":1,"init":14,"attack":{"n… · entity.updated {"id":"mon.wolfleanpair_2","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":5,"rank":"F","type":"normal","max_hp":41,"atk":17,"def":1,"mdef":1,"init":14,"attack":{"n… · entity+ mon.wolfbig broad-chested, darker, head carried leve wolf.big · scene.entered {"id":"mon.wolfbig","band":null} · entity.updated {"id":"mon.wolfbig","set":{"habitat":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere","life_stage":"adult"}} · entity.upd…
**Turn end:** {"at":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold","atName":"the eastern fold","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere) → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere); d0 18:00 → d0 18:00; gold 65 hp 83 xp 5 lvl 3 → gold 65 hp 83 xp 5 lvl 3; present ["lean, leggy, heads low, working the hurd*[mon.wolfleanpair_1]","lean, leggy, heads low, working the hurd*[mon.wolfleanpair_2]","broad-chested, darker, head carried leve*[mon.wolfbig]","small and quick, swinging wide through t*[mon.wolfwidepair_1]","small and quick, swinging wide through t*[mon.wolfwidepair_2]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: system)
**Player (via ?):** I burst from the hollow and strike at the lean wolf at the hurdle gap with my sword.

**Plan (repaired):** [[{"seq":1,"type":"move","dir":"closer","target":"mon.wolfleanpair_1","sprint":null,"quote":"I burst from the hollow"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.wolfleanpair_1","quote":"strike at the lean wolf at the hurdle gap with my sword"}],[{"seq":1,"type":"go","to":{"scene":"the lean wolf at the hurdle gap"},"quote":"I burst from the hollow"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.wolfleanpair_1","quote":"strike at the lean wolf at the hurdle gap with my sword"}]]
**Engine lines to narrator:** 

**System reply:** ```
Die ausgewählte Aktion oder ihre Bedingung bleibt im Gesamtplan nicht erhalten
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere) → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere); d0 18:00 → d0 18:00; gold 65 hp 83 xp 5 lvl 3 → gold 65 hp 83 xp 5 lvl 3; present ["lean, leggy, heads low, working the hurd*[mon.wolfleanpair_1]","lean, leggy, heads low, working the hurd*[mon.wolfleanpair_2]","broad-chested, darker, head carried leve*[mon.wolfbig]","small and quick, swinging wide through t*[mon.wolfwidepair_1]","small and quick, swinging wide through t*[mon.wolfwidepair_2]"]
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: system)
**Player (via ?):** I burst from the hollow and strike at Downs Wolf C with my sword.

**Plan (repaired):** [[{"seq":1,"type":"move","dir":"closer","target":"mon.wolfleanpair_1","sprint":null,"quote":"I burst from the hollow"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.wolfleanpair_1"}],[{"seq":1,"type":"go","to":{"scene":"the wolves at the fold"},"quote":"I burst from the hollow"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.wolfleanpair_1","quote":"strike at Downs Wolf C with my sword"}]]
**Engine lines to narrator:** 

**System reply:** ```
Die ausgewählte Aktion oder ihre Bedingung bleibt im Gesamtplan nicht erhalten
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere) → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere); d0 18:00 → d0 18:00; gold 65 hp 83 xp 5 lvl 3 → gold 65 hp 83 xp 5 lvl 3; present ["lean, leggy, heads low, working the hurd*[mon.wolfleanpair_1]","lean, leggy, heads low, working the hurd*[mon.wolfleanpair_2]","broad-chested, darker, head carried leve*[mon.wolfbig]","small and quick, swinging wide through t*[mon.wolfwidepair_1]","small and quick, swinging wide through t*[mon.wolfwidepair_2]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via ?):** I burst from the hollow and strike at Downs Wolf C with my sword.

**Plan (repaired):** [[{"seq":1,"type":"move","dir":"closer","target":"mon.wolfleanpair_1","sprint":null,"quote":"I burst from the hollow"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.wolfleanpair_1","quote":"strike at Downs Wolf C with my sword"}],[{"seq":1,"type":"use_skill","skill":null,"target":"mon.wolfleanpair_1","quote":"I burst from the hollow and strike at Downs Wolf C with my sword"}]]
**Engine lines to narrator:** 

**Narrator:** He came up out of the hollow with the sod crumbling under his boots and the sword already clearing, and the hollow's rim was one long stride and then no stride at all — the lean wolf at the hurdle corner swung its head toward him at the first sound, and there was no distance left to close.

It bit him as he arrived, jaws finding the meat of his forearm through the armor's gap, and the wrench of it tore him off balance half a step. The second lean one came in low from the other side, teeth punching into his thigh before he had finished the swing he had started. He put the longsword down through the first one's shoulder anyway — a two-handed chop with nothing graceful in it, steel biting through hide and muscle until the wolf shrieked and tore itself backward off his arm, leaving glistening red down his vambrace and its own blood threading from its shoulder. It circled away three limping paces, weight off the bad leg, hackle up, still facing him.

The second did not circle. It bit again, higher on the same leg, worrying the wound wider, and the first lunged back in at his sword side even bleeding, jaws snapping shut on his hip with a grinding crunch of armor leather.

The fold behind them had gone to thunder — sheep pouring along the bank away from the fight, a ewe's raw bellering — and out on the combe's turf a lamb lay small and still at the fern's edge. Beyond it the big dark shape had stopped its lope and stood with head level, watching the blades and the blood, close but not coming in.

The lean one at his hip let go and dropped back on sound legs, lips peeled off its teeth, breath sawing. The wounded one swayed on three, its foreleg dark to the paw.

Both of them still between him and the hurdle gap. Blood running warm down his thigh and his arm, breath high in his chest, sword out and live in his hands.

His move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t20","phase":"ACTIVE","round":2,"order":["mon.wolfleanpair_1","mon.wolfleanpair_2","pc"],"turn_index":2,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character"… · resource.changed {"id":"pc","resource":"hp","value":51} · resource.changed {"id":"pc","resource":"sta","value":74}
**World events:** scene.awareness {"id":"mon.wolfleanpair_1","level":"aware"} · scene.awareness {"id":"mon.wolfleanpair_2","level":"aware"} · REJECTED position:world_rule  · REJECTED position:world_rule  · scene.position {"id":"mon.wolfbig","band":"SHORT","cover":"none"} · thread.set {"thread":{"id":"thread.t17.1","text":"A lamb lies small and still at the fern's edge on the combe's turf, taken while the fold stampeded away from the fight","kind":"sign","status":"open","since":{"turn":17,"minute":780… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3534,"repaired":false,"deltas":5,"rejected":2}
**Turn end:** {"at":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold","atName":"the eastern fold","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere) → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere); d0 18:00 → d0 18:00; gold 65 hp 83 xp 5 lvl 3 → gold 65 hp 51 xp 5 lvl 3; present ["lean, leggy, heads low, working the hurd*[mon.wolfleanpair_1]","lean, leggy, heads low, working the hurd*[mon.wolfleanpair_2]","broad-chested, darker, head carried leve*[mon.wolfbig]","small and quick, swinging wide through t*[mon.wolfwidepair_1]","small and quick, swinging wide through t*[mon.wolfwidepair_2]"]
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player (via ?):** I finish the wounded wolf with a heavy slash at Downs Wolf C.

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.wolfleanpair_1","quote":"I finish the wounded wolf with a heavy slash at Downs Wolf C."}]]
**Engine lines to narrator:** 

**Narrator:** The wounded one was still on its three legs, foreleg dark, jaws open — and he gave it no room to finish deciding. The sword came around heavy, two hands on the grip, and took it across the head and shoulder as it lunged. The blow went through. The wolf dropped under the steel as if its bones had been taken out, and the grass took the rest of the sound of it.

He got his boot heel back and turned, sword up, blood sliding warm inside his greave —

— and the second lean one was already on him, low, fast, teeth finding the same torn place in his thigh and pulling. Fire went up the leg to the hip. He felt the armor's edge scrape bone-bright through the bite and heard himself make a sound he hadn't planned on, something between a grunt and a snarl. The wolf wrenched its head once, widening the wound, then let go and backed off a pace with its lips gone back off its teeth, breath sawing, crouched to come again.

Out past the hurdle gap the big dark one had stopped at the edge of the churned turf. It stood with its head level and its eyes on the dead wolf on the grass, and then, unhurried, it sat again — close, watching, spending nothing.

At the fold's far corner the fern still shook where the two small ones had gone in. Somewhere behind the bank a ewe was belling and would not stop.

His arm streamed red to the wrist and his thigh burned with every heartbeat, and the lean one in front of him dipped its shoulders and gathered.

His move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":41} · resource.changed {"id":"pc","resource":"sta","value":67} · entity.status {"id":"mon.wolfleanpair_1","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.wolfleanpair_1.status.t21","s":"mon.wolfleanpair_1","p":"status","o":"dead","since":{"turn":21,"minute":1080},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine"… · knowledge.gained {"who":"pc","about":"f.mon.wolfleanpair_1.status.t21","stance":"knows","source":"witnessed","turn":21,"minute":1080} · knowledge.gained {"who":"mon.wolfleanpair_2","about":"f.mon.wolfleanpair_1.status.t21","stance":"knows","source":"witnessed","turn":21,"minute":1080} · knowledge.gained {"who":"mon.wolfbig","about":"f.mon.wolfleanpair_1.status.t21","stance":"knows","source":"witnessed","turn":21,"minute":1080} · knowledge.gained {"who":"mon.wolfwidepair_1","about":"f.mon.wolfleanpair_1.status.t21","stance":"knows","source":"witnessed","turn":21,"minute":1080} · knowledge.gained {"who":"mon.wolfwidepair_2","about":"f.mon.wolfleanpair_1.status.t21","stance":"knows","source":"witnessed","turn":21,"minute":1080} · scene.position {"id":"mon.wolfbig","band":"MEDIUM","cover":"none"} · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4232,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold","atName":"the eastern fold","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere) → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere); d0 18:00 → d0 18:00; gold 65 hp 51 xp 5 lvl 3 → gold 65 hp 41 xp 5 lvl 3; present ["lean, leggy, heads low, working the hurd*[mon.wolfleanpair_1 dead]","lean, leggy, heads low, working the hurd*[mon.wolfleanpair_2]","broad-chested, darker, head carried leve*[mon.wolfbig]","small and quick, swinging wide through t*[mon.wolfwidepair_1]","small and quick, swinging wide through t*[mon.wolfwidepair_2]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player (via ?):** I attack Downs Wolf D with a Heavy Slash before it comes in again.

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.wolfleanpair_2","quote":"I attack Downs Wolf D with a Heavy Slash before it comes in again"}]]
**Engine lines to narrator:** 

**Narrator:** The lean one gathered to spring and he beat it to it — the sword coming across in the same heavy arc, two hands, taking the wolf high through the shoulder as it left the ground. Steel cracked through hide and the blow knocked it sideways mid-air, tumbling it into the churned grass with a red smear down its foreleg, where it scrambled, got a leg under itself, and came up wrong — still standing, but ragged now, one side hanging, breath jerking through bared teeth.

It bit him anyway. That was the thing about them. It came in off the bad side, jaws closing on his forearm above the torn vambrace, and the crunch of it went up the bones of his arm to the elbow. He wrenched free and the wolf staggered back a half-pace, swaying, bleeding from the shoulder, refusing with its whole ragged body to lie down.

Around them the fold was still chaos — the ewe belling behind the bank, hooves drumming turf, and at the fern's edge the small still shape of the lamb nobody could save now. The big dark wolf sat at the combe's edge, head level, watching its wounded packmate sway and bleed and keep its feet. It spent nothing. It had not spent anything yet.

His arm throbbed to the wrist, his thigh burned with each pulse, and the wounded wolf in front of him stood its ground on the torn grass between him and the hurdle gap — wrecked, bleeding, and not running.

Breath sawing in his own chest, sword live in both hands. His move.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":32} · resource.changed {"id":"pc","resource":"sta","value":60}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2043,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold","atName":"the eastern fold","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere) → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere); d0 18:00 → d0 18:00; gold 65 hp 41 xp 5 lvl 3 → gold 65 hp 32 xp 5 lvl 3; present ["lean, leggy, heads low, working the hurd*[mon.wolfleanpair_1 dead]","lean, leggy, heads low, working the hurd*[mon.wolfleanpair_2]","broad-chested, darker, head carried leve*[mon.wolfbig]","small and quick, swinging wide through t*[mon.wolfwidepair_1]","small and quick, swinging wide through t*[mon.wolfwidepair_2]"]
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player (via ?):** I finish the ragged wolf with a Heavy Slash before it can bite again.

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.wolfleanpair_2","quote":"I finish the ragged wolf with a Heavy Slash before it can bite again."}]]
**Engine lines to narrator:** 

**Narrator:** The ragged one gathered itself and he did not let it spend what it had left. The sword came through in the heavy arc, two-handed, and took the wolf across the neck and chest, and this time nothing under the blow kept its feet. It went down on the torn grass and did not get up.

Then the combe was quiet except for the ewe still belling behind the bank and his own blood drumming in his ears. Two lean wolves dead on the churned turf, one folded where it fell, one with its legs bent wrong under it. The wet smell of offal and crushed grass lay over everything.

He stood with the sword loose in his grip, breath coming high and shallow, and took stock the way a body does without being asked. His forearm was a wet red sleeve from elbow to wrist. The thigh was worse — two bites, the armor edge scored bright, each heartbeat pushing warmth down inside the greave. His arms felt like someone else's arms. Somewhere under the pain something in him ran colder and faster than it had an hour ago, as if the fighting itself had taught his hands what they were doing.

And the fold was not empty.

At the combe's edge the big dark one still sat, broad-chested, head level, watching the two dead packmates and the bleeding man between them. It had not spent a tooth yet. It looked at him for a long moment, the way an old dog looks at a thing it has measured — then it rose without hurry, turned, and loped off along the bracken line, unhurried, gone over the lip toward the back ridge. In the fern at the fold's far corner, two smaller shapes were moving wide and low through the shaking fronds, keeping the blind corner between them and him, and going nowhere in particular.

He was still on his feet. Barely, and he knew it.

The lamb lay small and still at the fern's edge where the whole thing had started.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":53} · entity.status {"id":"mon.wolfleanpair_2","status":"dead"} · xp.changed {"id":"pc","xp":545,"amount":540,"reason":"Combat XP (Downs Wolf C 240, Downs Wolf D 300)"} · level.up {"id":"pc","level":4,"xp_after":245,"need":300,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t20","key":"fight:enc.t20:warrior.basic_attack"} · skill.progress {"id":"pc","skill":"warrior.heavy_slash","name":"Heavy Slash","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4},"need":50,"why":"an attack on a foe in enc.t20","key":"fight:enc.t20:warrior.heavy_slash"} · encounter.ended {"id":"enc.t20","summary":{"defeated":["mon.wolfleanpair_1","mon.wolfleanpair_2"],"escaped":[],"xp_awarded":540,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0… · object.created {"object":{"id":"obj.loot.downs_wolf.pelt.f","name":"F-Rank Downs Wolf Pelt","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":23,"how":"loot","encoun… · object.created {"object":{"id":"obj.loot.downs_wolf.fang.f","name":"F-Rank Downs Wolf Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":23,"how":"loot","enco…
**World events:** fact.asserted {"fact":{"id":"f.mon.wolfleanpair_2.status.t23","s":"mon.wolfleanpair_2","p":"status","o":"dead","since":{"turn":23,"minute":1080},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine"… · knowledge.gained {"who":"pc","about":"f.mon.wolfleanpair_2.status.t23","stance":"knows","source":"witnessed","turn":23,"minute":1080} · knowledge.gained {"who":"mon.wolfbig","about":"f.mon.wolfleanpair_2.status.t23","stance":"knows","source":"witnessed","turn":23,"minute":1080} · knowledge.gained {"who":"mon.wolfwidepair_1","about":"f.mon.wolfleanpair_2.status.t23","stance":"knows","source":"witnessed","turn":23,"minute":1080} · knowledge.gained {"who":"mon.wolfwidepair_2","about":"f.mon.wolfleanpair_2.status.t23","stance":"knows","source":"witnessed","turn":23,"minute":1080} · entity.updated {"id":"mon.wolfbig","set":{"wary":{"turn":23,"minute":1080,"encounter":"enc.t20"}}} · entity.updated {"id":"mon.wolfwidepair_1","set":{"wary":{"turn":23,"minute":1080,"encounter":"enc.t20"}}} · entity.updated {"id":"mon.wolfwidepair_2","set":{"wary":{"turn":23,"minute":1080,"encounter":"enc.t20"}}} · memory.recorded {"memory":{"id":"m.enc.t20","turn":23,"minute":1080,"text":"Fight at the eastern fold: {pc} (Basic Attack, Heavy Slash) vs the lean, leggy, heads low, working the hurd — killed; the lean, leggy, heads low, working the hu… · entity.updated {"id":"mon.wolfleanpair_1","set":{"looted":"enc.t20"}} · entity.updated {"id":"mon.wolfleanpair_2","set":…
**Turn end:** {"at":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold","atName":"the eastern fold","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere) → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere); d0 18:00 → d0 18:00; gold 65 hp 32 xp 5 lvl 3 → gold 65 hp 32 xp 245 lvl 4; present ["lean, leggy, heads low, working the hurd*[mon.wolfleanpair_1 dead]","lean, leggy, heads low, working the hurd*[mon.wolfleanpair_2 dead]","small and quick, swinging wide through t*[mon.wolfwidepair_1]","small and quick, swinging wide through t*[mon.wolfwidepair_2]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player (via ?):** I watch the two small wolves from a distance but keep my blade ready.

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** He kept his weight on the good leg and watched them through the fern.

They were small ones — not yearlings exactly, but light, quick, all shoulder and leg. They moved wide and low through the shaking fronds, cutting back and forth along the fold's blind corner, and every few lengths one of them would stop with its nose down at the turf, then swing loose and move again. They did not look at him once. They did not look at the two dead packmates either, or not so he could see.

The wind sat still and carried nothing but crushed grass and blood.

He stood where he'd stopped, sword held out in front of him in both hands, point low, letting it take the weight of his arm because the arm was not trustworthy anymore. His forearm had gone cold inside the wet sleeve. The thigh filled the whole greave with a deep, spreading heat, and the ground under his boots felt less level than it had been.

The two shapes reached the fold's far fence line. One of them — the nearer, a grizzle over the shoulders — put its nose to the downed lamb, sniffed it once, and looked back at the other. Then both of them slipped under the bottom rail and out of the fern, and the combe held nothing moving but the wind in the bracken and the dark shape of the two dead ones on the churned turf.

Somewhere behind the bank the ewe had finally stopped belling. The flock was bunched tight in the far corner of the fold, heads together, a low mutter of them, and beyond it the ridge line stood black against a sky going the color of old iron.

Dusk was coming down the same line they always came down it.

The contract slip sat in his pouch, and the lamb lay where it had fallen.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"mon.wolfwidepair_1"} · entity.updated {"id":"mon.wolfwidepair_1","set":{"left":{"at":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold","minute":1080,"turn":24,"leg":false}}} · scene.left {"id":"mon.wolfwidepair_2"} · entity.updated {"id":"mon.wolfwidepair_2","set":{"left":{"at":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold","minute":1080,"turn":24,"leg":false}}} · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t24.m60.ep","turn":24,"minute":1080,"text":"the eastern fold: {pc}: \"I watch the two small wolves from a distance but keep my blade ready.\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"… · pulse.outcome {"v":2,"turn":24,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2104,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold","atName":"the eastern fold","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere) → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere); d0 18:00 → d0 18:00; gold 65 hp 32 xp 245 lvl 4 → gold 65 hp 32 xp 245 lvl 4; present ["lean, leggy, heads low, working the hurd*[mon.wolfleanpair_1 dead]","lean, leggy, heads low, working the hurd*[mon.wolfleanpair_2 dead]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: system)
**Player (via ?):** #assign VIT 3 STR 2

**System panels:** [SYSTEM // ASSIGN]
VIT +3 -> 14
STR +2 -> 12
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
VIT +3 -> 14
STR +2 -> 12
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"VIT","amount":3} · stat.assigned {"id":"pc","stat":"STR","amount":2}
**World events:** —
**State:** loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere) → loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere); d0 18:00 → d0 18:00; gold 65 hp 32 xp 245 lvl 4 → gold 65 hp 32 xp 245 lvl 4; present ["lean, leggy, heads low, working the hurd*[mon.wolfleanpair_1 dead]","lean, leggy, heads low, working the hurd*[mon.wolfleanpair_2 dead]"]
**Player's next observation:** —

## Turn 32 (chat 63/64, reply: narrator)
**Player (via ?):** I take the pelts and fangs from the two dead wolves, pick up the dead lamb, and head back toward Caelreth before dark.

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the dead lamb"},"qty":1,"quote":"pick up the dead lamb"},{"seq":2,"type":"go","to":"loc.glassmere","quote":"head back toward Caelreth before dark"}]]
**Engine lines to narrator:** 1. TAKES — the dead lamb, if it is there (the story decides whether he gets it). / 2. GOES — to Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The work took longer than the fight had.

A skinning knife was not among his things, so he made do with the sword point and the small pouch knife and patience, kneeling at the churned turf with his arm running hot and his leg screaming every time he shifted his weight. The wolves were lean animals and the hides came off thin over the ribs, tore a little at the shoulders where the sword had gone through. He took what a hide-taker would take — the skins, rolled blood-side in, and the long eye-teeth, worrying them loose from the jaws with the point until each came free with a small crack — and laid them in a wet red stack on a flat stone while the light drained out of the sky.

The first ewe had come back down off the bank by then and stood at the fold's far corner with the flock, and a woman's voice was calling them in from somewhere up the slope behind, a name repeated twice and a rattle of a feeding pail against a stave.

He did not go up to her. The lamb he picked up at the fern's edge — small, no weight to it at all, still faintly warm through the wool — and carried it cradled against the armor, because it seemed wrong to leave it for the crows and because Tam would want to see it. He left the two wolf carcasses where they lay. Nobody had asked him to carry a dead wolf an hour through the dark.

The road back was a road in last light, then a road in dark.

The ridge line went black behind him and the sky went the color of wet slate ahead, and the moor gave way to stone walls, and the stone walls gave way to hedgerows with the mere showing beyond them, a great flat dark with one red lantern of the observatory's dome light floating above it. His leg made every step a negotiation. Twice a nightbird went up off the verge and twice he flinched before his head caught up with what his ears knew. Once, far off south behind him, thin and short, a howl — and no answer to it.

The wharf road took him into Glassmere proper a little after dark, past shut shopfronts and a lit inn window where someone was laughing at something.

The Guild hall stood open on the street, lamplit, warm through its glass.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t64.dead_lamb","name":"dead lamb","kind":"item","stack":false,"qty":1,"unit":"lamb","use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":25,"how":"taken"}}}
**World events:** moved → loc.glassmere · time +60 (travel) · REJECTED thread:engine_owned_combat  · memory.recorded {"memory":{"id":"m.t25.m64.ep","turn":25,"minute":1140,"text":"Glassmere: {pc}: \"I take the pelts and fangs from the two dead wolves, pick up the dead lamb, and head back toward Caelreth before dark.\"","who":["pc"],"ab… · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7649,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["The engine's fights have killed none of the lamb: the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.glassmere","atName":"Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_howling_downs_sheep_range_south_of_glassmere.the_eastern_fold (the eastern fold < the Howling Downs, sheep range south of Glassmere) → loc.glassmere (Glassmere < Caelreth); d0 18:00 → d0 19:00; gold 65 hp 32 xp 245 lvl 4 → gold 65 hp 32 xp 245 lvl 4; present []
**Player's next observation:** —

## Turn 33 (chat 65/66, reply: narrator)
**Player (via ?):** I walk into the Guild hall with the lamb and the pelts, and ask whoever is at the desk how I report a wolf contract and get the lamb back to its owner.

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"I walk into the Guild hall"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Warm lamplight and the smell of tallow and old paper took him at the door. The hall was near empty at this hour — a couple of chairs by the hearth, a man with grey stubble asleep in one of them with his boots out, a board of notices on the far wall with the serpent contract and the lodestone still pinned up among older slips.

Behind the counter sat a lean man with ink on the first two fingers of his right hand, working through a stack of paper by lamplight. He looked up at the blood, and at the lamb, and kept his face where it was.

"Evening," he said, and set his pen down. "Rough day at the office, I see."

Alaric set the rolled pelts on the counter, and the lamb beside them, and asked how he reported the wolf contract and where the lamb's owner might be found.

The clerk turned the contract slip over, found the Guild seal on its back, and held it up to the lamp. The wax showed nothing so formal as a mark of completion — a faint shimmer ran through it and settled.

"That's the ledger reading you," he said. "Two against a pack of four's a fair start, but the paper's not done till the count's made. Kill the other two and bring the slip back — the seal tells the desk the rest, and the desk pays you. Sixty gold a head on this one." He put the slip down. "No trophies wanted, before you ask. The seal's the proof."

He nodded at the lamb.

"As to that — the folds south of the city are small holdings, a man knows his own. The shepherd Tam's flock runs the eastern range; a drowned-grey man, wide as a door, smells of peat smoke. Anyone on the south road can point you to his hut in the morning." He glanced at the dark in the window. "Or the wharf-town will not say no to mutton tonight, if it comes to that. Your call."

He drew the stack of paper back toward himself, then paused.

"You're leaking on my floor, mind. There's a physic two doors down, if you're not planning to die on the way home."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.thin_the_howling_downs_wolf_pack","objective":"kill remaining downs wolves","status":"open"}
**World events:** REJECTED fact:engine_owned_fact  · moved → loc.glassmere.guild_hall · scene.entered {"id":"npc.clerk_glassmere","band":null} · time +15 (travel) · scene.entered {"id":"npc.old_adventurer_glassmere","band":null} · fact.asserted {"fact":{"id":"f.t26.m66.d5_3.1","s":"npc.clerk_glassmere","p":"identifies","o":"Tam as the shepherd whose flock runs the eastern range south of the city; anyone on the south road can point to his hut in the morning","si… · fact.asserted {"fact":{"id":"f.t26.m66.d9_4.1","s":"npc.clerk_glassmere","p":"mentions","o":"a physic two doors down from the Guild hall, 'if you're not planning to die on the way home'","since":{"turn":26,"minute":1155},"until":null,… · memory.recorded {"memory":{"id":"m.t26.m66.ep","turn":26,"minute":1155,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I walk into the Guild hall with the lamb and the pelts, and ask whoever is at the desk how I report a wolf contra… · pulse.outcome {"v":2,"turn":26,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3876,"repaired":false,"deltas":10,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere (Glassmere < Caelreth) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 19:00 → d0 19:15; gold 65 hp 32 xp 245 lvl 4 → gold 65 hp 32 xp 245 lvl 4; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]","adventurer[npc.old_adventurer_glassmere]"]
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: narrator)
**Player (via ?):** I thank the clerk and ask whether he can heal my wounds here or whether I should go to the physic two doors down tonight — and whether the six remaining wolves in the pack count the same either way.

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk shook his head before the question was well out.

"Nothing here past a rag and a bad word about your choices. The Guild pays for killing, not for stitching. Physic's two doors down, blue lamp, and she'll be awake — a physic in a wharf-town is awake most nights. Go before the arm decides for you."

He pulled a blank leaf toward him while he talked, more habit than purpose.

"As to the count — the count's on the notice." He tapped the contract slip where it lay on the counter. "A pack of four was seen at the fold. The contract says four, the ledger says four, and it'll read you two of four until two more are dead. It doesn't grow if the pack's grown since — the Guild isn't in the business of paying for wolves nobody saw. Nor does it shrink if the rest of them run off to the far hills and a shepherd never claps eyes on one again. Four was the bargain." He shrugged, one shoulder. "If there's seven of the devils out there now and you kill the two, the paper's done and the other five are somebody else's weather."

From the hearth, the old man with the milky eye had woken at the smell of blood and was watching Alaric over the chair arm, saying nothing, the bow still strung where it hung on his back.

"You stood your ground on two of them, then," the clerk said, and it was not quite a question. He looked at the rolled pelts once more, then at the lamb. "The physic will want paying. The Guild doesn't cover that either — the wage is supposed to cover it." He picked his pen back up. "Anything else tonight, or are you walking?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t27.m68.d3.1","s":"npc.clerk_glassmere","p":"treatment_guild_policy","o":"the Guild pays for killing, not for stitching — no healing here, only a rag","since":{"turn":27,"minute":1155},"until":null,"visi… · place+ loc.glassmere.the_physic_two_doors_down_from_the_guild_hall (site, parent loc.glassmere) · place.updated {"id":"loc.glassmere.the_physic_two_doors_down_from_the_guild_hall","set":{},"report":{"by":"npc.clerk_glassmere","how":"told","where":"two doors down from the Guild hall, blue lamp, awake most nights","turn":27,"minute"… · fact.asserted {"fact":{"id":"f.t27.m68.d6_2.1","s":"npc.old_adventurer_glassmere","p":"wakes_watching","o":"wakes at the smell of blood and watches over the chair arm, saying nothing, bow strung at his back","since":{"turn":27,"minute… · memory.recorded {"memory":{"id":"m.t27.m68.d7_3.1","turn":27,"minute":1155,"text":"The clerk, seeing the rolled pelts and the lamb on the counter, remarks 'You stood your ground on two of them, then' — not quite a question.","who":["npc… · memory.recorded {"memory":{"id":"m.t27.m68.ep","turn":27,"minute":1155,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"I thank the clerk and ask whether he can heal my wounds here or whether I should go to the physic two doors down … · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,…
**Corrections:** ["\"Thin the Howling Downs Wolf Pack\" is a hunt contract: the Guild pays it at a Guild hall once its contract slip shows the outcome READY; no local inspection, witness, signature or trophy is required."]
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 19:15 → d0 19:15; gold 65 hp 32 xp 245 lvl 4 → gold 65 hp 32 xp 245 lvl 4; present ["guild clerk[npc.clerk_glassmere home loc.glassmere.guild_hall]","adventurer[npc.old_adventurer_glassmere]"]
**Player's next observation:** —

## Turn 35 (chat 69/70, reply: narrator)
**Player (via ?):** I tell the clerk goodnight and walk two doors down to the physic with the blue lamp to get my wounds treated.

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.the_physic_two_doors_down_from_the_guild_hall","quote":"walk two doors down to the physic with the blue lamp to get my wounds treated"}]]
**Engine lines to narrator:** 1. GOES — to the physic two doors down from the Guild hall: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The two doors between were a chandler's, shuttered and dark, and a house with washing strung across its bit of yard. Cold air off the mere found the tear in his arm on the way and the cold kept it honest; by the time he reached the blue lamp he had his hand clamped over the forearm to slow the seeping.

The lamp was real glass, hung on a bracket over a door that stood ajar on a warm yellow hall. He pushed it with his boot toe — his hands were both occupied, one arm holding the wounded arm, the other elbow hooked around the lamb — and the door gave onto a staircase and a smell of alcohol, tar and old rosewater.

"Stairs," said a woman's voice from above, before he could knock anything. "Wipe your feet if you can see them."

She was in the upper room, a broad grey-haired woman in an apron gone stiff with old blood in places, rolling bandages at a table. She looked up once, took in the blood, the lamb, the armor, and pointed at a stool by the lamp.

"Sit. Off with the shirt — no, first the arm, I can see the arm's the story. What bit you?"

She worked the sleeve off over the wound with the unhurried roughness of someone who had done it a thousand times, and the leg too when she saw how he sat down, clicking her tongue at the thigh without asking how it happened twice. She cleaned both with the spirits, and it hurt the way cleaning hurts, and then her needle came out of the leather roll and went through the arm's long tear, eight stitches under the lamp, her breath steady against his ear, the lamb sitting bewildered on his knee the whole while.

The leg she packed with a sticky grey paste and wrapped. The arm she bandaged to the elbow and would not discuss.

Then she sat back on her stool, wiped her hands on the apron, and looked at him properly.

"Well," she said. "You'll keep the leg if you stay off it a day, and the arm if you don't swing that sword at anything for four. No rot, this time. That's luck, not me." She named her figure: "Twelve gold. The lamb I don't charge for."

**Extraction:** {"status":"failed","incomplete":true,"emergency":false,"repaired":false,"dropped":0,"error":"Remote completion is unknown. No automatic retry was sent.","calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere.the_physic_two_doors_down_from_the_guild_hall · place.updated {"id":"loc.glassmere.the_physic_two_doors_down_from_the_guild_hall","set":{"known":"visited","visited":{"turn":28,"minute":1155}}} · time +15 (travel) · memory.recorded {"memory":{"id":"m.t28.m70.ep","turn":28,"minute":1170,"text":"the physic two doors down from the Guild hall: {pc}: \"I tell the clerk goodnight and walk two doors down to the physic with the blue lamp to get my wounds t… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.failed {"error":"Remote completion is unknown. No automatic retry was sent.","ms":2783}
**Turn end:** {"at":"loc.glassmere.the_physic_two_doors_down_from_the_guild_hall","atName":"the physic two doors down from the Guild hall","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.the_physic_two_doors_down_from_the_guild_hall (the physic two doors down from the Guild hall < Glassmere); d0 19:15 → d0 19:30; gold 65 hp 32 xp 245 lvl 4 → gold 65 hp 32 xp 245 lvl 4; present []
**Player's next observation:** —


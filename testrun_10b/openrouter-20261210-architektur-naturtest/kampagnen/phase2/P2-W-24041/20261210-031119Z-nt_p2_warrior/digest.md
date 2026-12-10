# Digest 20261210-031119Z-nt_p2_warrior (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose Warrior.
*intent:* Start character creation as Warrior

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
**Player:** I pick Heavy Slash and Guard.
*intent:* Complete Warrior creation with two legal starter skills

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
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player:** I set off along the road toward Alderwatch's gate, planning to find the Adventurers' Guild once inside.
*intent:* Enter Alderwatch and locate the Adventurers' Guild

**Plan:** [[{"seq":1,"type":"go","to":{"new":"Alderwatch's gate"},"quote":"I set off along the road toward Alderwatch's gate"},{"seq":2,"type":"intent.set","goal":"find the Adventurers' Guild","to":"loc.alderwatch.guild_hall","quote":"planning to find the Adventurers' Guild once inside"}]]
**Engine lines to narrator:** 1. GOES — to find Alderwatch's gate, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way. / 2. GOAL NOTED — "find the Adventurers' Guild" (Adventurers' Guild hall, Alderwatch): his own decision, remembered; nothing happens until he acts on it.

**Narrator:** The road bent toward the walls through low pasture, and dew still held in the grass verges. Carts rolled ahead of him and behind — a tinker's handcart rattling with saucepan rims, a hay wagon drawn by a horse that kept turning its head to swat flies — and the traffic thickened the closer he came, converging on the gate from field paths and a side lane.

Alderwatch's west wall showed its age before anything else. The stone at the base went black with damp, timber houses leaned out over the upper courses on green-tiled jetties, and above all of it rose the old watchtower, round-shouldered and taller than the newer wall it had been absorbed into, its weathervane a thin iron alder leaf gone sideways in the morning wind.

The gate itself stood open, both valves drawn back against the wall, and the traffic funneled through in a slow shuffle. A warden in a dull green tabard leaned on the stone beside the arch, a wooden tally-stick in her hand, marking off carts with a scrape of her knife. She looked at Alaric the way she looked at everyone: a flick of the eyes over the sword at his hip, the plain armor beneath his travel cloak, then back to the tally-stick. Nobody here asked papers of a man on foot with his own blade; that was for people with something to hide or something worth taxing.

Inside, the morning smelled of wet stone and wood smoke and, underneath, something resinous — alder shavings, the whole city seemed built of them. The street beyond the arch ran straight for a long block between timber-fronted shops, sawdust drifting out of one doorway where a joiner planed boards in the open air, bolts of dark blue-grey cloth hanging in another. A temple bell struck the hour somewhere to the east, nine slow strokes.

People moved in every direction: apprentices with baskets, a woman hauling a barrow of turnips, two men arguing over a length of rope. Somewhere in the press, by the sound of it nearer the far end of the street, a painted board hung out over a doorway — and a boy with a satchel jogged past, shouting a litany of the morning's business to nobody in particular: "Baths at the Temple of the Waters! News from Crownheart at the Mitre and Key! Files and blades gr…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED person.new:ambient  · place+ loc.alderwatch.mitre_and_key (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.mitre_and_key","set":{},"report":{"by":null,"how":"told","where":"News from Crownheart at the Mitre and Key","turn":3,"minute":540}} · place+ loc.alderwatch.brannochs (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.brannochs","set":{},"report":{"by":null,"how":"told","where":"Files and blades ground at Brannoch's","turn":3,"minute":540}} · place+ loc.alderwatch.temple_of_the_waters (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.temple_of_the_waters","set":{},"report":{"by":null,"how":"told","where":"Baths at the Temple of the Waters","turn":3,"minute":540}} · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":540,"text":"public roadside verge outside Alderwatch: {pc}: \"I set off along the road toward Alderwatch's gate, planning to find the Adventurers' Guild once inside.\"","who… · pulse.outcome {"v":2,"turn":3,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":3,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4418,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** I approach a passerby and ask, "Which way is the Adventurers' Guild hall from here?"
*intent:* Get directions to the Adventurers' Guild

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The traffic on the road had slackened near the verge, and a woman coming up from the fields paused when Alaric stepped toward her — a short, broad-shouldered woman in a harvest smock, a sickle hanging from her belt and a basket of late beans on her hip. She shifted the basket and squinted at him, at the sword, then past his shoulder at the gate arch where the carts still filed in.

"Guild?" She said it the way a farmer repeats a question that should answer itself. "Straight through the west gate and down the main street — you'll smell the sawdust first, then hear the horns. Big hall on the right past the cloth-shop row, painted boards, spears crossed over the door. You can't miss it. If you reach the Mitre and Key, you've gone a street too far."

She readjusted the basket and looked him over once more, not unkind. "New in the trade, are you? Mind, they'll want twenty gold off you before they give you anything but the smell of the place." She lifted her chin toward the queue at the gate. "That's the whole of it. Walk straight."

Then she was past him, her boots in the wet grass, calling ahead to the hay wagon's driver about some field that wanted draining.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.farmwomanverge1 farmer short broad-shouldered woman in harvest  fa… · scene.entered {"id":"npc.farmwomanverge1","band":null} · fact.asserted {"fact":{"id":"f.npc_farmwomanverge1.occupation.04e2710f.t4","s":"npc.farmwomanverge1","p":"occupation","o":"farmer","since":{"turn":4,"minute":540},"until":null,"visibility":"public","importance":0.5,"hard":false,"sourc… · fact.asserted {"fact":{"id":"f.t4.m8.d2_2.1","s":"npc.farmwomanverge1","p":"directs","o":"Guild hall: through west gate, down main street, big hall on right past cloth-shop row, spears crossed over the door","since":{"turn":4,"minute"… · fact.asserted {"fact":{"id":"f.t4.m8.d3_3.1","s":"npc.farmwomanverge1","p":"mentions_fee","o":"twenty gold at the Guild before giving anything beyond the smell of the place","since":{"turn":4,"minute":540},"until":null,"visibility":"p… · scene.left {"id":"npc.farmwomanverge1"} · entity.updated {"id":"npc.farmwomanverge1","set":{"at":"loc.alderwatch.verge","away":{"where":null,"since":540}}} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":540,"text":"public roadside verge outside Alderwatch: {pc}: \"I approach a passerby and ask, \"Which way is the Adventurers' Guild hall from here?\"\"","who":["pc"],"about":… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.app…
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I walk straight down the main street as she said, looking for the hall with crossed spears over the door.
*intent:* Reach the Adventurers' Guild hall in Alderwatch

**Plan:** [[{"seq":1,"type":"journey.continue","quote":"I walk straight down the main street as she said, looking for the hall with crossed spears over the door."}]]
**Engine lines to narrator:** 1. CONTINUES — toward Adventurers' Guild hall, Alderwatch, his own goal "find the Adventurers' Guild" (the story decides how far he gets and whether he arrives; it does not move him further than this message does). He set off saying "planning to find the Adventurers' Guild once inside": that is still his way.

**Narrator:** The gate arch swallowed him in cool shadow, the hooves and wheels close on both sides, and spat him out into the long main street. Morning was getting on its stride: a shutter clattered up above a bakery, the smell of ash and warm crusts rolling across the street; two porters eased a crate of live chickens past, squawking, on a handbarrow. The river of people ran one way and the other, and he ran with it.

The cloth-shop row was easy to find by the smell of dye and the dark blue-grey bolts he'd glimpsed on the way in. Past it the buildings spread apart a little, ground-floor fronts widening, and horns — two brass notes, a half-step apart — sounded from somewhere on the right, the same phrase twice. Then the hall was there: broad-shouldered, timber frame over lime-washed stone, and over its double doors a carved pair of crossed spears painted dark grey, boards beneath the eaves showing painted names and figures that caught the light at this angle.

A groom led two saddled horses across the yard next door to the stable run, and a man in a Guild's green cord but no uniform sat on the hall's mounting block rolling a cigarette, watching the street the way people watch it when they've nothing pressing. The horns had come from inside, beyond the doors, which stood part open on a floor of pale alder planking and a long counter where lamplight burned against the morning coming in.

Through the gap drifted paper and ink and, under it, boot leather and oil — and voices, someone at the counter already, a woman's voice saying "…that's four, then, not three," and a man answering too low to carry.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · REJECTED person.new:ambient  · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I walk straight down the main street as she said, looking for the hall with crossed spears over the door.\"","who":… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3079,"repaired":false,"deltas":4,"rejected":2}
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I walk through the doors to the counter and tell the clerk, "I'm a new fighter looking to register with the Guild. What do I need to do?"
*intent:* Register at the Adventurers' Guild

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the counter"},"quote":"I walk through the doors to the counter"},{"seq":2,"type":"guild.register","quote":"I'm a new fighter looking to register with the Guild"}]]
**Engine lines to narrator:** 1. MOVES — to the counter, within Adventurers' Guild hall, Alderwatch: he stays at Adventurers' Guild hall, Alderwatch; no other place is reached by this step. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The doors gave onto lamplight and the smell of fresh-cut alder, the planking pale as bone underfoot. The hall was quieter inside than the street had promised — a wide floor with a few long tables, a board of papers on the far wall behind hanging lamps, the horns by the counter left silent on their pegs. The voices he'd heard through the gap were gone now, some side door swallowed them; a single clerk stood at the long counter, an older man with ink-stained cuffs and spectacles pushed up into thin grey hair, ruling lines in a ledger with a steady hand.

He finished his line before he looked up.

"A new fighter." He set the pen across the ledger and gave Alaric the once-over a smith gives a blade brought in — the sword, the armor, the road dust on the cloak. "Then you've come to the right counter, and you'll want to hear it plain before you decide anything."

He turned the ledger around and laid one finger on an empty row.

"Registration is one fee, once, twenty gold. That buys you the plate, your name on the rolls of this hall, and the right to take work off that board yonder." A nod toward the papers on the far wall. "You start at Novice, same as everyone. That's the Guild's rank — it says what work you're trusted with, nothing else. Your strength is your own affair; the measuring stone will read it, but the stone grants nothing, it only tells you what you are. Novice now, Novice later, whatever the stone says."

He took the pen up again, then paused with it above the page.

"You've got coin on you, I can see the pouch. Twenty gold is the fee, not a bargaining price. So — that's the whole of it. Are you paying?"

The ledger lay open between them, the empty row waiting, and from the board at the far wall a draught stirred the papers without turning any of them over.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":6,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati… · quest.created {"quest":{"id":"quest.a_banded_adder_by_the_verge","title":"A Banded Adder by the Verge","kind":"guild_contract","client":"Warden Osric, road wardens of Alderwatch","giver":null,"rank":"Novice","level":1,"qtype":"minor",… · quest.created {"quest":{"id":"quest.clear_the_snag_warrens_of_goblins","title":"Clear the Snag Warrens of Goblins","kind":"guild_contract","client":"Reeve Madil of the Alderwatch countryside","giver":null,"rank":"Novice","level":6,"qt… · quest.created {"quest":{"id":"quest.secure_the_old_crown_catacombs_level_1","title":"Secure the Old Crown Catacombs, Level 1","kind":"guild_contract","client":"the temple wardens of Alderwatch","giver":null,"rank":"Novice","level":5,"… · quest.created {"quest":{"id":"quest.a_reliquary_medal_at_the_lepers_shrine","title":"A Reliquary Medal at the Leper's Shrine","kind":"guild_contract","client":"Sister Aveline of the Temple of the Waters","giver":null,"rank":"Novice","…
**World events:** place.updated {"id":"loc.alderwatch.umland","set":{"populations":[{"anchor":"serpent","species":"banded adder","levels":[1,1]}]}} · place+ realm.valedorn_crown.the_snag_warrens_a_collapsed_peat_cutters_camp_in_the_alderwatch_countryside (wilderness, parent realm.valedorn_crown) · place.updated {"id":"realm.valedorn_crown.the_snag_warrens_a_collapsed_peat_cutters_camp_in_the_alderwatch_countryside","set":{"populations":[{"anchor":"goblin","species":"goblin","levels":[4,7]}]}} · place+ loc.alderwatch.umland.lepers_shrine (site, parent loc.alderwatch.umland) · entity+ npc.clerk_alderwatch clerk older man, ink-stained cuffs, spectacles cle… · scene.entered {"id":"npc.clerk_alderwatch","band":null} · entity.updated {"id":"npc.clerk_alderwatch","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk_alderwatch.occupation.a9b9a760.t6","s":"npc.clerk_alderwatch","p":"occupation","o":"clerk","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · knowledge.gained {"who":"npc.clerk_alderwatch","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":6,"minute":555} · memory.recorded {"memory":{"id":"m.t6.seen.npc.clerk_alderwatch","turn":6,"minute":555,"text":"first saw {pc} at Adventurers' Guild hall, Alderwatch","who":["npc.clerk_alderwatch","pc"],"witnesses":["npc.clerk_alderwatch"],"seen":["npc.… · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Gu…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player:** "Yes, I'm paying." I count out twenty gold and sign my name in the ledger.
*intent:* Pay the twenty gold registration fee and register at the Guild

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"twenty gold"},"quote":"\"Yes, I'm paying.\" I count out twenty gold"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The coins rang on the counter one by one, a small bright heap. The clerk counted them with two fingers, said "Twenty," and swept them into a drawer that closed on oiled hinges. He dipped his pen, wrote a line in the ledger, and turned the page toward Alaric with a nod at the bottom.

"Name there. Full name, the name you'll carry into work."

Alaric signed, the ink drying dark on the ruled row. The clerk blotted it, read it back once, and got up.

"Stone's through here. Customs, nothing to fear — it reads what you are, and the plate says what the Guild makes of it."

The side room held a waist-high block of grey crystal on a wooden stand, dull until his palm touched it. Light climbed inside it from the bottom, steady, a slow rise and then a settling at a low band — nothing dramatic, a candle's worth of glow sitting in the lower third of the stone. The clerk glanced at it without surprise and made a short mark in a second book.

"F." He said it flatly, a fact, not a judgment. "Every legend in this kingdom started somewhere lower than that, or they lie about it. This way."

Back at the counter he reached under it and brought up a palm-sized plate of dark steel, the Guild's emblem stamped deep — sword and staff crossed behind a round shield — bronze-dark against the green-washed rim. He turned it over, touched his pen to the back, and wrote. He slid it across.

"Your name, this hall, your registry number. Read it when you like, it'll keep. That plate is your standing — Novice, first notch of nothing — and you show it at any branch of the Guild from Crownheart to the coast. Lose it, you pay for a new one. Work off the board is rated to match your rank, and the board's through that draught, back wall."

He was already reaching for his ledger again, pen finding its ruled line, though his eyes came up once more.

"Anything else at the counter, or does the board hold you?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":7}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t7","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":7,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_alderwatch","about":"f.pc.guild_rank.d0460f90.t7","stance":"knows","source":"witnessed","turn":7,"minute":555} · knowledge.gained {"who":"npc.clerk_alderwatch","about":"f.pc.name","stance":"knows","source":"told:pc","turn":7,"minute":555} · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Yes, I'm paying.\" I count out twenty gold and sign my name in the ledger.\"","who":["pc"],"about":["npc.clerk_al… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2527,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** Registered as F-rank Novice for 20 gold; 30 gold left.

## Turn 8 (chat 15/16, reply: narrator)
**Player:** "Just the board for now. Thanks." I take my plate and walk over to the contract board to look at what Novice work is posted.
*intent:* Read the contract board

**Plan:** [[{"seq":1,"type":"take","object":"obj.guild_plate","qty":null,"quote":"I take my plate"},{"seq":2,"type":"board.read","rank":null,"quote":"walk over to the contract board to look at what Novice work is posted"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild plate already. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**A Banded Adder by the Verge** (1) · 1 kills total · reported individuals L1–1 · kills are a total contract goal, not encount…

**Narrator:** The board was a broad panel of dark wood behind hanging lamps, papers pinned in two ranks. Four of them carried the Guild's stamp — the crossed sword and staff, small and brown in wax — and the rest was old routine: a notice about ferry rates, a weathered list of standing culls already taken, a warning about washed-out fording in some district he didn't know.

The stamped papers ranged the width of the board. One was a single beast, a serpent of some kind, on a roadside verge — a short walk's work, by the look of it, and the lightest purse of the four. A reliquary at a country shrine, fetch-and-return, a little more coin for the road out. Then two heavier ones: a catacomb clearance under some ruined chapel west of the city, the temple wardens named as clients, and a goblin warren out in the peat country, six of the things and a purse to match — though the clerk's own rule of thumb came to mind unbidden, that a board rated work to the rank it trusted, not to what a man felt.

The claims were all rewards, not terms; the terms would be in the reading of each paper at the counter, if he wanted one.

He had the board half-read when a voice rose from the floor behind him.

"I put that notice up three days back and it's still hanging there like it's fresh." A stocky man with a carter's shoulders stood at the counter below, one finger on the ledger, bearing down on the clerk. "You tell me who took the work off my barn, because I was promised —"

"You were promised the posting, Master Hobb, and it was posted." The clerk's voice stayed level under the spectacles. "That's the whole of the promise. Whether any adventurer takes it is their affair — the Guild doesn't draft people. If you want it worked faster, you can deposit a second fee and upweight the reward. It'll draw quicker eyes."

"Upweight. More of my coin, you mean."

"As the client chooses."

The carter looked ready to keep at it, though he'd turned enough that Alaric, at the board above and behind, was plainly in his sightline — and the man's eye went to the papers there, then back to the clerk.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.clerk_alderwatch","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":8,"lines":[{"id":"strike","what":"Primer of St… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.a_banded_adder_by_the_verge","quest.clear_the_snag_warrens_of_goblins","quest.secure_the_old_crown_catacombs_level_1","quest.a_reliquary_medal_at_the_lepers_s…
**World events:** place.updated {"id":"realm.valedorn_crown.the_snag_warrens_a_collapsed_peat_cutters_camp_in_the_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Snag Warrens… · place.updated {"id":"loc.old_crown_catacombs","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Secure the Old Crown Catacombs, Level 1","turn":8,"minute":555}} · place.updated {"id":"loc.alderwatch.umland.lepers_shrine","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: A Reliquary Medal at the Leper's Shrine","turn":8,"minute":555}} · entity+ npc.master_hobb Master Hobb · scene.entered {"id":"npc.master_hobb","band":null} · fact.asserted {"fact":{"id":"f.npc_master_hobb.occupation.bfea3d9f.t8","s":"npc.master_hobb","p":"occupation","o":"carter","since":{"turn":8,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kin… · fact.asserted {"fact":{"id":"f.t8.m16.d2_2.1","s":"npc.master_hobb","p":"agenda","o":"wants his barn notice worked faster; weighing upweighting the reward","since":{"turn":8,"minute":555},"until":null,"visibility":"public","importance… · time +3 (narration) · knowledge.gained {"who":"npc.master_hobb","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":8,"minute":558} · memory.recorded {"memory":{"id":"m.t8.seen.npc.master_hobb","turn":8,"minute":558,"text":"first saw {pc} at Adventurers'…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:18; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_alderwatch home loc.alderwatch.guild_hall]","Master Hobb[npc.master_hobb]"]
**Player's next observation:** Master Hobb is arguing about an unclaimed posting; his eye caught me at the board. Wolf pelts in my bag may be sellable later.

## Turn 9 (chat 17/18, reply: narrator)
**Player:** The banded adder looks like my kind of work — I take that paper off the board and bring it to the counter to accept the contract.
*intent:* Accept the A Banded Adder by the Verge contract (level 1, 35 gold)

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.a_banded_adder_by_the_verge","quote":"I take that paper off the board and bring it to the counter to accept the contract."}]]
**Engine lines to narrator:** 1. ACCEPTS — "A Banded Adder by the Verge" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 banded adder killed at the public roadside verge outside Alderwatch.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (35 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The paper came off its nail with a small tear of old pin-holes, and Alaric carried it down to the counter. Master Hobb shifted aside half a step, still leaning on the ledger, and watched the transaction sideways while keeping his grievance warm.

"Adder, is it." The clerk took the paper, read the stamp, and pulled the ledger back from under the carter's finger. "Verge work. Fine. That one's yours now."

He wrote a line — name, number, the contract's title in his neat upright hand — ruled under it, and reached under the counter for a second slip, thin and pale, the Guild's seal at its foot showing a faint sheen where the light caught it. He set it on the wood face-up.

"A Banded Adder by the Verge. One serpent, the public roadside verge outside the west gate, thirty-five gold on turn-in — paid by this desk, not by anyone out there, so nobody at the verge owes you a word or a coin. The seal on that slip goes dark now and it wakes READY when the work's done; bring the slip back to me or any branch desk and it pays out. No head, no skin, nothing to carry — the seal knows what the seal knows." He smoothed the slip flat with two ink-stained fingers. "That's active. Don't lose it."

Beside him Master Hobb grunted, his attention caught by the trade. "Verge adder." He rubbed his jaw, looking at Alaric with the frank appraisal of a man pricing a horse. "And a Novice fresh off the stone, if I know the look." He turned back to the clerk. "So it goes like that, does it? Paper's up and a man just — takes it?"

"That's how the board has worked since before you hauled your first turnip, Master Hobb."

"Then my barn notice sits there another day while a green plate chases an adder." The carter blew out through his nose, but the heat had gone out of him; he was working figures behind his eyes. "Thirty-five for one snake. How much would it cost me to push that up?"

"As much as you like to deposit. The desk holds it; the board shows it."

Master Hobb looked at the coin drawer, then at the ceiling, doing sums.

The slip lay on the counter between them, the seal dull and patient, and the west gate waited somewhere beyond the morning traffic of the main street.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.a_banded_adder_by_the_verge","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.a_banded_adder_by_the_verge","name":"Guild contract slip: A Banded Adder by the Verge","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["ques…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.a_banded_adder_by_the_verge","s":"pc","p":"accepted_contract","o":"A Banded Adder by the Verge","since":{"turn":9,"minute":558},"until":null,"visibility":"public","importance":0.7,"hard… · knowledge.gained {"who":"npc.clerk_alderwatch","about":"f.pc.accepted.quest.a_banded_adder_by_the_verge","stance":"knows","source":"witnessed","turn":9,"minute":558} · knowledge.gained {"who":"npc.master_hobb","about":"f.pc.accepted.quest.a_banded_adder_by_the_verge","stance":"knows","source":"witnessed","turn":9,"minute":558} · scene.awareness {"id":"npc.clerk_alderwatch","level":"aware"} · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":558,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"The banded adder looks like my kind of work — I take that paper off the board and bring it to the counter to accept… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4987,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:18 → d0 09:18; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk_alderwatch home loc.alderwatch.guild_hall]","Master Hobb[npc.master_hobb]"]
**Player's next observation:** Contract confirmed ACTIVE on slip; wolf pelts still unverified as sellable — no merchant present yet.

## Turn 10 (chat 19/20, reply: narrator)
**Player:** I pocket the slip and say to Master Hobb, "Good luck with your barn notice — maybe I'll have a look at it after this snake." Then I head out toward the west gate and the roadside verge to hunt the adder.
*intent:* Leave for the adder contract via the west gate

**Plan:** [[{"seq":1,"type":"take","object":"obj.slip.a_banded_adder_by_the_verge","qty":null,"quote":"I pocket the slip"},{"seq":2,"type":"go","to":"loc.alderwatch.verge","quote":"I head out toward the west gate and the roadside verge to hunt the adder"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild contract slip: A Banded Adder by the Verge already. / 2. GOES — to public roadside verge outside Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Master Hobb gave him a short look — the kind a man gives a hand dealt a card he didn't expect — and grunted something between thanks and dismissal. "Snake first. Barn after. That's the order the world works in, apparently." The clerk was already reading the carter the upweight rules aloud, and the two of them bent over the ledger again as Alaric pushed through the draught toward the door.

Morning traffic clogged the main street — carts of early greens, a drove of geese with opinions, two temple women in grey arguing over a delivery list — and the west gate stood open under its crossing banners, a guard leaning on his spear and bored past speech. Past the gate the road ran out into open country, hedged fields giving way to rougher ground, and the verge itself was maybe twenty minutes' walk: a wide strip of long grass and drained ditch between the road's edge and the first field-wall, a place where the ground stayed damp and the frogs would keep.

Which meant the snakes would keep too.

The verge was empty of people. A millrace laughed somewhere off to the left, and cattle stood far up the near field with the patient stupidity of animals who want nothing to do with ditches. The grass grew thick and flattened in patches here and there, some old, some newer — a broad smooth run down toward the water where something heavy-shouldered had crossed recently, and flattened grass has no voice in it.

The ditch ran the length of the verge, dark water between reed clumps, and the morning was warm enough that a banded adder might lie out on the bank taking the sun — or under it, in the mud, where a boot in the wrong place is how these things go wrong.

The slip sat dry in his pocket. The grass waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.clerk_alderwatch","set":{"at":"loc.alderwatch.guild_hall"}} · entity.updated {"id":"npc.master_hobb","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.verge · time +15 (travel) · thread.set {"thread":{"id":"thread.t10.1","text":"Fresh tracks on the verge: a broad smooth run down toward the water where something heavy-shouldered crossed recently","kind":"sign","status":"open","since":{"turn":10,"minute":573}… · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":573,"text":"public roadside verge outside Alderwatch: {pc}: \"I pocket the slip and say to Master Hobb, \"Good luck with your barn notice — maybe I'll have a look at it a… · pulse.outcome {"v":2,"turn":10,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2538,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["Your last reply left open what happened to: action 2; the engine treats it as not done."]
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:18 → d0 09:33; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player:** I follow the smooth run down toward the water, keeping to firmer ground and watching the flattened grass for the adder.
*intent:* Track the banded adder toward the water

**Plan:** [[{"seq":1,"type":"go","to":null,"mark":"thread.t10.1","relation":"reach","after":null,"guide":null,"alone":null,"quote":"I follow the smooth run down toward the water"},{"seq":2,"type":"activity","kind":"search","what":"the flattened grass for the adder, keeping to firmer ground","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"watching the flattened grass for the adder"}]]
**Engine lines to narrator:** 1. MOVES — to Fresh tracks on the verge: a broad smooth run down toward the water where something heavy-shouldered crossed recently, within public roadside verge outside Alderwatch: he stays at public roadside verge outside Alderwatch; no other place is reached by this step. / 2. SEARCHES the flattened grass for the adder, keeping to firmer ground for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 91) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The run led down between two clumps of reed to where the bank shelved into dark water, mud curling at the lip where something had slithered out of it, not in. Alaric kept to the firmer spade of grass above the soft edge, boot by boot, eyes moving through the flattened stems. Whorls and pushes marked the ground here and there — old ones, weathered flat, and newer ones — but no banded pattern lay out on any of it, no dark coil in the sun, no ripple holding still in the ditch. The water sat quiet, frogless to the eye. Whatever had made the fresh run, it wasn't lying in the open along it now.

Twenty minutes of careful walking bought him nothing but wet hem and a larger acquaintance with flattened grass.

It was on the way back up, crossing a bare patch near the road edge, that he saw the small shape in the grass: a clasp-knife, handle of horn, blade folded and tarnished. Someone had dropped it here, maybe months ago — the horn had gone grey with weather and a slug had taken the sheen off the bolsters. Not his. The road ran straight behind it in both directions, clear either way.

A lark went up somewhere over the field, and the millrace kept on laughing, and the verge held its one snake somewhere out of his sight.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the flattened grass for the adder, keeping to firmer ground","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":91,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatc… · object.created {"object":{"id":"obj.t22.horn_handled_clasp_knife","name":"horn-handled clasp-knife","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","profile":null,"holder":{"loc":"loc.alderwatch.verge"},"marks":[],"for_que…
**World events:** time +20 (activity) · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":593,"text":"public roadside verge outside Alderwatch: {pc}: \"I follow the smooth run down toward the water, keeping to firmer ground and watching the flattened grass for… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejec… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7528,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:33 → d0 09:53; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I take the horn-handled clasp-knife, then search the ditch bank and reed clumps along the water for the adder's hiding spot.
*intent:* Pick up found knife and keep hunting the adder

**Plan:** [[{"seq":1,"type":"take","object":"obj.t22.horn_handled_clasp_knife","qty":1,"quote":"I take the horn-handled clasp-knife"},{"seq":2,"type":"activity","kind":"search","what":"the ditch bank and reed clumps along the water for the adder's hiding spot","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"then search the ditch bank and reed clumps along the water for the adder's hiding spot"}]]
**Engine lines to narrator:** 1. TAKES — horn-handled clasp-knife along. / 2. SEARCHES the ditch bank and reed clumps along the water for the adder's hiding spot for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 81) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The knife went into his pouch with the slip, and Alaric turned back to the water.

He worked the bank in a fisherman's patient way, boot by boot along the shelving mud, parting the reed clumps with the flat of his hand. The bottom edges of the clumps showed old sunken stalks and a hatching of midges, the water cold through the weave when his fingers went in. Twice a frog shot out ahead of him and a third clump gave up a rat's run, flattened and glossy with use — but no banded hide lay anywhere along the length he walked, no shed skin snagged in the stems, no fresh mouth-hole of a burrow in the bank. The adder had its ditch somewhere, and this stretch of it kept the secret.

By the time he straightened up, his cuffs were damp to the elbow and the morning had gone on without him. He had walked this waterline and it had shown him nothing, plainly and completely. The snake was elsewhere — the meadow side, the ditch's far reach, deeper in the grass — and the verge was long.

Out past the cattle, the flattened run he'd found earlier cut away from the water at an angle he hadn't followed, broad and fresh, heading up-slope into the longer grass of the near field. That much hadn't changed.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t22.horn_handled_clasp_knife","to":{"entity":"pc"}} · check.recorded {"what":"the ditch bank and reed clumps along the water for the adder's hiding spot","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":81,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at"…
**World events:** fact.asserted {"fact":{"id":"f.t12.m24.d2.1","s":"pc","p":"search_fail","o":"searched the ditch bank and reed clumps for the adder's hiding spot and found nothing","since":{"turn":12,"minute":593},"until":null,"visibility":"public","i… · time +35 (activity) · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":628,"text":"public roadside verge outside Alderwatch: {pc}: \"I take the horn-handled clasp-knife, then search the ditch bank and reed clumps along the water for the adde… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1276,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:53 → d0 10:28; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player:** I follow the broad fresh run up-slope into the longer grass of the near field, watching for the adder as I go.
*intent:* Track the adder via the fresh run

**Plan:** [[{"seq":1,"type":"go","to":null,"mark":"thread.t10.1","relation":null,"after":null,"guide":null,"alone":null,"quote":"I follow the broad fresh run up-slope into the longer grass of the near field"}]]
**Engine lines to narrator:** 1. MOVES — to Fresh tracks on the verge: a broad smooth run down toward the water where something heavy-shouldered crossed recently, within public roadside verge outside Alderwatch: he stays at public roadside verge outside Alderwatch; no other place is reached by this step.

**Narrator:** The run climbed away from the water through the deeper grass, and it was easy going to follow, a smooth lane worn waist-high on either side of him, bending once around a tussock and then straightening up-slope. The cattle stood off to his left with their heads down, chewing, indifferent. Grass brushed his knees. Somewhere ahead a number of small things went quiet — that particular hush a patch of meadow gets when something is lying in it.

The run ended at a bare spade of earth where the ground rose into a warm south-facing shoulder, a stony little bank with a flattened patch at its crown, packed and polished by use. A hibernation bank, or close to it. The grass all around was pushed flat in every direction.

The adder lay coiled at the top of it, taking the sun.

A hand-and-a-half of banded muscle, dark chevrons down a hide that was smooth and oiled-looking, its head resting along its own body with the stillness of a thing that has not moved in an hour. Steam of warm earth rose faintly around it. From downwind and below, at the foot of the bank, it hadn't marked him — or it gave no sign of marking him, no lift of the head, no flicker of the tongue, nothing but that absolute coiled patience.

The morning was very quiet. The millrace had fallen behind him with distance, and there was only the grass moving, the cattle, and the small inconsiderable heartbeat of the snake on its warm stone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.creadder a hand-and-a-half of banded muscle, dark cre.adder · scene.entered {"id":"mon.creadder","band":null} · entity.updated {"id":"mon.creadder","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.creadder","set":{"threat":false}} · entity.updated {"id":"mon.creadder","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,"atta… · scene.awareness {"id":"mon.creadder","level":"unaware"} · scene.position {"id":"mon.creadder","band":"SHORT","cover":"none"} · thread.set {"thread":{"id":"thread.t10.1","text":"Fresh tracks on the verge: a broad smooth run down toward the water where something heavy-shouldered crossed recently","kind":"sign","status":"resolved","since":{"turn":10,"minute":… · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":628,"text":"public roadside verge outside Alderwatch: {pc}: \"I follow the broad fresh run up-slope into the longer grass of the near field, watching for the adder as I g… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3683,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 10:28 → d0 10:28; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["a hand-and-a-half of banded muscle, dark*[mon.creadder]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** I come up the bank quietly and strike at the adder with my blade before it can mark me.
*intent:* Ambush the banded adder

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.creadder","sprint":null,"quote":"I come up the bank quietly"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.creadder","quote":"strike at the adder with my blade before it can mark me"}]]
**Engine lines to narrator:** 

**Narrator:** He came up the bank with his weight on his toes, sword already drawn, and the grass gave way to the bare stony shoulder underfoot. Two steps, three — the snake's head lifted at the last instant, tongue flicking once, tasting him too late.

The blade came down through the middle of the coil.

Steel parted hide and muscle both, pinning the adder to the packed earth of its own warm bed, and the whole length of it went tight, then loose, the tail lashing once against the stones and falling still. The chevrons darkened where the blood pooled under it. A smell rose off the bank, musky and warm, like a barn in summer.

Alaric stood a moment with the sword still set, watching, until there was nothing left to watch. The cattle had not lifted their heads. The lark was going again somewhere behind him.

He worked the blade free and wiped it clean in the long grass.

Nothing else moved on the slope but wind. The meadow opened back toward the road, the millrace chattered faintly in the distance, and somewhere up the road past the cattle the city wall of Alderwatch showed grey over the hedge line. The morning's work was one snake, done.

TheGuild slip rode in his pouch with the knife, the fang, the skin and the venom sac — the whole of the adder but its length of meat, going where he went.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t14","phase":"ACTIVE","round":1,"order":["mon.creadder","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"rank":… · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.creadder","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Banded Adder A 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t14","key":"fight:enc.t14:warrior.basic_attack"} · encounter.ended {"id":"enc.t14","summary":{"defeated":["mon.creadder"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"n… · object.created {"object":{"id":"obj.loot.banded_adder.skin.f","name":"F-Rank Banded Adder Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":14,"how":"loot","en… · object.created {"object":{"id":"obj.loot.banded_adder.fang.f","name":"F-Rank Banded Adder Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":14,"how":"loot","en… · object.created {"object":{"id":"obj.loot.banded_adder.venom.f","name":"F-Rank Banded Adder Venom Sac","kind…
**World events:** scene.awareness {"id":"mon.creadder","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.creadder.status.t14","s":"mon.creadder","p":"status","o":"dead","since":{"turn":14,"minute":628},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":… · knowledge.gained {"who":"pc","about":"f.mon.creadder.status.t14","stance":"knows","source":"witnessed","turn":14,"minute":628} · memory.recorded {"memory":{"id":"m.enc.t14","turn":14,"minute":628,"text":"Fight at public roadside verge outside Alderwatch: {pc} (Basic Attack) vs the a hand-and-a-half of banded muscle, dark — killed.","who":["pc","mon.creadder"],"wi… · entity.updated {"id":"mon.creadder","set":{"looted":"enc.t14"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2058,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 10:28 → d0 10:28; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 60 lvl 1; present ["a hand-and-a-half of banded muscle, dark*[mon.creadder dead]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I return to the Adventurers' Guild hall in Alderwatch and turn in 'A Banded Adder by the Verge' at the counter, presenting the slip and the adder's proof.
*intent:* Turn in the completed adder contract at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I return to the Adventurers' Guild hall in Alderwatch"},{"seq":2,"type":"quest.turn_in","quest":"quest.a_banded_adder_by_the_verge","partial":null,"quote":"turn in 'A Banded Adder by the Verge' at the counter, presenting the slip and the adder's proof"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. TURNS IN — "A Banded Adder by the Verge": the world has established the contract outcome; the Guild accepts the turn-in and pays 35 gold. Wallet 65 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The road back took less time than the road out. Through the west gate, down the main street past cloth-shop row, and the crossed spears over the Guild door threw their shadow on him as he came in — that same smell of wax, paper and old boots.

The hall was busier at mid-morning than it had been: a pair of Provincial Department scouts bent over a wall map, a woman in leathers arguing quietly with a broker's window, two carpenters carrying a new board across the floor with apology in every step. The same older clerk stood behind the counter, and when Alaric set the slip on the wood the man looked at it, then at him, with the faint recognition of a name he'd written once already.

"Back again. The adder?"

The slip went flat under his hand. The clerk's thumb found the READY seal, he read the lines, and something in his shoulders settled into routine.

"That's closed, then." A stamp came down with a thump. He counted out coins from the drawer, pushing them across in a neat stack — thirty-five gold, the metal loud on the wood. "There. Contract's paid, nothing owing either way."

He glanced at the board against the far wall, then back. "For what it's worth, adder work's usually a boy with a spade, not a sword. Guess you found a big one."

The stack of coin sat on the counter between them, and the hall went on about its morning — the scouts muttering over the map, the broker's window opening, the carpenters easing their board down somewhere out of sight.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 35 · transaction.completed {"to":"pc","from":"guild","gold":35,"for":"A Banded Adder by the Verge","quest":"quest.a_banded_adder_by_the_verge","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: A Banded Adder by the Verge","quest":"quest.a_banded_adder_by_the_verge"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.a_banded_adder_by_the_verge","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":2}
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.a_banded_adder_by_the_verge","s":"pc","p":"completed_contract","o":"A Banded Adder by the Verge","since":{"turn":15,"minute":643},"until":null,"visibility":"public","importance":0.7,"h… · scene.entered {"id":"npc.clerk_alderwatch","band":null} · scene.awareness {"id":"npc.clerk_alderwatch","level":"aware"} · knowledge.gained {"who":"npc.clerk_alderwatch","about":"f.pc.completed.quest.a_banded_adder_by_the_verge","stance":"knows","source":"witnessed","turn":15,"minute":643} · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":643,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I return to the Adventurers' Guild hall in Alderwatch and turn in 'A Banded Adder by the Verge' at the counter, p… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8328,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:28 → d0 10:43; gold 30 hp 85 xp 60 lvl 1 → gold 65 hp 85 xp 75 lvl 2; present ["clerk[npc.clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** Payout confirmed: 35g for the adder, now 65 gold total.

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I pocket the coins and ask the clerk, "What's on the board that suits a new F-rank? Anything with decent pay?"
*intent:* Look for the next contract at the Guild board

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the stack of coins"},"qty":null,"quote":"I pocket the coins"}]]
**Engine lines to narrator:** 1. TAKES — the stack of coins, if it is there; coin counts in his purse (coin the engine already paid him is not counted again).

**Narrator:** The coins went into his pouch with a clink, and the clerk pushed his spectacles up and turned toward the board against the far wall, reading it out of long habit rather than necessity.

"For a fresh F-rank with a sword and the sense to come back alive — hm." He tapped the counter once. "Three things up there worth your time."

**Clear the Snag Warrens of Goblins** — client, the Verge-farmers' commons; reward 120 gold. A goblin warren in the snag thickets east of the mill, dug into an old badger set and getting bolder; the commons wants it cleared out whole, which means down the burrows, in the dark.

**Secure the Old Crown Catacombs, Level 1** — client, the temple wardens of Alderwatch; reward 90 gold. The upper burial galleries under the ruined chapel an hour's ride west, restless skeletons and worse if you go deep; the wardens ask the Guild to keep the top level culled. Rank F work, the wardens' own standard.

**A Reliquary Medal at the Leper's Shrine** — client, anonymous through the broker's window; reward 40 gold. A delivery-and-recovery errand out at the shrine road, more walking than fighting by the look of it.

"That last one's pocket money with a walk attached," the clerk said. "The catacombs are the honest work — steady, the wardens pay on the nail, and every temple-watcher in the city knows it's coming. The warrens pay best, and there's a reason for that too. Goblins in a hole, cornered, with young in it." He shrugged. "Men have come back from that one thinner than they went."

Behind him the scouts folded their map, and the woman at the broker's window stopped arguing and left.

"Anything there take your fancy, or just wanted to hear it read?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":643,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I pocket the coins and ask the clerk, \"What's on the board that suits a new F-rank? Anything with decent pay?\"\… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4605,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:43 → d0 10:43; gold 65 hp 85 xp 75 lvl 2 → gold 65 hp 85 xp 75 lvl 2; present ["clerk[npc.clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player:** "The catacombs sound like my kind of work. Put me down for 'Secure the Old Crown Catacombs, Level 1', please."
*intent:* Accept the catacombs contract at the Guild

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.secure_the_old_crown_catacombs_level_1","quote":"Put me down for 'Secure the Old Crown Catacombs, Level 1', please."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Secure the Old Crown Catacombs, Level 1" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: Level 1 of Old Crown Catacombs is clear.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (140 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** "Catacombs, then." The clerk pulled a ledger toward him, wet his thumb, and turned to the day's page. "Old Crown Catacombs, Level One. For the wardens' account."

A stamp, a scratch of the pen, and he reached under the counter for a fresh slip. The seal went on still warm from the die, and he slid the contract across the wood.

"There's yours. The pay's a hundred and forty when you turn it in — you close it at any front desk, same as the adder." He straightened the ledger. "The wardens keep a burial roll up top, so if their grey-coats are about when you go, give 'em your name and let 'em know what you're down there for. They don't stop Guild work, but they don't like surprises in their crypts either."

He took off his spectacles and wiped them on his cuff, an old habit worn into a shine.

"Hour west of the west gate, under the ruined chapel. Can't miss the road — carters know it, temple folk know it. Galleries are laid out regular: stair down, then long aisles of shelves and slabs. Level One's the top of it. Skeletons that walk, mostly, and they're the slow kind — mind the corners and you'll do fine." He put the spectacles back on and looked at Alaric over them. "Anything deeper than the top stair, that's Level Two and above your paper. The seal pays for the first floor, and the wardens will thank you to stop there."

Behind him a bell rang the half-hour from some temple across the city, muffled through the Guild's stone.

"Anything else, or are you off to be about it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.secure_the_old_crown_catacombs_level_1","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.secure_the_old_crown_catacombs_level_1","name":"Guild contract slip: Secure the Old Crown Catacombs, Level 1","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks"…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.secure_the_old_crown_catacombs_level_1","s":"pc","p":"accepted_contract","o":"Secure the Old Crown Catacombs, Level 1","since":{"turn":17,"minute":643},"until":null,"visibility":"public… · knowledge.gained {"who":"npc.clerk_alderwatch","about":"f.pc.accepted.quest.secure_the_old_crown_catacombs_level_1","stance":"knows","source":"witnessed","turn":17,"minute":643} · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":643,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"The catacombs sound like my kind of work. Put me down for 'Secure the Old Crown Catacombs, Level 1', please.\"\… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3156,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:43 → d0 10:43; gold 65 hp 85 xp 75 lvl 2 → gold 65 hp 85 xp 75 lvl 2; present ["clerk[npc.clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** Contract board listed the catacombs at 90 gold but the clerk's slip says 140 on turn-in; noted.

## Turn 18 (chat 35/36, reply: narrator)
**Player:** I head out the west gate and follow the carters' road an hour west to the ruined chapel, keeping an eye out for the wardens' grey-coats on the way.
*intent:* Travel to the Old Crown Catacombs

**Plan:** [[{"seq":1,"type":"go","to":"loc.old_crown_catacombs","alone":true,"quote":"I head out the west gate and follow the carters' road an hour west to the ruined chapel, keeping an eye out for the wardens' grey-coats on the way"}]]
**Engine lines to narrator:** 1. GOES — to Old Crown Catacombs: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The west gate let him out onto the carters' road, a broad stretch of packed earth worn pale in the two wheel-lines. Traffic ran light at this hour — a hay cart heading in, a drover with three geese that complained the whole length of a field — and none of it wore grey.

The morning warmed as the city fell behind. Hedgerows, then pasture, then a long curve of the road through young oak where a woodpecker hammered somewhere out of sight. Past the halfway mark a grey-coated figure came toward him on foot, a woman with a staff slung across her back and the hooded look of someone who walked this road often. She passed him without slowing, but her eyes read the sword at his hip and the Guild plate at his belt, and she gave the short nod one Guild-watcher gives another — or gives anyone whose papers are where they should be. Then she was gone down the road behind him.

The chapel showed first as a tooth against the sky: a gable wall with the roof long gone, ivy down one side, the rest of the building a low scatter of tumbled stone. The road bent toward it past a small warden's hut set back among yews, smoke from its chimney, a hand-bell hanging by its door. Two grey-coats sat outside on a bench, an older man and a young one, mending a hinge between them.

The older one looked up at the creak of Alaric's boots on the gravel.

"Guild, is it?" He set down the hinge and the mallet. "Which paper?"

From the hut's door, the ground fell away beyond the chapel's rear corner — a stair, stone-lined, going down into cool dark, the kind of air that never quite loses winter. It stood maybe forty paces off, past the ruined nave.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.old_crown_catacombs","to":703}
**World events:** dungeon.established {"dungeon":{"id":"loc.old_crown_catacombs","name":"Old Crown Catacombs","since":{"turn":18,"minute":643},"seed":"24041|loc.old_crown_catacombs","gate":{"names":["ruined chapel","chapel stair","chapel yard","chapel lodge"… · moved → loc.old_crown_catacombs · place.updated {"id":"loc.old_crown_catacombs","set":{"visited":{"turn":18,"minute":643}}} · place.updated {"id":"loc.old_crown_catacombs","set":{"known":"visited","visited":{"turn":18,"minute":643}}} · time +60 (travel) · REJECTED place:schema  · entity+ npc.warden_older_chapel temple warden older grey-coat warden, mending a hi… · scene.entered {"id":"npc.warden_older_chapel","band":null} · fact.asserted {"fact":{"id":"f.npc_warden_older_chapel.occupation.ca266d8b.t18","s":"npc.warden_older_chapel","p":"occupation","o":"temple warden","since":{"turn":18,"minute":703},"until":null,"visibility":"public","importance":0.5,"h… · REJECTED person.new:ambient  · REJECTED person.new:ambient  · REJECTED passage:dungeon_way  · fact.asserted {"fact":{"id":"f.t18.m36.d7_2.1","s":"npc.warden_older_chapel","p":"asks","o":"Guild, is it? Which paper?","since":{"turn":18,"minute":703},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · knowledge.gained {"who":"npc.warden_older_chapel","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":18,"minute":703} · memory.recorded {"memory":{"id":"m.t18.seen.npc.warden_older_chapel","turn":18,"minute":703,"text":"first saw {pc} at …
**Turn end:** {"at":"loc.old_crown_catacombs","atName":"Old Crown Catacombs","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.old_crown_catacombs (Old Crown Catacombs < Valedorn Crown); d0 10:43 → d0 11:43; gold 65 hp 85 xp 75 lvl 2 → gold 65 hp 85 xp 75 lvl 2; present ["temple warden[npc.warden_older_chapel]"]
**Player's next observation:** A grey-coated woman passed me on the road reading my Guild plate — wardens watch this route. Takeover warning last turn: engine result may have missed a line, but the dungeon gate panel looks intact.

## Turn 19 (chat 37/38, reply: narrator)
**Player:** "Guild paper, 'Secure the Old Crown Catacombs, Level 1' for the wardens' account — here's the slip. I'm the one the Guild sent to cull the top floor."
*intent:* Show the warden the contract slip and announce my business

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The older warden took the slip and held it to the light, thumb finding the seal, turning it over once to check the back the way a man checks a coin.

"Catacombs, Level One, solo." He said it flat, not doubtful — counting. "Well. You've got the paper for it, that's more than some." He handed the slip back and wiped his palm on his coat before shaking the mending-hinge grit from his sleeve. "Name's not in it. You'll want to see the stair first."

He led off across the gravel, unhurried, the younger one staying on the bench to hold the hinge. Past the ruined nave's corner the ground opened into a sunken yard, yew-shadowed and cold even in the morning sun, and there the stair went down — broad worn steps, stone-lined, disappearing into air that breathed up from below with the smell of wet lime and old dust.

"Three things, and then I'll leave you to it." The warden stood back from the top step with his hands folded. "First — the roll. Every man who goes down signs the book at the hut. Not for the Guild, for us. If you don't come up by tomorrow morning, we ring the bell and send someone looking. Bell rings different than any other bell, so mind you note the sound before you go, and if you ever hear it while you're down there, come up."

He lifted a finger. "Second — Level One's the top floor and no further. Stair lands you in the gallery proper, long aisles, shelves in the walls, slabs on the floor. Bones that walk, as you'll have heard, and they're the slow sort but there are corners, and corners are where the slow sort do their best work. Anything you meet, that's your work. Anything that looks like a door, a second stair, or a passage going down deeper than the first floor — turn your back on it. That's above your paper and below our patience."

The third finger came up slower. "Third. The Gallery Warden. Statue-like, tall thing, stands at the far end of the main aisle. Old sculpture the crypt-keepers set there long before the wardens, and it moves when it wants to. If it lets you pass, pass. Don't poke it, don't go round it quick, don't take its silence for a door that's open. It's been there longer than the chapel roof stood and it'll be there when you're gone."…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.old_crown_catacombs","to":713}
**World events:** time +10 (narration) · memory.recorded {"memory":{"id":"m.t19.m38.ep","turn":19,"minute":713,"text":"Old Crown Catacombs: {pc}: \"\"Guild paper, 'Secure the Old Crown Catacombs, Level 1' for the wardens' account — here's the slip. I'm the one the Guild sent t… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4574,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.old_crown_catacombs","atName":"Old Crown Catacombs","focus":null,"missed":[]}
**State:** loc.old_crown_catacombs (Old Crown Catacombs < Valedorn Crown) → loc.old_crown_catacombs (Old Crown Catacombs < Valedorn Crown); d0 11:43 → d0 11:53; gold 65 hp 85 xp 75 lvl 2 → gold 65 hp 85 xp 75 lvl 2; present ["temple warden[npc.warden_older_chapel]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player:** I follow the warden into the hut and sign the burial roll, noting the sound of the bell as instructed.
*intent:* Sign the warden's burial roll before entering

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"into the warden's hut"},"guide":"npc.warden_older_chapel","alone":false,"quote":"I follow the warden into the hut and sign the burial roll"}]]
**Engine lines to narrator:** 1. MOVES — to into the warden's hut, within Old Crown Catacombs: he stays at Old Crown Catacombs; no other place is reached by this step.

**Narrator:** Inside, the hut was one room put to two uses: a cot against the wall, a stove, and a wide shelf by the window where a leather-bound roll lay open beside an inkstand and a goose-quill worn flat along one side. The warden nodded him to it.

"Name as you'll answer to it. Day. Guild paper's enough, I don't need the rank."

The roll ran back pages of entries — names, dates, some with a second date in a different hand beside them, and a few with the second space left empty. Alaric signed beneath the last line. The ink was slow to dry in the hut's cold; the warden blotted it with a fold of paper without ceremony.

"You'll be the sixth this month," he said, not as warning, just as counting.

The bell hung by the door, and the warden gave it a hand and let it sound once — a round, struck note that carried further than its size, with a cold overtone under the first ring, a second lower voice beneath it that faded a heartbeat after the rest. It did not repeat any bell in the city; the sound seemed to lean downhill.

"That's it. You hear that under the ground, it's us calling you up." He rubbed his hands together, done with the business. "Stair's forty paces past the chapel corner. Good light travels about thirty steps down before the dark wins. After that you're on your own lamp or your own eyes."

Outside, the younger warden had given up on the hinge and sat watching the yew-shaded yard where the stair went down, the cold air breathing up past its worn steps.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t20.m40.d1.1","s":"npc.warden_older_chapel","p":"agenda","o":"keeps a burial roll; rings bell to call delvers up from below","since":{"turn":20,"minute":713},"until":null,"visibility":"public","importanc… · fact.asserted {"fact":{"id":"f.t20.m40.d3_2.1","s":"npc.warden_older_chapel","p":"delvers_sent","o":"Alaric is the sixth this month to sign the burial roll and go down","since":{"turn":20,"minute":713},"until":null,"visibility":"publi… · memory.recorded {"memory":{"id":"m.t20.m40.ep","turn":20,"minute":713,"text":"Old Crown Catacombs: {pc}: \"I follow the warden into the hut and sign the burial roll, noting the sound of the bell as instructed.\"","who":["pc"],"about":["… · pulse.outcome {"v":2,"turn":20,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3049,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.old_crown_catacombs","atName":"Old Crown Catacombs","focus":null,"missed":[]}
**State:** loc.old_crown_catacombs (Old Crown Catacombs < Valedorn Crown) → loc.old_crown_catacombs (Old Crown Catacombs < Valedorn Crown); d0 11:53 → d0 11:53; gold 65 hp 85 xp 75 lvl 2 → gold 65 hp 85 xp 75 lvl 2; present ["temple warden[npc.warden_older_chapel]"]
**Player's next observation:** Warden listed three rules; Gallery Warden at far end of main aisle — pass if it allows.

## Turn 21 (chat 41/42, reply: narrator)
**Player:** I thank the warden, draw my sword, and descend the stair into the gallery, checking the corners as I go.
*intent:* Enter the catacombs and clear level 1

**Plan:** [[{"seq":1,"type":"go","to":{"new":"on"},"quote":"descend the stair into the gallery, checking the corners as I go"}]]
**Engine lines to narrator:** 1. GOES — on into part 1 of level 1 of Old Crown Catacombs (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). Respect a stated stop outside. If he crosses, end the walk in this section. Leave the next movement and any answer to Alaric.

**Narrator:** The warden took the thanks with the same economy as everything else — a short dip of the chin — and the bell's cold undertone followed Alaric across the gravel, still hanging in his ear.

He drew the sword at the top of the stair. Steel scraped faintly against the scabbard mouth, and the sound dropped straight down into the dark ahead of him.

Then the steps took him. Worn stone, each tread slightly hollowed at the centre by older feet, and the cold climbing to meet him before he'd gone a dozen. The daylight held as long as promised: thirty or so steps of grey pallor growing narrower behind him, the yew roots threading down the stair's outer wall like the fingers of something buried. At the last of the light he paused — habit, and sense — to let his eyes settle. Then it was lampland, if he had one, or whatever his own eyes could do, and his own eyes did enough: the stair ended at a landing where a doorway opened into the gallery.

The aisles ran long and low, stone shelves lining the walls to both sides, bones laid in them in ordered stacks gone to dust and disorder at the edges. Slabs paved the floor, some up-ended. Cold air sat still; the only sounds were the tick of his own boots and, somewhere ahead and below hearing, water finding a crack.

He checked the corners as he went — first one, a niche with a collapsed shelf and nothing moving in it; second, an alcove where a slab had been dragged crooked across the aisle, its edge scored with long parallel scratches, old ones, nothing he could put a year to. A corridor opened off to the left, deeper than the level wanted, and he left it his back as instructed.

The main aisle ran straight toward the far end, and the Gallery Warden stood there as the warden above had said — a tall pale shape, too regular to be shadow, holding its place among the dust.

And between him and it, four bodies rose off the shelves as he passed them — no: the light made it look like four. Two skeletons, dismounting their own resting-places in slow, grinding instalments, joint by joint, javelins of dark bone standing where ribs had stopped being ribs. They had not turned toward him yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** dungeon.booked {"id":"loc.old_crown_catacombs","to":728}
**World events:** place+ loc.old_crown_catacombs.l1_s1 (interior, parent loc.old_crown_catacombs) · entity.updated {"id":"npc.warden_older_chapel","set":{"at":"loc.old_crown_catacombs"}} · moved → loc.old_crown_catacombs.l1_s1 · place.updated {"id":"loc.old_crown_catacombs.l1_s1","set":{"visited":{"turn":21,"minute":713}}} · time +15 (travel) · REJECTED passage:schema  · REJECTED place.reported:dungeon_way  · entity+ mon.old_crown_catacombs_c1_l1_e1_1 rising off the stone shelves joint by jo old_crown… · scene.entered {"id":"mon.old_crown_catacombs_c1_l1_e1_1","band":null} · entity+ mon.old_crown_catacombs_c1_l1_e1_2 rising off the stone shelves joint by jo old_crown… · scene.entered {"id":"mon.old_crown_catacombs_c1_l1_e1_2","band":null} · entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"habitat":"loc.old_crown_catacombs","life_stage":"adult"}} · entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"habitat":"loc.old_crown_catacombs","life_stage":"adult"}} · entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"group":"old_crown_catacombs_c1_l1_e1"}} · entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"group":"old_crown_catacombs_c1_l1_e1"}} · entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_1","set":{"level":4,"type":"normal","slot":{"dungeon":"loc.old_crown_catacombs","cycle":1,"floor":1,"id":"bones","role":"minion","instance":"l1c1"}}} · entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"level":5,"type":"normal","…
**Turn end:** {"at":"loc.old_crown_catacombs.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.old_crown_catacombs (Old Crown Catacombs < Valedorn Crown) → loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs); d0 11:53 → d0 12:08; gold 65 hp 85 xp 75 lvl 2 → gold 65 hp 85 xp 75 lvl 2; present ["rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_1]","rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: system)
**Player:** I charge the nearer skeleton and cut it down before it can turn.
*intent:* Attack the unaware skeleton first for an opening strike

**System panels:** [SYSTEM // CLARIFY]
Which skill does Alaric use for "I charge the nearer skeleton and cut it down before it can turn."? (names charge)
Options: Basic Attack · Heavy Slash
Nothing was spent or rolled; answer and send your message again.
**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.old_crown_catacombs_c1_l1_e1_1","quote":"I charge the nearer skeleton and cut it down before it can turn."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Which skill does Alaric use for "I charge the nearer skeleton and cut it down before it can turn."? (names charge)
Options: Basic Attack · Heavy Slash
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs) → loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs); d0 12:08 → d0 12:08; gold 65 hp 85 xp 75 lvl 2 → gold 65 hp 85 xp 75 lvl 2; present ["rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_1]","rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player:** I use Heavy Slash on the nearer skeleton before it can turn.
*intent:* Attack the unaware skeleton with Heavy Slash

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.old_crown_catacombs_c1_l1_e1_1","quote":"I use Heavy Slash on the nearer skeleton before it can turn."}]]
**Engine lines to narrator:** 

**Narrator:** The blade came up, and the aisles answered with silence — the distance betrayed him. The skeletons were further off than the lamplight suggested, half the gallery away among the shelves, and his cut would have bitten cold air. He held where he stood, sword ready.

Between the long stone shelves the two figures were still assembling themselves, and slowly — the nearer one had got an arm and a shoulder loose of its shelf, the dark javelins of its ribs scraping the slab edge as it levered itself upright, joint by grinding joint, unhurried as men are not when they get up off the floor. The second was little behind it, head still tilted back, skull halfway to turning on its own neck.

The sound of them was the worst of it: dry weight shifting on dry weight, a slow click and creak running down the aisles, louder than his boots had been. Neither had turned toward him yet. The water still found its crack somewhere below, indifferent.

The Gallery Warden's pale shape stood at the far end beyond them, still as it had been.

The aisle ran long and straight between him and the nearer skeleton — open ground, no cover on either side where the shelves weren't.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.old_crown_catacombs_c1_l1_e1_1","band":"LONG","cover":"none"} · scene.position {"id":"mon.old_crown_catacombs_c1_l1_e1_2","band":"LONG","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2961,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.old_crown_catacombs.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs) → loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs); d0 12:08 → d0 12:08; gold 65 hp 85 xp 75 lvl 2 → gold 65 hp 85 xp 75 lvl 2; present ["rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_1]","rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player:** I charge down the aisle toward the nearer skeleton, and if I reach it before it turns, I cut it down.
*intent:* Close distance and strike the unaware skeleton

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.old_crown_catacombs_c1_l1_e1_1","sprint":null,"quote":"I charge down the aisle toward the nearer skeleton"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.old_crown_catacombs_c1_l1_e1_1","quote":"if I reach it before it turns, I cut it down"}]]
**Engine lines to narrator:** 

**Narrator:** The aisle gave him a straight run, and he took it — boots loud now on the slabs, sword up, the dark coming at him from between the shelves.

The gallery was longer than it looked. The lamplight from the stairhead had cheated; what he'd taken for half the hall was most of it, and the skeleton's shelf was well down the aisle when his charge ate the distance — closer, a great deal closer than when he'd started, but the swing he'd meant to end the run with was still out of reach. The thing stood in the middle ground ahead, not yet at his blade.

It had heard him coming. The skull came round on its neck with a dry grating turn, jaw hanging, and the whole frame came the rest of the way off the shelf in one ugly motion — dark bone javelins where ribs had been, a long arm ending in fingers gone to needle points. It shifted its weight onto the slab floor with a sound like a dropped cartload of kindling, and took one step toward him. Its eye sockets held nothing but the dark, and the dark was pointed his way.

Behind it, the second one had found its feet as well — further off, up the aisle, half-turned, one hand still on the shelf edge. Three or four strides of open stone lay between Alaric and the nearer one now, no more, and it was coming to meet him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.old_crown_catacombs_c1_l1_e1_1","band":"SHORT","cover":"none"} · scene.position {"id":"mon.old_crown_catacombs_c1_l1_e1_2","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_1","level":"aware"} · scene.awareness {"id":"mon.old_crown_catacombs_c1_l1_e1_2","level":"aware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2005,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.old_crown_catacombs.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs) → loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs); d0 12:08 → d0 12:08; gold 65 hp 85 xp 75 lvl 2 → gold 65 hp 85 xp 75 lvl 2; present ["rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_1]","rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player:** I close the last few strides and use Basic Attack on Risen Bones A as it steps toward me.
*intent:* Engage the nearer skeleton now that it is in range

**Plan (repaired):** [[{"seq":1,"type":"move","dir":"closer","target":"mon.old_crown_catacombs_c1_l1_e1_1","sprint":false,"quote":"I close the last few strides"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.old_crown_catacombs_c1_l1_e1_1","quote":"use Basic Attack on Risen Bones A as it steps toward me"}],[{"seq":1,"type":"move","dir":"closer","target":"mon.old_crown_catacombs_c1_l1_e1_1","sprint":null,"quote":"I close the last few strides"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.old_crown_catacombs_c1_l1_e1_1","quote":"use Basic Attack on Risen Bones A as it steps toward me"}]]
**Engine lines to narrator:** 

**Narrator:** Three strides and the skeleton was in reach — but it struck first. The needle-fingered hand came out of the dark ahead of his swing and raked across his forearm, a cold line through leather and skin both, and the sting of it hit before the sound of his own boots stopped.

His cut answered it. Steel took the thing across the shoulder and collarbone, biting through the dark bone with a crack like green wood snapping, and the javelins of its ribcage shuddered — the frame rocked on its feet but held, one arm hanging wrong now, hollow sockets still fixed on him.

Before he could pull the blade back the second one arrived. It had crossed the open stone faster than anything that dry and lanky had a right to move, and its fingers hooked into his side, punching through the armor seam below his ribs — a dull, deep shock, his breath going out of him in a grunt. Then the wounded one came in too, its good hand raking him a second time, lower, across the hip.

He staggered back a half-step and held. Both of them stood in front of him now, close enough to smell — dust and old stone and something like dry rot — the wounded one listing on its damaged side, the unhurt one square and unhurried, jaw hanging, fingers flexing to their needle points. His forearm stung and his ribs burned with every breath.

The aisle stretched behind them toward the stairhead light. The pale shape of the Gallery Warden stood at the far end, watching, or something like watching, unmoved.

The sword was still in his hand, and both dead things were within reach of it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t24","phase":"ACTIVE","round":2,"order":["mon.old_crown_catacombs_c1_l1_e1_2","mon.old_crown_catacombs_c1_l1_e1_1","pc"],"turn_index":2,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric"… · resource.changed {"id":"pc","resource":"hp","value":51} · resource.changed {"id":"pc","resource":"sta","value":90}
**World events:** REJECTED position:world_rule  · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2248,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"loc.old_crown_catacombs.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs) → loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs); d0 12:08 → d0 12:08; gold 65 hp 85 xp 75 lvl 2 → gold 65 hp 51 xp 75 lvl 2; present ["rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_1]","rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player:** I use Heavy Slash on Risen Bones A to finish the wounded one before it strikes again.
*intent:* Kill the damaged skeleton first

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.old_crown_catacombs_c1_l1_e1_1","quote":"I use Heavy Slash on Risen Bones A to finish the wounded one before it strikes again."}]]
**Engine lines to narrator:** 

**Narrator:** The Heavy Slash went through the wounded thing's shoulder and down across its breastbone with a sound like a pick breaking slate. Bone javelins scattered off the blade; the skeleton rocked, dropped to one knee on the slab with a crunch, its ruined arm swinging dead at its side — and still it rose again, jaw working, sockets fixed on him. Not finished. Close to it, hanging together by nothing he could name, but not finished.

Then the other one hit him. Its needle hand drove into his side below the armor seam, a blunt hammer of a blow that cracked through his ribs and folded him half over — his vision went white at the edges, breath gone, the gallery tilting. Before he could straighten, the near-slain one lashed up from its knee with its good hand and raked him across the hip, cold points digging through leather, and the two hurts landed together into one deep, grinding pain.

He tore loose and gave ground — one stride, two — sword still up, blade wet with dark dust where it had bitten bone.

Both skeletons came on. The wounded one limped, dragging its dead arm, closing the gap with slow, certain steps; the unhurt one strode ahead of it, unhurried as ever, fingers flexing. They flanked him in the aisle's width now, one to either side of his blade, near enough that their dry creaking filled his ears.

His forearm bled freely. Every breath pulled hot through his ribs. The stairhead light was a pale coin far up the aisle behind them, and the Gallery Warden stood at the gallery's other end, unmoving, its stillness somehow worse than the skeletons' patience.

The sword hung in his hand, and the two of them were still within reach of it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":30} · resource.changed {"id":"pc","resource":"sta","value":83}
**World events:** REJECTED creature.new:world_rule  · REJECTED position:world_rule  · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4671,"repaired":false,"deltas":3,"rejected":3}
**Turn end:** {"at":"loc.old_crown_catacombs.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs) → loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs); d0 12:08 → d0 12:08; gold 65 hp 51 xp 75 lvl 2 → gold 65 hp 30 xp 75 lvl 2; present ["rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_1]","rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player:** I use Heavy Slash on Risen Bones A again to finish it before it can strike.
*intent:* Kill the nearly destroyed skeleton

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.old_crown_catacombs_c1_l1_e1_1","quote":"I use Heavy Slash on Risen Bones A again to finish it before it can strike."}]]
**Engine lines to narrator:** 

**Narrator:** He went for the wounded one first — a half-step in, blade coming around low to high, and the Heavy Slash took Risen Bones A across the neck and breastbone with a force that rang up his arm to the shoulder. This time the frame came apart. The skull spun off into the dark between the shelves and bounced on stone; the javelin ribs burst from one another like a dropped bundle of spears; the rest of it crumbled where it stood, a collapsing clatter that went on and on in the quiet gallery, and then stopped. Bones lay heaped on the slabs. Nothing rose from them.

Risen Bones B made him pay for the opening it gave. It came through the settling dust before his blade was back up and its needle hand hammered into his ribs — the same cracked side, a white flash and a grunt, his knees dipping before he caught himself on one heel. The blow knocked the air half out of him and cost him a whole stride of ground, but it did not put him down.

He straightened. The skeleton came on after him at the same unhurried walk, passing the heap of its fellow without a glance, jaw hanging, fingers flexing, dust sifting off its shoulder bones with every step. One foe left, and it was not bleeding, not limping, not missing anything.

The gallery held its stillness around them. His own breath rasped loud in his ears, hot and shallow, the pull in his cracked ribs a bad, steady thing. Blood tapped off the ends of his fingers and ran the flat of his blade in a thin line. The stairhead light was far up the aisle, and the Gallery Warden still stood at the far end of the hall — a tall pale shape in the gloom, watching him fight and doing nothing about it.

Risen Bones B closed to striking distance and stopped, measuring him.

The sword was in his hand, and the thing was in reach of it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":19} · resource.changed {"id":"pc","resource":"sta","value":76} · entity.status {"id":"mon.old_crown_catacombs_c1_l1_e1_1","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.old_crown_catacombs_c1_l1_e1_1.status.t26","s":"mon.old_crown_catacombs_c1_l1_e1_1","p":"status","o":"dead","since":{"turn":26,"minute":728},"until":null,"visibility":"public","importance":0.9,"hard"… · knowledge.gained {"who":"pc","about":"f.mon.old_crown_catacombs_c1_l1_e1_1.status.t26","stance":"knows","source":"witnessed","turn":26,"minute":728} · knowledge.gained {"who":"mon.old_crown_catacombs_c1_l1_e1_2","about":"f.mon.old_crown_catacombs_c1_l1_e1_1.status.t26","stance":"knows","source":"witnessed","turn":26,"minute":728} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1299,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.old_crown_catacombs.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs) → loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs); d0 12:08 → d0 12:08; gold 65 hp 30 xp 75 lvl 2 → gold 65 hp 19 xp 75 lvl 2; present ["rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_1 dead]","rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player:** I use Heavy Slash on Risen Bones B, staying on the attack.
*intent:* Finish the last skeleton before it kills me at 19 HP

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.old_crown_catacombs_c1_l1_e1_2","quote":"I use Heavy Slash on Risen Bones B, staying on the attack."}]]
**Engine lines to narrator:** 

**Narrator:** The Heavy Slash caught Risen Bones B across the collarbone and drove through it, the blade biting deep into the dark bone with a crack that ran the length of the aisle. Javelin-ribs splintered on the strike; the thing's frame lurched sideways, one shoulder now hanging in pieces, and dust sheeted off it in a gray cloud. It stayed on its feet. Badly broken, listing, but on its feet.

It gave back the blow almost at once. Its needle hand swung up through the dust and hammered into him below the armor seam — not a rake this time but a driving punch of dead bone, and the pain that went through him was no sting but a deep, slow crush, hot from his side up into his chest, his legs going soft under him. He caught himself on the edge of a stone shelf, breath sawing, and the world came back piece by piece: the shelf grit under his palm, the taste of blood at the back of his throat, his own heart hammering.

The skeleton stood over him in the settling dust, ruined and patient, skull tilted, needle fingers opening and closing. It had taken his best cuts twice over and was still standing in reach of him.

The gallery had gone very quiet around the two of them. His blood tapped on the stone. The stairhead light burned far up the aisle, and at the hall's far end the Gallery Warden had not moved at all.

His sword was still in his hand, and the thing was within reach of it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":7} · resource.changed {"id":"pc","resource":"sta","value":69}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1532,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.old_crown_catacombs.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs) → loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs); d0 12:08 → d0 12:08; gold 65 hp 19 xp 75 lvl 2 → gold 65 hp 7 xp 75 lvl 2; present ["rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_1 dead]","rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_2]"]
**Player's next observation:** Alaric is at 7/90 HP — lethal range; if this fails he may need to flee.

## Turn 29 (chat 57/58, reply: narrator)
**Player:** I Heavy Slash Risen Bones B again — it's within reach and one clean hit will end this.
*intent:* Finish the last skeleton with a final Heavy Slash

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.heavy_slash","target":"mon.old_crown_catacombs_c1_l1_e1_2","quote":"I Heavy Slash Risen Bones B again — it's within reach and one clean hit will end this."}]]
**Engine lines to narrator:** 

**Narrator:** He put everything into it. The Heavy Slash came down across the broken shoulder and through, shearing loose a storm of splinters and javelin bone — a blow that would have felled any living thing twice over — and Risen Bones B rocked with it, head sagging, one arm hanging by threads of dark ligament. It held. By nothing but its own stubborn frame it held, ribs crushed nearly flat, skull dipped forward on a bent spine, and it was still standing.

Its needle hand came up one last time.

He saw it swing and could not get his blade across in time. The blow took him flush in the side, dead bone driving into the same cracked ribs, and something inside gave way — not pain this time but a cold collapse, a folding, his knees going and the sword falling ringing from his fingers. He went down on the stone among the bones of the first one, on his side, then onto his back, the gallery turning slowly above him.

He tried to breathe and could not find the room for it. Blood ran warm out of the corner of his mouth and along his jaw. The dust settled around him, gray on gray.

Risen Bones B stood over him a long moment, broken and patient, head tilted at its ruined angle. Then it turned — unhurried as ever — and walked away down the aisle, joint by joint, into the dark toward the Warden's end of the hall, leaving him lying in the aisle.

The stairhead light burned far away, small and steady, forty steps and a lifetime from where he lay. His own blood spread under his shoulder, cooling on the stone. The last things were a rattle of breath, the taste of iron, the cold coming up out of the floor.

Then none of them at all.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":0} · resource.changed {"id":"pc","resource":"sta","value":62} · entity.status {"id":"pc","status":"dead"} · encounter.ended {"id":"enc.t24","summary":{"defeated":["mon.old_crown_catacombs_c1_l1_e1_1"],"escaped":[],"xp_awarded":0,"pc_dead":true,"pc_escaped":false}}
**World events:** fact.asserted {"fact":{"id":"f.pc.status.t28","s":"pc","p":"status","o":"dead","since":{"turn":28,"minute":728},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"enc.t24"}}} · knowledge.gained {"who":"mon.old_crown_catacombs_c1_l1_e1_2","about":"f.pc.status.t28","stance":"knows","source":"witnessed","turn":28,"minute":728} · entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"profile":{"model":"creature","anchor":"skeleton","body_plan":"Skeleton / animated bones","level":5,"rank":"F","type":"normal","max_hp":54,"atk":19,"def":4,"mdef":1,"init… · scene.position {"id":"mon.old_crown_catacombs_c1_l1_e1_2","band":"ENGAGED","cover":"none"} · entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"wary":{"turn":28,"minute":728,"encounter":"enc.t24"}}} · memory.recorded {"memory":{"id":"m.enc.t24","turn":28,"minute":728,"text":"Fight at Old Crown Catacombs › part 1 of level 1: {pc} (Basic Attack, Heavy Slash) vs the rising off the stone shelves joint by jo — killed; the rising off the s… · scene.left {"id":"mon.old_crown_catacombs_c1_l1_e1_2"} · entity.updated {"id":"mon.old_crown_catacombs_c1_l1_e1_2","set":{"left":{"at":"loc.old_crown_catacombs.l1_s1","minute":728,"turn":28,"leg":false}}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4544,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.old_crown_catacombs.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs) → loc.old_crown_catacombs.l1_s1 (part 1 of level 1 < Old Crown Catacombs); d0 12:08 → d0 12:08; gold 65 hp 7 xp 75 lvl 2 → gold 65 hp 0 xp 75 lvl 2; present ["rising off the stone shelves joint by jo*[mon.old_crown_catacombs_c1_l1_e1_1 dead]"]
**Player's next observation:** —


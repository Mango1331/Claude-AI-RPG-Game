# Digest 20261211-004731Z-nu_s_hunt (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** warrior *i say and pick it in the menu*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pick warrior class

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
**Player (via text):** heavy slash and guard *i say and confirm the two skills*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pick starter skills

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
**Player (via text):** *i make my way to the adventurers guild in Glassmere*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* go register at the guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"i make my way to the adventurers guild in Glassmere"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road into Glassmere ran alongside the mere itself, flat water throwing back the morning in broken pieces where the wind touched it. Carts of cut slate and barrels of fish came the other way; two boys drove geese off the verge, and the smell of woodsmoke and wet stone followed all the way to the wall gate.

Inside, the streets were loud with trade. Crystal-cutters' shops threw sparks of light from their windows onto the cobbles, the sun catching the racks of finished lenses and polished stone. Someone was arguing about the price of a ground speculum outside a glazier's; a woman sold hot oatcakes near the corner and the smell of onions and dripping fat hung around her brazier. A lane sloped uphill toward the great dome of the observatory, pale against the morning sky. Downhill, past a fountain with a merman crusted green, the Guild hall showed its front: wide stone, a hanging board with the crossed-swords-and-scales sign, a line of scuffed boots on its step.

The doors were open and thick with use. Inside was a long room smelling of tallow and old leather, warmed by a brazier. To the left a plank counter with a bored clerk behind it and a young couple ahead of her; to the right, at least a dozen adventurers around benches and a weapons rack, drying mud off their boots and eating bread. Pegs, a cork board, and the notice board against the far wall — paper after paper, pinned five deep in places, all of them fresh ink.

The couple at the counter finished; the clerk slid a signed slip across the wood and looked past them. "Next."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.adder_at_the_sheep_ford","title":"Adder at the Sheep Ford","kind":"guild_contract","client":"Elderine Moss, shepherd of the low pastures","giver":null,"rank":"Novice","level":1,"qtype":"minor","payo… · quest.created {"quest":{"id":"quest.cull_the_wolf_pack_of_the_north_hills","title":"Cull the Wolf Pack of the North Hills","kind":"guild_contract","client":"Hillfarm commons of the Glassmere countryside","giver":null,"rank":"Novice","… · quest.created {"quest":{"id":"quest.boar_in_the_cider_orchards","title":"Boar in the Cider Orchards","kind":"guild_contract","client":"Orchardkeepers' guild of Glassmere","giver":null,"rank":"Novice","level":6,"qtype":"standard","payo… · quest.created {"quest":{"id":"quest.clear_the_outer_grottos_of_glimmerdeep","title":"Clear the Outer Grottos of Glimmerdeep","kind":"guild_contract","client":"the Glassmere academy of magic","giver":null,"rank":"Novice","level":5,"qty… · quest.created {"quest":{"id":"quest.check_the_boundary_stone_at_hartless_rise","title":"Check the Boundary Stone at Hartless Rise","kind":"guild_contract","client":"the Glassmere assessor of common lands","giver":null,"rank":"Novice",…
**World events:** place+ loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream","set":{"populations":[{"anchor":"serpent","species":"adder","levels":[1,1]}]}} · place+ loc.glassmere.umland.the_scrub_hills_north_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_scrub_hills_north_of_glassmere","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[1,3]}]}} · place+ loc.glassmere.umland.the_cider_orchards_on_the_southern_verge_of_glassmere (wilderness, parent loc.glassmere.umland) · place.updated {"id":"loc.glassmere.umland.the_cider_orchards_on_the_southern_verge_of_glassmere","set":{"populations":[{"anchor":"boar","species":"boar","levels":[4,7]}]}} · place+ loc.glassmere.umland.the_boundary_stone_on_hartless_rise (site, parent loc.glassmere.umland) · moved → loc.glassmere.guild_hall · time +15 (travel) · entity+ npc.clerk1 clerk bored clerk behind the plank counter of  cle… · scene.entered {"id":"npc.clerk1","band":null} · entity.updated {"id":"npc.clerk1","set":{"home":"loc.glassmere.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_clerk1.occupation.c56585df.t3","s":"npc.clerk1","p":"occupation","o":"clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrati… · knowledge.gained {"who":"npc.clerk1","about":"f.pc.appearance","stanc…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.verge (public roadside verge outside Glassmere < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk1 home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** *i walk up to the counter and say* hello, my name is alaric and id like to register
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* register at the guild

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the counter"},"quote":"i walk up to the counter"},{"seq":2,"type":"guild.register","quote":"id like to register"}]]
**Engine lines to narrator:** 1. MOVES — to the counter, within Adventurers' Guild hall, Glassmere: he stays at Adventurers' Guild hall, Glassmere; no other place is reached by this step. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. Registration card dec.pay.t4.2: his own clear words in a message of his, or the card's button ("#pay dec.pay.t4.2"), pay exactly this fee and register him.

**Narrator:** "Alaric. Fine." The clerk pulled a ledger toward her and wetted a stub of pencil with her tongue before pausing, hand flat on the page. "Twenty gold, once, and that's you in for life. Covers the plate, the rolls, the lot."

She tapped the ledger. "You'll sign the book, take the measuring stone over there — it reads what you are, not what we make you, that's the Power Rank, separate thing — and you start at Novice. Doesn't matter how strong you are or aren't; Novice is where everyone starts, work your way up." She glanced at the weapons rack and back, taking in the sword at his hip without comment. "First Guild Rank above Novice earns you a notch on the plate's rim. The plate's dark steel, palm-sized, and you don't leave the hall without it."

She turned the ledger around so the open page faced him and laid the pencil across it. "Twenty gold now, if you're staying. If not, no harm done, next."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.glassmere.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** knowledge.gained {"who":"npc.clerk1","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · scene.awareness {"id":"npc.clerk1","level":"aware"} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"*i walk up to the counter and say* hello, my name is alaric and id like to register\"","who":["pc"],"about":["npc.cle… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1149,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk1 home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via mixed):** *i pay the 20 gold and sign the book*
*HUD:* {"steps":[{"step":"pay:dec.pay.t4.2","ok":true}],"looks":null,"problem":null}
*intent:* pay registration fee

**Plan:** [[{"seq":1,"type":"pay","to":"npc.clerk1","amount_gold":20,"for":"Guild registration fee","money":{"quote":"the 20 gold"},"recipient_quote":null,"quote":"i pay the 20 gold"},{"seq":2,"type":"guild.register","quote":"sign the book"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The clerk swept the coins off the ledger with a practiced hand, counted them by eye into the till box, and turned the book back around once he'd signed. "Alaric, Novice. There." She lifted her chin toward the far corner, where a squat crystal on a wooden stand sat under a cloth. "Take the stone."

The crystal was warm under his palm, faintly humming like a struck wineglass. Light moved inside it, up and down, settling into a dull amber that didn't brighten. The clerk read it from her chair without getting up. "F. That's the stone's honest answer, and it'll be a different one in a few years if you work. Doesn't touch your Guild rank — that's mine to hand out." She took a dark steel plate the size of her palm from a drawer and slid it across the counter with two fingers. His name, freshly inked, ran around the rim in a band of faintly glowing letters. "Don't lose it. Copies cost."

She flipped the ledger shut and nodded at the board by the far wall. "Novice work's all up there. Read before you ask."

While he was still holding the plate, a wiry man detached himself from the bench near the brazier — grey stubble, one ear notched like an old scar, the smell of boot leather and pitch. He'd clearly watched the whole exchange.

"New blood, eh." He wiped his hands on his thighs and jerked a thumb at the notice board. "Half those postings will rot there because nobody fancies them. The rest, the good ones, go by midday." He leaned an elbow on the nearest bench. "I know which is which, most days. A little guidance's cheap for a beginner — cheaper than a bad first job." He named a price: two gold, once, no more to it. "Or you read the board yourself and take your chances. Both ways work. I've just seen more beginners come back broke one way than the other."

He looked at Alaric with the patience of someone who'd made the same pitch before and lost it often.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.glassmere","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"… · offer.created {"offer":{"id":"offer.t10.2","seller":"npc.veteran_guide","at":"loc.glassmere.guild_hall","status":"open","canon":false,"turn":5,"lines":[{"id":"l1","what":"guidance on which board postings are worth taking for a beginne…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk1","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · entity+ npc.veteran_guide veteran wiry man grey stubble one ear notched like… · scene.entered {"id":"npc.veteran_guide","band":null} · fact.asserted {"fact":{"id":"f.npc_veteran_guide.occupation.5d8dc805.t5","s":"npc.veteran_guide","p":"occupation","o":"veteran","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":… · knowledge.gained {"who":"npc.veteran_guide","about":"f.pc.name","stance":"knows","source":"told:npc.clerk1","turn":5,"minute":555} · fact.asserted {"fact":{"id":"f.t5.m10.d6_3.1","s":"npc.clerk1","p":"reads","o":"the measuring crystal from her chair without getting up","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,… · fact.asserted {"fact":{"id":"f.t5.m10.d7_4.1","s":"npc.veteran_guide","p":"makes","o":"a pitch selling guidance to beginners at the Guild board","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard… · knowledge.gained {"who":"npc.veteran_guide","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":5,"minute":555} · memory.recorded {"memo…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk1 home loc.glassmere.guild_hall]","veteran[npc.veteran_guide]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** no thanks *i say and walk over to the board* ill read it myself
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* decline the veteran, read the board

**Plan:** [[{"seq":1,"type":"offer.decline","offer":"offer.t10.2","quote":"no thanks"},{"seq":2,"type":"board.read","rank":null,"quote":"i say and walk over to the board ill read it myself"}]]
**Engine lines to narrator:** 1. DECLINES — the veteran's offer. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Adder at the Sheep Ford** (1) · counts: grown adder kind, level 1+, killed in his fights anywhere in Glassmere countryside · 1 kills total…

**Narrator:** "Suit yourself." The veteran straightened up and drifted back toward the brazier, unbothered, and someone at the bench made room for him without looking up.

The board held him a while. Five notices, fresh ink, pinned clean — the work of a Novice's morning. At the top, a small kill job for a shepherd; below it a wolf cull in the north hills; a boar problem in the cider orchards that the ink frankly admitted was above his reported level; a clearance job in a crystal grotto owned by one of the academies; and a long walk up a rise to look at a boundary stone for forty gold.

He was still reading when the door banged open and a woman in an apron came in talking — loud, to nobody, to the room at large. "Third time this week the Smethwick well's come up grey! Reckon it's the old culvert again, or summat's died in it—" The clerk, without looking up from her ledger: "Take it to the water-warden's office, mistress, this is the adventurers' Guild." The woman looked around at the room, huffed, and went out again with the door swinging behind her. Brief laughter from the benches, and the bread-eating resumed.

The board waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.closed {"id":"offer.t10.2","status":"declined"} · offer.created {"offer":{"id":"offer.manuals.locglassmereguild_hall","seller":"npc.clerk1","at":"loc.glassmere.guild_hall","status":"open","canon":true,"stock":"manuals","turn":6,"lines":[{"id":"strike","what":"Primer of Strike","kind"… · board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.adder_at_the_sheep_ford","quest.cull_the_wolf_pack_of_the_north_hills","quest.boar_in_the_cider_orchards","quest.clear_the_outer_grottos_of_glimmerdeep","quest…
**World events:** place.updated {"id":"loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Adder at the Sheep Ford","turn":6,"minute":555}} · place.updated {"id":"loc.glassmere.umland.the_scrub_hills_north_of_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Wolf Pack of the North Hills","turn":6,"minute":555}} · place.updated {"id":"loc.glassmere.umland.the_cider_orchards_on_the_southern_verge_of_glassmere","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boar in the Cider Orchards","turn":6,"minute"… · place.updated {"id":"loc.glimmerdeep_grotto","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Outer Grottos of Glimmerdeep","turn":6,"minute":555}} · place.updated {"id":"loc.glassmere.umland.the_boundary_stone_on_hartless_rise","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Check the Boundary Stone at Hartless Rise","turn":6,"minute":55… · entity+ npc.npc_apron_woman townswoman woman in an apron, came in talking abou… · scene.entered {"id":"npc.npc_apron_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_npc_apron_woman.occupation.9245d8aa.t6","s":"npc.npc_apron_woman","p":"occupation","o":"townswoman","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.5,"ha…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk1 home loc.glassmere.guild_hall]","veteran[npc.veteran_guide]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** the adder job suits me fine *i take it and press the accept button*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* take the novice snake quest

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.adder_at_the_sheep_ford","quote":"the adder job suits me fine *i take it and press the accept button*"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Adder at the Sheep Ford" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown adder kind, level 1+, killed in his fights anywhere in Glassmere countryside; the notice's one large adder sunning itself at the sheep ford at the sheep ford on the Glassmere stream is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (35 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The notice came away from its pin with a rasp of paper, and the clerk's hand was already out for it when he reached the counter. She read it over, stamped the bottom edge, and wrote his name in a second book — the thin one, he noticed, not the fat registration ledger — before handing back a folded slip. The Guild seal at its foot glowed a faint green. ACTIVE, for now.

"Adder at the sheep ford, eh." She squared the notice and pinned it to a spindle behind her. "Stream runs north out of the city — follow the millrace road past the second bridge and you'll see the sheep tracks funnel down to the water. Half an hour's walk. Ford's wide and shallow; that's why the flock crosses there, and why somebody's pensioned-off ewe came home bleeding last week." She shrugged. "Adder's probably still sunning itself of a morning, if the notice's fresh. They like a flat stone and the morning sun. Mind your feet in the reeds, that's all I'll say."

"Not the worst first job," the veteran offered from the brazier, not bothering to rise. "Slow worm, that adder, more likely than not. Unless it isn't." He went back to his pipe, satisfied with having said exactly as much as before.

The slip went into his pouch alongside the plate. Outside, the morning had warmed, and the millrace road ran north past a cartwright's yard and two women hauling buckets, the stream audible somewhere below the garden walls.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.adder_at_the_sheep_ford","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.adder_at_the_sheep_ford","name":"Guild contract slip: Adder at the Sheep Ford","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.adder_…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.adder_at_the_sheep_ford","s":"pc","p":"accepted_contract","o":"Adder at the Sheep Ford","since":{"turn":7,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,… · knowledge.gained {"who":"npc.clerk1","about":"f.pc.accepted.quest.adder_at_the_sheep_ford","stance":"knows","source":"witnessed","turn":7,"minute":555} · knowledge.gained {"who":"npc.veteran_guide","about":"f.pc.accepted.quest.adder_at_the_sheep_ford","stance":"knows","source":"witnessed","turn":7,"minute":555} · REJECTED fact:anchor_first_contact  · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":555,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"the adder job suits me fine *i take it and press the accept button*\"","who":["pc"],"about":["npc.clerk1","npc.veter… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1865,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 09:15 → d0 09:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["clerk[npc.clerk1 home loc.glassmere.guild_hall]","veteran[npc.veteran_guide]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** *i nod to the veteran and head out the door, making my way north along the millrace road*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* travel to the sheep ford

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream","quote":"i nod to the veteran and head out the door, making my way north along the millrace road"}]]
**Engine lines to narrator:** 1. GOES — to the sheep ford on the Glassmere stream: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The veteran raised two fingers off his pipe in answer, and the door was already swinging shut behind Alaric.

Glassmere went about its morning. A baker's boy trotted past with a basket of heels and ends over one arm; laundry flapped between two slate roofs; the garden walls gave way to paddocks, and the paddocks to a cartwright's yard where three apprentices planed a wheel rim in slow rhythm. The millrace road kept the stream on his left the whole way, first behind walls, then down through willows, and the sound of the water grew from a rumor into company.

Past the second bridge the sheep tracks found him as the clerk had promised — narrow paths beaten bald through the grass, all bending down toward the water like spokes to a hub. The willows opened, and the ford lay ahead: a wide, gravelly stretch of stream shallow enough to see every stone through it, the reeds thick along both banks where the water went quiet.

A flock grazed the far slope, scattered and easy. Nearer, on a flat grey rock at the water's edge close to the reed bed, something long and dark lay stretched in the morning sun. It was thicker through the middle than his forearm, scales catching the light in old bronze and black, and it was not moving.

The wind came up the valley, and the reeds bowed and whispered, all along the bank at once.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.clerk1","set":{"at":"loc.glassmere.guild_hall"}} · entity.updated {"id":"npc.veteran_guide","set":{"at":"loc.glassmere.guild_hall"}} · moved → loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream · place.updated {"id":"loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream","set":{"known":"visited","visited":{"turn":8,"minute":555}}} · time +60 (travel) · entity+ mon.adderford_sunner long dark serpent, thick as a forearm, b adder.for… · scene.entered {"id":"mon.adderford_sunner","band":null} · entity.updated {"id":"mon.adderford_sunner","set":{"habitat":"loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream","life_stage":"adult"}} · entity.updated {"id":"mon.adderford_sunner","set":{"threat":false}} · entity.updated {"id":"mon.adderford_sunner","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":… · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":615,"text":"the sheep ford on the Glassmere stream: {pc}: \"*i nod to the veteran and head out the door, making my way north along the millrace road*\"","who":["pc"],"about… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"…
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream","atName":"the sheep ford on the Glassmere stream","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream (the sheep ford on the Glassmere stream < Glassmere countryside); d0 09:15 → d0 10:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["long dark serpent, thick as a forearm, b*[mon.adderford_sunner]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** theres the snake on the flat rock *i approach it slowly with my sword ready*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* attack the adder

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.adderford_sunner","sprint":null,"quote":"i approach it slowly with my sword ready"}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Adder A (MEDIUM → SHORT): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** The gravel gave under his boots with a soft crunch, and the reeds came up to his hip on the water side, cool and whispering against his sword arm.

He was still three steps out when the adder's head came up off the rock. No hiss, no warning rattle of scales — just the head lifting on that thick neck, black-eyed, and the whole body beginning a slow ripple backward off the stone, toward the reed bed, tongue flicking once, twice, tasting the wind for what he was.

Then it stopped. Coiled. The lower half of it still lay in the sun on the rock's flat crown, but the neck was up and the head tracked him level as a dog's, swaying a little, holding its ground now that he stood close enough to smell it — a dry, musky smell of old skin and warm stone, stronger than the mud of the ford.

Behind him, up the slope, a ewe had stopped grazing to watch. The stream ran on over the gravel, indifferent.

The adder's mouth stayed shut. Its whole body had gone still except that small sway of the head, and the morning was quiet enough that the sound of its scales settling against the rock reached him plainly.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.adderford_sunner","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.adderford_sunner","level":"aware"} · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":615,"text":"the sheep ford on the Glassmere stream: {pc}: \"theres the snake on the flat rock *i approach it slowly with my sword ready*\"","who":["pc"],"about":["mon.adder… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1756,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream","atName":"the sheep ford on the Glassmere stream","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream (the sheep ford on the Glassmere stream < Glassmere countryside) → loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream (the sheep ford on the Glassmere stream < Glassmere countryside); d0 10:15 → d0 10:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["long dark serpent, thick as a forearm, b*[mon.adderford_sunner]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via mixed):** *i strike at its neck while its head is up*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* attack the adder

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.adderford_sunner","quote":"i strike at its neck while its head is up"}]]
**Engine lines to narrator:** 

**Narrator:** The blade came up — and the distance told on him before the edge even fell. Three steps of gravel and shallow water still lay between him and the rock, and the sword's reach ended well short of that swaying bronze-black neck. The strike he wanted was not there yet.

The adder did not press the moment. Its head stayed high, tracking him, the sway gone slack and slow, waiting to see what he was about. Water slid around his boots, cold through the seams, and the ewe on the slope had stopped chewing to watch.

The flat rock, the reed bed, the coiled length of the serpent — all of it sat there at the far side of that last little gap, a stride and a half of gravel he had not yet crossed.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.awareness {"id":"mon.adderford_sunner","level":"aware"} · scene.position {"id":"mon.adderford_sunner","band":"SHORT","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2882,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream","atName":"the sheep ford on the Glassmere stream","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream (the sheep ford on the Glassmere stream < Glassmere countryside) → loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream (the sheep ford on the Glassmere stream < Glassmere countryside); d0 10:15 → d0 10:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 85 xp 0 lvl 1; present ["long dark serpent, thick as a forearm, b*[mon.adderford_sunner]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** *i close the last stride and strike at its neck*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* close in and attack the adder

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.adderford_sunner","sprint":false,"quote":"i close the last stride"},{"seq":2,"type":"use_skill","skill":null,"target":"mon.adderford_sunner","quote":"strike at its neck"}]]
**Engine lines to narrator:** 

**Narrator:** The last stride took him into the shallows, water sheeting over his boot tops — and the adder struck first.

It came off the rock like a thrown rope, jaws open, and its fangs found the meat of his forearm just above the bracer's edge. Two sharp points of pressure, there and gone as he wrenched back. A thin sting, warm threads running down under his sleeve — not deep, but it burned where the venom sat in it.

His blade was already coming around. The edge took the adder square across the neck, deep into the coil of muscle there, and the force of it drove the whole serpent sideways off the rock into the reed-fringed gravel. It thrashed once, twice, tail slapping water — then the thrashing slowed to a twitch, and the twitch stopped.

The stream ran on. The bronze-and-black length of it lay half in the water, half on the gravel, still.

Alaric stood breathing in the shallows, the burn in his arm settling to a dull throb, the cut no worse than a bad scratch. The ewe on the slope had gone back to its grazing. Somewhere up the millrace, a dog barked twice and quit.

In his pack, unasked, the morning's work sat waiting: the skin, a fang, and the small pale sac of venom the kill had freed up.

The ford was clear. The road home to Glassmere, and the Guild counter with its 35 gold, lay half an hour behind him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t11","phase":"ACTIVE","round":2,"order":["mon.adderford_sunner","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1… · resource.changed {"id":"pc","resource":"hp","value":84} · resource.changed {"id":"pc","resource":"sta","value":95} · entity.status {"id":"mon.adderford_sunner","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Adder A 60)"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t11","key":"fight:enc.t11:warrior.basic_attack"} · encounter.ended {"id":"enc.t11","summary":{"defeated":["mon.adderford_sunner"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp… · object.created {"object":{"id":"obj.loot.adder.skin.f","name":"F-Rank Adder Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","encounter":"enc.… · object.created {"object":{"id":"obj.loot.adder.fang.f","name":"F-Rank Adder Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":11,"how":"loot","encounter":"enc.… · object.created {"object":{"id":"obj.loot.adder.v…
**World events:** fact.asserted {"fact":{"id":"f.mon.adderford_sunner.status.t11","s":"mon.adderford_sunner","p":"status","o":"dead","since":{"turn":11,"minute":615},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engi… · knowledge.gained {"who":"pc","about":"f.mon.adderford_sunner.status.t11","stance":"knows","source":"witnessed","turn":11,"minute":615} · memory.recorded {"memory":{"id":"m.enc.t11","turn":11,"minute":615,"text":"Fight at the sheep ford on the Glassmere stream: {pc} (Basic Attack) vs the long dark serpent, thick as a forearm, b — killed.","who":["pc","mon.adderford_sunner… · entity.updated {"id":"mon.adderford_sunner","set":{"looted":"enc.t11"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":911,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream","atName":"the sheep ford on the Glassmere stream","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream (the sheep ford on the Glassmere stream < Glassmere countryside) → loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream (the sheep ford on the Glassmere stream < Glassmere countryside); d0 10:15 → d0 10:15; gold 30 hp 85 xp 0 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["long dark serpent, thick as a forearm, b*[mon.adderford_sunner dead]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** *i wipe off my blade and head back along the millrace road to the guild hall in Glassmere*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* travel back to the guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.guild_hall","quote":"i wipe off my blade and head back along the millrace road to the guild hall in Glassmere"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Glassmere: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He wiped the blade clean on the reeds and then on his own sleeve, sheathed it, and took the millrace road south with the sun climbing at his back.

The walk was quiet work. The race ran alongside, tumbling through its wooden channels, and twice he passed carts — a woodcutter's, then a man hauling hurdles for sheep — each of them taking his measure and nodding once. The burn in his forearm faded to an itch under the sleeve. By the time the second bridge came up he could see the city wall ahead, and above it the observatory dome catching the light like a coin half-sunk in the mere.

Glassmere took him back in through the gate with the usual press of midmorning: a fishwife arguing price, two students in college grey with satchels, the smell of bread from the bakehouse lane. The Guild hall stood where he'd left it, its door standing open.

Inside, the plank counter ran down the middle of the room, and behind it sat the same bored clerk, bent over a ledger, a quill scratching. The veteran from the morning was gone from the board. A young woman in leather stood reading the notices with her hands on her hips, and an old man dozed in the corner chair with his hat over his face.

The clerk glanced up as the door banged shut. Recognition crossed her face, mild and unhurried.

"Back already." Her eyes flicked to his sleeve, to the darkened wet at his forearm, then back to his face. "How was the ford?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.glassmere.guild_hall · scene.entered {"id":"npc.clerk1","band":null} · time +60 (travel) · scene.entered {"id":"npc.npc_apron_woman","band":null} · REJECTED person.new:ambient  · entity.updated {"id":"npc.veteran_guide","set":{"away":{"where":null,"since":675}}} · knowledge.gained {"who":"npc.npc_apron_woman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":12,"minute":675} · memory.recorded {"memory":{"id":"m.t12.seen.npc.npc_apron_woman","turn":12,"minute":675,"text":"first saw {pc} at Adventurers' Guild hall, Glassmere","who":["npc.npc_apron_woman","pc"],"witnesses":["npc.npc_apron_woman"],"seen":["npc.np… · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":675,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"*i wipe off my blade and head back along the millrace road to the guild hall in Glassmere*\"","who":["pc"],"about"… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1487,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_sheep_ford_on_the_glassmere_stream (the sheep ford on the Glassmere stream < Glassmere countryside) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 10:15 → d0 11:15; gold 30 hp 84 xp 60 lvl 1 → gold 30 hp 84 xp 60 lvl 1; present ["clerk[npc.clerk1 home loc.glassmere.guild_hall]","townswoman[npc.npc_apron_woman]"]
**Player's next observation:** the engine refused melee at SHORT twice before the fight, had to declare movement first

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** cleared the adder, heres the proof *i say and set the fang and venom sac on the counter*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* turn in the adder contract

**Plan:** [[{"seq":1,"type":"quest.turn_in","quest":"quest.adder_at_the_sheep_ford","partial":null,"quote":"cleared the adder, heres the proof"}]]
**Engine lines to narrator:** 1. TURNS IN — "Adder at the Sheep Ford": the world has established the contract outcome; the Guild accepts the turn-in and pays 35 gold. Wallet 65 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The fang and the venom sac clicked down on the plank counter. The clerk set her quill across the ledger and leaned in, turning the fang over once with the tip of her pencil, checking the curve of it against something in her memory rather than any book.

"Good size," she said. She reached under the counter, and the contract slip came back up with its seal gone from red to a plain stamped READY. She touched the stamp, the slip dimmed, and the seal faded to nothing — the contract closed. "That's the Sheep Ford done. Thirty-five gold for the job."

Coins crossed the counter into his hand, counted out in a stack that weighted the palm. Contract money, on top of what he carried.

"Anything else for you at the moment?" She gestured with the pencil toward the board by the wall, where the remaining notices hung on their pegs. "We've got wolf culling up in the North Hills, boar trouble in the cider orchards, a boundary stone wants checking at Hartless Rise. Or Glimmerdeep, if you're after dungeon work — the academy keeps that cleft, F-rank grottos, what you kill and the free crystal's yours."

Behind him the woman in the apron — the one who'd come in earlier talking about a well in Smethwick — had stopped mid-sentence with the man by the door. She turned at the counter exchange, watching him with the fang and the payment, and for the moment said nothing.

The clerk waited, quill back in hand, not hurrying him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 35 · transaction.completed {"to":"pc","from":"guild","gold":35,"for":"Adder at the Sheep Ford","quest":"quest.adder_at_the_sheep_ford","at":"loc.glassmere.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: Adder at the Sheep Ford","quest":"quest.adder_at_the_sheep_ford"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.adder_at_the_sheep_ford","from":"active","to":"completed","at":"loc.glassmere.guild_hall","step":1}
**World events:** fact.asserted {"fact":{"id":"f.pc.completed.quest.adder_at_the_sheep_ford","s":"pc","p":"completed_contract","o":"Adder at the Sheep Ford","since":{"turn":13,"minute":675},"until":null,"visibility":"public","importance":0.7,"hard":fal… · knowledge.gained {"who":"npc.clerk1","about":"f.pc.completed.quest.adder_at_the_sheep_ford","stance":"knows","source":"witnessed","turn":13,"minute":675} · knowledge.gained {"who":"npc.npc_apron_woman","about":"f.pc.completed.quest.adder_at_the_sheep_ford","stance":"knows","source":"witnessed","turn":13,"minute":675} · scene.awareness {"id":"npc.clerk1","level":"aware"} · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":675,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"cleared the adder, heres the proof *i say and set the fang and venom sac on the counter*\"","who":["pc"],"about":[… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2161,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:15 → d0 11:15; gold 30 hp 84 xp 60 lvl 1 → gold 65 hp 84 xp 75 lvl 2; present ["clerk[npc.clerk1 home loc.glassmere.guild_hall]","townswoman[npc.npc_apron_woman]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: system)
**Player (via text):** #assign str 3 vit 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points

**System panels:** [SYSTEM // ASSIGN]
STR +3 -> 9
VIT +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +3 -> 9
VIT +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:15 → d0 11:15; gold 65 hp 84 xp 75 lvl 2 → gold 65 hp 84 xp 75 lvl 2; present ["clerk[npc.clerk1 home loc.glassmere.guild_hall]","townswoman[npc.npc_apron_woman]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via mixed):** *i pocket the coins and look at the board* the wolves sound like my kind of work
*HUD:* {"steps":[{"step":"quest:quest.cull_the_wolf_pack_of_the_north_hills","ok":true}],"looks":null,"problem":null}
*intent:* take the wolf culling job

**Plan:** [[{"seq":1,"type":"board.read","rank":"Novice","quote":"look at the board"},{"seq":2,"type":"quest.accept","quest":"quest.cull_the_wolf_pack_of_the_north_hills","quote":"the wolves sound like my kind of work"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Wolf Pack of the North Hills** (4) · counts: grown wolf kind, level 1+, killed in his fights anywhere in Glassmere countryside · 4 kills total · reported individuals L1–3 · kills are a total contract goal, not encounter group size; groups may be dangerous — client:…

**Narrator:** The board did its quiet work under his eye. Notices in several hands, some neat as a ledger, some scrawled — the wolf culling with its four tally marks chalked beside it, the boar notice stamped with an orchard-keepers' seal, the Glimmerdeep one written in a scholar's precise ink with a college countermark at the bottom. Nothing new since morning; the same papers, the same pegs. The old man in the corner snored on under his hat.

He came back to the counter and named the wolves.

The clerk pulled the slip across and logged it without ceremony, quill scratching twice. "Cull the Wolf Pack of the North Hills. Four kills, seventy-five gold." She held out the contract slip, its seal bright red. "Reported at the sheep walks in the scrub hills north of the city, but wolves move. Where you find them and kill them counts, so long as it's grown wolves and it's your fight that kills them." She tapped the ledger once. "There's four of them tallied there, but that's the report, not a promise they'll come at you all together. Might be two. Might be the whole sounder. Go careful."

The slip changed hands, warm from her palm.

From the wall the apron woman crossed the floor, done waiting. She stopped an arm's length off, close enough that the clerk looked up from her quill and then thought better of it and went back to the ledger.

"You took the ford job and finished it before noon," the woman said. She had flour on one cuff and a voice that had been interrupted once already and meant not to be again. "I'm Marn of Smethwick, the lane south of the Sheep Ford. Our well's gone foul — water tasting of iron and something else, and a girl in our row sick on it. I've been asking here since opening whether anyone'd take a look, and everyone wants a fee I can't put my hand to till market day." She glanced at the slip in his hand. "That's your wolf business, I know. But you're the first one this morning who's come back from a job looking able. Would you hear me out — walk out with me or not, as you like?"

The clerk kept her eyes on the ledger. The old man snored. The choice sat where it fell.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.glassmere","rank":"Novice","listings":["quest.cull_the_wolf_pack_of_the_north_hills","quest.boar_in_the_cider_orchards","quest.clear_the_outer_grottos_of_glimmerdeep","quest.check_the_boundary_stone_at_har… · quest.status {"id":"quest.cull_the_wolf_pack_of_the_north_hills","from":"listed","to":"active","taker":"pc","at":"loc.glassmere.guild_hall","step":2} · object.created {"object":{"id":"obj.slip.cull_the_wolf_pack_of_the_north_hills","name":"Guild contract slip: Cull the Wolf Pack of the North Hills","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[]…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_the_wolf_pack_of_the_north_hills","s":"pc","p":"accepted_contract","o":"Cull the Wolf Pack of the North Hills","since":{"turn":14,"minute":675},"until":null,"visibility":"public","… · knowledge.gained {"who":"npc.clerk1","about":"f.pc.accepted.quest.cull_the_wolf_pack_of_the_north_hills","stance":"knows","source":"witnessed","turn":14,"minute":675} · knowledge.gained {"who":"npc.npc_apron_woman","about":"f.pc.accepted.quest.cull_the_wolf_pack_of_the_north_hills","stance":"knows","source":"witnessed","turn":14,"minute":675} · entity+ npc.marn_of_smethwick Marn of Smethwick · scene.entered {"id":"npc.marn_of_smethwick","band":null} · fact.asserted {"fact":{"id":"f.npc_marn_of_smethwick.occupation.b6637111.t14","s":"npc.marn_of_smethwick","p":"occupation","o":"townswoman","since":{"turn":14,"minute":675},"until":null,"visibility":"public","importance":0.5,"hard":fa… · REJECTED learn:world_rule  · thread.set {"thread":{"id":"thread.t14.1","text":"Marn of Smethwick asks Alaric to look at their well gone foul — water tasting of iron and something else, a girl in the row sick on it; she cannot pay a fee till market day","kind":… · knowledge.gained {"who":"npc.marn_of_smethwick","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":14,"minute":675} · memory.recorded {"memory":{"id":"m.t14.seen.npc.marn_of_smethwick","turn":14,"minute":675,"text":"first saw {pc} at Adventurers' Guild hall, Glassmere","who":["npc.ma…
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:15 → d0 11:15; gold 65 hp 84 xp 75 lvl 2 → gold 65 hp 84 xp 75 lvl 2; present ["clerk[npc.clerk1 home loc.glassmere.guild_hall]","townswoman[npc.npc_apron_woman]","Marn of Smethwick[npc.marn_of_smethwick]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via mixed):** *i look at Marn* sorry marn ive just taken a wolf job and its my first contract. maybe another time
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* decline politely and head to the wolves

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Aye, well." Marn took the refusal without flinching, though her jaw tightened on it. "Wolves won't wait on a well, I suppose. Neither will a fever, but there it is." She rubbed the flour on her cuff without looking at it. "I'll ask here another day, then. Market day's when I can pay, if the job's still wanting doing."

She nodded once, a flat small nod, and turned back toward the door — then stopped, half round. "Smethwick lane, south of the Sheep Ford. Ask for Marn. Anyone in the row can point you." She said it plainly, no salesmanship in it, and then she was through the door into the midmorning street, the apron woman trailing after her with a last look back.

The clerk glanced up from her ledger as the door swung shut. "Wolves are north," she said, and tapped the ledger twice, back to business. "Out the north gate, follow the sheep walks into the scrub. Shepherds'll point you if you've lost the trail — most of them have seen the pack at a distance if not close. Contract's yours now." A nod at the red-sealed slip in his hand. "Forty miles of nothing between here and those hills, or it only feels like it. Anything else?"

Behind her the board hung quiet, the four chalk marks waiting on the wolf notice's other half.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"npc.marn_of_smethwick"} · entity.updated {"id":"npc.marn_of_smethwick","set":{"at":"loc.glassmere.guild_hall","away":{"where":null,"since":675}}} · scene.left {"id":"npc.npc_apron_woman"} · entity.updated {"id":"npc.npc_apron_woman","set":{"at":"loc.glassmere.guild_hall","away":{"where":null,"since":675}}} · thread.set {"thread":{"id":"thread.t14.1","text":"Marn will ask again about her fouled well another day — market day is when she can pay, if the job's still wanting doing; her home is on Smethwick lane, south of the Sheep Ford, ask… · memory.recorded {"memory":{"id":"m.t15.m32.ep","turn":15,"minute":675,"text":"Adventurers' Guild hall, Glassmere: {pc}: \"*i look at Marn* sorry marn ive just taken a wolf job and its my first contract. maybe another time\"","who":["pc"… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2107,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.glassmere.guild_hall","atName":"Adventurers' Guild hall, Glassmere","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere); d0 11:15 → d0 11:15; gold 65 hp 84 xp 75 lvl 2 → gold 65 hp 84 xp 75 lvl 2; present ["clerk[npc.clerk1 home loc.glassmere.guild_hall]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** no thank you *i say and head out the north gate to the sheep walks*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* go find the wolves

**Plan:** [[{"seq":1,"type":"go","to":{"new":"out the north gate to the sheep walks"},"quote":"no thank you *i say and head out the north gate to the sheep walks*"}]]
**Engine lines to narrator:** 1. GOES — to out the north gate to the sheep walks, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The clerk nodded him off with the quill already moving in the ledger, and the hall door let him out into the noise of Glassmere's midmorning — cart wheels on the cobbles, a fishmonger's cry two streets over, the smell of bread and horse dung and hot stone. The north gate stood open to the traffic in both directions: a wool wagon going through under the arch, two students with satchels arguing about something in a language he didn't follow, a dog trotting importantly at nobody's heel.

Beyond the gate the city let go of itself quickly. Gardens, then hedgerows, then the long rise of grazing land, the stream of Glassmere running shallow and quick beside the road it followed north. The sheep walks announced themselves before the sheep did — cropped turf, stray wool caught in the fence wire, the ground pocked and hardened by generations of hooves. Shepherds were scattered along the hillsides with their dogs, small figures against the scrub-brown of the higher ground, and the flocks moved slowly, heads down, working the grass.

A walker on the track ahead of him, coming the other way, had his sleeves rolled and a crook over one shoulder — not the person to ask, unless he asked. The nearest shepherd, off to the left among the walks, stood leaning on a fence post watching his flock and the road both, and his dog had already noticed the arriving stranger and given a single deep bark to say so.

The wind off the hills smelled of grass and manure and, faintly, of something else under it — the musk of wild things that comes with sheep country and means little by itself. The scrub slopes waited northward, wide and brown and ordinary in the sun.

The wolf country was whatever lay past the walks, when he chose to walk into it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.glassmere.umland.out_the_north_gate_to_the_sheep_walks (site, parent loc.glassmere.umland) · moved → loc.glassmere.umland.out_the_north_gate_to_the_sheep_walks · time +60 (travel) · entity+ npc.shepherd1 shepherd a shepherd on the sheep walks, leaning o · scene.entered {"id":"npc.shepherd1","band":null} · fact.asserted {"fact":{"id":"f.npc_shepherd1.occupation.fa4513af.t16","s":"npc.shepherd1","p":"occupation","o":"shepherd","since":{"turn":16,"minute":735},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kin… · entity+ mon.npcshepherd1dog the shepherd's dog, gave a single deep b npc.sheph… · scene.entered {"id":"mon.npcshepherd1dog","band":null} · entity.updated {"id":"mon.npcshepherd1dog","set":{"habitat":"loc.glassmere.umland","life_stage":"adult"}} · entity.updated {"id":"mon.npcshepherd1dog","set":{"threat":false}} · entity.updated {"id":"mon.npcshepherd1dog","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","dam… · knowledge.gained {"who":"npc.shepherd1","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":16,"minute":735} · memory.recorded {"memory":{"id":"m.t16.seen.npc.shepherd1","turn":16,"minute":735,"text":"first saw {pc} at out the north gate to the sheep walks","who":["npc.shepherd1","pc"],"witnesses":["npc.shepherd1"],"seen":["npc.shepherd1"],"loca… · memory.recorded {"m…
**Turn end:** {"at":"loc.glassmere.umland.out_the_north_gate_to_the_sheep_walks","atName":"out the north gate to the sheep walks","focus":null,"missed":[]}
**State:** loc.glassmere.guild_hall (Adventurers' Guild hall < Glassmere) → loc.glassmere.umland.out_the_north_gate_to_the_sheep_walks (out the north gate to the sheep walks < Glassmere countryside); d0 11:15 → d0 12:15; gold 65 hp 84 xp 75 lvl 2 → gold 65 hp 84 xp 75 lvl 2; present ["shepherd[npc.shepherd1]","the shepherd's dog, gave a single deep b*[mon.npcshepherd1dog]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via text):** *i walk over to the shepherd leaning on the fence post* morning. im hunting the wolf pack for the guild, which way did they last show themselves?
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* ask the shepherd for the wolves trail

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the shepherd leaning on the fence post"},"quote":"i walk over to the shepherd leaning on the fence post"}]]
**Engine lines to narrator:** 1. MOVES — to the shepherd leaning on the fence post, within out the north gate to the sheep walks: he stays at out the north gate to the sheep walks; no other place is reached by this step.

**Narrator:** The shepherd watched him come the last few yards, and the dog came round the fence post to have a look first — a big rough-coated thing, gray and black, that sniffed at the stranger's boot leather and then sat down square in front of its master, satisfied.

"Morning," the shepherd said. He was a weathered man of fifty-odd, crook across his arm, hands like old roots. The guild-speak turned his head a little. "Hunting them, are you." He looked Alaric over once — sword, armor, the plate — and seemed to decide it added up well enough. "You'd best talk to Hodic, he's got the far fold. Saw them close. But I'll give you what's mine to give."

He straightened and pointed with the crook, north and a little west, up the scrub slope where the grass gave out into gorse and rock.

"Two nights past they took a lamb at the edge of Miller's fold — that's the stone stead over that rise, you'll see the burnt patch where they light their fire. Tracks carried on toward the dry gully past the blackthorn, that way." The crook swung a little westward. "Howling's been at dusk both nights since, from the high ground. Never close. They're not stupid — they keep off the folds since Hodic put a fire in the gateway. Four of them I heard tell, but I'd not swear to the count."

The dog's ears had flicked forward at the word howling.

"There's water in the gully when there's any water at all," the shepherd added. "If they're laired up that'd be where. Watch your feet on the gorse — it hides everything, that stuff."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.hodic Hodic · fact.asserted {"fact":{"id":"f.npc_hodic.occupation.83e48924.t17","s":"npc.hodic","p":"occupation","o":"shepherd","since":{"turn":17,"minute":735},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · fact.asserted {"fact":{"id":"f.t17.m36.d3.1","s":"npc.shepherd1","p":"points","o":"toward the scrub slope north and a little west, where the wolf pack was tracked","since":{"turn":17,"minute":735},"until":null,"visibility":"public","i… · REJECTED thread:plan_evidence  · fact.asserted {"fact":{"id":"f.t17.m36.d5_2.1","s":"npc.shepherd1","p":"agenda","o":"helping Alaric find the wolf pack by pointing out tracks and Hodic","since":{"turn":17,"minute":735},"until":null,"visibility":"public","importance":… · memory.recorded {"memory":{"id":"m.t17.m36.ep","turn":17,"minute":735,"text":"out the north gate to the sheep walks: {pc}: \"*i walk over to the shepherd leaning on the fence post* morning. im hunting the wolf pack for the guild, which … · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2654,"repaired":false,"deltas":5,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.out_the_north_gate_to_the_sheep_walks","atName":"out the north gate to the sheep walks","focus":null,"missed":[]}
**State:** loc.glassmere.umland.out_the_north_gate_to_the_sheep_walks (out the north gate to the sheep walks < Glassmere countryside) → loc.glassmere.umland.out_the_north_gate_to_the_sheep_walks (out the north gate to the sheep walks < Glassmere countryside); d0 12:15 → d0 12:15; gold 65 hp 84 xp 75 lvl 2 → gold 65 hp 84 xp 75 lvl 2; present ["shepherd[npc.shepherd1]","the shepherd's dog, gave a single deep b*[mon.npcshepherd1dog]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player (via text):** *i thank the shepherd and head up the slope toward the dry gully past the blackthorn, watching my feet in the gorse*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head toward the gully where the wolves are laired

**Plan:** [[{"seq":1,"type":"go","to":"loc.glassmere.umland.the_scrub_hills_north_of_glassmere","quote":"i thank the shepherd and head up the slope toward the dry gully past the blackthorn"},{"seq":2,"type":"activity","kind":"search","what":"the dry gully past the blackthorn, for the wolves' lair","minutes":null,"until":null,"quote":"watching my feet in the gorse"}]]
**Engine lines to narrator:** 1. GOES — to the scrub hills north of Glassmere: he arrives at the scrub hills north of Glassmere (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before the scrub hills north of Glassmere. / 2. SEARCHES the dry gully past the blackthorn, for the wolves' lair for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 30) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The climb took him up off the sheep walks and into country the sheep had given over. Gorse clumps stood hip-high and higher, brittle and thorned, and more than once a stone hidden under one shifted under his boot with a dry clack that carried in the still air. The wind came fitful and warm off the south, carrying the smell of sun-baked grass. Behind and below, the flocks had gone small and slow, and Glassmere's walls caught the midday light.

He found the blackthorn easily — a thicket of it spreading over the lip of the gully, dark stems, grey bark, a few early blossom bells among it — and past it the gully ran westward, dry as promised, a steep-sided channel of stone and gravel and old flood-scoured bank. Something had been water here once this spring; there was still a dank smell in the deepest part of it, and midges above a puddle gone to mud.

The tracks found him before he went looking for them. A lamb's spoor and wolf tracks over it, four animals, their pads pressed deep in the soft mud at the gully's edge — fresh enough that the crimped edges of the prints still stood sharp. They led along the gully bed, unhurried, past a scatter of wool and two lengths of picked bone, and up the far bank into a hollow under a rock slab.

The hollow held the lair. He knew it before he crested the bank: a musk that had been under the wind on the hillside all along grew thick here, an animal smell of den and old kills, and the grass on the approach was worn to a flattened bed.

Two of them were home.

They lay in the shade of the slab, big gray-brown animals, longer in the leg than any farm dog, and the nearer of them was on her feet already — head low, ears flat, a yellow-eyed stare fixed on him across thirty feet of gully bed, a growl starting low in her chest. The second lifted its head from its paws and swung its gaze around, slower, heavier through the shoulders.

The wind held still. So did everything else.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the dry gully past the blackthorn, for the wolves' lair","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":30,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.glassmere.umlan… · quest.progressed {"id":"quest.cull_the_wolf_pack_of_the_north_hills","objective":"find the wolves' lair","status":"done"}
**World events:** entity.updated {"id":"npc.shepherd1","set":{"at":"loc.glassmere.umland.out_the_north_gate_to_the_sheep_walks"}} · entity.updated {"id":"mon.npcshepherd1dog","set":{"left":{"at":"loc.glassmere.umland.out_the_north_gate_to_the_sheep_walks","minute":735,"turn":18,"leg":false}}} · moved → loc.glassmere.umland.the_scrub_hills_north_of_glassmere · place.updated {"id":"loc.glassmere.umland.the_scrub_hills_north_of_glassmere","set":{"known":"visited","visited":{"turn":18,"minute":735}}} · time +60 (travel) · place+ loc.glassmere.umland.the_scrub_hills_north_of_glassmere.wolf_lair_in_the_hollow_under_the_rock_slab_in_the_dry_gully (site, parent loc.glassmere.umland.the_scrub_hills_north_of_glassmere) · moved → loc.glassmere.umland.the_scrub_hills_north_of_glassmere.wolf_lair_in_the_hollow_under_the_rock_slab_in_the_dry_gully · time +15 (travel) · entity+ mon.monlair_wolf_a gray-brown, longer in the leg than any f mon.lair_… · scene.entered {"id":"mon.monlair_wolf_a","band":null} · entity.updated {"id":"mon.monlair_wolf_a","set":{"habitat":"loc.glassmere.umland.the_scrub_hills_north_of_glassmere","life_stage":"adult"}} · entity.updated {"id":"mon.monlair_wolf_a","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":3,"rank":"F","type":"normal","max_hp":32,"atk":13,"def":0,"mdef":0,"init":13,"attack":{"n… · entity+ mon.monlair_wolf_b heavier through the shoulders, slower to mon.lair_… · scene.entered {"id":"mon.monlair_wolf_b","band":nul…
**Turn end:** {"at":"loc.glassmere.umland.the_scrub_hills_north_of_glassmere.wolf_lair_in_the_hollow_under_the_rock_slab_in_the_dry_gully","atName":"wolf lair in the hollow under the rock slab in the dry gully","focus":null,"missed":[]}
**State:** loc.glassmere.umland.out_the_north_gate_to_the_sheep_walks (out the north gate to the sheep walks < Glassmere countryside) → loc.glassmere.umland.the_scrub_hills_north_of_glassmere.wolf_lair_in_the_hollow_under_the_rock_slab_in_the_dry_gully (wolf lair in the hollow under the rock slab in the dry gully < the scrub hills north of Glassmere); d0 12:15 → d0 13:50; gold 65 hp 84 xp 75 lvl 2 → gold 65 hp 84 xp 75 lvl 2; present ["gray-brown, longer in the leg than any f*[mon.monlair_wolf_a]","heavier through the shoulders, slower to*[mon.monlair_wolf_b]"]
**Player's next observation:** last turn failed because no action target was set, so i pick the aim and attack explicitly.

## Turn 20 (chat 39/40, reply: narrator)
**Player (via mixed):** *i ready my sword and keep my eyes on the big one*
*HUD:* {"steps":[{"step":"aim:mon.monlair_wolf_a","ok":true},{"step":"action:skill:warrior.basic_attack","ok":true},{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","action:move:closer"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:move:closer","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Aktionsziel wählen. (oder „Entfe…
*intent:* start the fight on the nearer wolf

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.monlair_wolf_a","quote":"*i ready my sword and keep my eyes on the big one*"},{"seq":2,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.monlair_wolf_a","quote":"*i ready my sword and keep my eyes on the big one*"}]]
**Engine lines to narrator:** 

**Narrator:** The growl became a snarl and she came off the slab in a rush — two bounds down the gravel, gorse whipping aside, closing the thirty feet in the time it took him to set his feet. The second wolf rolled up off its haunches behind her, heavy and slow, and held there, watching.

She came in the way wolves do, low and fast, jaws reaching — and his blade was already moving. The longsword caught her along the shoulder where neck met body, steel biting through the coarse gray-brown coat, and she yelped and twisted sideways off the stroke, blood darkening the fur of her foreleg. Badly hit and she knew it. Her weight dropped, her lips peeled back, and she snapped at the nearest thing to her, which was him — teeth scoring through armor plate at his hip, a hammer-blow of pressure more than a wound, five points of it, a bright sting where the bite found the seam.

Then she circled, quick and dragging, keeping just past the length of his sword, her breathing wet and fast. The yellow eyes stayed on him. She was hurt, and she was between him and the slab, and she did not run.

Behind her the big one had come down off the stone at last, paws silent on the gravel, and stood there at the edge of the shade — not moving in, not moving off, just watching him over his packmate's back.

The gully was very quiet except for her rough breathing and the wind in the blackthorn above.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t19","phase":"ACTIVE","round":0,"order":["mon.monlair_wolf_a","pc"],"turn_index":-1,"current":null,"combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":2,… · resource.changed {"id":"pc","resource":"hp","value":79} · resource.changed {"id":"pc","resource":"sta","value":90}
**World events:** scene.awareness {"id":"mon.monlair_wolf_a","level":"aware"} · REJECTED position:world_rule  · scene.position {"id":"mon.monlair_wolf_b","band":"MEDIUM","cover":"none"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1759,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.glassmere.umland.the_scrub_hills_north_of_glassmere.wolf_lair_in_the_hollow_under_the_rock_slab_in_the_dry_gully","atName":"wolf lair in the hollow under the rock slab in the dry gully","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_scrub_hills_north_of_glassmere.wolf_lair_in_the_hollow_under_the_rock_slab_in_the_dry_gully (wolf lair in the hollow under the rock slab in the dry gully < the scrub hills north of Glassmere) → loc.glassmere.umland.the_scrub_hills_north_of_glassmere.wolf_lair_in_the_hollow_under_the_rock_slab_in_the_dry_gully (wolf lair in the hollow under the rock slab in the dry gully < the scrub hills north of Glassmere); d0 13:50 → d0 13:50; gold 65 hp 84 xp 75 lvl 2 → gold 65 hp 79 xp 75 lvl 2; present ["gray-brown, longer in the leg than any f*[mon.monlair_wolf_a]","heavier through the shoulders, slower to*[mon.monlair_wolf_b]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player (via mixed):** *i finish her before she circles in again*
*HUD:* {"steps":[{"step":"select-target:mon.monlair_wolf_a","ok":true},{"step":"select-skill:warrior.basic_attack","ok":true}],"looks":null,"problem":null}
*intent:* finish off wolf a

**Plan:** [[{"seq":1,"type":"use_skill","skill":"warrior.basic_attack","target":"mon.monlair_wolf_a","quote":"i finish her before she circles in again"}]]
**Engine lines to narrator:** 

**Narrator:** She came in low off her dragging foreleg, a last rush, and he met her with the sword. The point took her high in the chest and drove through, and her weight carried her onto the steel before it found the ground beneath. One kick of the hind legs, a shudder down the whole long body — then stillness, her flank heaving slower, and then not at all.

He got his breath back standing over her. Warm blood ran off the blade onto the gravel and darkened it.

The big one had not come in. It stood where it had stood, three lengths away under the slab's shadow, and it watched him now with a different stillness — head no longer low, the growl gone out of it. Then it put its nose to the dead she-wolf's neck, briefly, and looked up at him again.

Alone, it did not press the attack. It circled wide along the gully's edge, keeping its distance, heavy shoulders rolling, and stopped once more at the mouth of the hollow. There it half-turned, looking back — at him, at the slab, at the den it would not be in tonight — and then it went up the far bank and along the gully's rim, unhurried, westward, until the blackthorn and the hollow's edge hid it.

The gully was quiet again. Wind in the thicket, midges over the mud-puddle, the she-wolf cooling on the gravel. Somewhere far off up the hillside, a crow called once and thought better of it.

The pelt had torn at the sword's entry, but the hide was good — a fine dark gray-brown, the sort the town furriers paid for — and two of the fangs, the long ones, were worth taking as well. They went into his pack among his things without ceremony, the way the loot of a fight does.

Ninety feet up the rim, the big wolf's tracks in the dust ran off westward. Two of four, now.

He leveled up from the kill before he had taken ten steps along the gully — a thing that came not through body or mind so much as through both, a settling, as if something in him had finished a repetition and grown the stronger for it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"sta","value":85} · entity.status {"id":"mon.monlair_wolf_a","status":"dead"} · xp.changed {"id":"pc","xp":255,"amount":180,"reason":"Combat XP (Wolf A 180)"} · level.up {"id":"pc","level":3,"xp_after":55,"need":200,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"warrior.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t19","key":"fight:enc.t19:warrior.basic_attack"} · encounter.ended {"id":"enc.t19","summary":{"defeated":["mon.monlair_wolf_a"],"escaped":[],"xp_awarded":180,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"warrior.basic_attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp… · object.created {"object":{"id":"obj.loot.wolf.pelt.f","name":"F-Rank Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":20,"how":"loot","encounter":"enc.t1… · object.created {"object":{"id":"obj.loot.wolf.fang.f","name":"F-Rank Wolf Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":20,"how":"loot","encounter":"enc.t1…
**World events:** fact.asserted {"fact":{"id":"f.mon.monlair_wolf_a.status.t20","s":"mon.monlair_wolf_a","p":"status","o":"dead","since":{"turn":20,"minute":830},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine",… · knowledge.gained {"who":"pc","about":"f.mon.monlair_wolf_a.status.t20","stance":"knows","source":"witnessed","turn":20,"minute":830} · knowledge.gained {"who":"mon.monlair_wolf_b","about":"f.mon.monlair_wolf_a.status.t20","stance":"knows","source":"witnessed","turn":20,"minute":830} · entity.updated {"id":"mon.monlair_wolf_b","set":{"wary":{"turn":20,"minute":830,"encounter":"enc.t19"}}} · memory.recorded {"memory":{"id":"m.enc.t19","turn":20,"minute":830,"text":"Fight at wolf lair in the hollow under the rock slab in the dry gully: {pc} (Basic Attack) vs the gray-brown, longer in the leg than any f — killed.","who":["pc"… · entity.updated {"id":"mon.monlair_wolf_a","set":{"looted":"enc.t19"}} · scene.left {"id":"mon.monlair_wolf_b"} · entity.updated {"id":"mon.monlair_wolf_b","set":{"left":{"at":"loc.glassmere.umland.the_scrub_hills_north_of_glassmere.wolf_lair_in_the_hollow_under_the_rock_slab_in_the_dry_gully","minute":830,"turn":20,"leg":false}}} · REJECTED memory:engine_owned_combat  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2936,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["The engine's fights have killed 1 of the she-wolf's (1 still alive here): the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.glassmere.umland.the_scrub_hills_north_of_glassmere.wolf_lair_in_the_hollow_under_the_rock_slab_in_the_dry_gully","atName":"wolf lair in the hollow under the rock slab in the dry gully","focus":null,"missed":[]}
**State:** loc.glassmere.umland.the_scrub_hills_north_of_glassmere.wolf_lair_in_the_hollow_under_the_rock_slab_in_the_dry_gully (wolf lair in the hollow under the rock slab in the dry gully < the scrub hills north of Glassmere) → loc.glassmere.umland.the_scrub_hills_north_of_glassmere.wolf_lair_in_the_hollow_under_the_rock_slab_in_the_dry_gully (wolf lair in the hollow under the rock slab in the dry gully < the scrub hills north of Glassmere); d0 13:50 → d0 13:50; gold 65 hp 79 xp 75 lvl 2 → gold 65 hp 79 xp 55 lvl 3; present ["gray-brown, longer in the leg than any f*[mon.monlair_wolf_a dead]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: system)
**Player (via text):** #assign STR 3 VIT 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points

**System panels:** [SYSTEM // ASSIGN]
STR +3 -> 12
VIT +2 -> 10
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
STR +3 -> 12
VIT +2 -> 10
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"STR","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** loc.glassmere.umland.the_scrub_hills_north_of_glassmere.wolf_lair_in_the_hollow_under_the_rock_slab_in_the_dry_gully (wolf lair in the hollow under the rock slab in the dry gully < the scrub hills north of Glassmere) → loc.glassmere.umland.the_scrub_hills_north_of_glassmere.wolf_lair_in_the_hollow_under_the_rock_slab_in_the_dry_gully (wolf lair in the hollow under the rock slab in the dry gully < the scrub hills north of Glassmere); d0 13:50 → d0 13:50; gold 65 hp 79 xp 55 lvl 3 → gold 65 hp 79 xp 55 lvl 3; present ["gray-brown, longer in the leg than any f*[mon.monlair_wolf_a dead]"]
**Player's next observation:** —


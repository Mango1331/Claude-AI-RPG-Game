# Digest 20261211-061947Z-nu_free_m_v3 (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** i pick mage
*HUD:* {"steps":[],"looks":[{"hud":["class-mage"],"steps":[{"step":"class-mage","ok":false,"problem":"no such control on the screen"}],"note":"\"class-mage\" is no control on the screen (use only the keys listed); nothing was sent"},{"hud":["action-mode=hud_free","action-send"],"steps":[{"step":"action-mode=hud_free","ok":false,"problem":"no such control on the screen"}],"note":"\"action-mode\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* choose the mage class

**System panels:** [SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: MAGE — favored INT +1, WIL +1 · Basic Attack granted (P1)
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Max HP 80 | Max MP 72 | Max STA 100 | Initiative 7
Choose exactly 2 Skills from the Mage Base Pool (for example "Arcane Bolt + Arcane Ward"):
- Arcane Bolt [Offensive] | Cost 10 MP | Range MEDIUM | Raw = 10 + INT × 1.875 + MATK
- Arcane…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION — STEP 2/2]
CLASS SELECTED: MAGE — favored INT +1, WIL +1 · Basic Attack granted (P1)
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Max HP 80 | Max MP 72 | Max STA 100 | Initiative 7
Choose exactly 2 Skills from the Mage Base Pool (for example "Arcane Bolt + Arcane Ward"):
- Arcane Bolt [Offensive] | Cost 10 MP | Range MEDIUM | Raw = 10 + INT × 1.875 + MATK
- Arcane Ward [Defensive] | Cost 10 MP | Effect: create a Barrier with Barrier HP equal to: 6 + (WIL × 1.50). The Barrier absorbs physical or magical damage and lasts until destroyed or until the start of the Mage's next turn.
- Flame Lance [Offensive] | Cost 16 MP | Range LONG | Raw = 16 + INT × 2.375 + MATK
- Arcane Wave [Offensive] | Cost 14 MP | Range MEDIUM AREA chosen band | opponents only, plus explicitly attacked NPC targets; bystanders spared | Raw = 8 + INT × 1.25 + MATK | Effect: Choose a visible target within range. Resolve damage separately against opponents and explicitly attacked NPC targets in that target's Range Band after declared movement; bystanders are spared; no cluster or direction restriction. Other bands are not hit.
- Blink [Utility] | Cost 8 MP | Effect: instantly reposition by up to 1 Range Band to a plausible visible unoccupied position. No attack is included.
- Focused Ward [Defensive] | Cost 14 MP | Effect: create a Barrier with Barrier HP equal to: 10 + (WIL × 2.00). The Barrier absorbs physical or magical damage and lasts until destroyed or until the start of the Mage's next turn.
Starter Gear, equipped when Step 2 is complete: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3).
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** arcane bolt and arcane wave *i say*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pick two starter skills

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Arcane Wave (P1)
STARTER GEAR EQUIPPED: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Mage
HP 80/80 | MP 72/72 | STA 100/100
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Free Stat Points 0
ATK 0 | MATK 10 | DEF 3 (base 1) | MDEF 4 (…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Arcane Wave (P1)
STARTER GEAR EQUIPPED: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Mage
HP 80/80 | MP 72/72 | STA 100/100
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Free Stat Points 0
ATK 0 | MATK 10 | DEF 3 (base 1) | MDEF 4 (base 1) | Initiative 7 (floor(1.5 × AGI))
Active Effects: none | Domain: NOT YET UNLOCKED
Equipment: Simple Traveler's Clothes, Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Carried: Small Pouch | Coin 50 gold
The story begins with your next message: write what Alaric does.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** *i make my way to the adventurers guild*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head to guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"i make my way to the adventurers guild"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The verge gave way to a rutted track, and the track to cobblestones patched with new stone where the old had cracked. Cart wheels ground past, loaded with stinking hides, and the smell followed Alaric most of the way into the city: the sour tang of tan-yards drifting on the morning air, under the woodsmoke of breakfast fires.

Ashbridge opened up ahead. The walls were fieldstone and mortar, tall enough to matter, with a walk along the top and a bored pair of spearmen at the gate who glanced at his staff and looked past him. Inside, the streets were busy with the day's business — a boy hauling buckets, a woman arguing over the price of candles, hammer-noise from a smithy somewhere to the left. A knot of tired men in leather and mail came up the main road from the eastern gate, mud to the knee, one of them carrying something bundle-wrapped he held carefully, and the people at the roadside made way for them without being asked.

He crossed the river on the old stone bridge. The parapet there carried a single blackened beam, dark with age and fire, set upright into the stone like a marker. A hunter ahead of him, a wiry woman with a short bow slung across her back, touched it with two fingers as she passed without breaking stride. On the far side, a squat stone building with a wide door and a signboard took up most of the square: a shield crossed by a spear, painted, and below it the words Adventurers' Guild — Ashbridge Branch.

The doors stood open. Warmth and noise came out — boots on boards, talk, the clink of a kettle. Inside was a long hall with a counter to the right where a broad clerk in Guild grey was writing, a hearth, a scattering of tables, and on the left wall a broad corkboard thick with pinned papers, five of them fresh at eye level, the ink still sharp.

A noticeboard waited, and a morning's worth of work waited with it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.kill_the_adder_at_the_mill_leat","title":"Kill the Adder at the Mill Leat","kind":"guild_contract","client":"Marla Quill, ferrywoman at the Mill Leat","giver":null,"rank":"Novice","level":1,"qtype":… · quest.created {"quest":{"id":"quest.cull_the_bend_wolves","title":"Cull the Bend-Wolves","kind":"guild_contract","client":"Shepherds of the Ashbridge countryside","giver":null,"rank":"Novice","level":3,"qtype":"standard","payout_gold"… · quest.created {"quest":{"id":"quest.drive_out_the_quarry_goblins","title":"Drive Out the Quarry Goblins","kind":"guild_contract","client":"Overseer Brandt of the old Ashbridge quarry","giver":null,"rank":"Novice","level":5,"qtype":"da… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens, Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge","giver":null,"rank":"Novice","level":5,"qtype":"standard"… · quest.created {"quest":{"id":"quest.the_chartermans_lost_ledger","title":"The Charterman's Lost Ledger","kind":"guild_contract","client":"Under-clerk Doss of the Duskreach crown charter office","giver":null,"rank":"Novice","level":1,"…
**World events:** place+ loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge","set":{"populations":[{"anchor":"serpent","species":"banded waterside adder","levels":[1,1]}]}} · place+ loc.ashbridge.umland.the_willow_flats_at_the_river_bend_below_ashbridge (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_willow_flats_at_the_river_bend_below_ashbridge","set":{"populations":[{"anchor":"wolf","species":"grey wolf","levels":[1,3]}]}} · place+ loc.ashbridge.umland.the_disused_ashbridge_quarry_off_the_old_quarry_track (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_disused_ashbridge_quarry_off_the_old_quarry_track","set":{"populations":[{"anchor":"goblin","species":"goblin","levels":[4,7]}]}} · moved → loc.ashbridge.guild_hall · time +15 (travel) · entity+ npc.personguild_clerk_ash guild clerk broad clerk in guild grey writing at t… · scene.entered {"id":"npc.personguild_clerk_ash","band":null} · entity.updated {"id":"npc.personguild_clerk_ash","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_personguild_clerk_as.occupation.ef6be632.t3","s":"npc.personguild_clerk_ash","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"ha… · knowledge.gained {"who…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.personguild_clerk_ash home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** *i walk up to the counter and say* hello my name is alaric and im here to register
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* register at the guild

**Plan:** [[{"seq":1,"type":"guild.register","quote":"hello my name is alaric and im here to register"}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. Registration card dec.pay.t4.1: his own clear words in a message of his, or the card's button ("#pay dec.pay.t4.1"), pay exactly this fee and register him.

**Narrator:** The clerk looked up from his ledger, set the pen down and gave Alaric a once-over — the staff, the robes, the way a man stands when he's new somewhere.

"Morning. Alaric, was it." He reached under the counter without hurry. "Registration's a one-time fee, twenty gold. That gets you in the rolls here at Ashbridge, a Guild plate with your name stamped on it, and the right to take contracts off the board." He laid a plain wooden box on the counter, open to a row of blank steel plates, and a narrow measuring stone beside it like a headstone for very small people.

"The plate shows your Guild rank — you'd start at Novice. That's the Guild's side of things." He tapped the measuring stone once with a fingernail. "This here reads something else. Power rank. What a person actually is, strength-wise, letter F to letter S. The Guild can't grant that or sell it; we just read it, because it decides what contracts you'd be a fool to sign and what you'd be a fool to ignore." He squared the box with the counter edge. "So. Twenty gold, your hand on the stone, and you're a member. You've got the fee on you, or you've got a reason to come back. Which is it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":4,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** knowledge.gained {"who":"npc.personguild_clerk_ash","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i walk up to the counter and say* hello my name is alaric and im here to register\"","who":["pc"],"about":["npc.pers… · pulse.outcome {"v":2,"turn":4,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":904,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.personguild_clerk_ash home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** *i put the twenty gold on the counter and press the pay control*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pay the registration fee

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":{"basis":"total","quote":"the twenty gold"},"quote":"i put the twenty gold on the counter and press the pay control"}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"i put the twenty gold on the counter"},"quote":"i put the twenty gold on the counter and press the pay control"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The clerk counted the coins without drama, swept them into a drawer and slid the measuring stone across the counter.

"Hand flat on it. Doesn't hurt — some say it itches."

It didn't itch. The stone warmed faintly under Alaric's palm, and a dull glow moved through it like a slow swallow. The clerk leaned over, read whatever the glow told him and grunted.

"F. That's the bottom band, and no shame in it — every man here started somewhere." He took a blank plate from the box, set it against the stone, and tapped it twice with his knuckle. Letters rose in the steel where it had been blank: **F**. Then he turned it over, inked a stamp pad with black, and pressed the plate down on a prepared sheet from the register — name, hall, registry number — before he laid it in Alaric's hand.

The plate was dark steel, palm-sized, warm from the stamp. The Guild's shield-and-staff emblem sat on the front with a single **F** beneath it. The rim carried no notches yet.

"Novice, registry number there on the back." The clerk tapped the paper copy and slid it into a ledger. "Board's on the left wall. Novice contracts are the five newest — read before you take one, take it to me, I mark it yours and it's yours. Nobody else's then but yours to finish or fail." He was already looking past Alaric to the next in line, an old half-elf fidgeting at the counter's end with a dead rabbit and a grudge.

"That's you done, Alaric. Anything on that board take your eye, bring it here."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":5}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t5","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.personguild_clerk_ash","about":"f.pc.guild_rank.d0460f90.t5","stance":"knows","source":"witnessed","turn":5,"minute":555} · fact.asserted {"fact":{"id":"f.t5.m10.d1.1","s":"npc.personguild_clerk_ash","p":"registered_alaric","o":"Guild Rank Novice, Power Rank F stamped on his plate","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importa… · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":555,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i put the twenty gold on the counter and press the pay control*\"","who":["pc"],"about":["npc.personguild_clerk_ash… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3402,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.personguild_clerk_ash home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** no thank you *i say and go look at the board*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* look at the questboard

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"no thank you *i say and go look at the board*"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Kill the Adder at the Mill Leat** (1) · counts: grown adder kind, level 1+, killed in his fights anywhere in Ashbridge countryside · 1 kills total · reported individuals L1–1 …

**Narrator:** The board was a slab of cork the size of a barn door, layers deep — old nails, sun-faded corners, paper gone yellow at the edges. The five fresh sheets at eye level were easy to pick out; the ink was black where the rest had faded to brown.

He read. A ferrywoman down at the Mill Leat wanted a banded adder killed in the reeds, a short walk south — forty gold. Shepherds out at the river bend were paying eighty for four grey wolves among the willow flats. The old quarry off the quarry track had goblins in its pits, five of them or more, a hundred and sixty gold for driving them out — though the notice carried a second line in plainer hand: reported goblins level four and up, and the Clerk hadn't been joking about fools and contracts. The Guild itself offered sixty for clearing the first level of the Mossback Warrens, the goblin hill half a day east, its name familiar from talk on the road.

And one odd one, near the bottom: a crown charter under-clerk named Doss had dropped the Guild's borrowed entry ledger somewhere on the roadside verge outside the walls while walking out to copy boundary stones, and forty-five gold waited for whoever found it and brought it back.

Behind him the hall went about its morning — the half-elf's rabbit dispute rumbling on at the counter, a kettle singing, two Veterans in oilskin coats by the hearth arguing over a map weighted with mugs. Nobody paid the new man any mind. The board held still, five chances deep, and the choice was his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.personguild_clerk_ash","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":6,"lines":[{"id":"strike","what":"Primer of… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.kill_the_adder_at_the_mill_leat","quest.cull_the_bend_wolves","quest.drive_out_the_quarry_goblins","quest.clear_mossback_warrens_level_1","quest.the_charterman…
**World events:** place.updated {"id":"loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Kill the Adder at the Mill Leat","tur… · place.updated {"id":"loc.ashbridge.umland.the_willow_flats_at_the_river_bend_below_ashbridge","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull the Bend-Wolves","turn":6,"minute":555}} · place.updated {"id":"loc.ashbridge.umland.the_disused_ashbridge_quarry_off_the_old_quarry_track","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Drive Out the Quarry Goblins","turn":6,"minut… · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens, Level 1","turn":6,"minute":555}} · time +5 (narration) · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":560,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"no thank you *i say and go look at the board*\"","who":["pc"],"about":["npc.personguild_clerk_ash"],"witnesses":["pc… · pulse.outcome {"v":2,"turn":6,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":525,"repaired":fals…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:15 → d0 09:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.personguild_clerk_ash home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via mixed):** *i take the adder contract off the board and bring it to the clerk* this one
*HUD:* {"steps":[{"step":"quest:quest.kill_the_adder_at_the_mill_leat","ok":true}],"looks":null,"problem":null}
*intent:* take the adder job

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.kill_the_adder_at_the_mill_leat","quote":"this one"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Kill the Adder at the Mill Leat" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown adder kind, level 1+, killed in his fights anywhere in Ashbridge countryside; the notice's banded waterside adder at the reeds along the Mill Leat, a short walk south of Ashbridge is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (40 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the sheet, matched it against a ledger page and ruled a line through it in one motion.

"Kill the Adder at the Mill Leat. Yours now." He stamped a slip with the Guild seal — still dull grey, not yet lit with the READY glow it would earn when the work was done — and slid it across the counter along with a short iron stylus. "Sign there. Forty gold on turn-in, at this desk or any Guild front, and the seal tells us when. No trophy wanted, so don't go dragging a snake head through my door."

He glanced at the notice's bottom edge, where a ferrywoman's hand had added a line in slanting letters: *big one, took two ducklings off the raft last week.*

"Ferry road, south side of the leat. Woman named Sella runs the rope-ferry; she'll point you at the reeds where it hunts. It's a snake, not a siege — level one, one of them, and the water's shallow this time of year. Mind your feet in the mud, that's where they lie." He tucked the signed original into a file. "Anything else, you know where I sit."

Behind him the kettle sang on, and the half-elf's rabbit argument had somehow grown to involve a second dead rabbit.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.kill_the_adder_at_the_mill_leat","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.kill_the_adder_at_the_mill_leat","name":"Guild contract slip: Kill the Adder at the Mill Leat","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.kill_the_adder_at_the_mill_leat","s":"pc","p":"accepted_contract","o":"Kill the Adder at the Mill Leat","since":{"turn":7,"minute":560},"until":null,"visibility":"public","importance":0… · knowledge.gained {"who":"npc.personguild_clerk_ash","about":"f.pc.accepted.quest.kill_the_adder_at_the_mill_leat","stance":"knows","source":"witnessed","turn":7,"minute":560} · entity+ npc.ferrywoman ferrywoman runs the rope-ferry on the south side o… · fact.asserted {"fact":{"id":"f.npc_ferrywoman.occupation.7b1c5da9.t7","s":"npc.ferrywoman","p":"occupation","o":"ferrywoman","since":{"turn":7,"minute":560},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · scene.awareness {"id":"npc.personguild_clerk_ash","level":"aware"} · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":560,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i take the adder contract off the board and bring it to the clerk* this one\"","who":["pc"],"about":["npc.persongui… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1670,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 09:20 → d0 09:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.personguild_clerk_ash home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** *i take the slip and make my way to the ferry road south of the leat*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head to the mill leat

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"i take the slip and make my way to the ferry road south of the leat"}]]
**Engine lines to narrator:** 1. GOES — to the reeds along the Mill Leat, a short walk south of Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The south gate gave onto a rutted cart road following the leat, and the morning walk was easy: dew burning off the grass, a Miller's boy driving geese ahead of him with a switch, the mill wheel somewhere ahead turning slow with a sound like a door creaking forever. Halfway down, the road bent with the water and Alaric saw the rope-ferry before he saw the woman — a flat raft riding a sagging hemp line between two timber posts, moored on the south bank, empty.

Sella was mending net by the post, a broad brown woman with river-boots and a knife at her hip, and she looked up when his boots hit the plank landing.

"Guild, then." Not a question; the slip in his hand and a stranger on the ferry road made the sum. She tied off her knot and stood, working her shoulder. "You're after the snake. Good. That's the reeds there —" she pointed upstream along the south bank, where the water shallowed into a brown marsh fringed tall and green for a hundred paces — "it took two ducklings off my raft last week, right off the planks. brazen thing."

She came as far as the mud's edge with him and pointed at a patch of reeds darker and thicker than the rest, maybe forty paces off, where the water lay flat and still between hummocks.

"Water's shin-high out there, mud to the knee in the hollows. It'll be under, not swimming — lies in the soft bottom with just its eyes up, if you can see them at all. Big bands, yellow on black." She wiped her hands on her apron. "Mind the hollows. And if it takes you, punch it under the jaw, don't pull — pulling's what makes them chew."

She stood waiting at the mud's edge, arms folded, plainly minded to watch how the Guild's new hire did his work.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.personguild_clerk_ash","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge · place.updated {"id":"loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge","set":{"known":"visited","visited":{"turn":8,"minute":560}}} · time +60 (travel) · entity+ npc.sella Sella · scene.entered {"id":"npc.sella","band":null} · fact.asserted {"fact":{"id":"f.npc_sella.occupation.6495de40.t8","s":"npc.sella","p":"occupation","o":"ferrywoman","since":{"turn":8,"minute":620},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · knowledge.gained {"who":"npc.sella","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":8,"minute":620} · memory.recorded {"memory":{"id":"m.t8.seen.npc.sella","turn":8,"minute":620,"text":"first saw {pc} at the reeds along the Mill Leat, a short walk south of Ashbridge","who":["npc.sella","pc"],"witnesses":["npc.sella"],"seen":["npc.sella"… · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":620,"text":"the reeds along the Mill Leat, a short walk south of Ashbridge: {pc}: \"*i take the slip and make my way to the ferry road south of the leat*\"","who":["pc"],"a… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fig…
**Turn end:** {"at":"loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge","atName":"the reeds along the Mill Leat, a short walk south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge (the reeds along the Mill Leat, a short walk south of Ashbridge < Ashbridge countryside); d0 09:20 → d0 10:20; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Sella[npc.sella]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** *i wade into the reeds toward the darker patch, watching the mud for any ripple* any sign of it?
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* search the reeds for the adder

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the darker patch of reeds"},"quote":"i wade into the reeds toward the darker patch"},{"seq":2,"type":"activity","kind":"search","what":"the adder in the reeds, watching the mud for any ripple","minutes":null,"until":null,"quote":"watching the mud for any ripple"}]]
**Engine lines to narrator:** 1. MOVES — to the darker patch of reeds, within the reeds along the Mill Leat, a short walk south of Ashbridge: he stays at the reeds along the Mill Leat, a short walk south of Ashbridge; no other place is reached by this step. / 2. SEARCHES the adder in the reeds, watching the mud for any ripple for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 46) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The cold went through his boots at the first step and stayed there. Shin-deep where the reeds thinned, worse where they thickened — his second stride found a hollow and the mud took him to mid-shin, sucking at the leather until he worked his foot free with a wet pop. Reed stalks brushed his sleeves. Somewhere a moorhen clattered off through the stems.

He watched the water. The surface lay scummed with reed-fluff and little brown seeds, broken only by his own wake. No ripples that weren't his. No band of yellow, no smooth V drawn through the still patches, no dark shape eased down into the murk. If the thing was there, it was better than him at this game.

"Not a flicker," he called back.

"Then it's holding still, or it's moved on." Sella had come as far as the first hummock, boots planted on the dry rise, one hand shading her eyes. "It'll not be far from where it ate. Snakes are lazy — they hunt one bank and sleep it off. But if your eyes aren't finding it, it's finding you first."

She crouched, broke a dead branch off the reed fringe, and jabbed it out at the water some twenty paces along the bank, stirring the soft bottom in two hard pokes. Mud boiled up in a slow brown cloud. Nothing rose from it.

"Prodding's how my lads do it," she called. "The fork over by the raft's mine, if you want it — it's how I got the last one, ten year back. Or you can stand there staring at water all morning, Guild's paying you either way."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the adder in the reeds, watching the mud for any ripple","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":46,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.ashbridge.uml…
**World events:** memory.recorded {"memory":{"id":"m.t9.m18.d2.1","turn":9,"minute":620,"text":"Sella prodded the muddy bottom along the bank to drive out the adder, and mentioned her fork by the raft — how she took the last one ten years back.","who":["… · time +30 (activity) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":650,"text":"the reeds along the Mill Leat, a short walk south of Ashbridge: {pc}: \"*i wade into the reeds toward the darker patch, watching the mud for any ripple* any sig… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1093,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge","atName":"the reeds along the Mill Leat, a short walk south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge (the reeds along the Mill Leat, a short walk south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge (the reeds along the Mill Leat, a short walk south of Ashbridge < Ashbridge countryside); d0 10:20 → d0 10:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Sella[npc.sella]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** *i wade over to the raft and grab her fork* the fork it is *i say and head back out to poke the soft bottom near the darker patch*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* take the fork and prod for the adder

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the raft"},"quote":"i wade over to the raft"},{"seq":2,"type":"take","object":{"new":"her fork"},"qty":null,"quote":"grab her fork"},{"seq":3,"type":"go","to":{"scene":"back out to the water, near the darker patch"},"quote":"head back out"},{"seq":4,"type":"use","object":{"new":"the fork"},"qty":null,"quote":"poke the soft bottom near the darker patch"}]]
**Engine lines to narrator:** 1. MOVES — to the raft, within the reeds along the Mill Leat, a short walk south of Ashbridge: he stays at the reeds along the Mill Leat, a short walk south of Ashbridge; no other place is reached by this step. / 2. TAKES — her fork, if it is there (the story decides whether he gets it). / 3. MOVES — to back out to the water, near the darker patch, within the reeds along the Mill Leat, a short walk south of Ashbridge: he stays at the reeds along the Mill Leat, a short walk south of Ashbridge; no other place is reached by this step. / 4. USES, once he has it — her fork: only what the story lets him take (step 2); if he gets none, he uses none.
**Conditionals:** [{"seq":4,"kind":"use","name":"her fork","take":2,"qty":null,"condition":"taken"}]

**Narrator:** The fork leaned against the raft's rail where she'd said: a long two-tined thing, the tines worn bright from years of just this work. He took it — the wood damp, the balance heavier than it looked — and waded back out, mud pulling at every second step, until he stood a dozen paces short of the darker patch.

The first poke sank easy into soft bottom and came up empty, a thin wisp of brown rising from the hole. The second met nothing but water. He shifted his grip, drove the tines down a third time, and felt the difference at once — a firm, smooth resistance, wrong for root, wrong for stone. It shifted under the iron. Gave, then slid away along the tine with a muscular roll.

Then the water broke.

The adder came up out of the mud in a sheet of brown spray not six feet from him — longer than he was tall, bands of yellow on black, and its head already swinging round toward him with the fork still hooked against its body. Its mouth opened over a working of pale hinge-jaws, and it drove itself at him through the shin-deep water in one long ripple, wake closing fast.

Sella's voice cracked flat across the marsh behind him: "There! Mind the jaw—" and then just her boots slapping mud as she came off the dry bank.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t20.her_fork","name":"her fork","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":10,"how":"taken"}}}
**World events:** REJECTED line:schema  · entity+ mon.cradder_mill_leat longer than a man is tall, yellow bands  cr.adder_… · scene.entered {"id":"mon.cradder_mill_leat","band":null} · entity.updated {"id":"mon.cradder_mill_leat","set":{"habitat":"loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge","life_stage":"adult"}} · entity.updated {"id":"mon.cradder_mill_leat","set":{"variation":"strong"}} · entity.updated {"id":"mon.cradder_mill_leat","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":24,"atk":10,"… · scene.position {"id":"mon.cradder_mill_leat","band":"ENGAGED","cover":"none"} · scene.position {"id":"npc.sella","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t10.m20.d6_4.1","s":"mon.cradder_mill_leat","p":"hides_in","o":"the soft muddy bottom of the darker patch near the Mill Leat","since":{"turn":10,"minute":650},"until":null,"visibility":"public","importan… · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":650,"text":"the reeds along the Mill Leat, a short walk south of Ashbridge: {pc}: \"*i wade over to the raft and grab her fork* the fork it is *i say and head back out to… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":1,"places":0,"fight":false…
**Turn end:** {"at":"loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge","atName":"the reeds along the Mill Leat, a short walk south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge (the reeds along the Mill Leat, a short walk south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge (the reeds along the Mill Leat, a short walk south of Ashbridge < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Sella[npc.sella]","longer than a man is tall, yellow bands *[mon.cradder_mill_leat]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via mixed):** *i jab the fork at it as it charges and hit the attack control*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:mage.basic_attack","ok":true},{"step":"aim:mon.cradder_mill_leat","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* start combat and strike the adder

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.basic_attack","target":"mon.cradder_mill_leat","quote":"i jab the fork at it as it charges and hit the attack control"}]]
**Engine lines to narrator:** 

**Narrator:** The fork tines came up as the adder closed — and light answered first. The bolt tore off his staff in a crack of released air and took the snake in the forward third of its body, a punch of blue-white that blew a wet hole through the yellow-banded scale and doubled the creature sideways in the water with a thrash that drenched him to the waist.

It didn't die. It came on anyway, wounded and furious, and its jaw snapped shut on his forearm below the sleeve — a grinding, hinge-jawed bite, teeth like fishhooks sawing through cloth and skin. Fire ran up his arm. He heard Sella shouting something wordless from the bank, and the second lunge caught him higher on the same arm before the snake's own wounded coil betrayed it: the struck body kinked, the grip tore loose, and the adder slid back into the shallows, water streaming brown off its ruined flank, breathing hard through a long open mouth. Its head wove side to side, low, watching him.

Alaric stood shin-deep with the fork in one hand and blood sheeting warm down the other forearm into the leat, the mud gone red-tinged around his boots where the drips landed. His arm throbbed in time with his pulse, deep bites, both of them.

The adder was six feet off, swaying, hurt badly but not done. Behind him, boots slapped through the shallows — Sella, knife out of her belt now, wading with her teeth set, still four paces from him and closing.

The fork was in his hand. The staff hung in its sling across his back. The thing was waiting on him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t11","phase":"ACTIVE","round":2,"order":["mon.cradder_mill_leat","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":… · resource.changed {"id":"pc","resource":"hp","value":66}
**World events:** scene.awareness {"id":"mon.cradder_mill_leat","level":"aware"} · REJECTED position:world_rule  · scene.position {"id":"npc.sella","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t11.m22.d3_3.1","s":"mon.cradder_mill_leat","p":"wounded","o":"badly hurt, blue-white bolt hole through its forward body, still fighting","since":{"turn":11,"minute":650},"until":null,"visibility":"publi… · REJECTED attitude:attitude_social  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1742,"repaired":false,"deltas":4,"rejected":2}
**Turn end:** {"at":"loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge","atName":"the reeds along the Mill Leat, a short walk south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge (the reeds along the Mill Leat, a short walk south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge (the reeds along the Mill Leat, a short walk south of Ashbridge < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 66 xp 0 lvl 1; present ["Sella[npc.sella]","longer than a man is tall, yellow bands *[mon.cradder_mill_leat]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via mixed):** finish it *i say and hit it with an arcane bolt*
*HUD:* {"steps":[{"step":"select-target:mon.cradder_mill_leat","ok":true},{"step":"select-skill:mage.arcane_bolt","ok":true}],"looks":[{"hud":["action:hud_free","select-skill:mage.arcane_bolt","select-target:mon.cradder_mill_leat","action-send"],"steps":[{"step":"action:hud_free","ok":false,"problem":"no such control on the screen"}],"note":"\"action:hud_free\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* kill the adder

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.cradder_mill_leat","quote":"finish it *i say and hit it with an arcane bolt*"}]]
**Engine lines to narrator:** 

**Narrator:** The bolt struck the adder in the open, weeping mouth. There was a crack of released air, a flash through the hinge-jaws — and the long body flung itself sideways in a last convulsion, churning the shallows brown, then lay still. Water pushed flat around it. The yellow bands began to seep out of true as the coils slowly settled in the mud.

Sella waded the last few paces and stood over the thing with her knife still out, breathing hard through her nose. She prodded the coil with the flat of the blade. Nothing. She put the knife away.

"Well struck," she said, not loudly. Her eyes went to his forearm, then to his bleeding hand. "That arm wants washing and binding — there's a clean spring run by the raft, better than leat water. And a strip of boiled linen inside the ferry hut. You look like a man the Guild sent, so I'll not ask twice: come sit a moment. The leat took two ducklings off me; it owes a debt."

She turned for the bank, then paused, looking back at him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":62} · entity.status {"id":"mon.cradder_mill_leat","status":"dead"} · xp.changed {"id":"pc","xp":75,"amount":75,"reason":"Combat XP (Banded Waterside Adder A 75)"} · skill.progress {"id":"pc","skill":"mage.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t11","key":"fight:enc.t11:mage.basic_attack"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t11","key":"fight:enc.t11:mage.arcane_bolt"} · encounter.ended {"id":"enc.t11","summary":{"defeated":["mon.cradder_mill_leat"],"escaped":[],"xp_awarded":75,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":… · object.created {"object":{"id":"obj.loot.banded_waterside_adder.skin.f","name":"F-Rank Banded Waterside Adder Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn"… · object.created {"object":{"id":"obj.loot.banded_waterside_adder.fang.f","name":"F-Rank Banded Waterside Adder Fang","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn"… · object.created {"object":{"id":"obj.loot.banded_waterside_adder.venom.f","name":"F-Rank Banded Waterside Adder V…
**World events:** fact.asserted {"fact":{"id":"f.mon.cradder_mill_leat.status.t12","s":"mon.cradder_mill_leat","p":"status","o":"dead","since":{"turn":12,"minute":650},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"en… · knowledge.gained {"who":"pc","about":"f.mon.cradder_mill_leat.status.t12","stance":"knows","source":"witnessed","turn":12,"minute":650} · knowledge.gained {"who":"npc.sella","about":"f.mon.cradder_mill_leat.status.t12","stance":"knows","source":"witnessed","turn":12,"minute":650} · entity.updated {"id":"npc.sella","set":{"wary":{"turn":12,"minute":650,"encounter":"enc.t11"}}} · memory.recorded {"memory":{"id":"m.enc.t11","turn":12,"minute":650,"text":"Fight at the reeds along the Mill Leat, a short walk south of Ashbridge: {pc} (Basic Attack, Arcane Bolt) vs the longer than a man is tall, yellow bands  — kille… · entity.updated {"id":"mon.cradder_mill_leat","set":{"looted":"enc.t11"}} · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t12.m24.d2.1","turn":12,"minute":650,"text":"Sella watched {pc} strike the adder dead and offered him water, linen and a seat at her ferry hut, saying the leat owed her a debt for two ducklings it took… · fact.asserted {"fact":{"id":"f.t12.m24.d3_2.1","s":"npc.sella","p":"invites","o":"Alaric to wash and bind his arm at the ferry hut by the clean spring run","since":{"turn":12,"minute":650},"until":null,"visibility":"public","importanc… · extract.applied {"version":"extract-6.0-exp-ar…
**Turn end:** {"at":"loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge","atName":"the reeds along the Mill Leat, a short walk south of Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge (the reeds along the Mill Leat, a short walk south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge (the reeds along the Mill Leat, a short walk south of Ashbridge < Ashbridge countryside); d0 10:50 → d0 10:50; gold 30 hp 66 xp 0 lvl 1 → gold 30 hp 66 xp 75 lvl 1; present ["Sella[npc.sella]","longer than a man is tall, yellow bands *[mon.cradder_mill_leat dead]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via mixed):** thanks *i take the linen and follow her to the spring to wash my arm*
I take "strip of boiled linen" from the ground.
I take "clean spring run by the raft" from the ground.
*HUD:* {"steps":[{"step":"draft:I take \"strip of boiled linen\" from the ground.","ok":true},{"step":"draft:I take \"clean spring run by the raft\" from the ground.","ok":true}],"looks":null,"problem":null}
*intent:* wash and bind the arm

**Plan:** [[{"seq":1,"type":"take","object":"obj.t24.strip_of_boiled_linen","qty":1,"quote":"I take \"strip of boiled linen\" from the ground."},{"seq":2,"type":"go","to":{"new":"the clean spring run by the raft"},"guide":"npc.sella","quote":"i take the linen and follow her to the spring to wash my arm"},{"seq":3,"type":"use","object":"obj.t24.clean_spring_run_by_the_raft","qty":1,"quote":"to wash my arm"}]]
**Engine lines to narrator:** 1. TAKES — strip of boiled linen along. / 2. GOES — to the clean spring run by the raft, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with Sella leading him: if Sella does not go with him in this reply, he stays at the reeds along the Mill Leat, a short walk south of Ashbridge. / 3. NOT DONE — "to wash my arm": it was to follow at the end of his way of step 2, which goes only with Sella leading him. Whether that happens is the story's; this step is his own decision again once he is there. Nothing of it was booked; do not tell it as done.

**Narrator:** Sella led him up the bank the way she'd come, boots squelching, one hand steadying herself on the rope-windlass post of the raft. "Mind the plank end," she threw back, and it was worth minding — the last yard of mud had swallowed a boot to the ankle before, by the look of the churned edge.

The spring ran cold and quick out of a low shelf of stone behind the ferry hut, feeding a shallow stone basin someone had set in the ground long ago and patched twice with grey mortar. Ferns grew thick along the run. The hut itself was small and low, driftwood-grey, with eel traps stacked against one wall and a bench by the door worn smooth as a table.

"Sit where you like," Sella said, ducking inside. She came back out with a clay cup, filled it at the basin, drank, then filled it again and set it on the bench beside him. "Water's good. Better than the leat, any rate."

She looked him over once — the robe sleeve stiffening dark where the bites had bled, the fork still in his hand — and went on before anything could settle between them. "Ten years I've worked this crossing. Previous one took my father's thumb and got away. I keep the fork by the raft on the chance." She jerked her chin at the shallows behind them, where the dead adder's coil still showed dark in the reeds. "That's why the notice's up. Guild paid a man two winters back for a smaller one and he never saw it."

She wiped her palms on her apron and stood a moment, as if deciding something. "Right, then. Wash what wants washing and I'll see if the linen's enough, or whether you'll want the hut needle besides. And—" her eyes went to the plate at his belt, the Guild seal on it, "—you'll want that slip stamped before the clerk closes. Guild don't pay on the snake alone."

The basin water ran cold over the bank's edge, waiting. The linen was still in his hand, dry against the wet of his arm.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t24.strip_of_boiled_linen","to":{"entity":"pc"}} · resource.changed {"id":"pc","resource":"mp","value":62,"why":"travel","fraction":5400} · object.created {"object":{"id":"obj.t26.clean_spring_run_by_the_raft","name":"clean spring run by the raft","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.ashbridge.umland.the_reeds_along_the_mill_lea…
**World events:** REJECTED object.new:pc_inventory  · place+ loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge.clean_spring_run_by_the_raft (site, parent loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge) · entity.updated {"id":"npc.sella","set":{"at":"loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge"}} · moved → loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge.clean_spring_run_by_the_raft · time +15 (travel) · place+ loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge.ferry_hut (site, parent loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge) · place.updated {"id":"loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge.ferry_hut","set":{},"report":{"by":null,"how":"seen","where":null,"turn":13,"minute":665}} · scene.entered {"id":"npc.sella","band":null} · entity.updated {"id":"npc.sella","set":{"at":"loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge.clean_spring_run_by_the_raft"}} · fact.asserted {"fact":{"id":"f.t13.m26.d4_2.1","s":"npc.sella","p":"lore","o":"ten years ferrying this crossing; a previous adder took her father's thumb and got away, and the Guild once paid a man for a smaller snake","since":{"turn"… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t13.m26.d7_3.1","turn":13,"minute":665,"text":"…
**Turn end:** {"at":"loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge.clean_spring_run_by_the_raft","atName":"clean spring run by the raft","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge (the reeds along the Mill Leat, a short walk south of Ashbridge < Ashbridge countryside) → loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge.clean_spring_run_by_the_raft (clean spring run by the raft < the reeds along the Mill Leat, a short walk south of Ashbridge); d0 10:50 → d0 11:05; gold 30 hp 66 xp 75 lvl 1 → gold 30 hp 66 xp 75 lvl 1; present ["Sella[npc.sella]"]
**Player's next observation:** the take control mangled my words into the input last turn

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** *i wash the bites at the basin and wrap the linen round my arm*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* wash and bind the arm

**Plan:** [[{"seq":1,"type":"use","object":"obj.t26.clean_spring_run_by_the_raft","qty":1,"quote":"i wash the bites at the basin"},{"seq":2,"type":"use","object":"obj.t24.strip_of_boiled_linen","qty":1,"quote":"wrap the linen round my arm"}]]
**Engine lines to narrator:** 1. USES HERE — clean spring run by the raft, where it is: using it does not make it his, and it stays where it lies; the story tells what it achieves. / 2. USES — strip of boiled linen (a tool: it stays with him, not used up; the story tells what it achieves). Using it gives him no Skill, no Learning Progress and no new ability or power: the engine books those, and it booked none here.

**Narrator:** The cold bit first, then settled. He worked the sleeve back and let the spring run over the two bites, the water carrying the blood off in thin red threads that wound through the fern roots and vanished. The punctures were deep but clean-edged, and the cold took some of the throb out of them. When he pulled his arm out the bleeding had eased to a slow ooze.

The linen unrolled stiff, smelling faintly of the boiling. He wound it round the forearm twice, tucked the end, and tested the grip of his hand. It held.

Sella had watched the last of it from the bench, clay cup in her own hands now. "Neat enough," she allowed, and nodded at the wrapped arm. "Deeper than it looks, those bites. The one that had my father couldn't let go of the sleeve; we had to kill it on him." She drained the cup and stood, boots ringing on the plank beside the bench. "You'll want Ashbridge and the clerk before noon, if the mud lets you. Road's the way you came."

She paused by the raft, one hand on the rope, and looked back at him — the fork lying where he'd set it down, the dark coil still showing in the reeds behind.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t14.m28.d1.1","turn":14,"minute":665,"text":"Sella watched {pc} wash and bind the adder bites, called it 'neat enough', and told how an adder once took her father's sleeve before they killed it on him;… · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":665,"text":"clean spring run by the raft: {pc}: \"*i wash the bites at the basin and wrap the linen round my arm*\"","who":["pc"],"about":["npc.sella"],"witnesses":["pc"]… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1685,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge.clean_spring_run_by_the_raft","atName":"clean spring run by the raft","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge.clean_spring_run_by_the_raft (clean spring run by the raft < the reeds along the Mill Leat, a short walk south of Ashbridge) → loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge.clean_spring_run_by_the_raft (clean spring run by the raft < the reeds along the Mill Leat, a short walk south of Ashbridge); d0 11:05 → d0 11:05; gold 30 hp 66 xp 75 lvl 1 → gold 30 hp 66 xp 75 lvl 1; present ["Sella[npc.sella]"]
**Player's next observation:** last turn the ground take control mangled my words into the input, so i avoid it

## Turn 15 (chat 29/30, reply: narrator)
**Player (via mixed):** good luck with the crossing sella *i say and head back along the road to ashbridge*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* head back to the guild and turn in the quest

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","quote":"head back along the road to ashbridge"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Same to you, and a quick hand at the clerk's," Sella called after him, and then the bend of the leat took her voice and left the wind.

The road north was dry-topped after the reed mud, a cart track worn between hedgerows, and the sun had climbed high enough to warm his shoulders through the robe. He passed a boy driving two goats the other way, who gave him the once-over and a nod; later, an old man with a bundle of cut hazel, who did not. Somewhere behind the hedges a smith's hammer kept up its slow beating, and it grew louder as the road met the river.

Ashbridge came out of the trees as roofline first, smoke hanging over it, then the wall with its two gate towers, then the bridge itself — a broad stone span with the water sliding between its piers brown and quick. Carts creaked onto the far end of it. The market square beyond was at full noon: hawkers shouting, the smell of frying fish and wet sawdust, a knot of hired spears laughing outside a cellar door.

Set into the bridge's parapet, close by where the hunters' path met it, a blackened old beam was mortared fast, dark as if it had been pulled from a fire. A woman with a basket passed and — without breaking stride — brushed two fingers across it, the way another person might touch a post they always touch.

The Guild hall stood across the square from the bridge, a plain stone front with the Guild's mark cut above the door and the door standing open to the cool inside. Behind the counter, a broad clerk in Guild grey was bent over a ledger, pen scratching.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":66,"why":"travel","fraction":3000}
**World events:** moved → loc.ashbridge · time +60 (travel) · scene.entered {"id":"npc.personguild_clerk_ash","band":null} · entity.updated {"id":"npc.personguild_clerk_ash","set":{"at":"loc.ashbridge"}} · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":725,"text":"Ashbridge: {pc}: \"good luck with the crossing sella *i say and head back along the road to ashbridge*\"","who":["pc"],"about":["npc.personguild_clerk_ash"],"… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1792,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.the_reeds_along_the_mill_leat_a_short_walk_south_of_ashbridge.clean_spring_run_by_the_raft (clean spring run by the raft < the reeds along the Mill Leat, a short walk south of Ashbridge) → loc.ashbridge (Ashbridge < Duskreach); d0 11:05 → d0 12:05; gold 30 hp 66 xp 75 lvl 1 → gold 30 hp 66 xp 75 lvl 1; present ["guild clerk[npc.personguild_clerk_ash home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** *i walk into the guild hall and up to the clerk*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* turn in the adder quest

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"i walk into the guild hall"},{"seq":2,"type":"go","to":{"scene":"up to the clerk"},"needs":1,"quote":"up to the clerk"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. MOVES — to up to the clerk, within Adventurers' Guild hall, Ashbridge: he stays at Adventurers' Guild hall, Ashbridge; no other place is reached by this step.

**Narrator:** The hall swallowed the market noise at the door. Inside it was cooler, stone-floored, lit by a high window; two other adventurers sat on a bench against the wall, one with a bandaged hand, both waiting their turn. The smell was ink and old paper and, faintly, someone's boots fresh off the road.

The clerk finished his line before he looked up. When he did, recognition came at once.

"Alaric. Back quick." He set the pen down across the ledger and took him in properly — the mud on the hem of the robe, the wrapped forearm with its faint dark stain. His eyes came back up. "The leat, I take it. You look like you stood in the reeds, and that arm's not from the road."

Behind him the board in its frame still showed the day's papers, the adder's slip already gone from it. He reached for a drawer out of habit, then paused, hand resting on it, and looked at Alaric with the mild patience of a man who had done this a thousand times.

"So. Is it done, and are you turning it in — or is it half done, and you're here for something else?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":67,"why":"travel","fraction":2400}
**World events:** moved → loc.ashbridge.guild_hall · time +15 (travel) · REJECTED answer:schema  · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":740,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i walk into the guild hall and up to the clerk*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"loca… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1784,"repaired":false,"deltas":0,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:05 → d0 12:20; gold 30 hp 66 xp 75 lvl 1 → gold 30 hp 66 xp 75 lvl 1; present []
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via mixed):** its done *i hold out the wrapped arm with a grin* one adder less in the reeds
*HUD:* {"steps":[{"step":"tab-quests","ok":true}],"looks":null,"problem":null}
*intent:* turn in the adder quest

**Plan:** [[{"seq":1,"type":"quest.turn_in","quest":"quest.kill_the_adder_at_the_mill_leat","partial":null,"quote":"its done *i hold out the wrapped arm with a grin* one adder less in the reeds"}]]
**Engine lines to narrator:** 1. TURNS IN — "Kill the Adder at the Mill Leat": the world has established the contract outcome; the Guild accepts the turn-in and pays 40 gold. Wallet 70 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** "Done," the clerk repeated, and pulled the ledger toward him. "Let's see it, then — the slip's enough."

The contract slip came out of Alaric's pouch with the READY seal still warm-dark on its face. The clerk held it a moment, tilted it toward the window light, then drew a steel punch from the drawer and pressed the Guild's closing mark through the paper with a soft click. Ink, a stamp in the ledger, a line written in a quick sure hand.

"Kill the Adder at the Mill Leat. Closed." He counted out coins from the strongbox behind him — heavy gold, forty of them, stacked in two rows on the counter's worn wood — and pushed the pile across with the flat of his hand. "Forty, as posted."

Then his eye went back to the arm. "And that's not from winning, is it. It got a piece of you." He didn't make a sermon of it; he merely nodded at the bench against the wall, where the man with the bandaged hand sat. "There's a woman two doors down sells a salve that keeps a bite from fouling. Cheap. Worth it, if the water got into the punctures."

He dipped his pen again, then glanced up once more. "Big one, was it? Properly big? The last fellow who collected on that leat brought in a skin a hand span shorter than the story he told."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 40 · transaction.completed {"to":"pc","from":"guild","gold":40,"for":"Kill the Adder at the Mill Leat","quest":"quest.kill_the_adder_at_the_mill_leat","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":190,"amount":115,"reason":"Quest XP: Kill the Adder at the Mill Leat","quest":"quest.kill_the_adder_at_the_mill_leat"} · level.up {"id":"pc","level":2,"xp_after":90,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.kill_the_adder_at_the_mill_leat","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":1}
**World events:** fact.asserted {"fact":{"id":"f.pc.completed.quest.kill_the_adder_at_the_mill_leat","s":"pc","p":"completed_contract","o":"Kill the Adder at the Mill Leat","since":{"turn":17,"minute":740},"until":null,"visibility":"public","importance… · thread.set {"thread":{"id":"thread.t17.1","text":"A woman two doors down from the Guild hall sells a cheap salve that keeps a bite from fouling — worth it if water got into the punctures","kind":"rumor","status":"open","since":{"tu… · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":740,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"its done *i hold out the wrapped arm with a grin* one adder less in the reeds\"","who":["pc"],"about":[],"witnesse… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1593,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:20 → d0 12:20; gold 30 hp 66 xp 75 lvl 1 → gold 70 hp 66 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via mixed):** properly big enough *i say with a grin* ill take a look at that salve
*HUD:* {"steps":[{"step":"tab-sheet","ok":true}],"looks":null,"problem":null}
*intent:* look at the sheet to spend stat points

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Half a story's still a snake," the clerk said, and went back to his ledger. "Two doors toward the bridge. Green pestle painted on the shutter. Can't miss it."

Outside the noon square had shifted a little — the fried-fish cart moved, two dogs patrolled under the tables for scraps. Two doors toward the bridge stood a narrow shopfront with a green pestle daubed on the shutter, its door propped open with a barrel stave. Inside it smelled of beeswax and dried yarrow, bundles hanging from the low beams, jars in ordered rows on a shelf sanded pale with handling.

The woman behind the counter was small and grey-streaked, sleeves rolled to the elbow, hands stained faintly yellow from years of the trade. She was grinding something in a mortar when Alaric came in, and finished the stroke before she looked up.

"Hall just paid you," she said, nodding at the fresh coin's presence without asking how she knew — the clerk's business came through this door more than anywhere else on the street. Then her eye found the wrapped forearm, and she set the pestle down.

"Adder? Leat?" She beckoned with two fingers. "Show me. If the water got in, salve's the cheap part and the drawing draught behind it isn't, so we'd best know now." She reached for a jar as she spoke, thumbing the lid loose. "Small jar's five gold, last you most of a season. Bites want it twice a day, morning and night, till the punctures close clean."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t36.3","seller":"npc.psalve_seller","at":"loc.ashbridge.guild_hall","status":"open","canon":false,"turn":18,"lines":[{"id":"l1","what":"small jar of adder-bite salve","kind":"goods","service":null,"…
**World events:** place+ loc.ashbridge.the_salve_shop_with_the_green_pestle_shutter_two_doors_toward_the_bridge (site, parent loc.ashbridge) · place.updated {"id":"loc.ashbridge.the_salve_shop_with_the_green_pestle_shutter_two_doors_toward_the_bridge","set":{},"report":{"by":null,"how":"seen","where":null,"turn":18,"minute":740}} · overreach.noted {"kind":"travel","what":"the reply took Alaric to the salve shop with the green pestle shutter, two doors toward the bridge without a step of his"} · entity+ npc.psalve_seller salve seller small, grey-streaked woman, yellow-st… · scene.entered {"id":"npc.psalve_seller","band":null} · fact.asserted {"fact":{"id":"f.npc_psalve_seller.occupation.6a672f16.t18","s":"npc.psalve_seller","p":"occupation","o":"salve seller","since":{"turn":18,"minute":740},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · fact.asserted {"fact":{"id":"f.t18.m36.d3_2.1","s":"npc.psalve_seller","p":"works_at","o":"the salve shop with the green pestle shutter two doors toward the bridge","since":{"turn":18,"minute":740},"until":null,"visibility":"public","… · fact.asserted {"fact":{"id":"f.t18.m36.d4_3.1","s":"npc.psalve_seller","p":"gets_guild_hall_news","o":"the clerk's business comes through her door","since":{"turn":18,"minute":740},"until":null,"visibility":"public","importance":0.5,"… · thread.set {"thread":{"id":"thread.t17.1","text":"A woman two doors down from the Guild hall sells a cheap salve that keeps a bit… — she is found: small grey-streaked wo…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the reply took Alaric to the salve shop with the green pestle shutter, two doors toward the bridge without a step of his); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:20 → d0 12:20; gold 70 hp 66 xp 90 lvl 2 → gold 70 hp 66 xp 90 lvl 2; present ["salve seller[npc.psalve_seller]"]
**Player's next observation:** i still have 5 free stat points to spend with #assign

## Turn 19 (chat 37/38, reply: narrator)
**Player (via mixed):** *i unwound the linen enough to show her the punctures* aye adder small jar please
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":null,"problem":null}
*intent:* buy the small jar of salve

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t36.3","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"small jar please"}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The woman leaned over the unwound linen, tilting his forearm toward the window light with two stained fingers under the wrist. She didn't touch the punctures themselves.

"Four," she counted, half to herself. "Clean spacing. You kept your arm out of the mud when it took you, at least." Her thumbnail hovered a hair's breadth above the widest one, watching for the swelling around it. "No heat in the skin yet. If you'd waded about half the day with leat water in these, I'd be selling you the draught instead."

She let the arm go, thumbed the lid off the jar she'd reached for, and turned it so he could see: a pale green grease, firm at the bottom of the little pot, smelling of wax and something sharper underneath, like crushed rue. She scooped a fingertip's worth and rubbed it between thumb and forefinger until it softened.

"Twice a day. Work it into the punctures, don't just lay it on top — it's the depth that fouls. Rewrap clean if you've linen to spare." She set the jar on the counter between them and put her thumb back in the mortar, but her eyes stayed on him, the flat appraising look of a woman who had sold salves to a hundred freshly paid adventurers and priced them accordingly. "Five gold, the jar. And you'll want to keep it from freezing in winter or it goes grainy."

Outside, the square's noise came and went with the door's swinging. Behind the counter a kettle muttered on a small iron stove, and she glanced at it once, as if remembering tea she meant to pour.

"So," she said. "Is it bought, or are you thinking it over?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t19.m38.d1.1","turn":19,"minute":740,"text":"The salve seller examined {pc}'s adder punctures, appraised him coolly as a freshly paid adventurer, and left the five-gold jar on the counter awaiting his … · memory.recorded {"memory":{"id":"m.t19.m38.ep","turn":19,"minute":740,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i unwound the linen enough to show her the punctures* aye adder small jar please\"","who":["pc"],"about":["npc.ps… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1767,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:20 → d0 12:20; gold 70 hp 66 xp 90 lvl 2 → gold 70 hp 66 xp 90 lvl 2; present ["salve seller[npc.psalve_seller]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via mixed):** aye bought *i count out the five gold and take the jar*
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":null,"problem":null}
*intent:* buy the small jar of salve

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t36.3","lines":["l1"],"qty":null,"agreed_gold":5,"party_words":null,"price_evidence":{"basis":"total","quote":"Five gold, the jar"},"quote":"aye bought *i count out the five gold and take the jar*"}],[{"seq":1,"type":"offer.accept","offer":"offer.t36.3","lines":["l1"],"qty":null,"agreed_gold":null,"party_words":null,"price_evidence":null,"quote":"aye bought *i count out the five gold and take the jar*"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — small jar of adder-bite salve for 5 gold; he pays the salve seller.

**Narrator:** The coins rang on the counter and she swept them into her apron pocket with one motion, the jar already going into a small paper twist she'd had ready — the woman's habit, clearly, from long practice.

"There." She pushed the twist toward him. "Keep it from the stove and the frost, and don't dig your fingers in dirty — wax spoils."

She turned back to her mortar before the transaction was a heartbeat old, giving the pestle a few slow turns, and added without looking up, "The ferrywoman will have said twice a day and so did I, so you've no excuse. Water bit you once already this season."

The kettle muttered on behind the counter, her next customer being nobody yet. Through the propped door the square carried on its midday noise — a cart rumbling past, dogs, the fish seller's cries gone higher-pitched with heat. The jar sat light in the paper twist, cool and firm, and his pouch now weighed sixty-five gold.

Outside, the street ran back toward the square, the bridge road, and the Guild hall with its board.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t36.3","lines":["l1"],"gold":5,"seller":"npc.psalve_seller"} · coin pc -5 · object.created {"object":{"id":"obj.t39.small_jar_of_adder_bite_salve","name":"small jar of adder-bite salve","kind":"item","stack":false,"qty":1,"unit":null,"use":"consumable","profile":null,"holder":{"entity":"pc"},"marks":[],"for_qu… · offer.closed {"id":"offer.t36.3","status":"accepted"}
**World events:** memory.recorded {"memory":{"id":"m.t20.m40.ep","turn":20,"minute":740,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"aye bought *i count out the five gold and take the jar*\"","who":["pc"],"about":["npc.psalve_seller"],"witnesses":… · pulse.outcome {"v":2,"turn":20,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1863,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:20 → d0 12:20; gold 70 hp 66 xp 90 lvl 2 → gold 65 hp 66 xp 90 lvl 2; present ["salve seller[npc.psalve_seller]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: system)
**Player (via text):** #assign int 3 vit 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points

**System panels:** [SYSTEM // ASSIGN]
INT +3 -> 9
VIT +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
INT +3 -> 9
VIT +2 -> 7
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"INT","amount":3} · stat.assigned {"id":"pc","stat":"VIT","amount":2}
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:20 → d0 12:20; gold 65 hp 66 xp 90 lvl 2 → gold 65 hp 66 xp 90 lvl 2; present ["salve seller[npc.psalve_seller]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player (via text):** *i pocket the jar and head back to the guild to look at the board* thanks again
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* go back to the guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"head back to the guild to look at the board"},{"seq":2,"type":"board.read","rank":null,"quote":"look at the board"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he is already at Adventurers' Guild hall, Ashbridge. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Cull the Bend-Wolves** (4) · counts: grown wolf kind, level 1+, killed in his fights anywhere in Ashbridge countryside · 4 kills total · reported individuals L1–3 · kills are a total contract goal, no…

**Narrator:** "Aye," she said, already halfway into her grinding again. "Mind it twice a day."

The hall was cooler than the square, stone underfoot and that dry record-smell of wax and old paper. The clerk glanced up at the door's swing, saw it was only him, and went back to a ledger. Nobody paid him any mind beyond that.

The Novice board stood where it had stood that morning, the same few papers on it under their nails, the adder notice gone to a stamped COMPLETED that someone had crossed with a thick line. He read.

Four notices. Wolves down at the river bend, a cull of four grown grey beasts off the willow flats, shepherds paying eighty gold. A goblin job at the old quarry — five of the creatures, level four and up by the report, which the board itself flagged as above a man of his standing. Two hundred and some gold on that one, but the paper said what it said. A Guild-posted delving notice for Mossback Warrens, level one, sixty gold — the mossy hill half a day east, the entry ledger kept here under a crown charter. And a small honest job: an under-clerk named Doss had dropped the charter office's borrowed ledger somewhere on the roadside verge outside the walls while he walked out copying boundary stones, and forty-five gold waited on finding it on that verge and carrying it back.

Behind him the hall carried on its midday business — a pair of boots clattering down the inner stair, someone laughing by the hearth end, the clerk turning a page.

The board waited. Nothing on it said his name.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_the_bend_wolves","quest.drive_out_the_quarry_goblins","quest.clear_mossback_warrens_level_1","quest.the_chartermans_lost_ledger"]}
**World events:** scene.left {"id":"npc.psalve_seller"} · entity.updated {"id":"npc.psalve_seller","set":{"at":"loc.ashbridge.guild_hall","away":{"where":null,"since":740}}} · memory.recorded {"memory":{"id":"m.t21.m44.ep","turn":21,"minute":740,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i pocket the jar and head back to the guild to look at the board* thanks again\"","who":["pc"],"about":[],"witnes… · pulse.outcome {"v":2,"turn":21,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2381,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:20 → d0 12:20; gold 65 hp 66 xp 90 lvl 2 → gold 65 hp 66 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player (via mixed):** the ledger job suits me *i take the notice and sign it out*
*HUD:* {"steps":[{"step":"quest:quest.the_chartermans_lost_ledger","ok":true}],"looks":null,"problem":null}
*intent:* take the ledger quest

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.the_chartermans_lost_ledger","quote":"the ledger job suits me *i take the notice and sign it out*"}]]
**Engine lines to narrator:** 1. ACCEPTS — "The Charterman's Lost Ledger" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: The charter office's entry ledger is recovered from the public roadside verge outside Ashbridge and returned to the Adventurers' Guild hall.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (RECOVER charter office entry ledger (lost at: public roadside verge outside Ashbridge; found anywhere, it counts)). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (45 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the notice down with him and laid it flat on the counter, ink and blotter already at hand. He wrote Alaric's entry in the ledger's day column, dipped the seal stamp, and pressed it into the contract slip without ceremony.

"The Charterman's Lost Ledger," he read back, flat-voiced. "Verge outside the walls, southside road where the under-clerk Doss walked out copying stones. Find the ledger, carry it back here. Forty-five on delivery." He held out the slip — a pale paper with the Guild seal still warm and tacky at its foot. "The road verge runs wide and folk tramp it, but a ledger bound in board leather doesn't walk off on its own. Unless it rained hard since yesterday, look where the grass grew long enough to hide a dropped thing."

He blew on the ink of his own ledger and turned a page.

"Anything else found on that verge stays found," he added, eyes on the column. "The charter office only wants its book."

Outside the light had gone hard and white past noon. The southside road waited beyond the gate, dry underfoot from what the weather had been.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.the_chartermans_lost_ledger","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.the_chartermans_lost_ledger","name":"Guild contract slip: The Charterman's Lost Ledger","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["que…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.the_chartermans_lost_ledger","s":"pc","p":"accepted_contract","o":"The Charterman's Lost Ledger","since":{"turn":22,"minute":740},"until":null,"visibility":"public","importance":0.7,"ha… · scene.entered {"id":"npc.personguild_clerk_ash","band":null} · entity.updated {"id":"npc.personguild_clerk_ash","set":{"at":"loc.ashbridge.guild_hall"}} · scene.awareness {"id":"npc.personguild_clerk_ash","level":"aware"} · knowledge.gained {"who":"npc.personguild_clerk_ash","about":"f.pc.accepted.quest.the_chartermans_lost_ledger","stance":"knows","source":"witnessed","turn":22,"minute":740} · memory.recorded {"memory":{"id":"m.t22.m46.ep","turn":22,"minute":740,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"the ledger job suits me *i take the notice and sign it out*\"","who":["pc"],"about":["npc.personguild_clerk_ash"],… · pulse.outcome {"v":2,"turn":22,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1102,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 12:20 → d0 12:20; gold 65 hp 66 xp 90 lvl 2 → gold 65 hp 66 xp 90 lvl 2; present ["guild clerk[npc.personguild_clerk_ash home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player (via text):** *i take the slip and head out the south gate to the verge*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* go search the roadside verge

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.verge","quote":"i take the slip and head out the south gate to the verge"}]]
**Engine lines to narrator:** 1. GOES — to public roadside verge outside Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The south gate let him out past a couple of drovers arguing over a lame ewe, and the road ran wide and dry toward the south fields. Cart ruts and hoof churn had worn the verge itself down to bare dirt near the gate, but further out the traffic thinned and the grass stood up green on both sides, long enough in patches to hide a dropped boot, let alone a book.

Farm work went on around him without much fuss — a boy scaring crows off a strip of barley, smoke from a chimley somewhere off the fields, the road itself mostly empty at midday. The heat pressed down on the backs of his hands where the sun caught them.

By the time the walls had shrunk behind him to a grey line, the verge was the thing: a broad stretch of rough ground where carters had cut the corner wide, beaten paths braiding through it, tall grass either side. It ran on ahead of him along the road, a good few hundred paces of it, from the last field gate to where the copy of boundary stones would have had Doss walking and copying.

Nothing so large as a ledger bound in board leather showed from the road itself — he'd have seen that plain. But the grass hid its own business, and a dropped thing could lie anywhere in that green tangle, or under the shade of the single big hawthorn that stood midway along, its low branches thick with older, drier grass at the base where nothing grazed.

The sun sat high and hot on all of it. The verge waited, wide and ordinary, needing only eyes and hands on the ground.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":68,"why":"travel","fraction":3600}
**World events:** moved → loc.ashbridge.verge · time +15 (travel) · memory.recorded {"memory":{"id":"m.t23.m48.ep","turn":23,"minute":755,"text":"public roadside verge outside Ashbridge: {pc}: \"*i take the slip and head out the south gate to the verge*\"","who":["pc"],"about":[],"witnesses":["pc"],"see… · pulse.outcome {"v":2,"turn":23,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":824,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 12:20 → d0 12:35; gold 65 hp 66 xp 90 lvl 2 → gold 65 hp 66 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player (via text):** *i start at the hawthorn and search the long grass around its base, then work my way along the verge toward the boundary stones*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* search the verge for the ledger

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the long grass around the hawthorn, then along the verge toward the boundary stones","minutes":null,"until":null,"quote":"i start at the hawthorn and search the long grass around its base, then work my way along the verge toward the boundary stones"}]]
**Engine lines to narrator:** 1. SEARCHES the long grass around the hawthorn, then along the verge toward the boundary stones for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 95) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The hawthorn's shade was the coolest spot on the whole verge, and he took it first, pushing the long grass apart with his boot and then with his hands, down to the dry old litter at its base. Straw, hawthorn leaves, a snapped sheep bone, a flat grey stone with a thumb of moss. Nothing bound, nothing green, nothing sealed. The grass held dew-dampness at the root and it darkened his cuffs as he worked through it.

Then he worked outward along the verge toward the stones, methodical as the thing allowed — a pace out into the tall growth, then another, parting the stems ahead of him, watching the ground rather than the road. It was slow going and sweaty. Bees worked the thistles around him, indifferent. Once a cart rolled past on the road proper, the driver giving a stranger on the verge no more than a glance. Twice he knelt over something that from a stride looked like it might be it — a dark fold of sacking, a shape where a cart had cut a channel through the grass — and twice it was only trash of the road, trodden and old.

The boundary stones came up ahead by a quarter hour of it, squat and lichened at the field's corner. He searched around their feet the same way, hands in the grass, and the grass gave him the same answer: nothing.

He straightened at last in the sun with grass seed down his sleeves and his palms smelling of crushed green stems, and the verge lay open around him — the stretch back toward the hawthorn behind, the braided cart paths, the long unbroken green either side. He had walked it all. Whatever the clerk had said about where a thing might drop, this stretch had not given it up.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the long grass around the hawthorn, then along the verge toward the boundary sto","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":95,"success":false,"claimed":false,"by":"engine","seq":1,"search":tru…
**World events:** time +30 (activity) · memory.recorded {"memory":{"id":"m.t24.m50.ep","turn":24,"minute":785,"text":"public roadside verge outside Ashbridge: {pc}: \"*i start at the hawthorn and search the long grass around its base, then work my way along the verge toward t… · pulse.outcome {"v":2,"turn":24,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1367,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 12:35 → d0 13:05; gold 65 hp 66 xp 90 lvl 2 → gold 65 hp 66 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via text):** *i head back along the verge toward the field gate and search that stretch slower, hands in the grass*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* search the other half of the verge

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the field gate"},"quote":"i head back along the verge toward the field gate"},{"seq":2,"type":"activity","kind":"search","what":"that stretch, hands in the grass","minutes":null,"until":null,"quote":"search that stretch slower, hands in the grass"}]]
**Engine lines to narrator:** 1. MOVES — to the field gate, within public roadside verge outside Ashbridge: he stays at public roadside verge outside Ashbridge; no other place is reached by this step. / 2. SEARCHES that stretch, hands in the grass for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 82) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He went back toward the field gate at a slower gait this time, and when he reached the stretch of verge before it he stopped walking altogether and knelt, working the grass with his bare hands the way he'd worked the hawthorn's base — fingers down to the root litter, parting stems, feeling under the flat places where the cart wheels had pressed the growth sideways.

It was slow, sweaty work. He worked a pace at a time, up one cart-braid and down the next, and the grass gave him its usual road refuse: a rusted strap-buckle gone to flake, a burying beetle wrestling a dead vole through the stems, sheep droppings dried hard as pebbles, old hay dropped off a load last winter and gone grey. The sun leaned on the back of his neck. His knees darkened with dew-damp, and twice the coarse grass serrated his wrist where he pushed it flat.

By the field gate itself the ground was worn down to bare trodden dirt — a gate in daily use, the grass given up entirely there — and there was nowhere left for a book to lie. He searched the last of the long green either side of it anyway, hands methodical to the fence line, and came up with nothing but crushed stems and a smell of green sap on his palms.

The verge had taken near an hour of him now, all of it told, and no ledger had shown anywhere on it — not by the hawthorn, not by the stones, not along this stretch. He stood at the field gate with the walls of Ashbridge small and grey ahead of him, grass seed in his sleeves, and the whole verge lay searched behind and around him.

It wasn't here by his hands, and the sun kept climbing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"that stretch, hands in the grass","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":82,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.ashbridge.verge","focus":["stretch",…
**World events:** time +55 (activity) · memory.recorded {"memory":{"id":"m.t25.m52.ep","turn":25,"minute":840,"text":"public roadside verge outside Ashbridge: {pc}: \"*i head back along the verge toward the field gate and search that stretch slower, hands in the grass*\"","wh… · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":656,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 13:05 → d0 14:00; gold 65 hp 66 xp 90 lvl 2 → gold 65 hp 66 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player (via text):** *im out of grass to search here. maybe it fell on the other side of the road* *i cross over and search the verge on the far side*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* search the other side of the verge

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the verge on the far side of the road"},"quote":"i cross over"},{"seq":2,"type":"activity","kind":"search","what":"the verge on the far side of the road for the ledger","minutes":null,"until":null,"quote":"search the verge on the far side"}]]
**Engine lines to narrator:** 1. MOVES — to the verge on the far side of the road, within public roadside verge outside Ashbridge: he stays at public roadside verge outside Ashbridge; no other place is reached by this step. / 2. SEARCHES the verge on the far side of the road for the ledger for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 88) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The road was empty both ways when he crossed, cart ruts hot underfoot, and he worked the far verge the same way he'd worked the near one — hands in the grass, a pace at a time, down to the root litter. It was more of the same ground wearing its same face: pressed cart-braids, thistles, grey old hay, a system of mouse runs under the stems with hoarded grass seed in the bends. The sun leaned harder now. Sweat ran at his temples and his fingertips had gone numb from the work of it more than from anything else.

The far side gave him nothing either. He went along it a good while, slower than the first stretch, and the grass stayed just grass — no ledger, no green leather, no charter seal, no dropped corner of anything. Where it thinned near the drainage ditch his hands found only wet mud and a smashed snail shell. He worked back up the whole length of it to be sure, and the whole length of it agreed: nothing.

He straightened in the middle of the far verge, knees wet, arms streaked with grass stain to the elbow, and stood a moment looking back across the road at the stretch he'd already given the morning's worth of effort to.

As he stood there, a pair of children came through the field gate on his side of the road — a boy and a girl, the boy driving a very young pullet on a string it had clearly won, the girl trailing with a pocket of unripe apples. They saw him standing in the tall grass and slowed, curious the way children are, the girl half-hiding behind her brother. "Whatcha doing?" the boy called across the road, wanting an answer or wanting to be brave in front of the girl, one or the other.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the verge on the far side of the road for the ledger","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":88,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.ashbridge.verge"…
**World events:** fact.asserted {"fact":{"id":"f.t26.m54.d2.1","s":"ledger_search","p":"result","o":"far verge of the roadside searched thoroughly; no ledger found","since":{"turn":26,"minute":840},"until":null,"visibility":"public","importance":0.5,"h… · entity+ npc.verge_boy farm child a boy driving a young pullet on a strin… · scene.entered {"id":"npc.verge_boy","band":null} · fact.asserted {"fact":{"id":"f.npc_verge_boy.occupation.33a04771.t26","s":"npc.verge_boy","p":"occupation","o":"farm child","since":{"turn":26,"minute":840},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · REJECTED person.new:ambient  · entity+ mon.npcverge_boypullet a very young pullet on a string driven by the boy … · scene.entered {"id":"mon.npcverge_boypullet","band":null} · entity.updated {"id":"mon.npcverge_boypullet","set":{"habitat":"loc.ashbridge.umland","life_stage":"young"}} · entity.updated {"id":"mon.npcverge_boypullet","set":{"threat":false}} · entity.updated {"id":"mon.npcverge_boypullet","set":{"profile":{"model":"creature","anchor":"feline","body_plan":"Feline predator","level":1,"rank":"F","type":"normal","max_hp":30,"atk":10,"def":0,"mdef":0,"init":13,"attack":{"name":"C… · time +30 (activity) · knowledge.gained {"who":"npc.verge_boy","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":26,"minute":870} · memory.recorded {"memory":{"id":"m.t26.seen.npc.verge_boy","turn":26,"minute":870,"text":"first saw {pc} at public roadside verge outside Ashbridge…
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 14:00 → d0 14:30; gold 65 hp 66 xp 90 lvl 2 → gold 65 hp 66 xp 90 lvl 2; present ["farm child[npc.verge_boy]","a very young pullet on a string*[mon.npcverge_boypullet]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player (via text):** lost something in the grass. a book, this big. you two seen it? *i hold my hands a book-width apart*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* ask the kids about the ledger

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "A book," the boy repeated, in the tone of a boy being offered something tedious, and let the pullet's string go slack so the bird scratched in the dirt. "No. We come through the gate there every day, me and Bess, we'd have seen a book."

Bess — the girl — came out from behind him a step, having decided the stranger in the wet-kneed grass was no danger to her. She looked at the width of his hands with narrowed eyes, taking the question seriously.

"What color?"

He had it from the clerk: green, stained, with the charter seal on the board.

She shook her head. "There was a green thing by the ditch," she said, and the boy turned on her at once.

"There was not."

"There was so. Yesterday walking home. Near the drain, all dark and wet—" She caught herself under his scorn and added, "maybe it was just a leaf."

The boy rolled his eyes at the whole business. "It weren't a book, is the thing. If it fell off a cart it'd be mud by now anyway, it poured last night — real stair-rods, our dad said the cistern overtopped." He hoisted the pullet up under his arm, done with the conversation. "Ditch took anything small right down toward the mill. You want to look where the water goes, not in the grass. That's where everything ends up."

He said it the way boys say things they're sure of, and started off along the field path with the bird tucking against his ribs, Bess trailing after with her pocket of apples, both of them done with the strange man and his missing book.

The ditch ran along the far side of the road where he stood, a shallow wet channel threading away through the grass — in the direction, if anything, of the mill leat and the town.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.bess Bess · scene.entered {"id":"npc.bess","band":null} · fact.asserted {"fact":{"id":"f.npc_bess.occupation.60c857e2.t27","s":"npc.bess","p":"occupation","o":"farm child","since":{"turn":27,"minute":870},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · scene.left {"id":"npc.verge_boy"} · entity.updated {"id":"npc.verge_boy","set":{"at":"loc.ashbridge.verge","away":{"where":null,"since":870}}} · scene.left {"id":"npc.bess"} · entity.updated {"id":"npc.bess","set":{"at":"loc.ashbridge.verge","away":{"where":null,"since":870}}} · thread.set {"thread":{"id":"thread.t27.1","text":"Bess half-recalls seeing a green thing by the ditch near the drain yesterday walking home, though the boy scorned it and she conceded it might have been a leaf — a possible sign of … · fact.asserted {"fact":{"id":"f.t27.m56.d7_5.1","s":"ditch by the verge","p":"drains","o":"toward the mill leat and the town","since":{"turn":27,"minute":870},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · memory.recorded {"memory":{"id":"m.t27.m56.ep","turn":27,"minute":870,"text":"public roadside verge outside Ashbridge: {pc}: \"lost something in the grass. a book, this big. you two seen it? *i hold my hands a book-width apart*\"","who"… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"p…
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 14:30 → d0 14:30; gold 65 hp 66 xp 90 lvl 2 → gold 65 hp 66 xp 90 lvl 2; present ["a very young pullet on a string*[mon.npcverge_boypullet]"]
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player (via text):** thanks kids *i say and follow the ditch toward the mill, searching the water as i go*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* search the ditch downstream

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the mill leat, following the ditch"},"quote":"follow the ditch toward the mill"},{"seq":2,"type":"activity","kind":"search","what":"the water in the ditch for the ledger, as I go","minutes":null,"until":null,"quote":"searching the water as i go"}]]
**Engine lines to narrator:** 1. GOES — to the mill leat, following the ditch, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the water in the ditch for the ledger, as I go for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 20) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The ditch led him a fair way through the fields, threading down between cattle-trodden banks, and he walked its course with his eyes in the water — a slow brown ribbon knee-deep at most, working over its pebbles, snagging on mats of cracked hoofprints of mud. He searched as he went. Long weeds streamed in the current and got looked at twice. A drowned cart-gudgeon, a bottle-green shard of glass, a sodden nest that started his heart and turned out to hold only a addled egg. Nothing that was a book.

Where the ditch dropped toward its meeting with the mill leat the banks deepened and the water slowed, spreading out over gravel, and there — wedged under the lip of the little wooden footbridge where the drain passed under a field path — something green sat half-submerged in the quiet water behind a bar of twigs.

He waded down the bank to it.

It had been a book once and was fighting hard to be one again. Waterlogged, stained, its boards swollen soft, the vellum inside fanned thick with damp and stinking of the ditch — but the stained green leather held, and stamped on the front cover, mud-blurred but whole, the Duskreach charter seal showed its crown. The weight of it when he hauled it free was like lifting a drowned lamb, water running out of the spine in a dark thread.

The leat ran close by, wide and slow past the mill's weathered roof and wheel, and the bridge, the reeds, the whole stretch of water where two days — or one day — before he had killed the adder lay quiet and ordinary in the afternoon.

The ledger sat on his arm, heavy as guilt, dripping. He had it. Wet through to the middle, every page, but in his hands.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the water in the ditch for the ledger, as I go","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":20,"success":true,"claimed":true,"by":"engine","seq":2,"search":false,"at":"loc.ashbridge.verge","focus… · resource.changed {"id":"pc","resource":"mp","value":69,"why":"travel","fraction":4800} · object.created {"object":{"id":"obj.q.the_chartermans_lost_ledger.a2","name":"charter office entry ledger","kind":"item","stack":false,"qty":1,"unit":null,"appearance":"a thick vellum ledger bound in stained green leather, crowned with…
**World events:** place+ loc.ashbridge.the_mill_leat_following_the_ditch (site, parent loc.ashbridge) · entity.updated {"id":"mon.npcverge_boypullet","set":{"left":{"at":"loc.ashbridge.verge","minute":870,"turn":28,"leg":false}}} · moved → loc.ashbridge.the_mill_leat_following_the_ditch · time +15 (travel) · time +30 (activity) · REJECTED quest.ready:quest_goal  · memory.recorded {"memory":{"id":"m.t28.m58.ep","turn":28,"minute":915,"text":"the mill leat, following the ditch: {pc}: \"thanks kids *i say and follow the ditch toward the mill, searching the water as i go*\"","who":["pc"],"about":[],"… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1395,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["\"The Charterman's Lost Ledger\" is NOT READY for turn-in yet: charter office entry ledger is not in his hands. Do not tell it as done or ready; the contract and its goal stay as they are."]
**Turn end:** {"at":"loc.ashbridge.the_mill_leat_following_the_ditch","atName":"the mill leat, following the ditch","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.the_mill_leat_following_the_ditch (the mill leat, following the ditch < Ashbridge); d0 14:30 → d0 15:15; gold 65 hp 66 xp 90 lvl 2 → gold 65 hp 66 xp 90 lvl 2; present []
**Player's next observation:** book is waterlogged but the seal is whole, still counts

## Turn 30 (chat 59/60, reply: narrator)
**Player (via text):** *i fish the ledger out and wring it out, dripping, then hold it up* got it. now i just have to walk it back without dropping it in anything else
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pick up the ledger and head back to town

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Wringing a book turned out to be like wringing a small animal. He got it by the spine with both hands and twisted, and dark ditch-water ran out of it in ropes — out of the gutter between the boards, out of the swollen seams, stinking of the drain. He did it again, gentler, and again, until what came out was a mere trickle and the ledger sat on his forearm, heavier than any book had a right to be, its green leather gone near black with wet and the charter seal showing through the stain like a coin at the bottom of a pond.

The pages were the sad part. Fanned open at the front, furred and pale as rotten leaf, the whole block of vellum gone to pulp the colour of old porridge. Whatever writing had been in it was long since washed into the ditch. Whether the clerk would want it back in this state or curse the sight of it, the water had voted, and there was nothing for it now but to carry it and let the owner do the reckoning.

He held it up, arm sagging under the weight, dripping a slow dark line down onto the gravel.

The mill was a stone's throw off, its wheel turning with a sound like slow hands clapping, and a miller's boy in the yard was staring at him with the open rudeness of the young — a man mud to the knees, dripping, holding a drowned book at arm's length. The boy looked and looked, then went back to shovelling chaff.

The road back up the ditch to Ashbridge stretched ahead, ordinary and dry, the last of the afternoon leaning long across the fields. The ledger dripped on his arm all the way to the first bend.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** overreach.noted {"kind":"take","what":"Alaric picks up the charter office entry ledger from the verge"} · REJECTED person.new:ambient  · time +5 (narration) · memory.recorded {"memory":{"id":"m.t29.m60.ep","turn":29,"minute":920,"text":"the mill leat, following the ditch: {pc}: \"*i fish the ledger out and wring it out, dripping, then hold it up* got it. now i just have to walk it back withou… · pulse.outcome {"v":2,"turn":29,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3011,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (Alaric picks up the charter office entry ledger from the verge); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.ashbridge.the_mill_leat_following_the_ditch","atName":"the mill leat, following the ditch","focus":null,"missed":[]}
**State:** loc.ashbridge.the_mill_leat_following_the_ditch (the mill leat, following the ditch < Ashbridge) → loc.ashbridge.the_mill_leat_following_the_ditch (the mill leat, following the ditch < Ashbridge); d0 15:15 → d0 15:20; gold 65 hp 66 xp 90 lvl 2 → gold 65 hp 66 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player (via mixed):** *i take the ledger and start the walk back to town, hugging the heavy wet thing to my chest*
I take "charter office entry ledger" from the ground.
*HUD:* {"steps":[{"step":"draft:I take \"charter office entry ledger\" from the ground.","ok":true},{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* carry the ledger back to town

**Plan:** [[{"seq":1,"type":"take","object":"obj.q.the_chartermans_lost_ledger.a2","qty":1,"quote":"I take \"charter office entry ledger\" from the ground."},{"seq":2,"type":"go","to":"loc.ashbridge","quote":"start the walk back to town, hugging the heavy wet thing to my chest"}]]
**Engine lines to narrator:** 1. TAKES — charter office entry ledger along. / 2. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Carried against his chest the way a man carries a cat he doesn't trust, the ledger made the walk a slow one. Wet vellum is a clammy thing, and the stink of the ditch rose off it with every step, soaking through his shirt front until the cloth clung cold to his skin.

The road took him up along the ditch and back onto the verge where he had searched that morning, past the cows and the gate the children had come through, and the afternoon leaned long and yellow across the fields. A cart overtook him halfway and the carter reined up a moment to look at the sopping green thing in the stranger's arms, then touched his cap and rattled on.

The walled town rose out of the fields the way a walled town does — fieldstone, patched and grimy at the base, watchtower flag drooping on its pole. The gatewardens let him through with barely a glance: mud to the knees, a drowned book, nothing worth a question in Ashbridge. Inside, the afternoon street was busy still, market carts, a woman arguing the price of eels, two dogs working the gutter for drippings, and his wet stink walked with him all the way to the Guild hall's door.

The clerk was at the counter — the broad man in Guild grey, same as had signed the job out to him — and he looked up from his writing at the bell over the door.

"Aye," he said, in the flat tone of a man who reads the end of a job off a man's front. "The Charterman's?" His eyes went to the blackened thing in Alaric's arms and something in his face made it plain he could smell it from where he stood. "That's the ledger, is it? Whole?"

He didn't wait for an answer — he was already leaning over the counter, looking at the swollen boards and the fanned vellum gone to porridge-pale.

"Gods. He'll want it seen to, that's sure. You want your pay for the recovery, that's the contract — the recovery's the recovery. The writing's another matter." He straightened. "Turn it in here, then, if that's what you came to do — put it on the counter."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.q.the_chartermans_lost_ledger.a2","to":{"entity":"pc"}} · resource.changed {"id":"pc","resource":"mp","value":71,"why":"travel","fraction":0} · quest.ready {"id":"quest.the_chartermans_lost_ledger","note":"Alaric carried the recovered ledger back to Ashbridge and stands at the Guild hall counter with it, the clerk inviting him to turn it in"}
**World events:** moved → loc.ashbridge · scene.entered {"id":"npc.personguild_clerk_ash","band":null} · entity.updated {"id":"npc.personguild_clerk_ash","set":{"at":"loc.ashbridge"}} · time +15 (travel) · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t30.m62.ep","turn":30,"minute":935,"text":"Ashbridge: {pc}: \"*i take the ledger and start the walk back to town, hugging the heavy wet thing to my chest* I take \"charter office entry ledger\" from th… · pulse.outcome {"v":2,"turn":30,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2206,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.the_mill_leat_following_the_ditch (the mill leat, following the ditch < Ashbridge) → loc.ashbridge (Ashbridge < Duskreach); d0 15:20 → d0 15:35; gold 65 hp 66 xp 90 lvl 2 → gold 65 hp 66 xp 90 lvl 2; present ["guild clerk[npc.personguild_clerk_ash home loc.ashbridge.guild_hall]"]
**Player's next observation:** no explicit turn-in control shown for the ready quest

## Turn 32 (chat 63/-1, reply: none)
**Player (via text):** *i heave the ledger onto the counter with both arms* there it is. the ditch had it, not me. recovery done *i say*
*HUD:* {"steps":[],"looks":null,"problem":"no reply after the message"}
*intent:* turn in the ledger

**Plan:** [[{"seq":1,"type":"give","object":"obj.q.the_chartermans_lost_ledger.a2","to":"npc.personguild_clerk_ash","quote":"i heave the ledger onto the counter with both arms"},{"seq":2,"type":"quest.turn_in","quest":"quest.the_chartermans_lost_ledger","partial":null,"quote":"recovery done"}]]
**Engine lines to narrator:** 1. GIVES — charter office entry ledger to the guild clerk. / 2. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 3. TURNS IN — "The Charterman's Lost Ledger": the desk refuses it, charter office entry ledger is not in his hands.

**No reply:** 

**Extraction:** null
**P events:** object.moved {"id":"obj.q.the_chartermans_lost_ledger.a2","to":{"entity":"npc.personguild_clerk_ash"},"delivery_origin":"obj.q.the_chartermans_lost_ledger.a2","delivery_capacity":1} · resource.changed {"id":"pc","resource":"mp","value":72,"why":"travel","fraction":1200}
**World events:** moved → loc.ashbridge.guild_hall · time +15 (travel)
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 15:35 → d0 15:50; gold 65 hp 66 xp 90 lvl 2 → gold 65 hp 66 xp 90 lvl 2; present []
**Player's next observation:** —


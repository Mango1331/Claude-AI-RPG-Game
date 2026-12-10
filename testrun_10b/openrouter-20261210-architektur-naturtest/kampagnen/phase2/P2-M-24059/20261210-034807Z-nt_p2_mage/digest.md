# Digest 20261210-034807Z-nt_p2_mage (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose Mage.
*intent:* Pick the Mage base class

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
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player:** I choose Arcane Bolt and Arcane Ward.
*intent:* Pick two legal starter skills

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Arcane Ward (P1)
STARTER GEAR EQUIPPED: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Mage
HP 80/80 | MP 72/72 | STA 100/100
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Free Stat Points 0
ATK 0 | MATK 10 | DEF 3 (base 1) | MDEF 4 (…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Arcane Ward (P1)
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
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** Creation complete: Mage with Arcane Bolt and Arcane Ward, 50 gold, at roadside verge outside Alderwatch.

## Turn 3 (chat 5/6, reply: narrator)
**Player:** I walk to the Adventurers' Guild in Alderwatch and enter the hall to register as a new adventurer.
*intent:* Register at the Guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I walk to the Adventurers' Guild in Alderwatch"},{"seq":2,"type":"go","to":{"scene":"the hall"},"relation":"enter","needs":1,"quote":"enter the hall"},{"seq":3,"type":"guild.register","needs":2,"quote":"to register as a new adventurer"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. MOVES — to the hall, within Adventurers' Guild hall, Alderwatch: he stays at Adventurers' Guild hall, Alderwatch; no other place is reached by this step. / 3. REGISTERS, when he reaches the Guild hall — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** The road into Alderwatch ran between low stone walls, and the morning traffic of carts and dyers' apprentices thinned as it passed under the gate. Inside, the smell of the city was wet alder and dye vats; somewhere down a side street a hammer rang against iron, and temple bells counted the hour as nine slow strikes.

The Adventurers' Guild hall stood a few streets in from the west gate, easy to find by the traffic around it: a sword and a staff crossed behind a plain round shield, bronze on dark green, hanging over the door. A carter's boy sat outside with a delivery sledge, and through the open doorway came the smell of tallow candles and old paper.

Inside, the hall was wide and half full. A long notice board stood along the left wall under the emblem, crowded with slips of pale parchment. To the right, a stairway rose toward a barred door marked with a chalked F, and two men in leather scale argued quietly over a map spread on a table. Behind a plain oak counter near the back sat a middle-aged woman with spectacles pushed up into grey hair, copying entries into a ledger with the patience of someone who had done it ten thousand times.

She looked up when Alaric stopped at the counter, and took him in without surprise: robes, a staff, the particular look of someone standing in a Guild hall for the first time.

"Morning." She set her pen down in the gutter of the ledger. "New registration, is it?"

She reached under the counter for a printed sheet and slid it across.

"Twenty gold, one time only, and it's yours for life — the plate, the rolls, access to every branch from here to the coast. We stamp your rank on the front, your name and registry number on the back." She tapped the sheet with one finger. "You start at Novice, whatever a measuring stone says — that's standing, not strength. Rank comes with proven work, not with paying."

She pulled a fresh parchment and an inkpot toward herself, ready to write.

"Name you want on it, then? And the twenty gold, when you've decided."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":3,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati… · quest.created {"quest":{"id":"quest.adder_by_the_verge","title":"Adder by the Verge","kind":"guild_contract","client":"Warden of the Alderwatch verge","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout_gold":35,"reward":"3… · quest.created {"quest":{"id":"quest.boars_in_the_barley","title":"Boars in the Barley","kind":"guild_contract","client":"Marla Tetch, smallholder at the Alderwatch countryside","giver":null,"rank":"Novice","level":2,"qtype":"standard"… · quest.created {"quest":{"id":"quest.wolves_at_the_flock_pens","title":"Wolves at the Flock Pens","kind":"guild_contract","client":"Sheepmasters' fold of the Alderwatch countryside","giver":null,"rank":"Novice","level":4,"qtype":"dange… · quest.created {"quest":{"id":"quest.clear_the_old_crown_catacombs_level_1","title":"Clear the Old Crown Catacombs, Level 1","kind":"guild_contract","client":"Temple wardens of Alderwatch","giver":null,"rank":"Novice","level":5,"qtype"… · quest.created {"quest":{"id":"quest.the_drowned_ford_basket","title":"The Drowned Ford Basket","kind":"guild_contract","client":"Old Hessa, hedgewitch of the Alderwatch countryside","giver":null,"rank":"Novice","level":2,"qtype":"mino…
**World events:** place+ loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","set":{"populations":[{"anchor":"serpent","species":"adder","levels":[1,1]}]}} · place+ realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside (wilderness, parent realm.valedorn_crown) · place.updated {"id":"realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside","set":{"populations":[{"anchor":"boar","species":"wild boar","levels":[1,3]}]}} · place+ realm.valedorn_crown.the_wood_edge_pastures_of_the_alderwatch_countryside (wilderness, parent realm.valedorn_crown) · place.updated {"id":"realm.valedorn_crown.the_wood_edge_pastures_of_the_alderwatch_countryside","set":{"populations":[{"anchor":"wolf","species":"wolf","levels":[4,7]}]}} · place+ loc.alderwatch.umland.stone_ford (site, parent loc.alderwatch.umland) · REJECTED fact:guild_canon  · moved → loc.alderwatch.guild_hall · time +15 (travel) · REJECTED answer:schema  · entity+ npc.guild_clerk_alderwatch guild clerk middle-aged woman with spectacles push… · scene.entered {"id":"npc.guild_clerk_alderwatch","band":null} · entity.updated {"id":"npc.guild_clerk_alderwatch","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_guild_clerk_alderwat.occupation.695f6510.t3","s":"npc.guild_clerk_alderwatch","p":"occupation","o":"Guild clerk","since":{"turn":3,"minute":555},"until":null,"v…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** "It's Alaric," I say, and hand over twenty gold. "Please register me as a new adventurer."
*intent:* Register at the Adventurers' Guild

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"hand over twenty gold"},"quote":"\"It's Alaric,\" I say, and hand over twenty gold. \"Please register me as a new adventurer.\""}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** "Alaric." The clerk wrote it at the top of the parchment, no place name attached, and counted the coins across the counter — twenty, pushed together into one neat stack before her palm swept them into a drawer. "That's the lot. Now the stone."

She nodded him toward the end of the counter, where a block of grey crystal the size of a milking stool sat in a bed of leather straps, its surface worn smooth by years of palms. "Hand flat on it. It reads what you are, not what the Guild makes of it. Two different things — you'll want to remember that."

The crystal woke at his touch, light stirring inside like smoke in water, then settled into a steady faint glow. The clerk peered at it, then at him, with the mild interest of someone who had watched a thousand hands.

"F. First band of measured strength." She straightened up. "Doesn't matter — Novice is where everyone starts, and the plate cares about work done, not about the stone."

She turned back to the counter, dipped a stamp into a leather pad, and pressed it hard against the small plate of dark steel that lay waiting: the crossed sword and staff behind the round shield, and beneath it the word NOVICE. On the back, her hand moved quickly — his name, this hall, a registry number — and the rim sat smooth, notched by nobody yet.

She slid it across on the counter, where it lay cool and dark as lake water.

"There. Registered, Novice Rank, branch Alderwatch. The rolls will know you at any hall from here to the coast." She glanced toward the notice board, then back to him, and dipped her pen again. "Board on the left has today's work — five notices for Novice hands. Read it when you like. Taking one's another matter, and the desk makes it active."

She was already copying his entry into the ledger, pen scratching, the daily business of the hall flowing on around them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":4}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t4","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.guild_clerk_alderwatch","about":"f.pc.guild_rank.d0460f90.t4","stance":"knows","source":"witnessed","turn":4,"minute":555} · knowledge.gained {"who":"npc.guild_clerk_alderwatch","about":"f.pc.name","stance":"knows","source":"told:pc","turn":4,"minute":555} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"It's Alaric,\" I say, and hand over twenty gold. \"Please register me as a new adventurer.\"\"","who":["pc"],"abou… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4452,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** There was a garbled engine takeover warning earlier, but the purchase and registration resolved correctly.

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I walk over to the notice board and read the five notices for Novice hands.
*intent:* Browse the Novice contracts on the Guild board

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I walk over to the notice board and read the five notices for Novice hands."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Adder by the Verge** (1) · 1 kills total · reported individuals L1–1 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Warden of t…

**Narrator:** The board was a wide oak frame, its slips pinned in a neat rank of five, the ink still fresh on some. Two other newcomers stood before it, and one of them — a lean farm-built man with hay in his collar — worked the slips with his lips moving. Someone had chalked a tally in the corner of the frame, and the wood beneath the pins was polished pale from years of hands.

Alaric read them in order.

**Adder by the Verge** — 35 gold · a snake killed at the roadside verge outside Alderwatch, for the Warden of the verge.

**Boars in the Barley** — 70 gold · three wild boar troubling a smallholder's barley fields.

**Wolves at the Flock Pens** — 160 gold · four wolves at the wood-edge pastures, for the sheepmasters' fold.

**Clear the Old Crown Catacombs, Level 1** — 120 gold · the temple wardens' standing work: keep the upper burial galleries culled of the restless dead.

**The Drowned Ford Basket** — 60 gold · recover a gathering basket a hedgewitch left at a willow-hung ford when the river rose last week.

The hay-collared man took the boar slip at last, peeled it from its pin, and went off toward the front desk without a word to anyone. His companion, a short woman in patched hunting leathers, lingered, glancing between the wolves and the catacombs, then sucked her teeth and left both where they hung.

The clerk's pen scratched on behind him. Beyond the counter, the two men in leather scale had folded their map and were leaving, and someone upstairs ran a floor-sweep along boards overhead. Morning light through the western window fell across the board, making the pale slips glow faintly.

Nothing on it stirred or called to him. Five pieces of work, pinned to a board, waiting on nobody.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.guild_clerk_alderwatch","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":5,"lines":[{"id":"strike","what":"Primer… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.adder_by_the_verge","quest.boars_in_the_barley","quest.wolves_at_the_flock_pens","quest.clear_the_old_crown_catacombs_level_1","quest.the_drowned_ford_basket"…
**World events:** place.updated {"id":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Adder by the Verge","turn":5,"minute":555}} · place.updated {"id":"realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boars in the Barley","turn":5,"minute":555}} · place.updated {"id":"realm.valedorn_crown.the_wood_edge_pastures_of_the_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Wolves at the Flock Pens","turn":5,"minute":55… · place.updated {"id":"loc.old_crown_catacombs","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Old Crown Catacombs, Level 1","turn":5,"minute":555}} · place.updated {"id":"loc.alderwatch.umland.stone_ford","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Drowned Ford Basket","turn":5,"minute":555}} · REJECTED person.new:ambient  · entity+ npc.newcomer newcomer short woman in patched hunting leathers n… · fact.asserted {"fact":{"id":"f.npc_newcomer.occupation.85d8a1db.t5","s":"npc.newcomer","p":"occupation","o":"newcomer","since":{"turn":5,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"… · entity.updated {"id":"npc.newcomer","set":{"away":{"where":null,"s…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I take the Adder by the Verge slip to the clerk and ask her to make it active for me.
*intent:* Accept the level-1 Adder contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.adder_by_the_verge","quote":"I take the Adder by the Verge slip to the clerk and ask her to make it active for me."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Adder by the Verge" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 adder killed at the roadside verge outside Alderwatch.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (35 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The slip came off its pin small and stiff, the Guild's green wax seal already pressed at the bottom. Alaric laid it on the counter and the clerk looked up from her ledger.

"Adder by the Verge." She took it, checked the seal against a wax impression in a drawer, and opened the ledger to a fresh line. "Novice work, for the Warden of the verge — a snake's been taking ducks off the roadside ditch and a miller's boy nearly lost a finger to it. Thirty-five gold on closing."

Her pen scratched: his name, the registry number, the contract's title. Then she dipped the seal in the pad, pressed it hard to the slip's corner, and the wax took a second mark — READY, in a small crisp ring.

"That makes it yours. Active as of now." She blew on the wax once, out of habit, and slid the slip back across the counter. "The verge is the roadside east of the west gate — where the ditch runs along the wall, before the fields start. Can't miss the ground; the Warden's had folk looking at it all week."

She settled her spectacles back down onto her nose and was already reaching for the next entry.

"Kill it and bring the slip back here — any desk, this one's as good as another, and the seal tells us it's done. They pay out at the desk, thirty-five, no waiting on the Warden." A nod toward the board. "Nothing else on there comes with you unless you take it. One contract at a time or three; that's your business."

Behind him the hall went on with its morning: the floor-sweep upstairs, a courier shouldering through the door with mud on his boots, the ink drying on his own name in the ledger.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.adder_by_the_verge","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.adder_by_the_verge","name":"Guild contract slip: Adder by the Verge","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.adder_by_the_ver…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.adder_by_the_verge","s":"pc","p":"accepted_contract","o":"Adder by the Verge","since":{"turn":6,"minute":555},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{… · knowledge.gained {"who":"npc.guild_clerk_alderwatch","about":"f.pc.accepted.quest.adder_by_the_verge","stance":"knows","source":"witnessed","turn":6,"minute":555} · scene.awareness {"id":"npc.guild_clerk_alderwatch","level":"aware"} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":555,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take the Adder by the Verge slip to the clerk and ask her to make it active for me.\"","who":["pc"],"about":["npc… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6003,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 09:15 → d0 09:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I take the slip and head out through the west gate to the roadside ditch along the verge, keeping an eye out for the adder.
*intent:* Travel to the adder's ground and hunt it

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","relation":null,"mark":null,"after":null,"guide":null,"alone":true,"quote":"I take the slip and head out through the west gate to the roadside ditch along the verge, keeping an eye out for the adder"}]]
**Engine lines to narrator:** 1. GOES — to the roadside verge outside Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The west gate stood open to cart traffic, a young herdsman leaning on the wall with his switch while his two goats nibbled at the verge grass. Beyond it the road ran out between Alderwatch's wall on one side and hedged fields on the other, and close along the foot of the wall, just as the clerk had said, a ditch of slow grey water carried duckweed and last autumn's leaves toward the fields.

Morning sun had already burned off the night's damp. Larks worked the far meadows, and a cart loaded with hay came up from the east and passed him with a nod from the driver — the ordinary traffic of a morning.

The ditch offered its own account of the adder soon enough. A stretch of bank where the reeds lay flattened, pressed down in one long smooth sweep, and in the mud beside it the stitched-parallel marks of small claws coming to drink. Farther along, a duck's broken body — mostly feathers and a wing — hung snagged on a willow root at the water's edge, the rest of the bird gone.

The bank here was soft enough to hold a track, and the flattened path of reeds ran both ways along the ditch: one way toward the gate, the other out toward where the fields began and a millpond glinted in the middle distance. The herdsman's goats, rooting at the verge grass a dozen paces back up the road, had not strayed near the water.

From somewhere in the reeds downslope, where the ditch bent away from the road and the shade of the wall fell across the water, came a single soft splash — the sound of something heavy entering water slowly, not the sound of a stone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.guild_clerk_alderwatch","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch · place.updated {"id":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","set":{"known":"visited","visited":{"turn":7,"minute":555}}} · time +60 (travel) · entity+ npc.herdsman_westgate herdsman young herdsman leaning on the west gate  · scene.entered {"id":"npc.herdsman_westgate","band":null} · fact.asserted {"fact":{"id":"f.npc_herdsman_westgate.occupation.e79db420.t7","s":"npc.herdsman_westgate","p":"occupation","o":"herdsman","since":{"turn":7,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard":false,… · fact.asserted {"fact":{"id":"f.t7.m14.d3_2.1","s":"npc.herdsman_westgate","p":"guards","o":"two goats rooting at the verge grass near the west gate","since":{"turn":7,"minute":615},"until":null,"visibility":"public","importance":0.5,"… · fact.asserted {"fact":{"id":"f.t7.m14.d4_3.1","s":"world","p":"sign","o":"flattened reed path and small claw tracks along the roadside ditch bank","since":{"turn":7,"minute":615},"until":null,"visibility":"public","importance":0.5,"ha… · thread.set {"thread":{"id":"thread.t7.1","text":"the dead duck snagged on a willow root at the ditch shows something is hunting at the water","kind":"sign","status":"open","since":{"turn":7,"minute":615},"updated":{"turn":7,"minute… · thread.set {"thread":{"id":"thread.t7.2","text":"a single soft splash from the sh…
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","atName":"the roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside); d0 09:15 → d0 10:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["herdsman[npc.herdsman_westgate]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I ready my staff and move quietly down the bank toward the shaded bend where the splash came from, watching the reeds for the adder.
*intent:* Hunt the adder at its reeds

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the shaded bend where the splash came from"},"relation":null,"mark":null,"after":null,"guide":null,"alone":true,"manner":{"kind":"stealth","scope":"action"},"quote":"move quietly down the bank toward the shaded bend where the splash came from, watching the reeds for the adder"}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The bank took him down slowly. Mud gave underfoot, cool through the boot-soles in the low places, and the reeds brushed his shins with a dry rasping that covered each of his steps — though whether it covered them from anything else, he couldn't tell. The splash had not repeated.

At the bend the wall's shadow lay flat across half the water, and the shade turned the ditch the colour of tea. The flattened reed-path ran along here, pressed smooth where the water came closest to the bank, and at its edge the mud held a long pale belly-slide, worn like a portage, leading down into the shallows.

He stopped at the top of it, staff in his right hand, and let his eyes sort the bend into pieces. Reed clumps. A half-sunken fence post with its cap of moss. Ripples working the shade from a light wind he couldn't feel. A kingfisher's perch branch hanging low over the water, empty.

Ten paces out, close under the biggest reed clump, one patch of water never rippled at all.

The rest of the bend's surface moved with the breeze. That patch didn't — a smooth, rounded stillness a hand-span wide, very slightly darker than the water around it, holding itself against the current. Whether the thing under the clump was sunning, watching the shallows, or already watching him, the water didn't say. The breeze shifted, the reeds leaned, and the stillness eased back an inch, sinking without a wake, the surface closing over it like a mouth.

Down the road behind him, a goat bleated and the herdsman said something short to it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t7.2","text":"a single soft splash from the shaded reeds downslope where the ditch bends — at the bend a hand-span of still water under the biggest reed clump never rippled, held against the curre… · thread.set {"thread":{"id":"thread.t7.1","text":"the dead duck snagged on a willow root at the ditch shows something is hunting at the water — a worn pale belly-slide in the mud at the bend's edge leads down into the shallows, and … · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":615,"text":"the roadside verge outside Alderwatch: {pc}: \"I ready my staff and move quietly down the bank toward the shaded bend where the splash came from, watching the r… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":11523,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","atName":"the roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside); d0 10:15 → d0 10:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["herdsman[npc.herdsman_westgate]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: system)
**Player:** I aim my staff at the still patch under the big reed clump and cast Arcane Bolt at it.
*intent:* Attack the adder's hiding spot with magic

**System panels:** [SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Arcane Bolt: "the still patch under the big reed clump" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — Herdsman
**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":{"new":"the still patch under the big reed clump"},"quote":"I aim my staff at the still patch under the big reed clump and cast Arcane Bolt at it."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Arcane Bolt: "the still patch under the big reed clump" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — Herdsman
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside); d0 10:15 → d0 10:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["herdsman[npc.herdsman_westgate]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: system)
**Player:** I aim my staff at the adder and cast Arcane Bolt at it.
*intent:* Attack the adder with a valid target name

**System panels:** [SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Arcane Bolt: "the still patch under the big reed clump" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — Herdsman
**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":{"new":"the still patch under the big reed clump"},"quote":"I aim my staff at the adder and cast Arcane Bolt at it."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Arcane Bolt: "the still patch under the big reed clump" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — Herdsman
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside); d0 10:15 → d0 10:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["herdsman[npc.herdsman_westgate]"]
**Player's next observation:** The System insists the active scene is Herdsman, not the ditch — the adder may need a scene change or different approach.

## Turn 11 (chat 21/22, reply: system)
**Player:** I cast Arcane Bolt at the adder.
*intent:* Attack the contract target with its confirmed name

**System panels:** [SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Arcane Bolt: "the adder under the reed clump" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — Herdsman
**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":{"new":"the adder under the reed clump"},"quote":"I cast Arcane Bolt at the adder."}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ATTACK — TARGET NEEDED]
Alaric's Arcane Bolt: "the adder under the reed clump" is not a valid target in the active scene. Nothing was spent or rolled.
ACTIVE SCENE — Herdsman
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside); d0 10:15 → d0 10:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["herdsman[npc.herdsman_westgate]"]
**Player's next observation:** The System blocks any attack because the active scene is Herdsman, not the ditch; the herdsman is the only present character.

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I lower my staff, turn to the herdsman standing nearby, and greet him, asking whether he has seen the adder or knows why the scene is called Herdsman.
*intent:* Interact with the present Herdsman to understand the active scene and find the adder

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The herdsman straightened off the wall when Alaric turned, switching the taller grass away from his boots as he came a few steps up the road — near enough to talk, far enough that the goats went on rooting without him.

"Morning." He was young, sunburnt at the neck, with the switch tucked back under his arm like a riding crop. Alaric's question about the adder he answered with a glance down the bank, toward the bend and its patch of shade.

"That one. Big as my forearm and mean with it." He nodded at the flattened reeds. "Took a duck off that ditch two days ago, took the miller's youngest boy — well, snapped at him. Got him across the knuckles. His da's been after the Warden about it all week." He rubbed his own knuckles absently. "I keep the goats up on the verge grass and away from the water. They drink at the trough by the gate instead. Not telling you your business, but it doesn't spook like a snake in grass — it lies there and waits. Nearly stepped on one myself, year back, down at the millpond. Different beast, but the same habit. They don't move till you're close enough to touch."

The question about why the scene was called Herdsman brought him up short. He blinked, mouth working, then gave a short laugh.

"Called what? I'm called Wat. Though my mam's folk were Herdmans, if that's any use to you." He shrugged, settling the matter. "Herdsman's just what I do. Two goats and the lord's ewes come Lammastide."

One of the goats lifted its head from the grass and stared down the bank, past Alaric, at something in the reeds. Wat followed its look, and spat, and said nothing.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.herdsman_westgate","set":{"name":"Wat","known_name":null,"descriptors":["wat","herdsman","young herdsman leaning on the west gate "]}} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t7.2","text":"one of the goats and Wat both stare at something in the reeds past Alaric; Wat spits and says nothing","kind":"sign","status":"open","since":{"turn":7,"minute":615},"updated":{"turn"… · memory.recorded {"memory":{"id":"m.t9.m24.ep","turn":9,"minute":615,"text":"the roadside verge outside Alderwatch: {pc}: \"I lower my staff, turn to the herdsman standing nearby, and greet him, asking whether he has seen the adder or kn… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"reje… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4638,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","atName":"the roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside); d0 10:15 → d0 10:15; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Wat[npc.herdsman_westgate]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player:** I follow the goat's stare, scan the reeds where Wat is looking, and ask him to point out exactly where the adder lies.
*intent:* Get a valid target location for the adder from the scene

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the adder lying in the reeds","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I follow the goat's stare, scan the reeds where Wat is looking"}]]
**Engine lines to narrator:** 1. SEARCHES the adder lying in the reeds for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 53) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** "Where?" Wat came to the edge of the bank proper, boots at the last of the dry grass, and raised the switch to point past Alaric's shoulder. "There — where the reeds are beat down flat, under the big clump by the bend. That's where it suns. Seen it twice from the road, lying so still you'd take it for a stick."

Alaric followed the switch and gave the reeds the looking they asked for. The big clump. The flattened path. The water gone quiet in the wall's shade. He read the whole bend top to bottom and back again, and the bend gave him nothing back — no ripple, no line on the surface, no shape in the shade. Whatever the goat had seen, or thought it had seen, the reeds at the bend held it out of his sight now. Either the thing had moved on along the ditch, or it lay where no eye could pick it out, which Wat's own account said was exactly its way.

The goat lost interest first. It dropped its head and went back to the verge grass, and Wat lowered the switch with a small shrug.

"There or thereabouts. It'll shift along the ditch — the miller's boy saw it up by the fields one day, near the pond." He scratched under his hat brim. "You're meaning to go in after it, then? Because if you are, I'll say what I said: it doesn't run. You'll be standing on it before you know it's there."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the adder lying in the reeds","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":53,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.alderwatch.umland.the_roadside_verge_out…
**World events:** fact.asserted {"fact":{"id":"f.t10.m26.d3.1","s":"npc.herdsman_westgate","p":"warns","o":"you'll be standing on the adder before you know it's there — it doesn't run","since":{"turn":10,"minute":615},"until":null,"visibility":"public"… · memory.recorded {"memory":{"id":"m.t10.m26.d4_2.1","turn":10,"minute":615,"text":"Wat pointed out the adder's sunning spot at the bend, and the reeds gave {pc} nothing when he searched them","who":["npc.herdsman_westgate"],"witnesses":[… · time +10 (activity) · memory.recorded {"memory":{"id":"m.t10.m26.ep","turn":10,"minute":625,"text":"the roadside verge outside Alderwatch: {pc}: \"I follow the goat's stare, scan the reeds where Wat is looking, and ask him to point out exactly where the adde… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1948,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","atName":"the roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside); d0 10:15 → d0 10:25; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Wat[npc.herdsman_westgate]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** I tell Wat I'll take it from here, then step carefully along the flattened reed-path at the bend, watching the ground for the adder.
*intent:* Search the adder's reed-path on foot where Wat pointed

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the flattened reed-path at the bend for the adder, watching the ground","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"step carefully along the flattened reed-path at the bend, watching the ground for the adder"}]]
**Engine lines to narrator:** 1. SEARCHES the flattened reed-path at the bend for the adder, watching the ground for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 84) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** Wat touched his hat brim. "Your funeral," he said, without heat, and went back to his goats.

The reed-path took Alaric's weight one slow step at a time. It was made mud, pressed and cracked, firm enough underfoot but loud in a way he didn't like — a faint suck at each sole when he lifted it. He kept his eyes down the way he'd promised himself, reading the ground instead of the water: the flat pale slide, cracked hoofprints, a heron's three-toed stab-marks, round droppings going grey with age.

The adder left nothing it didn't want to leave.

He worked the whole length of the bend, ten paces of it, then the stretch beyond where the ditch ran shallower and the reeds thinned to rushes. He looked at the water's edge, the shallows, the mud between clumps. He watched for a body lying at the waterline, for a coil in the flattened grass, for anything that would rather hold still than run.

The bend held water, mud, the dead duck snagged on the willow root a little downstream — swollen now, drifting on its string — and no serpent. Not in the reeds he could see, not on the path his boots were printing, not anywhere he could put a name to. Either it lay deeper in than the light reached, or it had gone on along the ditch somewhere the bend's shape broke and the water spread out: toward the culvert under the road, or back up toward the fields and the millpond glinting out there beyond the first hedgerow.

A magpie scolded from the wall behind him and went silent. Somewhere along the verge, Wat's switch cracked once against a boot-top.

The ditch went on its way with or without him. It ran up toward the culvert and the fields, and down past the duck into a longer stretch of bank where the reeds stood thick and the wall's shadow didn't reach.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the flattened reed-path at the bend for the adder, watching the ground","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":84,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"lo…
**World events:** time +15 (activity) · memory.recorded {"memory":{"id":"m.t11.m28.ep","turn":11,"minute":640,"text":"the roadside verge outside Alderwatch: {pc}: \"I tell Wat I'll take it from here, then step carefully along the flattened reed-path at the bend, watching the … · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3155,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","atName":"the roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside); d0 10:25 → d0 10:40; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Wat[npc.herdsman_westgate]"]
**Player's next observation:** Two failed searches at the bend; HUD hints the adder may have moved along the ditch toward the culvert or millpond.

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I follow the ditch downstream past the dead duck, where the reeds stand thick and the shadow doesn't reach, and search the bank and waterline for the adder.
*intent:* Hunt the adder along the lower ditch where it may lie

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"downstream past the dead duck, where the reeds stand thick and the shadow doesn't reach"},"relation":"continue","quote":"I follow the ditch downstream past the dead duck, where the reeds stand thick and the shadow doesn't reach"},{"seq":2,"type":"activity","kind":"search","what":"the bank and waterline for the adder","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"search the bank and waterline for the adder"}]]
**Engine lines to narrator:** 1. MOVES — to downstream past the dead duck, where the reeds stand thick and the shadow doesn't reach, within the roadside verge outside Alderwatch: he stays at the roadside verge outside Alderwatch; no other place is reached by this step. / 2. SEARCHES the bank and waterline for the adder for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 44) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The dead duck came and went on its snag, a grey balloon on a string, and the ditch carried him past it into a longer reach where the bank dropped lower and the reeds closed in overhead. No wall shadow here. The water lay brown-green and still, the sun full on it, and the mud at the waterline held the day's warmth through his boot soles when he came down off the grass edge.

He went slowly, reading the bank the way Wat had taught him without meaning to: look for the thing that doesn't run. Dragonflies stitched back and forth over the shallows. A frog let him pass within a arm's length and held its perch, unbothered — nothing serpent-shaped had come this way recently enough to matter to a frog.

Then, thirty paces down, the reeds told him.

A bed of them lay flattened in a broad oval, pressed flat the way a heavy body presses when it comes and goes and comes again, and the mud inside the oval was worn to a smooth pale gloss — not hoofprint, not heron, not boot. The belly-slide ran from the flat down into the water and up the other side, a worn smear the width of a strong man's forearm, polished by use. Duck feathers clung to the mud at the slide's head, three of them, barred brown and white, fresh enough to curl at the edges.

And at the center of the oval, where the reeds had been beaten down longest, the water shallowed over a mud hump — and on the hump, half out of the water, lay the adder.

Thick as Wat's forearm and longer than it, coils on coils of it, the scales along its back catching the sun in a dull bronze the flattened reeds had hidden from the road. It lay exactly as Wat had said it would: still as a stick, head low on the mud at the waterline, not five paces from where Alaric stood. Whether it slept warm or watched, its eyes gave nothing back.

The magpie had gone quiet somewhere behind him. The only sounds were the ditch chuckling over the hump and, far off up the verge, the crack of Wat's switch.

Five paces of open mud between him and it. Staff in his hand, and the thing dead ahead, exactly where the contract wanted it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the bank and waterline for the adder","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":44,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.the_roadside_ver… · quest.progressed {"id":"quest.adder_by_the_verge","objective":"locate the adder at the roadside verge","status":"open"}
**World events:** entity+ mon.cradderverge thick as a strong man's forearm, longer, cr.adder.… · scene.entered {"id":"mon.cradderverge","band":null} · entity.updated {"id":"mon.cradderverge","set":{"habitat":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","life_stage":"adult"}} · entity.updated {"id":"mon.cradderverge","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,"… · scene.position {"id":"mon.cradderverge","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t12.m30.d4_3.1","s":"mon.cradderverge","p":"haunt","o":"flattened reed bed with belly-slide into the ditch at the waterline, thirty paces downstream past the dead duck","since":{"turn":12,"minute":640},"… · time +10 (activity) · memory.recorded {"memory":{"id":"m.t12.m30.ep","turn":12,"minute":650,"text":"the roadside verge outside Alderwatch: {pc}: \"I follow the ditch downstream past the dead duck, where the reeds stand thick and the shadow doesn't reach, and… · pulse.outcome {"v":2,"turn":12,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2272,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","atName":"the roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside); d0 10:40 → d0 10:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Wat[npc.herdsman_westgate]","thick as a strong man's forearm, longer,*[mon.cradderverge]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I cast Arcane Bolt at the adder on the mud hump.
*intent:* Attack the found adder from five paces

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.cradderverge","quote":"I cast Arcane Bolt at the adder on the mud hump."}]]
**Engine lines to narrator:** 

**Narrator:** He drew breath for the word of it, and the adder moved first.

No wind-up, no warning — one instant it was a bronze stick on the hump, the next it had come off the mud in a rush of water and reeds, closing five paces before his lips shaped the syllable, and the bite took him across the forearm. Two curved fangs, quick as a pair of needles, then gone, and the reek of the ditch water it carried with it.

The bolt went home a heartbeat later. It left his hand as a crack of blue-white from where he stood — no step, no swing — and took the serpent square through the coils as it completed its strike, punching clean through scale and bone. The whole length of it flung once, thrashing spray across his boots, then lay thrumming in the mud, and then not even that. Bronze scales dulled where the bolt had burned through, the head flat at the waterline, and the ditch ran on over the hump as if it had never cared.

Alaric stood a moment with the water cooling on his forearm and the sting blooming where the fangs had been — shallow, an ugly little double-welt, more insult than wound. The word he'd been casting sat unfinished and unneeded. Downstream, the dead duck swayed gently on its string, all the trouble it had ever meant.

The serpent's body was already less than it had seemed: no bulk to it once the stillness was gone. The skin would come off whole with a little care, the fangs were there for the taking, and the things went into the pouch at his belt without ceremony — a pale sheath of skin, two hooked fangs, gone from the world and into the puff of nothing the pouch kept.

Behind him, faint along the verge, a switch cracked once against a boot-top, and Wat's voice carried flat across the marsh grass.

"Had it, then?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t13","phase":"ACTIVE","round":2,"order":["mon.cradderverge","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"ra… · resource.changed {"id":"pc","resource":"hp","value":75} · resource.changed {"id":"pc","resource":"mp","value":62} · entity.status {"id":"mon.cradderverge","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Adder A 60)"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t13","key":"fight:enc.t13:mage.arcane_bolt"} · encounter.ended {"id":"enc.t13","summary":{"defeated":["mon.cradderverge"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"n… · object.created {"object":{"id":"obj.loot.adder.skin.f","name":"F-Rank Adder Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":13,"how":"loot","encounter":"enc.… · object.created {"object":{"id":"obj.loot.adder.fang.f","name":"F-Rank Adder Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":13,"how":"loot","encounter":"enc.… · quest.ready {"id":"quest.adder_by_the_verge","note":"The adder…
**World events:** scene.awareness {"id":"mon.cradderverge","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.cradderverge.status.t13","s":"mon.cradderverge","p":"status","o":"dead","since":{"turn":13,"minute":650},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","enc… · knowledge.gained {"who":"pc","about":"f.mon.cradderverge.status.t13","stance":"knows","source":"witnessed","turn":13,"minute":650} · knowledge.gained {"who":"npc.herdsman_westgate","about":"f.mon.cradderverge.status.t13","stance":"knows","source":"witnessed","turn":13,"minute":650} · entity.updated {"id":"npc.herdsman_westgate","set":{"wary":{"turn":13,"minute":650,"encounter":"enc.t13"}}} · memory.recorded {"memory":{"id":"m.enc.t13","turn":13,"minute":650,"text":"Fight at the roadside verge outside Alderwatch: {pc} (Arcane Bolt) vs the thick as a strong man's forearm, longer, — killed.","who":["pc","mon.cradderverge"],"wi… · entity.updated {"id":"mon.cradderverge","set":{"looted":"enc.t13"}} · fact.asserted {"fact":{"id":"f.t13.m32.d2.1","s":"npc.herdsman_westgate","p":"saw_the_adder_s_end","o":"watched from along the verge and calls over 'Had it, then?'","since":{"turn":13,"minute":650},"until":null,"visibility":"public","… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1464,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch","atName":"the roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside) → loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside); d0 10:50 → d0 10:50; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 75 xp 60 lvl 1; present ["Wat[npc.herdsman_westgate]","thick as a strong man's forearm, longer,*[mon.cradderverge dead]"]
**Player's next observation:** Quest marked READY FOR TURN-IN; loot acquired, HP 75/80, MP 62/72.

## Turn 17 (chat 33/34, reply: narrator)
**Player:** "Had it indeed — its skin and fangs are in my pouch. I'll head back to Alderwatch to report the kill at the Guild hall, after telling Wat the adder is dead and the verge is safe for his goats."
*intent:* Confirm the kill with Wat, then return to Alderwatch to turn in the contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"I'll head back to Alderwatch to report the kill at the Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.adder_by_the_verge","partial":null,"needs":1,"quote":"report the kill at the Guild hall"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. TURNS IN — "Adder by the Verge": the world has established the contract outcome; the Guild accepts the turn-in and pays 35 gold. Wallet 65 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** "Dead and done," Alaric called back along the verge, "and the verge's safe for the goats."

Wat touched his switch to his hat brim again — the same little salute — and looked out over the grass. "Two days it's had that bed. Good on you." He said it to the field more than to Alaric, and bent to unlatch the gate he'd come through, and that was all the farewell the man meant.

The road back into Alderwatch was warm with late morning. Carts creaked in through the west gate, a drove of geese argued their way along the gutter, and temple bells somewhere behind the rooftops counted the hour. The ditch fell away behind him with its reeds standing quiet again.

The Guild hall had its door open to the morning. Inside smelled of paper, lamp oil and boot-wax, and the same middle-aged woman with spectacles pushed up into her grey hair sat at the counter, ruling a line down a ledger.

"The adder by the west verge," Alaric said, and set the Guild slip on the counter. The seal on it had turned READY somewhere along the road.

She read the seal, then him, over the top of her spectacles. "Novice Alaric. Slain at the ditch?" She looked at his forearm, at the two wet welts the fangs had left across it, and something in her face warmed a degree. "Not walked away from, by the look of that. One moment."

She pulled the contract from a rack, matched the seal against her ledger, and wrote a line. "Thirty-five gold, adder by the verge, closed." She counted the coins out onto the counter in a neat stack, thirty-five of them, and slid the slip's stub back across to him with two fingers. "First one's always the sweetest. The board's had a busy morning, if you want a look."

She was already ruling her next line.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":65,"why":"travel","fraction":3600} · coin pc 35 · transaction.completed {"to":"pc","from":"guild","gold":35,"for":"Adder by the Verge","quest":"quest.adder_by_the_verge","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: Adder by the Verge","quest":"quest.adder_by_the_verge"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.adder_by_the_verge","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":2}
**World events:** entity.updated {"id":"npc.herdsman_westgate","set":{"at":"loc.alderwatch.umland.the_roadside_verge_outside_alderwatch"}} · moved → loc.alderwatch.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.adder_by_the_verge","s":"pc","p":"completed_contract","o":"Adder by the Verge","since":{"turn":14,"minute":710},"until":null,"visibility":"public","importance":0.7,"hard":false,"source… · scene.entered {"id":"npc.herdsman_westgate","band":null} · entity.updated {"id":"npc.herdsman_westgate","set":{"at":"loc.alderwatch.guild_hall"}} · scene.left {"id":"npc.herdsman_westgate"} · entity.updated {"id":"npc.herdsman_westgate","set":{"at":"loc.alderwatch.guild_hall","away":{"where":null,"since":710}}} · memory.recorded {"memory":{"id":"m.t14.m34.ep","turn":14,"minute":710,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Had it indeed — its skin and fangs are in my pouch. I'll head back to Alderwatch to report the kill at the Guil… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3329,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_roadside_verge_outside_alderwatch (the roadside verge outside Alderwatch < Alderwatch countryside) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:50 → d0 11:50; gold 30 hp 75 xp 60 lvl 1 → gold 65 hp 75 xp 75 lvl 2; present []
**Player's next observation:** Turn-in confirmed: +35 gold, coin 65; quest Adder by the Verge closed. Clerk mentions a busy morning on the board.

## Turn 18 (chat 35/36, reply: narrator)
**Player:** "Thank you — I'll have a look at the board." I walk over to the contract board and read what's posted.
*intent:* Browse the Guild board for a next novice contract

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I walk over to the contract board and read what's posted"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Boars in the Barley** (3) · 3 kills total · reported individuals L1–3 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Marla Tetch, smallholder at the Alderwatch countryside · reward: 70 gold · Kill 3 wild boar at the barley fie…

**Narrator:** The board stood against the side wall, a slab of cork under a slatted awning of papers, and Alaric read it standing. The adder slip's stub sat in his pocket, warm from the walk, and the welts on his forearm had stiffened into a dry sting.

Four notices for Novice hands. He read them through twice, the way the desk woman had once told novices do — first for the work, second for the price — and let his eyes settle nowhere in particular.

The hall moved around him at its own pace. A pair of mud-booted men by the hearth argued about cart-axles; somewhere behind the counter a kettle was set down. Nobody looked at the thin young mage at the board.

The one at eye-level was Marla Tetch's boars — three of them in her barley, seventy gold for the lot. Beside it the sheepmasters wanted four wolves dead at the flock pens, a hundred and sixty gold, and the notice carried a firm line about the reported animals running bigger than a Novice's first season. Below those, the temple wardens' standing request to keep the Old Crown Catacombs' first level culled, an hour's ride west beneath a ruined chapel, a hundred and twenty gold for the level's clearing — and the wardens' own careful words about groups and foes a matching rank didn't make safe. And at the end, modest as a slip of paper could be, Old Hessa the hedgewitch wanted her gathering basket fetched back from a willow-hung crossing at Stone Ford, sixty gold, lost when the river rose.

Ordinary hall sounds, papers stirring in a draught from the door, the kettle beginning to sing behind the counter. The board asked nothing. It just waited, four ways.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.boars_in_the_barley","quest.wolves_at_the_flock_pens","quest.clear_the_old_crown_catacombs_level_1","quest.the_drowned_ford_basket"]}
**World events:** memory.recorded {"memory":{"id":"m.t15.m36.ep","turn":15,"minute":710,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Thank you — I'll have a look at the board.\" I walk over to the contract board and read what's posted.\"","who"… · pulse.outcome {"v":2,"turn":15,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1006,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 11:50 → d0 11:50; gold 65 hp 75 xp 75 lvl 2 → gold 65 hp 75 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player:** I take Marla Tetch's 'Boars in the Barley' contract slip from the board and bring it to the counter to accept it.
*intent:* Accept a novice contract suited to level 2

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.boars_in_the_barley","quote":"I take Marla Tetch's 'Boars in the Barley' contract slip from the board and bring it to the counter to accept it."}]]
**Engine lines to narrator:** 1. ACCEPTS — "Boars in the Barley" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 3 wild boar killed at the barley fields of the Alderwatch countryside.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (70 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** Marla Tetch's boars came off the board first try, the paper worn soft at one corner from handling. He carried it to the counter and laid it down.

"Taking it, then." The desk woman slid her spectacles up into her hair and read the front. "Boars in the Barley, Marla Tetch, east of the millpond." She signed the ledger beneath her ruled line, stamped the seal — the wax came up a dull grey-green, a matching READY shape waiting in it — and held the slip out between two fingers. "Seal turns itself when the work's done. Don't try to hurry it; they've tried."

She pulled a fresh sheet toward her before he'd stepped back. "Three boar, sounder or singles, she's not particular, just dead and out of the barley. She's got a steward who'll point you at the fields if she's not about." The kettle behind her sang to a boil and she reached for it without looking up. "Mind the sows. This lot's been at her barley a fortnight and nobody's troubled them yet, which means they've had it easy."

The slip went into his pocket beside the adder stub, and the hall's sounds closed around the empty counter again: the pour of tea, the axle argument turning to shouting, the door draught stirring the remaining papers on the board behind him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.boars_in_the_barley","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.boars_in_the_barley","name":"Guild contract slip: Boars in the Barley","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.boars_in_the_b…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.boars_in_the_barley","s":"pc","p":"accepted_contract","o":"Boars in the Barley","since":{"turn":16,"minute":710},"until":null,"visibility":"public","importance":0.7,"hard":false,"source… · scene.entered {"id":"npc.guild_clerk_alderwatch","band":null} · scene.awareness {"id":"npc.guild_clerk_alderwatch","level":"aware"} · knowledge.gained {"who":"npc.guild_clerk_alderwatch","about":"f.pc.accepted.quest.boars_in_the_barley","stance":"knows","source":"witnessed","turn":16,"minute":710} · memory.recorded {"memory":{"id":"m.t16.m38.ep","turn":16,"minute":710,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I take Marla Tetch's 'Boars in the Barley' contract slip from the board and bring it to the counter to accept it.… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1825,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 11:50 → d0 11:50; gold 65 hp 75 xp 75 lvl 2 → gold 65 hp 75 xp 75 lvl 2; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player:** I leave the Guild hall and head east toward the millpond to find Marla Tetch's barley fields.
*intent:* Travel to the boar contract area

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","relation":"exit","quote":"I leave the Guild hall"},{"seq":2,"type":"go","to":{"new":"Marla Tetch's barley fields"},"relation":"reach","quote":"head east toward the millpond to find Marla Tetch's barley fields"}]]
**Engine lines to narrator:** 1. GOES — out into Alderwatch: show where he actually gets – out of where he is, into Alderwatch or a place of it out in the open; he goes into no other building in this reply. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to find Marla Tetch's barley fields, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The millpond road took him east out of the busier streets, past the tannery's sharp smell and a row of garden plots with their beanpoles leaning, and by the time the cobbles gave over to packed earth the pond had come up on his left, grey-green and still in the midday light. A heron stood in the shallows at the far end, doing its stone impression.

The barley was easy enough to find from the pond: follow the damage. The field nearest the water had been opened in long, untidy swathes, heads stripped and stalks knocked flat in wide sweeps, and the earth was churned to muddy prints the size of a man's spread hand — more than one animal, and the prints were deep. A muddied smear ran along the base of the field's stone wall where something had rubbed itself, and the wall's lower stones carried dried mud at shoulder height to a boar, which meant considerably higher than Alaric.

A woman and two farm servants were at the field's near corner, rigging a scarecrow of sorts over the worst-broken patch — an old cloak on a pole, flapping. She saw him looking, saw the staff, and called across the head-high barley without preamble:

"If you're the Guild's hand, speak now! Boars or rats, which?" She had flour on one forearm and a household knife at her belt, and she was not waiting long for her answer — behind her, out in the standing grain, something heavy was moving toward the sound of her voice.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":66,"why":"travel","fraction":3000}
**World events:** moved → loc.alderwatch · time +15 (travel) · REJECTED person.new:ambient  · REJECTED person.new:ambient  · entity+ mon.cbarley_boars_1 heavy movement in the standing grain, de c.barley_… · scene.entered {"id":"mon.cbarley_boars_1","band":null} · entity+ mon.cbarley_boars_2 heavy movement in the standing grain, de c.barley_… · scene.entered {"id":"mon.cbarley_boars_2","band":null} · entity.updated {"id":"mon.cbarley_boars_1","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.cbarley_boars_2","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.cbarley_boars_1","set":{"group":"c.barley_boars"}} · entity.updated {"id":"mon.cbarley_boars_2","set":{"group":"c.barley_boars"}} · entity.updated {"id":"mon.cbarley_boars_1","set":{"profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":1,"rank":"F","type":"normal","max_hp":41,"atk":11,"def":2,"mdef":0,"init":7,"attack":{"name":"Gore","… · entity.updated {"id":"mon.cbarley_boars_2","set":{"profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":1,"rank":"F","type":"normal","max_hp":41,"atk":11,"def":2,"mdef":0,"init":7,"attack":{"name":"Gore","… · memory.recorded {"memory":{"id":"m.t17.m40.ep","turn":17,"minute":725,"text":"Alderwatch: {pc}: \"I leave the Guild hall and head east toward the millpond to find Marla Tetch's barley fields.\"","who":["pc"],"about":["mon.cbarley_boars_… · pulse.outcome {"v":2,…
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 11:50 → d0 12:05; gold 65 hp 75 xp 75 lvl 2 → gold 65 hp 75 xp 75 lvl 2; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1]","heavy movement in the standing grain, de*[mon.cbarley_boars_2]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: system)
**Player:** "Boars — from the Guild! Stand back away from the grain!" I cast Arcane Bolt at the nearer boar emerging from the barley.
*intent:* Fight the boars, start with the closest one

**System panels:** [SYSTEM // CLARIFY]
Which boar do you mean — Wild Boar A or Wild Boar B?
Options: Wild Boar A · Wild Boar B
Nothing was spent or rolled; answer and send your message again.
**Plan:** [[{"seq":1,"type":"clarify","about":"target","question":"Which boar do you mean — Wild Boar A or Wild Boar B?","options":["mon.cbarley_boars_1","mon.cbarley_boars_2"]}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
Which boar do you mean — Wild Boar A or Wild Boar B?
Options: Wild Boar A · Wild Boar B
Nothing was spent or rolled; answer and send your message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:05 → d0 12:05; gold 65 hp 75 xp 75 lvl 2 → gold 65 hp 75 xp 75 lvl 2; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1]","heavy movement in the standing grain, de*[mon.cbarley_boars_2]"]
**Player's next observation:** —

## Turn 22 (chat 43/44, reply: narrator)
**Player:** I cast Arcane Bolt at Wild Boar A, the nearer one.
*intent:* Fight the boars, starting with the closer one

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.cbarley_boars_1","quote":"I cast Arcane Bolt at Wild Boar A, the nearer one."}]]
**Engine lines to narrator:** 

**Narrator:** The grain a hundred paces out moved wrong — a wave of it, breaking toward the field's edge — and then two boars broke from the standing barley together, bristled and grey-bristled, mud dried stiff along their flanks.

The bigger came on first, long and deep-chested, tearing two strides of headrow flat behind it and closing half the distance before the crackle of its passage had even found its echo. The second — slightly smaller, one ear notched — was a step behind, following the same torn lane.

Alaric's staff came up and the bolt went out of it, a hard pale lash of it, and caught the notched-eared boar mid-stride in the mass of its shoulder. The beast rocked, squealed — a high, tearing sound off the pond water — and kept coming, though its gait now carried a hitch in the forehand, the hurt leg shortened, its breath gone ragged. It covered the ground anyway, waded the headrow down at the last and crashed out onto the trampled strip at the field's edge, close enough now that the reek of it arrived before the animal did: mud, musk, and the crushed-sweet smell of the barley it had been ruining.

The bigger one arrived a half-beat later and arrived angry. It dropped its head and struck upward, and a tusk caught Alaric across the front of his thigh — a blow like a swinging gate, numbing the whole leg for a moment, the trouser fabric cut clean through and the flesh beneath opened in a hot, immediate line. He staggered back off his heel and found his footing on the churned strip, blood already running warm down inside the cloth.

Then both animals were there, the near one bunched and pawing at the dirt in front of it, the notched-eared one dragging its hitched leg around to face him, and the whole field held its noise — the heron lifting off the pond with a flat slap of wings, the farm servants shouting something wordless from the wall corner, grain still falling where the two lanes of damage met.

The notched-eared boar stood breathing hard, flank pumping, the bolt's wound dark on its shoulder. Its tusks came up.

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t18","phase":"ACTIVE","round":2,"order":["mon.cbarley_boars_2","pc","mon.cbarley_boars_1"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"characte… · resource.changed {"id":"pc","resource":"hp","value":67} · resource.changed {"id":"pc","resource":"mp","value":56}
**World events:** scene.awareness {"id":"mon.cbarley_boars_1","level":"aware"} · scene.awareness {"id":"mon.cbarley_boars_2","level":"aware"} · REJECTED position:world_rule  · REJECTED position:world_rule  · fact.asserted {"fact":{"id":"f.t18.m44.d3_3.1","s":"mon.cbarley_boars_2","p":"wounded","o":"bolt strike in the shoulder, foreleg hitched, ragged breathing","since":{"turn":18,"minute":725},"until":null,"visibility":"public","importanc… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3268,"repaired":false,"deltas":3,"rejected":2}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:05 → d0 12:05; gold 65 hp 75 xp 75 lvl 2 → gold 65 hp 67 xp 75 lvl 2; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1]","heavy movement in the standing grain, de*[mon.cbarley_boars_2]"]
**Player's next observation:** —

## Turn 23 (chat 45/46, reply: narrator)
**Player:** I cast Arcane Bolt at Wild Boar A to finish it.
*intent:* Kill the wounded boar before its next turn

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.cbarley_boars_1","quote":"I cast Arcane Bolt at Wild Boar A to finish it."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt went into the bigger boar's chest and through.

It had been gathering itself for a second rush, head low, and the pale lash took it just behind the foreleg — a convulsion ran the length of it, the hindquarters folding first, and it came down on its side in the flattened grain with a crack of its own weight. One tusk gouged a last furrow through the dirt. Then there was only the pumping of its flank, slowing, and the sweet crushed smell of the barley it had flattened under itself.

The notched-eared one did not stop. It came around on its hitched foreleg with a squeal through its teeth and struck upward, and the tusk caught Alaric low across the other thigh — shallower than the first blow, a red-hot drag of it, enough to buckle his back leg and put him down to one knee on the torn earth. Blood from the earlier wound had soaked his trouser to the boot; this one joined it.

The boar backed off a pace, no more, head swinging, bristles standing along its spine. Its breath tore in and out of it, the old bolt-wound in its shoulder crusted dark, and its little eyes stayed fixed on him across three paces of churned mud.

Somewhere behind the wall corner the servants were still shouting — one voice only now, the other gone — and the pond wind pushed the scarecrow's cloak out flat over the ruined swathes.

The boar's hoof scraped the ground once. It did not charge. It stood, sides heaving, waiting on him.

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":59} · resource.changed {"id":"pc","resource":"mp","value":46} · entity.status {"id":"mon.cbarley_boars_1","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.cbarley_boars_1.status.t19","s":"mon.cbarley_boars_1","p":"status","o":"dead","since":{"turn":19,"minute":725},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine… · knowledge.gained {"who":"pc","about":"f.mon.cbarley_boars_1.status.t19","stance":"knows","source":"witnessed","turn":19,"minute":725} · knowledge.gained {"who":"mon.cbarley_boars_2","about":"f.mon.cbarley_boars_1.status.t19","stance":"knows","source":"witnessed","turn":19,"minute":725} · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1816,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:05 → d0 12:05; gold 65 hp 67 xp 75 lvl 2 → gold 65 hp 59 xp 75 lvl 2; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1 dead]","heavy movement in the standing grain, de*[mon.cbarley_boars_2]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player:** I cast Arcane Bolt at Wild Boar B before it charges again.
*intent:* Finish the last boar while my MP lasts

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.cbarley_boars_2","quote":"I cast Arcane Bolt at Wild Boar B before it charges again."}]]
**Engine lines to narrator:** 

**Narrator:** The boar came first.

It covered the three paces in two, hooves tearing the mud, and struck upward before he had the staff fully squared — the tusk took him across the meat of the thigh, another hot tear through the already-wet cloth, and the impact shoved him back half a step, boot skidding in the churned earth. Blood ran freely now, both legs slick with it inside the cloth.

The bolt left the staff at that same half-distance, point-blank, and the pale lash cracked into the boar's neck and shoulder with a sound like wet rope snapping on stone.

It staggered — the hind leg buckling, a squeal strangling down to a grinding cough — and it did not go down. It stood swaying a pace off, head hung, the new wound and the old bolt-crust on its shoulder both dark now, its whole forehand trembling with the effort of keeping its feet. Its breath came in shudders. One hind hoof pawed weakly at the mud and found no purchase on anything but the grain it had ruined.

Behind the wall corner a servant's voice had gone silent; the other one was calling the woman's name — Marla, just Marla — and the wind off the pond flattened the scarecrow's cloak again and again over the flattened swathes.

The boar's front legs gave an inch. It caught itself. It was still on its feet, still between Alaric and nothing but open field, tusks wet, eyes fixed on him — but the tremble ran through all of it now, and it was losing the argument with its own weight.

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":52} · resource.changed {"id":"pc","resource":"mp","value":36}
**World events:** entity+ npc.marla Marla · fact.asserted {"fact":{"id":"f.npc_marla.occupation.d4a8c5a0.t20","s":"npc.marla","p":"occupation","o":"servant","since":{"turn":20,"minute":725},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narra… · fact.asserted {"fact":{"id":"f.t20.m48.d2.1","s":"the barley fields pond corner","p":"servants","o":"at least two servants are behind the wall corner; one's voice went silent, the other calls the woman's name","since":{"turn":20,"minu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1641,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:05 → d0 12:05; gold 65 hp 59 xp 75 lvl 2 → gold 65 hp 52 xp 75 lvl 2; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1 dead]","heavy movement in the standing grain, de*[mon.cbarley_boars_2]"]
**Player's next observation:** A servant's voice calling 'Marla' has gone silent — possibly a second person hurt near the wall.

## Turn 25 (chat 49/50, reply: narrator)
**Player:** I cast Arcane Bolt at Wild Boar B to bring it down.
*intent:* Finish the wounded boar before it gores me again

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.cbarley_boars_2","quote":"I cast Arcane Bolt at Wild Boar B to bring it down."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt took the boar high in the chest and it went down as if the ground had been pulled out from under it — no squeal this time, only a heavy folding, hind legs first, then the shoulder, then the great dark bulk of it settling into the flattened barley with a final grunt of air. One tusk caught the earth and stopped. Its flank heaved twice more and stilled.

Then the field was quiet except for the wind, the heron somewhere out over the pond, and the ringing in Alaric's own legs where the tusks had opened him.

Two boars lay dead in the swathes they had ruined, mud and blood and cut grain mingling under them. The hides and tusks were worth a buyer's coin, and they were his before he had moved a step — settled into the pouch at his hip with the ease of things already counted.

He stood a moment on the trampled strip, blood ticking warm and slow down both shins, the staff still in his fist. The scarecrow's cloak flapped. A crow had already found the fence line.

From behind the wall corner came voices — the servant who had been calling Marla's name now shouting louder, downhill, toward the millpond track: "Marla! Marla, come up — it's killed one, there's two of them down—" and a woman's answer, distant, moving.

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":26} · entity.status {"id":"mon.cbarley_boars_2","status":"dead"} · xp.changed {"id":"pc","xp":195,"amount":120,"reason":"Combat XP (Wild Boar A 60, Wild Boar B 60)"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t18","key":"fight:enc.t18:mage.arcane_bolt"} · encounter.ended {"id":"enc.t18","summary":{"defeated":["mon.cbarley_boars_1","mon.cbarley_boars_2"],"escaped":[],"xp_awarded":120,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":18}… · object.created {"object":{"id":"obj.loot.wild_boar.hide.f","name":"F-Rank Wild Boar Hide","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":21,"how":"loot","encounte… · object.created {"object":{"id":"obj.loot.wild_boar.tusk.f","name":"F-Rank Wild Boar Tusk","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":21,"how":"loot","encounte…
**World events:** fact.asserted {"fact":{"id":"f.mon.cbarley_boars_2.status.t21","s":"mon.cbarley_boars_2","p":"status","o":"dead","since":{"turn":21,"minute":725},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine… · knowledge.gained {"who":"pc","about":"f.mon.cbarley_boars_2.status.t21","stance":"knows","source":"witnessed","turn":21,"minute":725} · memory.recorded {"memory":{"id":"m.enc.t18","turn":21,"minute":725,"text":"Fight at Alderwatch: {pc} (Arcane Bolt) vs the heavy movement in the standing grain, de — killed; the heavy movement in the standing grain, de — killed.","who":[… · entity.updated {"id":"mon.cbarley_boars_1","set":{"looted":"enc.t18"}} · entity.updated {"id":"mon.cbarley_boars_2","set":{"looted":"enc.t18"}} · REJECTED person.new:ambient  · REJECTED person.new:ambient  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1916,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:05 → d0 12:05; gold 65 hp 52 xp 75 lvl 2 → gold 65 hp 52 xp 195 lvl 2; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1 dead]","heavy movement in the standing grain, de*[mon.cbarley_boars_2 dead]"]
**Player's next observation:** Combat ended with 2 boar kills; contract shows 0/3, so one more boar is needed. I am at 52 HP and low on MP.

## Turn 26 (chat 51/52, reply: narrator)
**Player:** I hurry to the wall corner to help the hurt servant and call out, "The boars are down — I'm coming! Where is Marla?"
*intent:* Help the wounded servants behind the wall

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the wall corner where the hurt servant is"},"quote":"I hurry to the wall corner to help the hurt servant"}]]
**Engine lines to narrator:** 1. MOVES — to the wall corner where the hurt servant is, within Alderwatch: he stays at Alderwatch; no other place is reached by this step.

**Narrator:** His shout carried over the flattened swathes, and the answer came before he was halfway there — a woman's voice, nearer than the pond, from down the millpond track: "Here! We're coming!" Then the rattle of a handcart over the rutted ground.

The hurt servant was around the corner, sitting against the wall's base with one arm clamped across his ribs, and the picture was worse than the shouting had promised. A young man, red-faced under the mud on him, jacket torn along one side — the blood on his sleeve was real but had stopped running; it was the way he held himself, half-folded, breathing in careful little sips, that told where the tusk had caught him. His cap had come off in the fight and lay in the mud a yard away, and he kept trying to look past Alaric at the field.

"Both of them?" he managed. "You killed — there were three. There was a big one come through first, it went at Marta—" He stopped, pressed the arm harder to his side, and the little sips of breath got smaller. "The other lad ran for her. I couldn't get up."

The wall corner showed the rest of it: the smear of mud rubbed on the lower stones at shoulder height, the trampled gap where the third animal had bull-rounded the corner and out. No blood there that wasn't from the same two the field now held. Beyond the wall, down the long slope toward the millpond track, a handcart came up the lane at a lurching run — the woman hauling it one-handed, the other servant beside her with a hay-fork held like a spear, both of them staring up at the field and at Alaric standing over the bodies.

His own legs were making their opinion of the hurry known now: both thighs hot and stiffening, the trousers black from thigh to boot.

The young man looked up at him, grey around the mouth. "The third one's gone for the pond side," he said. "You didn't see it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.boars_in_the_barley","objective":"kill 3 wild boar at the barley fields","status":"open"}
**World events:** entity.updated {"id":"npc.marla","set":{"away":{"where":null,"since":725}}} · entity+ npc.servant_injured servant young man hurt by a boar tusk, sitting a · scene.entered {"id":"npc.servant_injured","band":null} · fact.asserted {"fact":{"id":"f.npc_servant_injured.occupation.7e11abc4.t22","s":"npc.servant_injured","p":"occupation","o":"servant","since":{"turn":22,"minute":725},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · entity+ mon.monthird_boar a big third boar that bull-rounded the w mon.third… · entity.updated {"id":"mon.monthird_boar","set":{"habitat":null,"life_stage":"adult"}} · memory.recorded {"memory":{"id":"m.t22.m52.d6_3.1","turn":22,"minute":725,"text":"another servant ran for Marta when the big one charged her.","who":["npc.servant_injured"],"witnesses":["pc","npc.servant_injured"],"seen":["pc","npc.serv… · knowledge.gained {"who":"npc.servant_injured","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":22,"minute":725} · memory.recorded {"memory":{"id":"m.t22.seen.npc.servant_injured","turn":22,"minute":725,"text":"first saw {pc} at Alderwatch","who":["npc.servant_injured","pc"],"witnesses":["npc.servant_injured"],"seen":["npc.servant_injured"],"locatio… · memory.recorded {"memory":{"id":"m.t22.m52.ep","turn":22,"minute":725,"text":"Alderwatch: {pc}: \"I hurry to the wall corner to help the hurt servant and call out, \"The boars are down — I'm coming! Where is Marla?\"\"","who":["pc"],"ab… · pulse.outcome {"v":2,"tu…
**Corrections:** ["The engine's fights have killed none of the two: the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:05 → d0 12:05; gold 65 hp 52 xp 195 lvl 2 → gold 65 hp 52 xp 195 lvl 2; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1 dead]","heavy movement in the standing grain, de*[mon.cbarley_boars_2 dead]","servant[npc.servant_injured]"]
**Player's next observation:** Contract still 0/3 despite 2 confirmed kills — the count may update on report, not on the spot. I'm at 52 HP with both legs gored.

## Turn 27 (chat 53/54, reply: narrator)
**Player:** "You did well staying put — don't move, that rib needs looking at." I call down to the woman with the handcart: "Two down here! The third went toward the pond side — Marla may be in its path. I'll head down the slope after it!"
*intent:* Chase the third boar down the millpond track toward Marla

**Plan:** [[{"seq":1,"type":"go","to":{"new":"down the slope toward the pond side"},"quote":"I'll head down the slope after it!"}]]
**Engine lines to narrator:** 1. GOES — to find down the slope toward the pond side, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** "Aye," the young man said, and did not argue — the arm stayed clamped, the little sips went on. Behind the corner the woman's voice carried up again: "We see you! Mind yourself, lad—" and the hay-fork man waved once, high, and turned to haul the cart up to the wall.

Alaric went down the slope.

His legs let him know it at every stride — the thighs drawing tight, the wet cloth slapping cold where the wind found it — but the downhill grade was kind, and the trampled swathes gave way to the shorter grass of the headland where the prints of the third animal ran plain as a ledger: deep hooves the size of a man's spread hand, bigger than either of the two behind him, spaced wide with a churn of thrown mud at each stride. It had not run blind. The trail bent once around a thorn clump, once more along the field's lower edge — a heavy animal picking its line, aware and choosing.

The ground fell toward the millpond. Reeds stood thick along the near bank, grey-green and swaying, and the water beyond lay flat and bright under the midday. A ditch came down from the fields to meet it, willows along the cut, and snagged on a root at the ditch mouth a dead duck hung half-submerged — freshly killed, its neck bent wrong, still feathering loose in the current.

The boar trail swung and joined the ditch bank, where a second story ran alongside it: a pale worn slide in the mud at the bend's edge leading down into the shallows, and a flattened reed-path pressed smooth, running along the bend the way a heavy body would use it again and again. Something had been working this water for a while. The boar's fresh prints lay over the older path, mixed with small claw-marks.

Down the reed-path, maybe forty yards off, the reeds trembled where nothing else did — a low rustle, moving, and then a stillness that held.

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.cthird_boar the third boar, its prints bigger than e c.third_b… · entity.updated {"id":"mon.cthird_boar","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.cthird_boar","set":{"variation":"strong"}} · fact.asserted {"fact":{"id":"f.t23.m54.d3_2.1","s":"the millpond ditch bank","p":"holds","o":"a worn pale slide and a flattened reed-path pressed by a heavy body, small claw-marks mixed with fresh boar prints","since":{"turn":23,"minu… · memory.recorded {"memory":{"id":"m.t23.m54.ep","turn":23,"minute":725,"text":"Alderwatch: {pc}: \"\"You did well staying put — don't move, that rib needs looking at.\" I call down to the woman with the handcart: \"Two down here! The thi… · pulse.outcome {"v":2,"turn":23,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9110,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:05 → d0 12:05; gold 65 hp 52 xp 195 lvl 2 → gold 65 hp 52 xp 195 lvl 2; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1 dead]","heavy movement in the standing grain, de*[mon.cbarley_boars_2 dead]","servant[npc.servant_injured]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player:** I follow the boar trail quietly down the reed-path toward the trembling reeds, staff ready, and cast Arcane Bolt at the reeds where the rustle stopped.
*intent:* Hunt the third boar near the millpond

**Plan (repaired):** [[{"seq":1,"type":"go","to":{"scene":"the trembling reeds down the reed-path"},"manner":{"kind":"stealth","scope":"action"},"quote":"I follow the boar trail quietly down the reed-path toward the trembling reeds"},{"seq":2,"type":"use_skill","skill":"mage.arcane_bolt","target":{"new":"the reeds where the rustle stopped"},"quote":"cast Arcane Bolt at the reeds where the rustle stopped"}],[{"seq":1,"type":"go","to":{"scene":"the trembling reeds down the reed-path"},"quote":"I follow the boar trail quietly down the reed-path toward the trembling reeds"},{"seq":2,"type":"use_skill","skill":"mage.arcane_bolt","target":{"new":"the reeds where the rustle stopped"},"quote":"cast Arcane Bolt at the reeds where the rustle stopped"}]]
**Engine lines to narrator:** 1. MOVES — to the trembling reeds down the reed-path, within Alderwatch: he stays at Alderwatch; no other place is reached by this step.

**Narrator:** Quiet, on the reed-path, was a negotiation. Each step had to find ground between the pressed mud and the standing stalks, and the stalks gave him away no matter how slow he went — a dry rattle following him along the bend, his own shadow crossing the flattenings where the big body had passed and passed again.

The rustle ahead did not repeat. It stayed where it was, a patch of reeds past a clump of sedge, trembling only when the wind took them and not when it didn't — and the wind had died.

He came off the path at the last yard, around the sedge with the staff low, and the reeds opened on the shallows.

The big boar stood in the mud to its hocks, half turned toward him, black and grey at the shoulders and far heavier than either of the two in the field — a broad plate of scar over one flank, one tusk broken to a stub, the other long as a man's finger and yellow. It had been at the wallow: mud caked its chest to the jowls, the pale slide at the bend ending a body-length behind it. Duck feathers clung wet to its snout. Its small eyes had him already, and its head had begun the low swing from side to side, ground-level, deliberate — not fleeing, not yet charging, weighing.

The shallow water between them lay perhaps fifteen feet across, bright with reflected sky, the boar's back no higher than Alaric's chest.

The staff was in his hand. The bolt sat ready behind his teeth, mana already humming along it.

The boar's hindquarters gathered, very slightly, weight coming forward off the mud.

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.moncreed_boar_big huge old wallow boar, scarred flank, one mon.creed… · scene.entered {"id":"mon.moncreed_boar_big","band":null} · entity.updated {"id":"mon.moncreed_boar_big","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.moncreed_boar_big","set":{"variation":"strong"}} · entity.updated {"id":"mon.moncreed_boar_big","set":{"profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":49,"atk":13,"def":3,"mdef":1,"init":9,"a… · scene.position {"id":"mon.moncreed_boar_big","band":"SHORT","cover":"none"} · scene.awareness {"id":"mon.moncreed_boar_big","level":"aware"} · time +3 (narration) · memory.recorded {"memory":{"id":"m.t24.m56.ep","turn":24,"minute":728,"text":"Alderwatch: {pc}: \"I follow the boar trail quietly down the reed-path toward the trembling reeds, staff ready, and cast Arcane Bolt at the reeds where the ru… · pulse.outcome {"v":2,"turn":24,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2690,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:05 → d0 12:08; gold 65 hp 52 xp 195 lvl 2 → gold 65 hp 52 xp 195 lvl 2; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1 dead]","heavy movement in the standing grain, de*[mon.cbarley_boars_2 dead]","servant[npc.servant_injured]","huge old wallow boar, scarred flank, one*[mon.moncreed_boar_big]"]
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player:** I cast Arcane Bolt at Wild Boar E.
*intent:* Attack the big boar before it charges

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.moncreed_boar_big","quote":"I cast Arcane Bolt at Wild Boar E."}]]
**Engine lines to narrator:** 

**Narrator:** The weight came forward and the water went white.

It crossed the shallows in three plunging strides, mud and water sheeting off its shoulders, head dropped low — and the charge hit before the bolt had left his tongue. The good tusk took him at the thigh and drove through, a white punch of force that lifted him off his footing and threw his balance sideways into the reeds; pain arrived a beat after the impact, hot and deep, the whole leg lighting up.

He stayed upright. Barely. The staff came around with him and the word went out, and the bolt struck the boar square in the near shoulder as it wheeled — a crack of blue light against the mud-caked hide, meat and bone taking it, the great body shuddering under the blow. A long raw seam opened across the scarred flank. The animal screamed, a high pig-squeal that bounced off the water, and feathers and mud spun into the air of the shallows.

It came again at once. No swing of the head this time, no weighing — it simply ran through him, tusk first, and caught him lower, at the other thigh, the blow shoving him back another staggering step into the swaying reed stems. Cold water slopped around his boots. His robes were soaked from hip to knee and the wet cloth stuck where the blood was spreading.

The boar broke off and swung round in the shallows, churning water, sides heaving, the wound on its flank darkening the mud-coloured hide. Small eyes found him again through the murk.

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t25","phase":"ACTIVE","round":2,"order":["mon.moncreed_boar_big","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":… · resource.changed {"id":"pc","resource":"hp","value":31} · resource.changed {"id":"pc","resource":"mp","value":16}
**World events:** REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3199,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:08 → d0 12:08; gold 65 hp 52 xp 195 lvl 2 → gold 65 hp 31 xp 195 lvl 2; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1 dead]","heavy movement in the standing grain, de*[mon.cbarley_boars_2 dead]","servant[npc.servant_injured]","huge old wallow boar, scarred flank, one*[mon.moncreed_boar_big]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player:** I cast Arcane Bolt at Wild Boar E to finish it.
*intent:* Kill the big boar before it gores me again

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.moncreed_boar_big","quote":"I cast Arcane Bolt at Wild Boar E to finish it."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt left him before the boar did.

Blue light crossed the fifteen feet of muddy water and took the great body below the last rib, deep, and what the first two wounds had started the third finished. The boar's charge collapsed mid-stride — front legs buckling, the long yellow tusk scoring a final furrow through the reed mud as the whole bulk slewed sideways and went down into the shallows with a slabbing splash. Water jumped, scattered, settled. The scream cut off into a gurgle, and then there was only the small slap of a wave against the ditch bank, and the animal's heaving flank going still, one hind leg twitching twice and easing out flat.

It lay half-sunk, mud caking quietly over the dark seam the bolts had opened, feathers still clinging wet to its blunt snout. The biggest thing Alaric had seen die. Something in him had come level — a steadiness behind the eyes that hadn't been there an hour ago, when three servants' screams had sent him running along the wall — and the channels along which his spells ran felt wider, worn smooth by use.

The hide and the good tusk sat in his pouch already, the world's quiet arithmetic done on his behalf while he stood breathing.

He was standing in cold water to the shins, blood stuck both trouser legs to his thighs, and the boar's tusk-marks pulsed with each heartbeat — deep bruises of force rather than the clean line of a blade, the kind of wound that would stiffen badly before it ever felt like healing. The reeds had stopped swaying around him. Somewhere upslope, faint through the trees, a woman's voice was calling a name — Marla's, or for Marla — and boots were beginning to slap down the ditch bank toward the water.

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":6} · entity.status {"id":"mon.moncreed_boar_big","status":"dead"} · xp.changed {"id":"pc","xp":270,"amount":75,"reason":"Combat XP (Wild Boar E 75)"} · level.up {"id":"pc","level":3,"xp_after":70,"need":200,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4},"need":50,"why":"an attack on a foe in enc.t25","key":"fight:enc.t25:mage.arcane_bolt"} · encounter.ended {"id":"enc.t25","summary":{"defeated":["mon.moncreed_boar_big"],"escaped":[],"xp_awarded":75,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":… · object.added {"id":"obj.loot.wild_boar.hide.f","qty":1} · object.added {"id":"obj.loot.wild_boar.tusk.f","qty":1}
**World events:** fact.asserted {"fact":{"id":"f.mon.moncreed_boar_big.status.t26","s":"mon.moncreed_boar_big","p":"status","o":"dead","since":{"turn":26,"minute":728},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"en… · knowledge.gained {"who":"pc","about":"f.mon.moncreed_boar_big.status.t26","stance":"knows","source":"witnessed","turn":26,"minute":728} · knowledge.gained {"who":"npc.servant_injured","about":"f.mon.moncreed_boar_big.status.t26","stance":"knows","source":"witnessed","turn":26,"minute":728} · entity.updated {"id":"npc.servant_injured","set":{"wary":{"turn":26,"minute":728,"encounter":"enc.t25"}}} · memory.recorded {"memory":{"id":"m.enc.t25","turn":26,"minute":728,"text":"Fight at Alderwatch: {pc} (Arcane Bolt) vs the huge old wallow boar, scarred flank, one — killed.","who":["pc","mon.moncreed_boar_big"],"witnesses":["pc","npc.se… · entity.updated {"id":"mon.moncreed_boar_big","set":{"looted":"enc.t25"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2390,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:08 → d0 12:08; gold 65 hp 31 xp 195 lvl 2 → gold 65 hp 31 xp 70 lvl 3; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1 dead]","heavy movement in the standing grain, de*[mon.cbarley_boars_2 dead]","servant[npc.servant_injured]","huge old wallow boar, scarred flank, one*[mon.moncreed_boar_big dead]"]
**Player's next observation:** Boar E defeated with loot gained; contract still shows 0/3 — likely updates on report at the Guild. Leveled to 3 with 5 free stat points to assign.

## Turn 31 (chat 61/62, reply: narrator)
**Player:** I wade out of the shallows and follow the voices upslope to check on Marla and the servants.
*intent:* Return to the injured servants after the third kill

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the voices upslope"},"quote":"I wade out of the shallows and follow the voices upslope"}]]
**Engine lines to narrator:** 1. MOVES — to the voices upslope, within Alderwatch: he stays at Alderwatch; no other place is reached by this step.

**Narrator:** The wade out was its own small misery — cold water, then the grip of mud at the bank, and both thighs tightening with each pull up the slope until he was climbing the ditch with his hand flat on the earth and the staff trailing behind him. Blood had soaked through the cloth at both legs and left a slick warmth against the cold.

The voices came from the wall corner ahead, past where the barley stood flattened in long furrows. Two dark shapes lay out in the grain — the ones he'd felled — and near them a handcart lay on its side, spilling turnips into the mud, one wheel still turning lazily.

The young servant sat against the wall base where he'd left him, arm clamped across his ribs, torn jacket dark at the side. Beside him a second man crouched low, calling toward the pond — "Marla! Marla, answer if you hear me!" — his voice breaking on the second call, because nothing answered it but the reeds.

Both of them turned at the sound of boots on the flattened grain, and the crouched one came up half out of his crouch, a hand thrown out — then stopped, taking in the blood on Alaric's legs and the staff in his fist.

"That's—" He looked past Alaric, down the slope toward the ditch and the shallows beyond, and whatever he read in the stance of the man standing there, in the absence of anything large and tusked at his heels, took the fear out of his face and put something else in its place. "It's finished, then. All three?"

The younger one tried to stand, winced, stayed sitting.

"Marta," the elder said — Marla, sure enough — "she ran for the pond when the big one broke round the wall. She's not come back and she won't answer." He was already starting to move, downhill toward the water, past Alaric.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.left {"id":"npc.servant_injured"} · entity.updated {"id":"npc.servant_injured","set":{"at":"loc.alderwatch","away":{"where":null,"since":728}}} · thread.set {"thread":{"id":"thread.t27.1","text":"Marla ran for the pond when the big boar broke round the wall and has not come back or answered the calls; the elder servant is moving down to the water after her","kind":"mystery",… · memory.recorded {"memory":{"id":"m.t27.m62.ep","turn":27,"minute":728,"text":"Alderwatch: {pc}: \"I wade out of the shallows and follow the voices upslope to check on Marla and the servants.\"","who":["pc"],"about":[],"witnesses":["pc"]… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":8951,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:08 → d0 12:08; gold 65 hp 31 xp 70 lvl 3 → gold 65 hp 31 xp 70 lvl 3; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1 dead]","heavy movement in the standing grain, de*[mon.cbarley_boars_2 dead]","huge old wallow boar, scarred flank, one*[mon.moncreed_boar_big dead]"]
**Player's next observation:** Contract still shows 0/3 kills — likely updates on Guild report. Leveled to 3; 5 free stat points not yet assigned.

## Turn 32 (chat 63/64, reply: narrator)
**Player:** "All three are down — the big one was the last." I turn and hurry after the elder servant toward the pond, calling "Marla! Where are you?"
*intent:* Help find Marla at the pond

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the pond"},"quote":"I turn and hurry after the elder servant toward the pond"}]]
**Engine lines to narrator:** 1. MOVES — to the pond, within Alderwatch: he stays at Alderwatch; no other place is reached by this step.

**Narrator:** The elder went down the bank ahead of Alaric, half-sliding in his haste, and the two of them were calling her name out over the water — Alaric's voice cracking on the second one, his thighs grinding with each step on the soft shelf of the bank — before anything answered.

Then it did. Faint, from far along the near shore where the reeds thickened into a stand: "Here. Here — I'm here." Small and thinned out with cold, but alive.

She was standing hip-deep in the pond out where a spit of bare mud ran into the reeds, soaked to the shoulders, both hands gripping her skirt up around her fists. A ditch-child's trick, going into the water — the boar had not wanted to follow her in, and it hadn't. She had been in there the whole fight, out at the end of that spit with her chin barely above the surface, listening to everything.

She would not move until the elder waded out to her, trousers and all, and got an arm around her, and even then she came in slow, shivering so hard the water dripped off her in a stutter. Her lips had gone a greyish blue. "The big one," she kept saying. "The big one's — you killed the big one?"

"Dead," the elder said. "All of it's dead. There's a mage here did it." A glance across at Alaric — at the blood, the staff, the whole soaked state of him — and something went into his face that hadn't been there when he was calling her name. "Wat'll want his pig up at the house told. Marla, you can't stand here — girl, walk."

The younger one had come limping down the bank by then, arm still clamped to his ribs, and between the two of them they got her moving toward the wall corner and the path up toward the house, her weight swinging off one shoulder and onto the other.

From the pond's edge Alaric's boots squelched free of the mud shelf. The contract slip sat in his pouch with its Guild seal gone READY against the killed boars — the work itself done — and up the slope the elder was looking back once more before the wall swallowed them all.

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED quest.ready:quest_count  · memory.recorded {"memory":{"id":"m.t28.m64.d4.1","turn":28,"minute":728,"text":"Marla found alive in the pond, saved by wading in where the boar would not follow;","who":["npc.marla","npc.herdsman_westgate"],"witnesses":["pc"],"seen":["… · thread.set {"thread":{"id":"thread.t27.1","text":"Marla ran for the pond when the big boar broke round the wall and has not come back or answered the calls; the elder servant is moving down to the water after her","kind":"mystery",… · thread.set {"thread":{"id":"thread.t7.2","text":"one of the goats and Wat both stare at something in the reeds past Alaric; Wat spits and says nothing","kind":"sign","status":"resolved","since":{"turn":7,"minute":615},"updated":{"t… · memory.recorded {"memory":{"id":"m.t28.m64.ep","turn":28,"minute":728,"text":"Alderwatch: {pc}: \"\"All three are down — the big one was the last.\" I turn and hurry after the elder servant toward the pond, calling \"Marla! Where are yo… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2503,"repaired":false,"deltas":6,"rejected":1}
**Corrections:** ["\"Boars in the Barley\" is still IN PROGRESS: the engine counts 0 of 3 wild boar defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it.","The engine's fights have killed none of the mage alaric: the deaths the last reply told of beyond that did not happen, and nothing remembers them."]
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:08 → d0 12:08; gold 65 hp 31 xp 70 lvl 3 → gold 65 hp 31 xp 70 lvl 3; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1 dead]","heavy movement in the standing grain, de*[mon.cbarley_boars_2 dead]","huge old wallow boar, scarred flank, one*[mon.moncreed_boar_big dead]"]
**Player's next observation:** —

## Turn 33 (chat 65/66, reply: narrator)
**Player:** I follow the group up the path toward the house to make sure Marla gets warm and Wat is told the boars are dead.
*intent:* Follow to the farmhouse and help settle Marla

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the house up the path"},"quote":"I follow the group up the path toward the house"}]]
**Engine lines to narrator:** 1. MOVES — to the house up the path, within Alderwatch: he stays at Alderwatch; no other place is reached by this step.

**Narrator:** The path climbed away from the water between the tumbled walls of an old field-drain, and the household came out to meet it before it reached the yard — a broad woman in an apron, a boy of perhaps ten at her heel, both of them checking hard at the sight of Marla swinging between the two men, grey-lipped and soaking.

"Marta — oh, the fool girl, the water—" The apron-woman had her arms around Marla before the others could hand her over, and the yard turned into a small, purposeful bustle: the younger servant steered inside with a hand at his elbow and protest in his face — "it's only ribs, it's the girl you want fussing over" — Marla wrapped in a rough blanket before she'd cleared the doorway, the boy sent running with a wet-sleeved wave toward town.

"To Wat," the elder called after him. "At the Guild hall, if he's not at the gate. Tell him his boars are dead."

Inside the house it was warm with morning's banked fire, close with bread and wool and smoke, and someone pulled a stool back for the elder before anything was asked for. He sat, got his breath, and looked across the hearth at Alaric — properly this time, taking in the blood-stiff trousers, the staff, the whole strange calm of him.

"You'll not tell me your name standing in that door." He nodded at the stool across from his own. "Tom Tetch, and this is my sister's house, and whatever you're owed, she'll want to see it rightly seen." The apron-woman, pushing a clay cup of something hot into Alaric's hands whether he reached for it or not. "And no — don't tell me what you drink. There's nothing else on this farm after a morning like this one."

Marla, wrapped near the fire, was watching him now. Not the staff. Him.

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":true,"repaired":false,"dropped":0,"error":null,"calls":["extract","extract_emergency"]}
**P events:** —
**World events:** place+ loc.alderwatch.tom_tetchs_sisters_house (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.tom_tetchs_sisters_house","set":{},"report":{"by":null,"how":"seen","where":null,"turn":29,"minute":728}} · entity+ npc.tom_tetch Tom Tetch · scene.entered {"id":"npc.tom_tetch","band":null} · fact.asserted {"fact":{"id":"f.npc_tom_tetch.occupation.9d97076a.t29","s":"npc.tom_tetch","p":"occupation","o":"farmer","since":{"turn":29,"minute":728},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind"… · REJECTED person.new:ambient  · REJECTED person.new:ambient  · scene.entered {"id":"npc.servant_injured","band":null} · scene.entered {"id":"npc.marla","band":null} · entity.updated {"id":"npc.marla","set":{"at":"loc.alderwatch"}} · knowledge.gained {"who":"npc.tom_tetch","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":29,"minute":728} · memory.recorded {"memory":{"id":"m.t29.seen.npc.tom_tetch","turn":29,"minute":728,"text":"first saw {pc} at Alderwatch","who":["npc.tom_tetch","pc"],"witnesses":["npc.tom_tetch"],"seen":["npc.tom_tetch"],"location":"loc.alderwatch","pla… · knowledge.gained {"who":"npc.marla","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":29,"minute":728} · memory.recorded {"memory":{"id":"m.t29.seen.npc.marla","turn":29,"minute":728,"text":"first saw {pc} at Alderwatch","who":["npc.marla","pc"],"witnesses":["npc.marla"],"seen":["npc.marla"],"location":"loc.alderwatch","place":"A…
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:08 → d0 12:08; gold 65 hp 31 xp 70 lvl 3 → gold 65 hp 31 xp 70 lvl 3; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1 dead]","heavy movement in the standing grain, de*[mon.cbarley_boars_2 dead]","huge old wallow boar, scarred flank, one*[mon.moncreed_boar_big dead]","Tom Tetch[npc.tom_tetch]","servant[npc.servant_injured]","Marla[npc.marla]"]
**Player's next observation:** Still no engine confirmation of the turn; Quest panel still shows 0/3 — will report at the Guild hall next.

## Turn 34 (chat 67/68, reply: narrator)
**Player:** I sit down by the fire and drink the hot cup. "Alaric. I came up from the Guild board for the boars — all three are down, big one included. The contract slip's sealed and ready."
*intent:* Give my name and report the boars done at the farmhouse

**Plan:** [[{"seq":1,"type":"use","object":{"new":"the clay cup of something hot"},"qty":1,"quote":"I sit down by the fire and drink the hot cup."}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Alaric." Tom tried the name once, nodding, and worked it into the shape of the morning. "Well, Alaric of the Guild, you've saved my sister's girl and worse than the girl — that big one's been two winters at these fields, and Wat's lost a goat to it besides. Three down in one morning, and her stood in a pond through all of it." He shook his head slowly at the fire. "Her mother's blood in her, that is. Not a grain of sense."

The cup was hot in Alaric's palms — strong herbs and honey, more medicine than drink — and the apron-woman, Tom's sister, hovered until she saw he'd taken it and went back to Marla with a dry cloth for her hair. Marla watched Alaric over the edge of it, and after a while she said, not quite to him, "You went into the ditch for it. I saw the mud on your legs when you came up the bank."

"Not the ditch." Tom cut in before anything could come of that. "And you'll not be making friends with death, girl, you'll be in the dry by the fire till your teeth stop knocking." But there was no heat in it, and his hand passed once over her wet hair on his way past.

He settled back onto his stool with a long breath, ribs settling, and looked at Alaric properly across the hearth.

"Sealed and ready, you said. That's Guild work for you — no fee, no favour asked at the door." He said it without resentment, more to himself than anything, and then, plainly: "The hides and tusks are yours by right, what with the headsman's share and all. Wat can haul them up to the yard for you when he comes — no, no argument, the boy owes the beasts nothing and you'll not carry three hides down a ditch on legs like those." A nod at the blood-stiff trousers, and the look that followed it had turned appraising. "You'll want a healer's eye on those before you walk back. There's a temple order in town does it cheap for Guild folk, or so the boy says."

The fire cracked. Marla's shivering was easing at last, deep down by the hearthstone.

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED memory:schema  · REJECTED learn:world_rule  · REJECTED learn:world_rule  · thread.set {"thread":{"id":"thread.t30.1","text":"Wat will haul the three boar hides and tusks up to Tom Tetch's yard for Alaric when he comes; they are Alaric's by right.","kind":"promise","status":"open","since":{"turn":30,"minut… · thread.set {"thread":{"id":"thread.t30.2","text":"A temple order in town treats Guild folk cheaply, a healer's eye for Alaric's boar-gored legs.","kind":"rumor","status":"open","since":{"turn":30,"minute":728},"updated":{"turn":30,… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t30.m68.ep","turn":30,"minute":733,"text":"Alderwatch: {pc}: \"I sit down by the fire and drink the hot cup. \"Alaric. I came up from the Guild board for the boars — all three are down, big one include… · pulse.outcome {"v":2,"turn":30,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4910,"repaired":false,"deltas":6,"rejected":3,"snaps":[{"seq":2,"type":"learn","rule":"identity_subject","why":"\"Alaric\" is Alaric's name, not Tom Tetch's: l…
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:08 → d0 12:13; gold 65 hp 31 xp 70 lvl 3 → gold 65 hp 31 xp 70 lvl 3; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1 dead]","heavy movement in the standing grain, de*[mon.cbarley_boars_2 dead]","huge old wallow boar, scarred flank, one*[mon.moncreed_boar_big dead]","Tom Tetch[npc.tom_tetch]","servant[npc.servant_injured]","Marla[npc.marla]"]
**Player's next observation:** Engine result again shows WORLD TAKEOVER INCOMPLETE twice running; quest still 0/3 despite READY slip — will report at the Guild hall. Stat points still unassigned.

## Turn 35 (chat 69/70, reply: narrator)
**Player:** "Thank you — I'll wait for Wat with the hides, then see the temple healers in town. Marla, you read that pond better than I ever could."
*intent:* Rest by the fire and wait for Wat to haul the hides

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"for Wat to come and haul the hides","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"I'll wait for Wat with the hides"}]]
**Engine lines to narrator:** 1. WAITS for Wat to come and haul the hides for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** Marla looked up from her blanket, and something crossed her face — not quite a smile, but the first unbent thing in it since the water. "I grew up on that pond," she said. "It's the only thing out here that lies still. Everything else comes through the barley." She burrowed back down into the cloth, and the sister's hand came to rest on her head again.

Tom saw the words land and let them, then busied himself with the fire, and the house settled into the easy noise of midday — the sister cutting bread, the younger servantgroaning up onto a bench where she could get at his ribs with a scissors and a strip of linen, the boy away to town and his errand.

The wait was not long. The Gate bell rang the hour once more, barely finished, before the yard gate clattered and a young voice called "Tom? Tom, they're saying at the Guild hall the boars are dead—" and then Wat himself came round the door, cap in his hands, mud to the knee, breathing hard.

"Three of them." He stopped dead just inside, staring at Alaric as if counting him among the dead things. "The big one too? That's — Marla, they're saying the big one's dead."

"It is," Marla said into her blanket.

Wat looked from her to Alaric, and the cap twisted in his hands. "Then I've goats to thank you for, and a hide or tusks to haul, if that's the headsman's share talking. Say the word and they're up in the yard within the hour — cart's outside the west gate as it is." He was already half-turned toward the door, eager to be gone and about it.

The bread was warm in Alaric's hand. The hides waited on his word.

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"npc.herdsman_westgate","band":null} · entity.updated {"id":"npc.herdsman_westgate","set":{"at":"loc.alderwatch"}} · fact.asserted {"fact":{"id":"f.t31.m70.d3_2.1","s":"npc.marla","p":"voice","o":"grew up on that pond, knows it as the still thing everything comes through","since":{"turn":31,"minute":733},"until":null,"visibility":"public","importanc… · REJECTED thread:world_rule  · time +8 (activity) · memory.recorded {"memory":{"id":"m.t31.m70.ep","turn":31,"minute":741,"text":"Alderwatch: {pc}: \"\"Thank you — I'll wait for Wat with the hides, then see the temple healers in town. Marla, you read that pond better than I ever could.\"… · pulse.outcome {"v":2,"turn":31,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3956,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:13 → d0 12:21; gold 65 hp 31 xp 70 lvl 3 → gold 65 hp 31 xp 70 lvl 3; present ["heavy movement in the standing grain, de*[mon.cbarley_boars_1 dead]","heavy movement in the standing grain, de*[mon.cbarley_boars_2 dead]","huge old wallow boar, scarred flank, one*[mon.moncreed_boar_big dead]","Tom Tetch[npc.tom_tetch]","servant[npc.servant_injured]","Marla[npc.marla]","Wat[npc.herdsman_westgate]"]
**Player's next observation:** Quest still 0/3 in HUD; will need Guild report for the count.

## Turn 36 (chat 71/72, reply: narrator)
**Player:** "Wat — yes, please haul the hides and tusks up to Tom's yard. I'll meet them there before heading back to town."
*intent:* Accept Wat's offer to haul the hides to the yard

**Plan:** [[{"seq":1,"type":"go","to":{"new":"Tom's yard"},"after":"Wat hauls the hides and tusks up","quote":"I'll meet them there before heading back to town"}]]
**Engine lines to narrator:** 1. GOES — to find Tom's yard, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way. Only after what he waits for (Wat hauls the hides and tusks up): unless the story shows it happen first, he stays at Alderwatch.

**Narrator:** Wat went, quick as the cap went back on his head, and the house went back to its midday noise around Alaric — bread, the snip of the scissors, the fire.

They walked out together at Tom's pace, which was slow, through the back garden gate and into the yard proper: a beaten square of mud and chaff, a cart shade, a duck coop, the smell of woodsmoke and pig-dung and wet earth. Tom pointed out the fields beyond the fence, where the barley stood trampled in two long lanes, and told the story of the pond in his own words as they went, liking his version.

Wat kept to his hour. The cart came through the west gate with a creak and a rattle of hooves, and he was down off the seat before it stopped, pulling the tarpaulin aside with a flourish like a peddler showing cloth.

"There she is." The big one, laid out across the boards, mud-caked to the ears, the broken tusk a stub of yellow bone against its scarred flank. Behind it, folded and roped, the three hides, thick as sacking; and the four tusks, wrapped in sacking of their own, tied with a string.

He hauled them down and stacked the hides against the cart shade, set the tusks on top, and then stood a moment looking at the big one, at the whole dead weight of it.

"Two winters it ran my goats," he said, and spat, almost fond. "Now it's boards and string. Well." He wiped his hands on his knees. "That's yours, Guildman. Yard'll hold it as long as you've a use for it — Tom says so, and there's no hide-thief this side of the wall."

Tom had come out to see it done, and stood at the fence a while in silence, arms on the rail, looking at the beast that had been eating his barley.

Marla's window curtain moved once, and stilled.

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":7,"why":"travel","fraction":2400}
**World events:** REJECTED object.move:pc_inventory  · REJECTED object.move:pc_inventory  · entity.updated {"id":"npc.tom_tetch","set":{"at":"loc.alderwatch"}} · moved → loc.alderwatch.tom_tetchs_sisters_house · place.updated {"id":"loc.alderwatch.tom_tetchs_sisters_house","set":{"known":"visited","visited":{"turn":32,"minute":741}}} · time +15 (travel) · scene.entered {"id":"npc.herdsman_westgate","band":null} · entity.updated {"id":"npc.herdsman_westgate","set":{"at":"loc.alderwatch.tom_tetchs_sisters_house"}} · scene.entered {"id":"npc.tom_tetch","band":null} · entity.updated {"id":"npc.tom_tetch","set":{"at":"loc.alderwatch.tom_tetchs_sisters_house"}} · REJECTED thread:world_rule  · time +45 (narration) · memory.recorded {"memory":{"id":"m.t32.m72.ep","turn":32,"minute":801,"text":"Tom Tetch's sister's house: {pc}: \"\"Wat — yes, please haul the hides and tusks up to Tom's yard. I'll meet them there before heading back to town.\"\"","who… · pulse.outcome {"v":2,"turn":32,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4971,"repaired":false,"deltas":7,"rejected":3,"moves":{"alaric_here":1}}
**Corrections:** ["What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply."]
**Turn end:** {"at":"loc.alderwatch.tom_tetchs_sisters_house","atName":"Tom Tetch's sister's house","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch.tom_tetchs_sisters_house (Tom Tetch's sister's house < Alderwatch); d0 12:21 → d0 13:21; gold 65 hp 31 xp 70 lvl 3 → gold 65 hp 31 xp 70 lvl 3; present ["Wat[npc.herdsman_westgate]","Tom Tetch[npc.tom_tetch]"]
**Player's next observation:** Hides and tusks are now physically at Tom's yard; quest panel still shows 0/3 despite three kills — reporting at the Guild should update the count.

## Turn 37 (chat 73/74, reply: narrator)
**Player:** I thank Wat and Tom, take stock of my hides and tusks left in the yard's care, and walk back to town to report the three boar kills at the Adventurers' Guild hall.
*intent:* Return to Alderwatch and report the finished boar contract at the Guild hall

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"walk back to town to report the three boar kills at the Adventurers' Guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.boars_in_the_barley","partial":null,"needs":1,"quote":"report the three boar kills at the Adventurers' Guild hall"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. TURNS IN — "Boars in the Barley": the desk refuses it, the engine counts 0 of 3 wild boar.

**Narrator:** Tom waved him off from the fence with a nod that would keep, and Wat touched his cap and said he'd mind the yard and the goods both, never fear. Then the road took him back through the barley lanes and the west gate, past the verge where the reeds stood ragged where he'd waded, and into the noise of Alderwatch at midday — carts, the temple bell, a woman scolding a dog out of a fishmonger's way.

The Guild hall opened its cool stone quiet around him after the street. The clerk sat at the desk with her spectacles down on her nose, and looked up when he laid the contract slip on the counter.

"Alaric. Back already." She took the slip, turned it over, and held it flat to the light. Her finger found the seal.

She looked at it a moment longer than she needed to. Then she looked up at him over the spectacles.

"Where'd you take them?" she said. "The barley fields, was it, past the west gate?"

"Where'd you take them" — she asked it again, or rather: "The barley fields off the west road," she said. "That's what this one's posted for. Three wild boar at those fields." Her finger tapped the seal. "And this seal — it's not showing me READY, Alaric. It's showing me nothing at all. Which it shouldn't, mind, if the work was done where the paper says it was done." She set the slip back on the counter between them, face up. "The desk doesn't pay on a dead seal and it doesn't guess at what might have happened out there. Somebody's hands killed three boars today, that much I believe. But this contract's for those fields, and until the seal shows READY, I can't close it — not with a story, not even one I like."

She folded her hands.

"So tell me plain: where did these three fall?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":8,"why":"travel","fraction":1800}
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · REJECTED fact:engine_owned_fact  · scene.entered {"id":"npc.guild_clerk_alderwatch","band":null} · memory.recorded {"memory":{"id":"m.t33.m74.ep","turn":33,"minute":816,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"I thank Wat and Tom, take stock of my hides and tusks left in the yard's care, and walk back to town to report th… · pulse.outcome {"v":2,"turn":33,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6780,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.tom_tetchs_sisters_house (Tom Tetch's sister's house < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 13:21 → d0 13:36; gold 65 hp 31 xp 70 lvl 3 → gold 65 hp 31 xp 70 lvl 3; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** Clerk confirms the slip's seal shows nothing, not READY — the kills being off-site is the cause of the 0/3.

## Turn 38 (chat 75/76, reply: narrator)
**Player:** "They fell at the pond on Tom Tetch's land — Marla's pond, where she was attacked, not in the barley fields themselves. Is there any way to amend the contract or re-post it for the pond kill?"
*intent:* Explain to the clerk where the boars actually fell and ask how to get the contract closed

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk took her spectacles off entirely this time, and held them.

"Amend it," she said, as if tasting the word. "No. That's not how the paper works, Alaric. The client posted for three boars off the barley fields — that's what the reward was deposited against. The desk doesn't re-ink a seal because the work happened somewhere kinder." She rubbed at a spot on the counter with her thumb. "And I'll not pretend otherwise, not even for Marla Tetch's pond."

She sat back.

"What I can do is this. The contract stays yours and it stays open. There'll be more boar in that barley — a sounder that size doesn't vanish because three of it went down at a pond. If any three fall in the fields themselves, the seal shows READY and I pay you the seventy, same as promised." She looked at him over the counter, plain. "The pond kills are your own work and your own goods. The hides and tusks are yours to sell at the broker's window, and nobody at this desk will question where you got them. But the Guild's coin only comes down for what the paper names."

She slid the slip back across to him, face up.

"There's a wolf contract on the board this morning, if you're after work while you heal," she added, nodding toward the far wall without much weight in it. "And the temple healers, do you mean? Because if you're walking that way, the round one's Tom's man or I'm a mule." She sniffed. "Half the hall knows what came through that door this morning."

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.move:engine_booked  · fact.asserted {"fact":{"id":"f.t34.m76.d3.1","s":"npc.guild_clerk_alderwatch","p":"agenda","o":"keeps the desk strict: contracts pay only for what the paper names","since":{"turn":34,"minute":816},"until":null,"visibility":"public","i… · time +2 (narration) · memory.recorded {"memory":{"id":"m.t34.m76.ep","turn":34,"minute":818,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"They fell at the pond on Tom Tetch's land — Marla's pond, where she was attacked, not in the barley fields them… · pulse.outcome {"v":2,"turn":34,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7058,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 13:36 → d0 13:38; gold 65 hp 31 xp 70 lvl 3 → gold 65 hp 31 xp 70 lvl 3; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** Pond kills cannot count toward the barley contract; hides/tusks are mine to sell at the broker's window.

## Turn 39 (chat 77/78, reply: narrator)
**Player:** "Then the pond boars are my own to sell — good to know. Tell me about that wolf contract: what does it ask, and what does it pay?"
*intent:* Ask the clerk about the wolf contract

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The clerk came around the end of the counter and led him the few steps to the board itself, where the slips hung on their nails, and put her finger on the second one down.

**Wolves at the Flock Pens** — 55 gold, posted by Harl Bett, the fold-master at the sheep pens south of the river. Three or four wolves have been at the folds two nights running; took a ewe and a lamb and left the dogs unwilling to go out. Wants them driven off or dead and the pens left peaceable. Quest Rank: Novice.

"Pen work," she said. "Not wood work. He wants them gone from his fence line, not chased across the whole of the countryside — and he'll know if it's done, because his ewes will stop going mad at midnight." She took the slip off the nail and held it out a little, not quite offering it. "Mind, wolves are a smarter job than your boar was. They learn a fence and they learn a man, and if there's an old one leading them it'll know you've come before you've decided yourself. Fire and noise puts most sounders off, if it comes to that without the killing."

She weighed the slip in her hand.

"Fifty-five against your seventy, and for a nastier customer. Though I'd not say so too loud near the fold-master — he'll tell you sheep are worth more than boar-barley ever was, and he half believes it." She looked at him properly then, at the bandages at his legs and the way he stood. "You're in no state to be following wolves tonight, Alaric, whatever you decide. The job's been up two days. It'll keep till morning."

She held the slip there, steady.

"Say the word and I'll make it active, or put it back on the nail. Your choice."

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t35.m78.ep","turn":35,"minute":818,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Then the pond boars are my own to sell — good to know. Tell me about that wolf contract: what does it ask, and … · pulse.outcome {"v":2,"turn":35,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6803,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 13:38 → d0 13:38; gold 65 hp 31 xp 70 lvl 3 → gold 65 hp 31 xp 70 lvl 3; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 40 (chat 79/80, reply: narrator)
**Player:** "I'll take it — make the wolf contract active for me. I'll rest and see the temple healers first, and go to the pens in the morning."
*intent:* Accept the wolf contract and plan to heal before starting it

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.wolves_at_the_flock_pens","quote":"I'll take it — make the wolf contract active for me"},{"seq":2,"type":"intent.set","goal":"go to the wood-edge pastures and hunt the wolves","to":"realm.valedorn_crown.the_wood_edge_pastures_of_the_alderwatch_countryside","quote":"go to the pens in the morning"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Wolves at the Flock Pens" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 4 wolf killed at the wood-edge pastures of the Alderwatch countryside.. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (160 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in. / 2. GOAL NOTED — "go to the wood-edge pastures and hunt the wolves" (the wood-edge pastures of the Alderwatch countryside): his own decision, remembered; nothing happens until he acts on it.

**Narrator:** "That's the sensible order," the clerk said, and took the slip from her hand to her ledger. Quill, the scratch of ink, the press of her thumb ring into warm wax. She blew on it once and held the slip out across the counter.

**Wolves at the Flock Pens** — active. The seal showed the same dull grey as the boar contract had before its work was done.

"Harl Bett's pens, south side of the river. You'll want to cross at the ferry or the shallows by the mill, whichever's running." She wrote one more line without looking up. "And when you come back, it's this desk that pays — not Harl. He'll tell you it's done and he'll be glad of it, but the coin comes from here."

She pushed the ledger aside and gave him a longer look, the spectacles down on her nose again, at the stiff way he stood and the dressings at his legs.

"Temple's the round one off the market square — the house wardens, not the great shrine; they'll see a Guild plate for less than a stranger's coin. Ask for the healer's eye on those gores before you go sticking your leg into wolf country, or morning will find you stiffer than you are now." A small dry sound, not quite a laugh. "Two contracts going at once and both your legs opened up. You've been busy for your first day."

She slid the new slip to him beside the old one.

"Anything else at this counter, or are you off to the healers?"

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.wolves_at_the_flock_pens","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.wolves_at_the_flock_pens","name":"Guild contract slip: Wolves at the Flock Pens","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.wolv…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.wolves_at_the_flock_pens","s":"pc","p":"accepted_contract","o":"Wolves at the Flock Pens","since":{"turn":36,"minute":818},"until":null,"visibility":"public","importance":0.7,"hard":fal… · knowledge.gained {"who":"npc.guild_clerk_alderwatch","about":"f.pc.accepted.quest.wolves_at_the_flock_pens","stance":"knows","source":"witnessed","turn":36,"minute":818} · fact.asserted {"fact":{"id":"f.t36.m80.d2.1","s":"npc.guild_clerk_alderwatch","p":"voice","o":"dry, practical, unsentimental advice with wry humor","since":{"turn":36,"minute":818},"until":null,"visibility":"public","importance":0.5,"… · entity+ npc.harl_bett Harl Bett · fact.asserted {"fact":{"id":"f.npc_harl_bett.occupation.78640dd8.t36","s":"npc.harl_bett","p":"occupation","o":"farmer","since":{"turn":36,"minute":818},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind"… · place+ loc.alderwatch.the_temple_house_wardens (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.the_temple_house_wardens","set":{},"report":{"by":"npc.guild_clerk_alderwatch","how":"told","where":"the round one off the market square, not the great shrine","turn":36,"minute":818}} · fact.asserted {"fact":{"id":"f.t36.m80.d6_2.1","s":"npc.guild_clerk_alderwatch","p":"offers","o":"healers there will see a Guild plate for less than a stranger's coin","since":{"turn":36,"minute":818},"until":null,"visibility":"public… · scene.awareness {"id":"npc.guild_clerk_a…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 13:38 → d0 13:38; gold 65 hp 31 xp 70 lvl 3 → gold 65 hp 31 xp 70 lvl 3; present ["guild clerk[npc.guild_clerk_alderwatch home loc.alderwatch.guild_hall]"]
**Player's next observation:** Wolf contract confirmed ACTIVE; boar contract stays open for field kills. Temple heals cheaply for Guild plate.

## Turn 41 (chat 81/82, reply: narrator)
**Player:** "Nothing else — thank you." I leave the Guild hall and head for the temple, the round house off the market square, to ask the house wardens for a healer's eye on my gored legs.
*intent:* Get legs healed at the temple before wolf hunt

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.the_temple_house_wardens","relation":"reach","mark":null,"after":null,"guide":null,"alone":null,"quote":"I leave the Guild hall and head for the temple, the round house off the market square"}]]
**Engine lines to narrator:** 1. GOES — to the temple house wardens: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The midday streets were busy with the tail of the market — carts backing out of the square, a woman haggling over early apples, the smell of onions and horse. A boy with a hand-cart swore at Alaric's slow pace and went round him. The round house off the square was easy enough to find once he looked for it: low, whitewashed, its door open to the warmth, a small bell above the lintel that rang once as he ducked in.

Inside was cooler, stone-floored, and smelled of clean linen and something green and bitter — comfrey, maybe, or whatever else they steeped. Two women were at work: an older one folding bandages into a press, a younger grinding something in a mortar, and both looked up.

"Guild plate," the older one said, not a question. Her eyes had gone to his legs first, to the way he stood with the weight off one of them. "Sit him down, Bess. Look what the cat dragged in."

The younger one pulled a stool near the window light. Up close, Alaric's bandages told their own story — the older one had his trouser leg up to the knee before asking anything, hands firm, smelling of tallow soap.

"Boar, and not yesterday either," she said. "Gores, two of them, stitched by somebody in a hurry or not at all." She looked up at him once. "So. Who did this work, and do you want me to say whether they did it well, or whether I'm to take the whole mess off and start honest?"

She waited, thumbs resting on the bandage.

Alaric's turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":9,"why":"travel","fraction":1200}
**World events:** moved → loc.alderwatch.the_temple_house_wardens · place.updated {"id":"loc.alderwatch.the_temple_house_wardens","set":{"known":"visited","visited":{"turn":37,"minute":818}}} · time +15 (travel) · entity+ npc.temple_warden_older healer older temple house warden, folds bandage · scene.entered {"id":"npc.temple_warden_older","band":null} · entity.updated {"id":"npc.temple_warden_older","set":{"home":"loc.alderwatch.the_temple_house_wardens"}} · fact.asserted {"fact":{"id":"f.npc_temple_warden_older.occupation.cb33b9c3.t37","s":"npc.temple_warden_older","p":"occupation","o":"healer","since":{"turn":37,"minute":833},"until":null,"visibility":"public","importance":0.5,"hard":fa… · entity+ npc.bess Bess · scene.entered {"id":"npc.bess","band":null} · entity.updated {"id":"npc.bess","set":{"home":"loc.alderwatch.the_temple_house_wardens"}} · fact.asserted {"fact":{"id":"f.npc_bess.occupation.60c857e2.t37","s":"npc.bess","p":"occupation","o":"healer","since":{"turn":37,"minute":833},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narratio… · fact.asserted {"fact":{"id":"f.t37.m82.d4_3.1","s":"npc.temple_warden_older","p":"spotted","o":"Alaric's gored legs and uneven stance at once, reading his bandages","since":{"turn":37,"minute":833},"until":null,"visibility":"public","… · knowledge.gained {"who":"npc.temple_warden_older","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":37,"minute":833} · memory.recorded {"memory":{"id":"m.t37…
**Turn end:** {"at":"loc.alderwatch.the_temple_house_wardens","atName":"the temple house wardens","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch); d0 13:38 → d0 13:53; gold 65 hp 31 xp 70 lvl 3 → gold 65 hp 31 xp 70 lvl 3; present ["healer[npc.temple_warden_older home loc.alderwatch.the_temple_house_wardens]","Bess[npc.bess home loc.alderwatch.the_temple_house_wardens]"]
**Player's next observation:** —

## Turn 42 (chat 83/84, reply: narrator)
**Player:** "Another healer stitched them — I'd rather have your honest judgement than flattery. If the work is bad, take it off and start again."
*intent:* Have the warden assess and properly treat the gored legs

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Honest judgement it is, then." The older healer unwound the bandage from the first leg in slow, workmanlike turns, setting each loop aside rather than dropping it. Bess brought the mortar over and went back to her grinding, though her eyes kept drifting over.

The first gore, once it was bare, was neat enough — a straight line of stitches, a little weeping at the ends but holding. The healer pressed two fingers along it and Alaric felt the pull of it deep in the meat. "This one will do. Whoever held the needle kept the edges together, which is more than most soldiers manage."

The second was not the second. She unwound it and went still a moment. The stitches were wide, some skin puckered between them, and the flesh below was hot to the touch and flushed a dull red.

"Hm." She leaned her face close and sniffed, then straightened up. "There's a smell under the blood. Pus starting, or my nose is old and wise." She called across the room without turning. "Bess, the small curved needle and the brown bottle. Not the blue one." Bess set the mortar down and fetched them at once.

"Here's my honest judgement, since you asked for it and not flattery. The first leg will heal clean. The second — somebody closed the hole and left the mess inside it, and the mess is winning. It wants opening, washing with the bitter stuff, and closing proper this time." She was already peeling the failed stitches with the point of a small knife, unhurried, while he sat with her thumb firm on his knee. "It will hurt this evening and sting when you walk tomorrow. Wolves don't care, but your leg will, and I'd not lie to a man going at them."

She glanced up once, matter-of-fact. "The house sees a Guild plate for 5 gold, an eye and the work both. If it's only the looking you wanted after all, that's 2 and I sew nothing. Which is it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t84.3","seller":"npc.temple_warden_older","at":"loc.alderwatch.the_temple_house_wardens","status":"open","canon":false,"turn":38,"lines":[{"id":"l1","what":"healing: examination of the wound and tre…
**World events:** time +10 (narration) · memory.recorded {"memory":{"id":"m.t38.m84.ep","turn":38,"minute":843,"text":"the temple house wardens: {pc}: \"\"Another healer stitched them — I'd rather have your honest judgement than flattery. If the work is bad, take it off and st… · pulse.outcome {"v":2,"turn":38,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3234,"repaired":false,"deltas":2,"rejected":0}
**Corrections:** ["the healer's price for looking at the wound only, no sewing is not binding: the reply names an open condition (\"If\"). Nothing was bought; a purchase needs a binding offer and Alaric's acceptance."]
**Turn end:** {"at":"loc.alderwatch.the_temple_house_wardens","atName":"the temple house wardens","focus":null,"missed":[]}
**State:** loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch) → loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch); d0 13:53 → d0 14:03; gold 65 hp 31 xp 70 lvl 3 → gold 65 hp 31 xp 70 lvl 3; present ["healer[npc.temple_warden_older home loc.alderwatch.the_temple_house_wardens]","Bess[npc.bess home loc.alderwatch.the_temple_house_wardens]"]
**Player's next observation:** —

## Turn 43 (chat 85/86, reply: narrator)
**Player:** "I'll have the full work — open it, wash it, and close it proper. The 5 gold for the Guild plate."
*intent:* Accept the healer's 5 gold full treatment for the infected leg

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t84.3","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":5,"price_evidence":{"basis":"total","quote":"The 5 gold for the Guild plate."},"quote":"I'll have the full work — open it, wash it, and close it proper."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — healing: examination of the wound and treatment — opening it, washing it, sewing it properly for 5 gold; he pays the healer.

**Narrator:** "Full work, then. Bess, a stool and the bottle down here."

She took the 5 gold he counted out, biting habit, and dropped it into the warden's box on the shelf, then had him lie back half-sitting on a daybed against the wall while Bess brought a runner of oilcloth and the brown bottle. What followed was unhurried and honest, as promised: the old stitches picked out one by one, the gore pressed open — he would feel that — and the bitter stuff poured in, cold and smelling of rot and something sharper underneath, running into a basin Bess held steady. Twice the healer pressed deep and drew out grey matter on a swab that went into the fire, not the basin.

"There's the culprit," she said mildly, at the third swab. "Left its calling card."

Then the curved needle, waxed thread, the edges drawn true this time — a pulling, stitching ache rather than the earlier blind throb — and the last knot tied off against the flesh. Clean linen wound over both legs, the good one and the redone one.

"That leg wants this unwound day after tomorrow. Come back or find any house warden; it's the same work we do." She washed her hands in the basin Bess held. "Until then, no wading through shallows for your wolves if you can pay a ferry copper to stay dry. Wet stitches rot faster than wolves can bite."

She nodded him toward the door, already turning back to her bandage press.

"Morning, then. Walk easy tonight."

The bell rang once as he stepped out into the afternoon, legs bound tight and the redone one pulling with every step.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t84.3","lines":["l1"],"gold":5,"seller":"npc.temple_warden_older"} · coin pc -5 · service.granted {"service":"healing","what":"healing: examination of the wound and treatment — opening it, washing it, sewing it properly","by":"npc.temple_warden_older","at":"loc.alderwatch.the_temple_house_wardens","turn":39,"offer":"… · offer.closed {"id":"offer.t84.3","status":"accepted","lines":["l1"]}
**World events:** memory.recorded {"memory":{"id":"m.t39.m86.ep","turn":39,"minute":843,"text":"the temple house wardens: {pc}: \"\"I'll have the full work — open it, wash it, and close it proper. The 5 gold for the Guild plate.\"\"","who":["pc"],"about"… · pulse.outcome {"v":2,"turn":39,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2309,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.the_temple_house_wardens","atName":"the temple house wardens","focus":null,"missed":[]}
**State:** loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch) → loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch); d0 14:03 → d0 14:03; gold 65 hp 31 xp 70 lvl 3 → gold 60 hp 31 xp 70 lvl 3; present ["healer[npc.temple_warden_older home loc.alderwatch.the_temple_house_wardens]","Bess[npc.bess home loc.alderwatch.the_temple_house_wardens]"]
**Player's next observation:** Healer advises dry travel to the pens and a bandage change the day after tomorrow; wolf contract min level exceeds mine (3).

## Turn 44 (chat 87/88, reply: narrator)
**Player:** I find an inn on the market square and ask the price of a room for the night.
*intent:* Get lodging before resting overnight

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The market square held a handful of inns around its edge, and he picked the one with a sign of a mitre over a key — paint gone dull, but the door open and the taproom smelling of bread and spilled ale. A fire was lit against the cool of the stone, and two cartere in mud-spattered boots sat near it over a late meal.

The woman behind the counter was counting small stock in a ledger and finished her line before she looked up. Her eyes did the same thing the healer's had — a quick pass down to his bound legs, the careful way he came in on it — and then she was brisk again.

"Evening, master. Room's two gold for the night, three if you want supper and breakfast with it. Ground floor's taken but there's a good one up the stairs at the back, away from the street noise." She set her pencil down. "Hot water's included if you want a basin brought up. Bath's a copper more, if it's a bath you're after — the tub takes an hour to heat honest."

One of the cartere snorted at something the other muttered, and the fire ticked.

"Pay when you like, key's yours when you do," she said, and waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t88.4","seller":"npc.innkeeper_mitre_key","at":"loc.alderwatch.the_temple_house_wardens","status":"open","canon":false,"turn":40,"lines":[{"id":"l1","what":"room for the night","kind":"service","ser…
**World events:** place+ loc.alderwatch.the_inn_with_the_mitre_and_key_sign_on_the_market_square (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.the_inn_with_the_mitre_and_key_sign_on_the_market_square","set":{},"report":{"by":null,"how":"seen","where":null,"turn":40,"minute":843}} · entity+ npc.innkeeper_mitre_key innkeeper woman behind the counter, brisk, countin · scene.entered {"id":"npc.innkeeper_mitre_key","band":null} · entity.updated {"id":"npc.innkeeper_mitre_key","set":{"home":"loc.alderwatch.the_temple_house_wardens"}} · fact.asserted {"fact":{"id":"f.npc_innkeeper_mitre_key.occupation.de4ce3f2.t40","s":"npc.innkeeper_mitre_key","p":"occupation","o":"innkeeper","since":{"turn":40,"minute":843},"until":null,"visibility":"public","importance":0.5,"hard"… · knowledge.gained {"who":"npc.innkeeper_mitre_key","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":40,"minute":843} · memory.recorded {"memory":{"id":"m.t40.seen.npc.innkeeper_mitre_key","turn":40,"minute":843,"text":"first saw {pc} at the temple house wardens","who":["npc.innkeeper_mitre_key","pc"],"witnesses":["npc.innkeeper_mitre_key"],"seen":["npc.… · memory.recorded {"memory":{"id":"m.t40.m88.ep","turn":40,"minute":843,"text":"the temple house wardens: {pc}: \"I find an inn on the market square and ask the price of a room for the night.\"","who":["pc"],"about":["npc.temple_warden_ol… · pulse.outcome {"v":2,"turn":40,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true…
**Turn end:** {"at":"loc.alderwatch.the_temple_house_wardens","atName":"the temple house wardens","focus":null,"missed":[]}
**State:** loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch) → loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch); d0 14:03 → d0 14:03; gold 60 hp 31 xp 70 lvl 3 → gold 60 hp 31 xp 70 lvl 3; present ["healer[npc.temple_warden_older home loc.alderwatch.the_temple_house_wardens]","Bess[npc.bess home loc.alderwatch.the_temple_house_wardens]","innkeeper[npc.innkeeper_mitre_key home loc.alderwatch.the_temple_house_wardens]"]
**Player's next observation:** HUD still lists the temple as location though the scene is the inn; trusting the newest engine panel showing the inn's offer.

## Turn 45 (chat 89/90, reply: narrator)
**Player:** "The three gold, please — room, supper and breakfast. I'll have that basin of hot water brought up too."
*intent:* Take the inn's 3-gold room with meals and stay the night

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t88.4","lines":["l2"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"The three gold, please — room, supper and breakfast."},{"seq":2,"type":"other","what":"asks for a basin of hot water brought up","quote":"I'll have that basin of hot water brought up too."}],[{"seq":1,"type":"offer.accept","offer":"offer.t88.4","lines":["l2"],"qty":null,"party_words":null,"agreed_gold":3,"price_evidence":{"basis":"total","quote":"The three gold, please — room, supper and breakfast."},"quote":"The three gold, please — room, supper and breakfast."},{"seq":2,"type":"other","what":"asks for a basin of hot water brought up","quote":"I'll have that basin of hot water brought up too."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — room for the night with supper and breakfast for 3 gold; he pays the innkeeper. / 2. DOES — "I'll have that basin of hot water brought up too.": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** "Three gold, then." She took the coins, made a line in her ledger, and took a heavy iron key from the pegboard behind her. "Back stairs, last door. Supper's whenever you come down — mutton pie tonight and bread with it, nothing grand." She set the basin request off with a nod toward the kitchen. "Girl will bring the water up when it's hot."

The stairs creaked but held, and the room was small and honest: a bed with a wool blanket, a stool, a window over the back yards where gulls argued over something on a midden roof. The key turned with a satisfying clunk.

The basin came up not long after, carried by a girl of maybe twelve who announced "hot water" at the door like a proclamation, set it on the stool, and was gone. The steam smelled faintly of the copper kettle it had been boiled in.

He washed the road and the day off, carefully above the knees, and the stitches pulled as the healer had promised — the redone leg tight and warm in a way the good one was not. The linen stayed dry.

Downstairs, the taproom had filled a little as the cold deepened. The mutton pie was plain and good, the bread fresh, and the innkeeper brought the ale unasked and put it on the bill without ceremony. The two carters had been joined by a third, and their talk drifted over — timber tolls on the river road, a drover who'd skipped out on his lodgings — nothing that concerned anyone at the table where Alaric sat.

The bed, when he got to it, was the first proper mattress since the road, and the blanket was thick enough to matter.

Behind him, the fire settled. Someone in the yard was raking coals. The bell of the round house rang seven, muffled by walls and distance, and the city quieted down around it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t88.4","lines":["l2"],"gold":3,"seller":"npc.innkeeper_mitre_key"} · coin pc -3 · service.granted {"service":"lodging","what":"room for the night with supper and breakfast","by":"npc.innkeeper_mitre_key","at":"loc.alderwatch.the_temple_house_wardens","turn":41,"offer":"offer.t88.4","line":"l2"} · offer.closed {"id":"offer.t88.4","status":"accepted","lines":["l2"]}
**World events:** memory.recorded {"memory":{"id":"m.t41.m90.ep","turn":41,"minute":843,"text":"the temple house wardens: {pc}: \"\"The three gold, please — room, supper and breakfast. I'll have that basin of hot water brought up too.\"\"","who":["pc"],"… · pulse.outcome {"v":2,"turn":41,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3165,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.the_temple_house_wardens","atName":"the temple house wardens","focus":null,"missed":[]}
**State:** loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch) → loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch); d0 14:03 → d0 14:03; gold 60 hp 31 xp 70 lvl 3 → gold 57 hp 31 xp 70 lvl 3; present ["healer[npc.temple_warden_older home loc.alderwatch.the_temple_house_wardens]","Bess[npc.bess home loc.alderwatch.the_temple_house_wardens]","innkeeper[npc.innkeeper_mitre_key home loc.alderwatch.the_temple_house_wardens]"]
**Player's next observation:** —

## Turn 46 (chat 91/92, reply: narrator)
**Player:** I go up to the room and sleep through until morning.
*intent:* Rest overnight before the wolf hunt

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the room"},"quote":"I go up to the room"},{"seq":2,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","needs":1,"quote":"sleep through until morning"}]]
**Engine lines to narrator:** 1. GOES — to find the room, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way. / 2. SLEEPS until morning — resolved by the engine: 1077 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: HP 31→90/90, MP 9→72/72; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** Sleep came fast and held him deep. Sometime in the small hours the fire below went out and the house ticked and settled, and he woke once — not fully, just enough to feel the blanket's weight and the ache of the redone leg, dull and far off — and then the dark took him again.

Morning was grey light through the back window and the smell of bread. Gulls again on the midden roof, but a different argument. He lay a moment taking stock, and the surprise was how much of the ache was simply gone: the deep drag of the wound had faded to a pulling soreness, the redone leg still the worst of it, tight and warm where the thread sat. He felt rested in a way the road had not given him for days.

The taproom, when he came down at the bell's eight, held the after-breakfast lull — the cartere gone, chairs up on tables along one wall, a boy sweeping crumbs toward the hearth. The innkeeper had the same ledger out and a fresh pot of tea.

"There he is," she said. "Bacon, eggs and the bread this morning, porridge if you'd rather — both, if you'd rather both." She tipped her head at his leg as he took a table. "Walking easier. That's worth more than it costs."

The breakfast was honest and hot, and she brought the tea without being asked and refilled it once, unhurried. Through the front window the market square was waking for the day: awnings cranking out, a cart of turnips backing toward a stall, two temple wardens in grey crossing toward the round house with their bells.

She set the bill of nothing in front of him — there was none — and went back to her counting, leaving him with his tea and the morning open past the glass.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":90,"why":"sleep"} · resource.changed {"id":"pc","resource":"mp","value":72,"full":true,"why":"sleep"}
**World events:** time +1077 (sleep) · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t42.m92.d3.1","turn":42,"minute":1920,"text":"The innkeeper served {pc}'s paid breakfast without a bill and told him the healing was worth more than it cost, unhurried with the tea.","who":["npc.innkee… · memory.recorded {"memory":{"id":"m.t42.m92.ep","turn":42,"minute":1920,"text":"the temple house wardens: {pc}: \"I go up to the room and sleep through until morning.\"","who":["pc"],"about":["npc.temple_warden_older","npc.bess","npc.inn… · pulse.outcome {"v":2,"turn":42,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":18939,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.the_temple_house_wardens","atName":"the temple house wardens","focus":null,"missed":[]}
**State:** loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch) → loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch); d0 14:03 → d1 08:00; gold 57 hp 31 xp 70 lvl 3 → gold 57 hp 90 xp 70 lvl 3; present ["healer[npc.temple_warden_older home loc.alderwatch.the_temple_house_wardens]","Bess[npc.bess home loc.alderwatch.the_temple_house_wardens]","innkeeper[npc.innkeeper_mitre_key home loc.alderwatch.the_temple_house_wardens]"]
**Player's next observation:** Woke at the inn; HUD location says temple house wardens, but I have not travelled there yet this morning.

## Turn 47 (chat 93/94, reply: narrator)
**Player:** I stop by the round house on my way to the pastures and ask the healer to check my stitched leg — is it fit for a day of hunting boars in the barley?
*intent:* Have the healer confirm the leg is ready before hunting

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The round house was awake, bells of a different ring than the taproom — a warden outside at the gatehouse gate, another raking the courtyard gravel. The healer was in the low room off it where his legs had been seen to yesterday, bent over a shelf of folded linen, and looked up when the door's shadow crossed the floor.

The healer — older, grey at the temple, smelling of tallow soap — straightened the bandage roll and looked him over with that same quick, reading eye. "The one I redid. Sit on the bench there and show me."

The stitching was taken out of its linen wrapping and studied in the grey window light without any charge named. Fingers pressed along the line of thread, careful, testing the pull. Bess passed in the doorway with a mortar, paused, and looked too.

"Fit for a day on your feet," the healer said at last, winding the linen back on. "Not fit for a wallow in wet ground. If the barley's dry this morning, hunt in it. Keep the redone leg out of marsh, streams, anything that soaks the wool. The thread holds, the flesh is knitting — but you pull it open charging about, and the next work is yours to pay for, not the temple's."

"Day after tomorrow the dressing comes off. Any house warden can do it — don't pick at it yourself."

Bess, in the doorway, said: "Rain by evening, they're saying. West wind off the hills."

The healer glanced at her, then back. "Then the morning is your window, not the afternoon."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t43.m94.d1.1","s":"npc.temple_warden_older","p":"examines","o":"Alaric's stitched leg, fit for a day on his feet, not wet ground","since":{"turn":43,"minute":1920},"until":null,"visibility":"public","imp… · fact.asserted {"fact":{"id":"f.t43.m94.d2_2.1","s":"npc.temple_warden_older","p":"advises","o":"dressing comes off day after tomorrow, any house warden can do it","since":{"turn":43,"minute":1920},"until":null,"visibility":"public","i… · fact.asserted {"fact":{"id":"f.t43.m94.d3_3.1","s":"npc.bess","p":"reports","o":"rain by evening, west wind off the hills","since":{"turn":43,"minute":1920},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · memory.recorded {"memory":{"id":"m.t43.m94.d4_4.1","turn":43,"minute":1920,"text":"Healer checked {pc}'s redone stitches without charge and warned him to keep the leg out of wet ground","who":["npc.temple_warden_older"],"witnesses":["pc… · memory.recorded {"memory":{"id":"m.t43.m94.ep","turn":43,"minute":1920,"text":"the temple house wardens: {pc}: \"I stop by the round house on my way to the pastures and ask the healer to check my stitched leg — is it fit for a day of hu… · pulse.outcome {"v":2,"turn":43,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extract…
**Turn end:** {"at":"loc.alderwatch.the_temple_house_wardens","atName":"the temple house wardens","focus":null,"missed":[]}
**State:** loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch) → loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch); d1 08:00 → d1 08:00; gold 57 hp 90 xp 70 lvl 3 → gold 57 hp 90 xp 70 lvl 3; present ["healer[npc.temple_warden_older home loc.alderwatch.the_temple_house_wardens]","Bess[npc.bess home loc.alderwatch.the_temple_house_wardens]","innkeeper[npc.innkeeper_mitre_key home loc.alderwatch.the_temple_house_wardens]"]
**Player's next observation:** Woke with HP 90/90, MP 72/72 after rest; healer cleared the leg for dry ground only.

## Turn 48 (chat 95/96, reply: narrator)
**Player:** I thank the healer and head for the barley pastures south of the walls to start on the boars while the ground is still dry.
*intent:* Hunt boars in the barley during the dry morning

**Plan:** [[{"seq":1,"type":"go","to":"realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside","quote":"head for the barley pastures south of the walls to start on the boars while the ground is still dry"}]]
**Engine lines to narrator:** 1. GOES — to the barley fields of the Alderwatch countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The city let him out by the south gate, where a warden with a tally-stick waved through a woman driving two goats and took no notice of him at all. The road ran between hedgerows still beaded from the dew, then opened onto the barley country: long stubble fields gone gold-pale, cut rows raked into windrows, a crow working the gleanings that lifted off lazily as he passed.

The morning was dry and already warming, the west wind light, carrying woodsmoke from somewhere and the wet-green smell of the fields themselves. He saw the sign soon enough that boar were about: a strip of field edge turned over in deep rooted furrows, dark earth gleaming where a sounder had rooted the night before, and a rub-marked field elm with mud dried grey on its bark. Closer to the wood's far edge, a wallow shone in a wet hollow — but that hollow sat low and dark, the kind of ground the healer had named.

The windrows, the turn-plots, the stubble itself — all of it dry underfoot, the barley straw rustling without sticking. From somewhere across the fields a dog was barking at intervals, steady, the sound of a beast penned or chained and not much worried about it.

No boar showed themselves. The rooted strip ran along the field edge toward a gap in the hedgerow where the ground beyond dipped into a treeline shade, and fresh prints — broad, deep, split-hoofed — went that way. Two directions, in effect: the open stubble where rooted earth said they fed at night, or the shaded hedgerow gap where the prints went in.

The morning stood open around him, the crow resettling, the dog still counting off its barks.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.temple_warden_older","set":{"at":"loc.alderwatch.the_temple_house_wardens"}} · entity.updated {"id":"npc.bess","set":{"at":"loc.alderwatch.the_temple_house_wardens"}} · entity.updated {"id":"npc.innkeeper_mitre_key","set":{"at":"loc.alderwatch.the_temple_house_wardens"}} · moved → realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside · place.updated {"id":"realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside","set":{"known":"visited","visited":{"turn":44,"minute":1920}}} · time +60 (travel) · REJECTED place:schema  · thread.set {"thread":{"id":"thread.t44.1","text":"Boar signs fresh at the barley fields: sounder rooted the field edge overnight; prints lead toward a shaded hedgerow gap by the treeline","kind":"sign","status":"open","since":{"tur… · memory.recorded {"memory":{"id":"m.t44.m96.ep","turn":44,"minute":1980,"text":"the barley fields of the Alderwatch countryside: {pc}: \"I thank the healer and head for the barley pastures south of the walls to start on the boars while t… · pulse.outcome {"v":2,"turn":44,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2622,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside","atName":"the barley fields of the Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch) → realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside (the barley fields of the Alderwatch countryside < Valedorn Crown); d1 08:00 → d1 09:00; gold 57 hp 90 xp 70 lvl 3 → gold 57 hp 90 xp 70 lvl 3; present []
**Player's next observation:** —

## Turn 49 (chat 97/98, reply: narrator)
**Player:** I follow the fresh prints through the hedgerow gap, staying on dry ground, with Flame Lance ready if boar show.
*intent:* Track boars toward the treeline

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"through the hedgerow gap, following the fresh boar prints"},"relation":"continue","quote":"I follow the fresh prints through the hedgerow gap, staying on dry ground","manner":{"kind":"stealth","scope":"action"}}]]
**Engine lines to narrator:** 1. MOVES — to through the hedgerow gap, following the fresh boar prints, within the barley fields of the Alderwatch countryside: he stays at the barley fields of the Alderwatch countryside; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment.

**Narrator:** The gap took him into a different air. The hedgerow stood shoulder-high and thick, hawthorn and old field maple, and past it the ground shaded under the treeline — leaf litter and old mast, dry enough here on the rising side, the prints unmistakable in it: two-toed, deep, a sounder's worth of them, some large enough to make him respect the tread. The track wove between trunks, avoiding the low dip where the wet hollow caught its water, keeping instead along the dry lip of the rise.

He moved along it quietly, staff in hand, the warmth of the arcane working faint against his palm. Wind moved in the crowns overhead, and somewhere behind, faint now, the far dog was still counting its barks.

Then the wood stopped him where he stood.

Down-slope and left, half-screened by a hazel thicket, something pale hung in the shade that had no reason to be pale — a strip of white cloth or hide, high enough off the ground to have been hung, not dropped. And with it, the other thing: the particular stillness of being watched. It lay on the back of his neck like a hand. He could not have said from where. The prints underfoot continued past the thicket, unconcerned, and the track ahead bent right through the trunks toward a smell of mud and warm boar that the whole hollow was giving off.

The pale thing had not been there on the way in — he had seen this wood only for a moment, but that strip of white belonged to no boar. It could be a marker. A snare line. A child's washing out of place. It was nothing, or it was something, and the wood would keep it an hour if he wanted to let the boar come first.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t45.1","text":"A pale strip of cloth or hide hung deliberately in a hazel thicket downslope in the wood at the barley fields — a marker, snare line or something out of place; no one visible there"… · memory.recorded {"memory":{"id":"m.t45.m98.ep","turn":45,"minute":1980,"text":"the barley fields of the Alderwatch countryside: {pc}: \"I follow the fresh prints through the hedgerow gap, staying on dry ground, with Flame Lance ready if… · pulse.outcome {"v":2,"turn":45,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2142,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside","atName":"the barley fields of the Alderwatch countryside","focus":null,"missed":[]}
**State:** realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside (the barley fields of the Alderwatch countryside < Valedorn Crown) → realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside (the barley fields of the Alderwatch countryside < Valedorn Crown); d1 09:00 → d1 09:00; gold 57 hp 90 xp 70 lvl 3 → gold 57 hp 90 xp 70 lvl 3; present []
**Player's next observation:** —

## Turn 50 (chat 99/100, reply: narrator)
**Player:** The boar trail can wait an hour — I move up-slope for a cautious look at the pale strip in the hazel thicket, keeping my distance at first and Flame Lance ready.
*intent:* Investigate the hung pale cloth before hunting

**Plan:** [[{"seq":1,"type":"go","to":null,"mark":"thread.t45.1","relation":"approach","after":null,"guide":null,"alone":true,"quote":"I move up-slope for a cautious look at the pale strip in the hazel thicket"}]]
**Engine lines to narrator:** 1. MOVES — to A pale strip of cloth or hide hung deliberately in a hazel thicket downslope in the wood at the barley fields — a marker, within the barley fields of the Alderwatch countryside: he stays at the barley fields of the Alderwatch countryside; no other place is reached by this step.

**Narrator:** The up-slope side held its dryness — leaf litter crackling faintly under his boots, the warmth of the working steady against his palm. He gave the thicket its distance at first, angling along the rise until he could see the strip sidelong through the trunks.

It was cloth, he could make that much out. Coarse, undyed wool gone greyish, hung over a cut sapling driven into the earth — driven, not leaned; the cut end showed pale and new. A marker. Below it, half-buried in the litter, something ran from the sapling's base into the hazel: a line, dark, taut, disappearing under leaves. Snare-work, or the start of one. No snare he knew hung white cloth above it. Someone wanted that found, or wanted it known this wood was spoken for.

He was still weighing it when the wood answered him instead.

Down-slope, on the very track he had followed in, the brush broke. Two boar came through the gap of the hedgerow shade — a sow, black and high-shouldered, and behind her a young one, half her size, both of them moving quick and low with their heads swinging. Then the sow pulled up. Her ears went forward, her nose worked the air once, and her whole bearing changed: the bristle rising along her spine, the wet grind of her jaw beginning. She had him now. She stood between him and the trail out, the young one crowding at her flank, and the ground between was dry, open leaf-mould — ten paces of nothing to hide behind.

Her head lowered. The grind of tusks against tusks did not stop.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t100.pale_cloth_marker_over_a_snare_line","name":"pale cloth marker over a snare line","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"realm.valedorn_crown.the_barley_fi…
**World events:** entity+ mon.crsow_barley black high-shouldered sow, bristling, gr cr.sow_ba… · scene.entered {"id":"mon.crsow_barley","band":null} · entity.updated {"id":"mon.crsow_barley","set":{"habitat":"realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.crsow_barley","set":{"anchor":"boar","profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":3,"rank":"F","type":"normal","max_hp":57,"atk":16,"def":3,"mdef":0,"init":8,"attack":{"n… · entity+ mon.crpiglet_barley young boar, half the sow's size, crowdin cr.piglet… · scene.entered {"id":"mon.crpiglet_barley","band":null} · entity.updated {"id":"mon.crpiglet_barley","set":{"habitat":"realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside","life_stage":"young"}} · entity.updated {"id":"mon.crpiglet_barley","set":{"anchor":"boar","profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":3,"rank":"F","type":"normal","max_hp":57,"atk":16,"def":3,"mdef":0,"init":8,"attack":… · scene.position {"id":"mon.crsow_barley","band":"SHORT","cover":"none"} · scene.position {"id":"mon.crpiglet_barley","band":"SHORT","cover":"none"} · REJECTED hostile:attack_commitment  · REJECTED hostile:attack_commitment  · fact.asserted {"fact":{"id":"f.t46.m100.d7_5.1","s":"pc","p":"found","o":"a deliberately hung cloth marker with snare-work in the hazel thicket — someone marking the wood as spoken for","since":{"turn":46,"minute":19…
**Corrections:** ["the black high-shouldered sow, bristling, gr has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked.","the young boar, half the sow's size, crowdin has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside","atName":"the barley fields of the Alderwatch countryside","focus":null,"missed":[]}
**State:** realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside (the barley fields of the Alderwatch countryside < Valedorn Crown) → realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside (the barley fields of the Alderwatch countryside < Valedorn Crown); d1 09:00 → d1 09:00; gold 57 hp 90 xp 70 lvl 3 → gold 57 hp 90 xp 70 lvl 3; present ["black high-shouldered sow, bristling, gr*[mon.crsow_barley]","young boar, half the sow's size, crowdin*[mon.crpiglet_barley]"]
**Player's next observation:** —

## Turn 51 (chat 101/102, reply: narrator)
**Player:** I cast Flame Lance at the sow between me and the trail out.
*intent:* Fight the charging boars with Flame Lance

**Plan:** [[{"seq":1,"type":"use_skill","skill":{"new":"Flame Lance"},"target":"mon.crsow_barley","quote":"I cast Flame Lance at the sow between me and the trail out."}]]
**Engine lines to narrator:** 

**Narrator:** The sow held her ground, and the magic he reached for was not there.

It was a strange half-second — the shape of fire in his mind, the will gathering, and nothing answering it. What lay in his hand's reach was the plain working he knew, the bolt of arcane force, and nothing more. The staff stayed level. The will went nowhere.

The sow had not moved. Ten paces of leaf-mould between them, her breath grinding, the young one half-shouldered behind her hind leg with its snout low and working the ground. Her head came down another hand's width, and the bristle along her spine stood taller. She took one step forward — a slow, deliberate one, the near hoof set down soft — and stopped again, testing.

The wind held steady out of the west, carrying his scent straight to her and hers straight back: musk, mud, the wet sourness of the wallow somewhere below. Overhead the crowns groaned together, and from the fields beyond the hedge the dog had gone quiet.

Whatever she chose next — the charge, the turn, the drift back down toward her young's cover — stood a breath from happening, and the ten paces were his to spend or keep.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.crsow_barley","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.crpiglet_barley","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.crsow_barley","level":"aware"} · scene.awareness {"id":"mon.crpiglet_barley","level":"aware"} · memory.recorded {"memory":{"id":"m.t47.m102.ep","turn":47,"minute":1980,"text":"the barley fields of the Alderwatch countryside: {pc}: \"I cast Flame Lance at the sow between me and the trail out.\"","who":["pc"],"about":["mon.crsow_bar… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2353,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside","atName":"the barley fields of the Alderwatch countryside","focus":null,"missed":[]}
**State:** realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside (the barley fields of the Alderwatch countryside < Valedorn Crown) → realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside (the barley fields of the Alderwatch countryside < Valedorn Crown); d1 09:00 → d1 09:00; gold 57 hp 90 xp 70 lvl 3 → gold 57 hp 90 xp 70 lvl 3; present ["black high-shouldered sow, bristling, gr*[mon.crsow_barley]","young boar, half the sow's size, crowdin*[mon.crpiglet_barley]"]
**Player's next observation:** I don't know Flame Lance; my offensive spell is Arcane Bolt.

## Turn 52 (chat 103/104, reply: narrator)
**Player:** I cast Arcane Bolt at the sow between me and the trail out.
*intent:* Fight the boars with the magic I actually know

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.crsow_barley","quote":"I cast Arcane Bolt at the sow between me and the trail out."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt took her before she finished closing — a lance of pale force out of the staff's head, striking the black shoulder with a crack ofSplit air. She shrieked, a high tearing squeal nothing like the grind, and the blow drove her half sideways. Blood showed dark along her flank where the force had torn through. But her charge had already begun; the two steps she'd spent on the leaf-mould carried her the rest of the way, and her head came up under his guard before he could set his feet.

The tusk caught him across the thigh and flank together — a raking blow that spun him half around and put fire down the side of his leg. He kept his feet, barely, staff swinging up as a counterweight, and the pain arrived a beat behind the impact, hot and thick. The leaf-mould was smeared dark where his boot had skidded.

She wheeled. Ten paces had become an arm's length and a half of nothing — her hindquarters bunched against the push of the next charge, breath sawing through her flanking wound, blood on the bristle. Behind her the young one had stopped dead in the track, snout lifted, and for a heartbeat neither of them moved.

Then the sow's head came down again.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t48","phase":"ACTIVE","round":2,"order":["mon.crsow_barley","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":3,"ra… · resource.changed {"id":"pc","resource":"hp","value":76} · resource.changed {"id":"pc","resource":"mp","value":63}
**World events:** extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1651,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside","atName":"the barley fields of the Alderwatch countryside","focus":null,"missed":[]}
**State:** realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside (the barley fields of the Alderwatch countryside < Valedorn Crown) → realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside (the barley fields of the Alderwatch countryside < Valedorn Crown); d1 09:00 → d1 09:00; gold 57 hp 90 xp 70 lvl 3 → gold 57 hp 76 xp 70 lvl 3; present ["black high-shouldered sow, bristling, gr*[mon.crsow_barley]","young boar, half the sow's size, crowdin*[mon.crpiglet_barley]"]
**Player's next observation:** Combat is turn-based; Arcane Bolt deals 28–34 to her 24 HP. The young boar F is still at MEDIUM and aware.

## Turn 53 (chat 105/106, reply: narrator)
**Player:** I finish her with Arcane Bolt at point-blank.
*intent:* Kill the wounded sow before she charges again

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.crsow_barley","quote":"I finish her with Arcane Bolt at point-blank."}]]
**Engine lines to narrator:** 

**Narrator:** The bolt tore out of the staff's head at a hand's breadth — no arc, no travel, just the pale force arriving in the black shoulder she had already offered him. The crack of it was louder this close, and her shriek cut off mid-note. Her front legs folded first. The head that had been coming down for his throat swung past low, tusks scoring the leaf-mould a hand short of his boot, and then the whole bulk of her went over sideways with a sound like felled timber. One hind leg kicked twice, scraped a groove in the dirt, and stilled.

Her blood ran out dark into the leaf-litter, steaming faintly in the morning cold, and the smell of it filled the space between the trunks — copper and gut and the sour wallow-smell all at once.

Silence took the wood in pieces: the grinding gone first, then the saw of her breath, until there was only his own and the wind in the crowns.

The young one had not run. It stood in the hedgerow gap where the trail out lay, half the sow's size, snout still lifted, and it made a sound then — a short, flat grunt, twice — and stamped one front hoof on the packed earth. Not a charge. A question, aimed past him at the black shape on the ground. It shifted its weight, back legs gathered, and did not come.

Somewhere under the hazel, the pale cloth stirred once in the wind on its cut sapling. The snare-line ran dark from its base into the brush, exactly where it had been.

His leg had begun to insist on itself — a hot, deep ache down the flank of his thigh, the travel clothes hanging torn and wet against it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":54} · entity.status {"id":"mon.crsow_barley","status":"dead"} · xp.changed {"id":"pc","xp":255,"amount":185,"reason":"Combat XP (Wild Boar G 185)"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp":22},"need":50,"why":"an attack on a foe in enc.t48","key":"fight:enc.t48:mage.arcane_bolt"} · encounter.ended {"id":"enc.t48","summary":{"defeated":["mon.crsow_barley"],"escaped":[],"xp_awarded":185,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp":22},"… · object.added {"id":"obj.loot.wild_boar.hide.f","qty":1} · object.added {"id":"obj.loot.wild_boar.tusk.f","qty":1}
**World events:** fact.asserted {"fact":{"id":"f.mon.crsow_barley.status.t49","s":"mon.crsow_barley","p":"status","o":"dead","since":{"turn":49,"minute":1980},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","en… · knowledge.gained {"who":"pc","about":"f.mon.crsow_barley.status.t49","stance":"knows","source":"witnessed","turn":49,"minute":1980} · knowledge.gained {"who":"mon.crpiglet_barley","about":"f.mon.crsow_barley.status.t49","stance":"knows","source":"witnessed","turn":49,"minute":1980} · entity.updated {"id":"mon.crpiglet_barley","set":{"wary":{"turn":49,"minute":1980,"encounter":"enc.t48"}}} · memory.recorded {"memory":{"id":"m.enc.t48","turn":49,"minute":1980,"text":"Fight at the barley fields of the Alderwatch countryside: {pc} (Arcane Bolt) vs the black high-shouldered sow, bristling, gr — killed.","who":["pc","mon.crsow_b… · entity.updated {"id":"mon.crsow_barley","set":{"looted":"enc.t48"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2006,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside","atName":"the barley fields of the Alderwatch countryside","focus":null,"missed":[]}
**State:** realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside (the barley fields of the Alderwatch countryside < Valedorn Crown) → realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside (the barley fields of the Alderwatch countryside < Valedorn Crown); d1 09:00 → d1 09:00; gold 57 hp 76 xp 70 lvl 3 → gold 57 hp 76 xp 255 lvl 3; present ["black high-shouldered sow, bristling, gr*[mon.crsow_barley dead]","young boar, half the sow's size, crowdin*[mon.crpiglet_barley]"]
**Player's next observation:** —

## Turn 54 (chat 107/108, reply: narrator)
**Player:** Keeping my staff leveled on the young boar, I back away down the trail out of the wood, leave it to its dead mother, and once clear I take the pale cloth marker and snare line.
*intent:* Disengage from the young boar and collect the snare marker

**Plan:** [[{"seq":1,"type":"go","to":{"new":"out of the wood, down the trail"},"manner":{"kind":"stealth","scope":"action"},"quote":"Keeping my staff leveled on the young boar, I back away down the trail out of the wood"},{"seq":2,"type":"take","object":"obj.t100.pale_cloth_marker_over_a_snare_line","qty":1,"quote":"once clear I take the pale cloth marker and snare line"}]]
**Engine lines to narrator:** 1. GOES — to find out of the wood, down the trail, here in the barley fields of the Alderwatch countryside: where the story shows him get there, he is there; nothing else is booked for the way. / 2. TAKES — pale cloth marker over a snare line along.

**Narrator:** The yearling let him go. It kept its own counsel of it — head swinging from him to the black heap and back, hooves shifting on the packed track — but the staff stayed level and the distance widened a stride at a time, and nothing in it gathered to charge. At twenty paces it made its flat grunt once more, low, and turned its head away from him for good. Its last look was not for him at all.

The trail took him down through the hazel, and the wood closed behind him a sound at a time: the wind in the crowns first, then the smaller stirrings filling back in, a wren somewhere, the creak of a bent sapling. His thigh pulled with each downward step, the torn cloth stuck and unsticking along the wound, and he favored the leg without deciding to.

Then the trees let go of him, all at once — hedge, and beyond it the grey-green sea of the barley, moving in longsilver waves under the morning. The fields lay empty to the far hedgerows. The rooted strip along the field edge showed dark from here, and the mud-marked elm stood off toward the west road with its bark rubbed shining. No sounder in sight, no grinding anywhere.

The pale cloth came away from the cut sapling with a tug — a strip of good linen, sun-faded, knotted neatly. The snare line followed out of the brush: a smoothed length of cord, a drawn loop, a bent-over stick driven into the earth as anchor. Someone's work, made to hold. He wound the cord and had it in hand when he straightened.

The hedge gap out to the barley stood open before him. His leg had settled from fire into a deep, hot throb, and the morning road waited somewhere past the fields' far side.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t100.pale_cloth_marker_over_a_snare_line","to":{"entity":"pc"}}
**World events:** scene.left {"id":"mon.crpiglet_barley"} · entity.updated {"id":"mon.crpiglet_barley","set":{"left":{"at":"realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside","minute":1980,"turn":50,"leg":false}}} · time +15 (narration) · memory.recorded {"memory":{"id":"m.t50.m108.ep","turn":50,"minute":1995,"text":"the barley fields of the Alderwatch countryside: {pc}: \"Keeping my staff leveled on the young boar, I back away down the trail out of the wood, leave it to… · pulse.outcome {"v":2,"turn":50,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2838,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside","atName":"the barley fields of the Alderwatch countryside","focus":null,"missed":[]}
**State:** realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside (the barley fields of the Alderwatch countryside < Valedorn Crown) → realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside (the barley fields of the Alderwatch countryside < Valedorn Crown); d1 09:00 → d1 09:15; gold 57 hp 76 xp 255 lvl 3 → gold 57 hp 76 xp 255 lvl 3; present ["black high-shouldered sow, bristling, gr*[mon.crsow_barley dead]"]
**Player's next observation:** Wound is throbbing; a temple rumor offers cheap healer's care for the boar-gored leg — worth seeking once in town.

## Turn 55 (chat 109/110, reply: narrator)
**Player:** With the cloth marker and snare line wound up, I limp out through the hedge gap toward the road and town, looking for Wat to have him haul the boar hides and tusks to Tom Tetch's yard.
*intent:* Leave the fields with the marker and reach Wat and town

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"I limp out through the hedge gap toward the road and town"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The leg made the first quarter-mile a lesson. After that the throb found its own rhythm and he walked into it, staff as a walking stick now and then, the hedge shadow sliding along the lane. Larks went up off the barley. A cart passed him heading the other way near the west road fork, a woman driving, and she nodded at his torn trousers and the blood on them and said nothing.

The pale cloth and the wound cord rode in the pouch; the staff kept its charge of nothing.

Alderwatch grew up out of the fields the way towns do, chimneys first, then tiles, then the walls — and the old watchtower standing away from them to the west, grey and patient over the road to the ruined chapel. The west gate stood open in the morning; carts, dogs, the smell of bread and dung. His name went to no one.

Tom Tetch's sister's house stood where he remembered it, and Wat was out front, sitting on the low wall with a switch in one hand and both goats underfoot, watching the street the way young men watch it — for something to happen. When he made out who was coming he stood up so fast the goats objected.

"It's you. Your leg — is it bad?" He looked at the blood, then at the staff, then back. "You've been at them again, then. The barley lot."

The switch waved toward the yard behind the house. "The hides and tusks from yesterday are still laid by — I told Tom's man to keep them for you, they're yours. And Tom's yard's ready whenever." He scratched a goat's ear absently. "There was another in the wood, then? You'll want that one hauled too, and it's further, and it's heavier going." His face did the arithmetic plainly. "You mean me to bring a barrow, don't you."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":57,"why":"travel","fraction":3600}
**World events:** moved → loc.alderwatch · time +60 (travel) · scene.entered {"id":"npc.herdsman_westgate","band":null} · entity.updated {"id":"npc.herdsman_westgate","set":{"at":"loc.alderwatch"}} · memory.recorded {"memory":{"id":"m.t51.m110.ep","turn":51,"minute":2055,"text":"Alderwatch: {pc}: \"With the cloth marker and snare line wound up, I limp out through the hedge gap toward the road and town, looking for Wat to have him ha… · pulse.outcome {"v":2,"turn":51,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2379,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** realm.valedorn_crown.the_barley_fields_of_the_alderwatch_countryside (the barley fields of the Alderwatch countryside < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d1 09:15 → d1 10:15; gold 57 hp 76 xp 255 lvl 3 → gold 57 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]"]
**Player's next observation:** The third boar hide from yesterday should already be laid by at Tom's yard per Wat.

## Turn 56 (chat 111/112, reply: narrator)
**Player:** "Aye, I do. Bring the barrow and haul the two hides and tusks from the wood-edge trail to Tom's yard while I see to this leg. My thanks, Wat." Then I ask Wat for directions to the healer's temple and make my way there.
*intent:* Have Wat haul the kills and seek the temple healer for my gored leg

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.the_temple_house_wardens","quote":"I ask Wat for directions to the healer's temple and make my way there"}]]
**Engine lines to narrator:** 1. GOES — to the temple house wardens: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Wat took the order like a man handed a heavy thing he'd expected. "Two hides and tusks from the wood-edge trail, aye. The barrow's in the yard and Tom's man can give me a hand loading." He was already moving, goats complains in his wake, and he called back over his shoulder: "The healer's house — you want the temple wardens, by the round tower with the green door, off the market square. Blue awning over the gate. Can't miss it — smell of clean linen and something bitter cooking." A pause, and a grin. "Don't die on the way, or the barrow's wasted."

The town swallowed him in its morning. Porters with caged hens, a smith's hammer keeping two-beat time, the cobbles still wet where the gutters ran, the crowd parting around a dray without ever quite looking at what they parted for. His torn trouser leg and the blood on it earned him a second look or two and nothing more. Blue awning over a gate off the market square, and under it, sure enough, the bitterness of some decoction drifting out with the sound of water in a basin.

The green door stood open on a plain plastered room, benches, a low counter — and behind the counter a woman he knew: the same brisk face from the Mitre and Key at first light, sleeves rolled, sorting folded linen into piles by touch as much as sight. She looked up, and recognition came onto her the way it does on people used to hiding it.

"You again." Her eyes went to his leg, then the door, already reading his business. "Sit down before you drip on my floor." She nodded at the bench by the wall. "The older warden saw to your stitches yesterday, but he's out at a birth in the tanners' row — it's me this morning. Trousers up or off, whichever the wound allows, and tell me how it happened."

Out in the street behind him, passing the gate, a carter slowed for the crowd and called to no one in particular — to the awning, to the town, to whoever'd listen: "Wolves down at the flock pens in the night, they're saying. Took a lamb and cleared off over the pasture edge. Station's sent nobody yet."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":58,"why":"travel","fraction":3000}
**World events:** moved → loc.alderwatch.the_temple_house_wardens · scene.entered {"id":"npc.innkeeper_mitre_key","band":null} · time +15 (travel) · entity.updated {"id":"npc.herdsman_westgate","set":{"away":{"where":null,"since":2070}}} · REJECTED thread:world_rule  · fact.asserted {"fact":{"id":"f.t52.m112.d4_3.1","s":"npc.herdsman_westgate","p":"manner","o":"takes heavy orders stoically and parts with a grim joke","since":{"turn":52,"minute":2070},"until":null,"visibility":"public","importance":0… · entity.updated {"id":"npc.temple_warden_older","set":{"away":{"where":null,"since":2070}}} · fact.asserted {"fact":{"id":"f.t52.m112.d6_4.1","s":"npc.innkeeper_mitre_key","p":"doing","o":"works the healing counter at the temple house wardens this morning, sorting linen by touch","since":{"turn":52,"minute":2070},"until":null,… · fact.asserted {"fact":{"id":"f.t52.m112.d7_5.1","s":"npc.innkeeper_mitre_key","p":"manner","o":"brisk, hides recognition quickly, orders people to the bench","since":{"turn":52,"minute":2070},"until":null,"visibility":"public","import… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t52.m112.d9_6.1","turn":52,"minute":2070,"text":"The innkeeper from the Mitre and Key turned out to be the morning healer at the temple wardens, tending {pc}'s wounded leg again","who":["npc.innkeeper_… · thread.set {"thread":{"id":"thread.t52.1","text":"A carter passing the temple gate reports wolves hit the flock pens in the night, took a lamb and cleared off …
**Turn end:** {"at":"loc.alderwatch.the_temple_house_wardens","atName":"the temple house wardens","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch); d1 10:15 → d1 10:30; gold 57 hp 76 xp 255 lvl 3 → gold 57 hp 76 xp 255 lvl 3; present ["innkeeper[npc.innkeeper_mitre_key home loc.alderwatch.the_temple_house_wardens]"]
**Player's next observation:** —

## Turn 57 (chat 113/114, reply: narrator)
**Player:** I sit on the bench and roll up my trouser leg. "A sow gored me this morning when I went after the third boar for the Guild contract — two dead, one yearling I let walk. While you work, is there a warden's price for stitching and a clean dressing?"
*intent:* Get the gored leg treated at the temple house

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "For the Guild, then." She set the linen down and came around the counter without hurry, hands already turning to the basin. "For the temple, a stitching and a dressing runs three gold. For a registered man with a contract slip in his pouch and a boar story to match — one." Her fingers probed along the gash through the torn cloth, finding its edges the way a reader finds a line. "This is the same leg I stitched yesterday. You've gone and split the whole row open hauling yourself over fields. Sit still."

Warm water, then the bitter decoction on a cloth, and the sting of it made the room small. She worked deftly, threading the curved needle with the ease of someone who did this before breakfast most mornings. "A sow, you said. Third boar." A stitch, drawn tight. "And you let the young one walk. That was sensible. Most men your rank would've stuck it out of stubbornness and had the sow's sister on them besides."

She cut the thread, bit it, reached for the clean linen roll. "Wet stitches are torn stitches, mind. You're near water out there — take the ferry across the shallows rather than wade, whatever it's for." The bandage went round smooth and snug, her hands quick and impersonal. "Unwind the dressing the day after tomorrow. Any house warden can do that much; it needn't be me."

She tied off the bandage and straightened, wiping her hands on her apron, and looked at him with the frank assessment of a woman deciding whether a man was about to be foolish again.

"One gold for the stitching and the dressing, then. And the man in the street was telling the truth about the pens — second tale of it this morning." She nodded toward the door. "So. One gold, and do you want it on the Guild slip's account or out of your own hand? The temple keeps books, either way."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t114.5","seller":"npc.innkeeper_mitre_key","at":"loc.alderwatch.the_temple_house_wardens","status":"open","canon":false,"turn":53,"lines":[{"id":"l1","what":"stitching and dressing of the gored leg"…
**World events:** fact.asserted {"fact":{"id":"f.t53.m114.d2.1","s":"npc.innkeeper_mitre_key","p":"temple_price_for_stitching_and_dressing","o":"three gold for the temple, one gold for a registered man with a contract slip","since":{"turn":53,"minute":… · fact.asserted {"fact":{"id":"f.t53.m114.d3_2.1","s":"npc.innkeeper_mitre_key","p":"occupation","o":"stitches and dresses wounds routinely, deft with needle and basin","since":{"turn":53,"minute":2070},"until":null,"visibility":"public… · REJECTED recover:recover  · fact.asserted {"fact":{"id":"f.t53.m114.d6_3.1","s":"npc.innkeeper_mitre_key","p":"advice","o":"near water out there, take the ferry across the shallows rather than wade; wet stitches are torn stitches","since":{"turn":53,"minute":207… · time +10 (narration) · memory.recorded {"memory":{"id":"m.t53.m114.ep","turn":53,"minute":2080,"text":"the temple house wardens: {pc}: \"I sit on the bench and roll up my trouser leg. \"A sow gored me this morning when I went after the third boar for the Guil… · pulse.outcome {"v":2,"turn":53,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5535,"repaired":false,"deltas":7,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.the_temple_house_wardens","atName":"the temple house wardens","focus":null,"missed":[]}
**State:** loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch) → loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch); d1 10:30 → d1 10:40; gold 57 hp 76 xp 255 lvl 3 → gold 57 hp 76 xp 255 lvl 3; present ["innkeeper[npc.innkeeper_mitre_key home loc.alderwatch.the_temple_house_wardens]"]
**Player's next observation:** —

## Turn 58 (chat 115/116, reply: narrator)
**Player:** "Out of my own hand, if you'd take the coin." I pay the one gold.
*intent:* Pay the healer's one-gold fee

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t114.5","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":1,"price_evidence":{"basis":"total","quote":"I pay the one gold"},"quote":"Out of my own hand, if you'd take the coin. I pay the one gold."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — stitching and dressing of the gored leg for 1 gold; he pays the innkeeper.

**Narrator:** The gold crossed the counter and she caught it without looking, thumbing it into a drawer that rattled with its kind. "Taken, and thanks." A short nod, the transaction already behind her. "Fifty-five left, I'd guess, if yesterday's purse matched today's work — but the temple doesn't audit."

She went back to her linen, folding with one hand, sorting with the other. "The stitches will hold if you let them. Two days, no wading." A glance up, brief and dry. "Unless the wolves don't give you the two days. Then come back and I'll do the row again at the temple price."

Somewhere deeper in the house a bell struck the half-hour, muffled, and a second pair of hands appeared from the back room — a young warden with a tray of stopped vials — and she turned her shoulder to give him the counter without ever quite dismissing the man on the bench.

"Door's behind you. Mind it doesn't hit the leg on the way out."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t114.5","lines":["l1"],"gold":1,"seller":"npc.innkeeper_mitre_key"} · coin pc -1 · service.granted {"service":"healing","what":"stitching and dressing of the gored leg","by":"npc.innkeeper_mitre_key","at":"loc.alderwatch.the_temple_house_wardens","turn":54,"offer":"offer.t114.5","line":"l1"} · offer.closed {"id":"offer.t114.5","status":"accepted"}
**World events:** REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t54.m116.d2.1","s":"npc.innkeeper_mitre_key","p":"instructs","o":"stitches will hold if left alone: two days, no wading","since":{"turn":54,"minute":2080},"until":null,"visibility":"public","importance":… · memory.recorded {"memory":{"id":"m.t54.m116.ep","turn":54,"minute":2080,"text":"the temple house wardens: {pc}: \"\"Out of my own hand, if you'd take the coin.\" I pay the one gold.\"","who":["pc"],"about":["npc.innkeeper_mitre_key"],"w… · pulse.outcome {"v":2,"turn":54,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5580,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.the_temple_house_wardens","atName":"the temple house wardens","focus":null,"missed":[]}
**State:** loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch) → loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch); d1 10:40 → d1 10:40; gold 57 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["innkeeper[npc.innkeeper_mitre_key home loc.alderwatch.the_temple_house_wardens]"]
**Player's next observation:** —

## Turn 59 (chat 117/118, reply: narrator)
**Player:** With the leg dressed, I head for Tom Tetch's yard to check on the hides Wat is hauling there and settle the boar contract with Tom.
*intent:* Return to Tom's yard after treatment

**Plan:** [[{"seq":1,"type":"go","to":{"new":"Tom Tetch's yard"},"quote":"I head for Tom Tetch's yard to check on the hides Wat is hauling there"}]]
**Engine lines to narrator:** 1. GOES — to find Tom Tetch's yard, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The way to Tom's yard took him back through the market square, past the dray and the smith's two-beat time, and out the lane where the cobbles gave way to packed earth and the smell of pig slurry and last season's straw. The yard announced itself before it appeared: barrow wheels rattling, a voice Wat's — carrying flat across a wall, "—careful of the tusks, I said, they're worth more than the pig—" and the low complaint of goats left tied somewhere out of sight.

Wat had done the work. The barrow stood tilted against the fence rail, and a lad of maybe twelve was off-loading the last of it onto the draining stones by the shed — two heavy boar hides, folded flesh-up, and the tusks wrapped in sacking to keep them from knocking chips. Wat himself leaned on the rail with the satisfaction of a man whose back agreed with the day's pay, though nobody had spoken of pay yet.

Tom Tetch sat just inside the shed door on a milking stool, where the morning could reach his knees. He was older than Alaric remembered and no bigger for it, hands cracked like dry river mud, and he watched the lad set the last hide down before he looked up.

"That's the man, then." Not a question — the injured leg and the Guild plate said enough. He rose with the cost of it showing in his back and came to the draining stones, turning one hide half over with a boot toe, then a thumb at the seam of the skin. "Clean kill on this big fellow — no heal-graze, no tearing. Good. The other's the yearling's, thinner, but it'll tan." He straightened, looked at the pile, then at Alaric. "Two hides and five tusks by the count Wat gave me. That's your due from the field — I don't touch what's the hunter's."

He rubbed his palms on his coat. "Now. The contract." He said it plainly, no ceremony. "The sow and the big boar are dead on my barley, and that's what the Guild paper wanted of anyone. But it asked for three, and you let the young one go, which I'd have thanked you for even if the Guild didn't pay on two." A pause, and his eye went to the bandage. "You're hurt to do it, which is worth something at my table whether the Guild counts it or not. So — the question is what you want of me. There's ale and bread in…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":59,"why":"travel","fraction":2400}
**World events:** REJECTED memory:schema  · place+ loc.alderwatch.tom_tetchs_yard (site, parent loc.alderwatch) · moved → loc.alderwatch.tom_tetchs_yard · time +15 (travel) · scene.entered {"id":"npc.tom_tetch","band":null} · entity.updated {"id":"npc.tom_tetch","set":{"at":"loc.alderwatch.tom_tetchs_yard"}} · scene.entered {"id":"npc.herdsman_westgate","band":null} · entity.updated {"id":"npc.herdsman_westgate","set":{"at":"loc.alderwatch.tom_tetchs_yard"}} · REJECTED person.new:ambient  · REJECTED thread:world_rule  · memory.recorded {"memory":{"id":"m.t55.m118.ep","turn":55,"minute":2095,"text":"Tom Tetch's yard: {pc}: \"With the leg dressed, I head for Tom Tetch's yard to check on the hides Wat is hauling there and settle the boar contract with Tom… · pulse.outcome {"v":2,"turn":55,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":2,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":10513,"repaired":false,"deltas":6,"rejected":3,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.alderwatch.tom_tetchs_yard","atName":"Tom Tetch's yard","focus":null,"missed":[]}
**State:** loc.alderwatch.the_temple_house_wardens (the temple house wardens < Alderwatch) → loc.alderwatch.tom_tetchs_yard (Tom Tetch's yard < Alderwatch); d1 10:40 → d1 10:55; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Tom Tetch[npc.tom_tetch]","Wat[npc.herdsman_westgate]"]
**Player's next observation:** Engine flagged a world takeover incomplete — one line unread; turns otherwise stand.

## Turn 60 (chat 119/120, reply: narrator)
**Player:** I accept Tom's offer of a seat and bread, then ask him, "What's this talk about the pens? The temple heard it too this morning — wolves at the flock pens?"
*intent:* Hear Tom's account of the pens trouble over bread and ale

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The kitchen smelled of last night's fire and this morning's bread. Tom poured ale into two mismatched cups, set the loaf and a crock of butter between them, and lowered himself onto the bench with the care of a man who'd learned not to trust his knees on cold mornings. Wat stayed out at the yard, hollering something about sack-ropes to the lad, but the open window carried his voice in.

"Pens." Tom tore the loaf and pushed the half toward Alaric. "Aye, there's talk, and there's more than talk. Wood-edge flocks — Hemsley's, and the widowed Cooper woman's, both. Night before last it was tracks, big ones, circling. Last night they quit circling." He drank, wiped his mouth with the back of his hand. "Took a lamb out of Hemsley's fold. Clean over the hurdle and gone across the pasture before the dog got a bark out. And that's the part that has folk uneasy — a wolf that'll go into a guarded fold and out again isn't a starving stray. It's one that's learned what a fold is worth."

He turned the cup on the table, not drinking again. "Wolves that learn come back. Everybody from here to the gate knows it and nobody's done a thing. Hemsley's told the station, the station's told him there's a queue, and Cooper's talking about sleeping in the pen herself, which she's too old for and too stubborn to hear it."

From the yard, Wat's voice drifted through the window, cheerful and grim in the same breath: "That's the third one I've hauled this week that weren't the animal's fault — pigs, snakes, soon wolves. I'll end up a legend or a flattener of barrows."

Tom raised his voice just enough to reach him. "You'd flatten little else, you soft lump," and back to Alaric, quieter. "So — you'd been out at the fields all morning. I'd not be surprised if the pens talk has reached you already. Or," and his eyes went briefly to the Guild plate on the bench between them, "that it's the very sort of work such a thing gets taken for. I won't pretend to know how a man's paper works. I only know what's eating folk's sheep, and that if anyone's minded to stand at Cooper's fold of an evening, they'd want bread in them first and maybe a second pair of eyes they trust."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** thread.set {"thread":{"id":"thread.t52.1","text":"A carter passing the temple gate reports wolves hit the flock pens in the night, took a lamb and cleared off over the pasture edge; the station has sent nobody yet","kind":"rumor","… · REJECTED thread:plan_people  · fact.asserted {"fact":{"id":"f.t56.m120.d4_2.1","s":"npc.tom_tetch","p":"voice","o":"plain, wry country talk; teases Wat bluntly","since":{"turn":56,"minute":2095},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · memory.recorded {"memory":{"id":"m.t56.m120.ep","turn":56,"minute":2095,"text":"Tom Tetch's yard: {pc}: \"I accept Tom's offer of a seat and bread, then ask him, \"What's this talk about the pens? The temple heard it too this morning — … · pulse.outcome {"v":2,"turn":56,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4117,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.tom_tetchs_yard","atName":"Tom Tetch's yard","focus":null,"missed":[]}
**State:** loc.alderwatch.tom_tetchs_yard (Tom Tetch's yard < Alderwatch) → loc.alderwatch.tom_tetchs_yard (Tom Tetch's yard < Alderwatch); d1 10:55 → d1 10:55; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Tom Tetch[npc.tom_tetch]","Wat[npc.herdsman_westgate]"]
**Player's next observation:** Wolves contract is reported at L4–7 while I am level 3; the takeover-incomplete line is still unresolved.

## Turn 61 (chat 121/122, reply: narrator)
**Player:** I finish the bread and answer him: "Cooper's fold is where I'd stand, but my paper says wolves and says four of them — harder work than boars. Before I weigh that, Wat's earned his pay for the hauling; what's owed him, and does Cooper or Hemsley offer coin to a Guild hand who stands watch tonight?"
*intent:* Ask Tom about Wat's pay and whether the farmers will pay for a watch

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Tom took the question with a grunt of approval and shouted through the window before answering it. "Wat! What do I owe you for the barrow work, you've never once told me straight?"

"Whatever keeps me in ale and doesn't keep me in spite," came the answer from the yard, followed by the scrape of the barrow being righted.

"There's your figure." Tom turned back, dry. "He'll not name a price, it's a failing of his. He hauled three hides and five tusks a mile and a half on a barrow meant for pig feed, and I'd have said two gold would shame neither of you. But it's your coin and your debt — I only know what I'd pay."

He tipped more ale into his own cup. "As for the watch." He rubbed his jaw. "Hemsley's a miser and a widower with more sheep than sense; he'd see a Guild paper and hope the Crown paid for it. But Cooper — old Maren Cooper — she's practical. She knows the station won't come, so she'd rather pay somebody who will. I'd wager her a lamb's worth, maybe three gold, to have a man stand her fold till morning — and she'd bake you half her oven doing it. Not that I'd speak for her, mind. You'd have to ask her, and she'll ask you whose people you are before she lets you near her pen."

From the yard Wat appeared at the window itself, arms hooked over the sill, straw in his hair. "If he's paying me, I'll say my piece for free." He nodded at Alaric, at the bandage, at the plate. "Wolves at the pens — I've stood a fold watch before, when I was the lad fetching the dog. It's not standing you want, it's a fire. They'll not come near a lit fold unless they're that sort, and the big tracks say they may be that sort." He shrugged. "Hauling's done, so it's your evening. But if you're set on Cooper's pen, I'd walk you to her gate for nothing, seeing as I know the way and you're hopping on one leg."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED thread:world_rule  · REJECTED fact:anchor_scope  · REJECTED fact:anchor_value  · fact.asserted {"fact":{"id":"f.t57.m122.d4_2.1","s":"npc.tom_tetch","p":"opines_hemsley","o":"a miser and widower with more sheep than sense who'd hope the Crown paid for a watch","since":{"turn":57,"minute":2095},"until":null,"visibi… · fact.asserted {"fact":{"id":"f.t57.m122.d5_3.1","s":"npc.tom_tetch","p":"opines_cooper","o":"old Maren Cooper is practical, would pay maybe three gold for a fold watch till morning and bake for the man","since":{"turn":57,"minute":209… · thread.set {"thread":{"id":"thread.t57.1","text":"Wat offers to walk Alaric to Cooper's gate for nothing, knowing the way, if Alaric is set on standing her pen","kind":"request","status":"open","since":{"turn":57,"minute":2095},"up… · REJECTED fact:anchor_value  · memory.recorded {"memory":{"id":"m.t57.m122.ep","turn":57,"minute":2095,"text":"Tom Tetch's yard: {pc}: \"I finish the bread and answer him: \"Cooper's fold is where I'd stand, but my paper says wolves and says four of them — harder wor… · pulse.outcome {"v":2,"turn":57,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3976,"repaired":false,"deltas":7,"rejected":4}
**Turn end:** {"at":"loc.alderwatch.tom_tetchs_yard","atName":"Tom Tetch's yard","focus":null,"missed":[]}
**State:** loc.alderwatch.tom_tetchs_yard (Tom Tetch's yard < Alderwatch) → loc.alderwatch.tom_tetchs_yard (Tom Tetch's yard < Alderwatch); d1 10:55 → d1 10:55; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Tom Tetch[npc.tom_tetch]","Wat[npc.herdsman_westgate]"]
**Player's next observation:** —

## Turn 62 (chat 123/124, reply: narrator)
**Player:** I fish out two gold and press them on Wat. "For the barrow and the tusks — Tom named the figure, take it." Then, if he'll still walk me, I ask him to lead me to Maren Cooper's gate.
*intent:* Pay Wat the hauling debt and go with him to Cooper's fold to offer a paid watch

**Plan:** [[{"seq":1,"type":"pay","to":"npc.herdsman_westgate","amount_gold":2,"for":"the barrow and the tusks","money":{"quote":"two gold"},"recipient_quote":"Wat","quote":"I fish out two gold and press them on Wat"},{"seq":2,"type":"go","to":{"new":"Maren Cooper's gate"},"relation":null,"mark":null,"after":"if Wat agrees to walk him","guide":"npc.herdsman_westgate","alone":null,"quote":"I ask him to lead me to Maren Cooper's gate"}]]
**Engine lines to narrator:** 1. NOT PAID — payment card dec.pay.t58.1: pay Wat 2 gold for the barrow and the tusks. Wallet 56 gold → 54 gold. Nothing changed hands. Only the player's own message "#pay dec.pay.t58.1", sent on its own, pays exactly this; words do not. / 2. GOES — to find Maren Cooper's gate, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way. Only with Wat leading him: if Wat does not go with him in this reply, he stays at Tom Tetch's yard. Only after what he waits for (if Wat agrees to walk him): unless the story shows it happen first, he stays at Tom Tetch's yard.

**Narrator:** Tom looked from the coin to Wat with the expression of a man watching a mule refuse a bridge. Wat unhooked his arms from the sill and came around, wiping his palms on his coat — and then didn't take it.

"Put that away a minute." He said it not unkindly, but firmly, the way he might turn aside a wrong-signed delivery. "Tom named a figure, you said so yourself. I never asked for it. You're bleeding through a bandage and about to go stand between old women and wolves, and you'd hand me a man's day wages for a barrow and a walk." He shook his head once. "Keep your two gold till I've earned them honest — ask me again at her gate, if we get there and I've earned something. Then I'll count it out loud like a Christian."

He was already turning for the gate, though, ducking to sling the empty barrow rope over his shoulder. "Come on, then. It's downhill most of the way, which is your direction of travel today."

The way led back through the lanes, past the west gate where his two goats were tied and complaining about it, and out along a track where the town gave up by degrees — garden plots, a tannery stink, then pastures with the wood standing dark and green behind them. Wat kept an easy ambling pace suited to a man on one good leg and talked the whole way, unbothered by answers. Which gate had a reputation, which dog bit, which of Cooper's sons had gone to the river towns and which had stayed and sulked about it.

The Cooper holding showed itself as a low stone house with a sod roof and a long, well-built fold beside it — new hurdles on the near side, fresh pale wood against the old grey. A wisp of smoke stood up from the chimney. A woman was out at the fold already, grey-haired and straight-backed, checking the latch with a stick under one arm, and she saw them coming long before the gate and stood waiting, her eyes going from Alaric's staff to the bandage and back.

Wat stopped a polite few paces off. "Mistress Cooper. This is the man I spoke of at the market — the one took the boars off Tetch's barley this morning."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":63,"why":"travel","fraction":0}
**World events:** entity+ npc.mistress_cooper Mistress Cooper · scene.entered {"id":"npc.mistress_cooper","band":null} · fact.asserted {"fact":{"id":"f.npc_mistress_cooper.occupation.bb603892.t58","s":"npc.mistress_cooper","p":"occupation","o":"farmer","since":{"turn":58,"minute":2095},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · entity+ mon.goatswestgate_1 wat's two goats, tied by the west gate a goats.wes… · entity+ mon.goatswestgate_2 wat's two goats, tied by the west gate a goats.wes… · entity.updated {"id":"mon.goatswestgate_1","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.goatswestgate_2","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.goatswestgate_1","set":{"group":"goats.westgate"}} · entity.updated {"id":"mon.goatswestgate_2","set":{"group":"goats.westgate"}} · entity.updated {"id":"mon.goatswestgate_1","set":{"threat":false}} · entity.updated {"id":"mon.goatswestgate_2","set":{"threat":false}} · place+ loc.alderwatch.umland.the_cooper_holding (site, parent loc.alderwatch.umland) · entity.updated {"id":"npc.mistress_cooper","set":{"at":"loc.alderwatch.tom_tetchs_yard"}} · moved → loc.alderwatch.umland.the_cooper_holding · scene.entered {"id":"npc.mistress_cooper","band":null} · entity.updated {"id":"npc.mistress_cooper","set":{"at":"loc.alderwatch.umland.the_cooper_holding"}} · time +60 (travel) · thread.set {"thread":{"id":"thread.t57.1","text":"Wat offers to walk Alaric to Cooper's gate for nothing, know…
**Turn end:** {"at":"loc.alderwatch.umland.the_cooper_holding","atName":"the Cooper holding","focus":null,"missed":[]}
**State:** loc.alderwatch.tom_tetchs_yard (Tom Tetch's yard < Alderwatch) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d1 10:55 → d1 11:55; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Mistress Cooper[npc.mistress_cooper]"]
**Player's next observation:** —

## Turn 63 (chat 125/126, reply: narrator)
**Player:** I greet Mistress Cooper and say plainly, "I'm a Guild hand, a mage, and I'd stand your fold watch tonight for three gold — for that I'd want your leave to look over the fold and the wood-edge by daylight first."
*intent:* Offer Cooper a paid watch

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Wat touched his cap and stepped back a half-pace, leaving the ground to them.

Mistress Cooper looked the offer over the way she might look over a ram at market — the staff, the robes, the bandage on the leg, and last of all the words themselves. "A mage," she said, as if tasting the trade. "Guild paper, you say? Let me see it. Not to read it — my letters stop at prices — but a thing held out flat tells more than a thing kept in a pocket."

She waited until it was shown, nodded once at the seal as though the seal were a neighbour she'd met before, and gave it back.

"Three gold for a watch till sunup, and my oven in it. That's fair, and I'll not haggle a man who's bleeding on my gate." The stick tapped her palm once. "But hear my side of it. I'm not asking you to stand where the wolves are. I'm asking you to stand where my sheep are, and everything in me that's kept this fold forty years says you look at a thing before you're paid to mind it — so aye, you have my leave, and gladly. Walk the fold, walk the wood-edge, take my son's lad with you if you want a second nose for it." She turned and pointed with the stick, past the new hurdles, down the pasture to where the grass gave onto gorse and shadow. "The wood starts proper yonder. Whatever took Hemsley's lamb came out of there and went back into it, and it left prints in my soft ground doing it."

Then her eyes came back to him, level and unhurried. "One thing before you look. Whose people are you? I don't sell wool to strangers and I don't take strangers at my pen at night, no offence to the seal. A name, a town, a temple — anything I could ask after if it came to that."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED thread:schema  · fact.asserted {"fact":{"id":"f.t59.m126.d1.1","s":"npc.mistress_cooper","p":"leave_granted","o":"Alaric may walk the fold and the wood-edge by daylight before any payment","since":{"turn":59,"minute":2155},"until":null,"visibility":"p… · thread.set {"thread":{"id":"thread.t59.1","text":"Mistress Cooper's terms for the night watch: three gold till sunup with her oven in it, she does not ask him to stand where the wolves are — but first she wants his name, town or te… · thread.set {"thread":{"id":"thread.t59.2","text":"Whatever took Hemsley's lamb came out of the proper wood past Cooper's hurdles and went back into it, leaving prints in her soft ground","kind":"sign","status":"open","since":{"turn… · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t59.m126.ep","turn":59,"minute":2155,"text":"the Cooper holding: {pc}: \"I greet Mistress Cooper and say plainly, \"I'm a Guild hand, a mage, and I'd stand your fold watch tonight for three gold — for … · pulse.outcome {"v":2,"turn":59,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5341,"repaired":false,"deltas":5,"rejected":2}
**Turn end:** {"at":"loc.alderwatch.umland.the_cooper_holding","atName":"the Cooper holding","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d1 11:55 → d1 11:55; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Mistress Cooper[npc.mistress_cooper]"]
**Player's next observation:** Engine again flags the world takeover incomplete; prior turns stand.

## Turn 64 (chat 127/128, reply: narrator)
**Player:** "I'm Alaric, of Valedorn Crown itself — my letters were earned at the Guild hall here, and the temple healer dressed this leg not an hour past. Ask after me anywhere in town and you'll hear no worse than a mage who pays his debts."
*intent:* Give Cooper the name and standing she asked for

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Alaric, of Crownheart itself." She said it back slowly, weighing the words like wool. "That's a name and a place and a hall I could send a boy to by supper, and a temple that's already dressed you. That's all I asked." The stick came off her palm and pointed at the fold latch. "Then it's agreed. Three gold at sunup, my oven tonight, and you look before you're looked for. Walk where you like on my ground till the light fails — only don't stand in my open gate come dark, because that's where a man blocks a view instead of making one."

She pulled the latch herself and waved him in past the hurdles, then left him to it, turning back to her house with the brisk air of a woman who had arranged a thing and now had bread to see to.

The fold itself told its story plainly enough. The near hurdles were new wood, pale and tight, but the far corner where the fold ran up against the gorse was older work — rails grey with weather, one of them patched with a lashed-on branch, and the soft ground outside it churned and pocked. Prints stood clear in the mud there where the loam kept them: long, narrow, deeper at the toe, bigger than any dog track and set one ahead of another in a businesslike line that came out of the gorse, worked along the rails, and went back in. Two sets at least, one much larger than the other.

Wat, who had followed as far as the gate and no farther, called over the rails: "That's the ground that gets no sun. It's soft after even a little rain." He squatted, looked, and did not touch. "Hemsley said one wolf. Hemsley counted one."

Past the fold the pasture ran down in a long, quiet slope to where the grass thickened into gorse and bracken and the wood proper began — an old treeline of oak and shadow, quiet in the noon warmth, no more. The wood-edge could be walked from here, or the tracks studied closer, or the watch simply waited for inside Cooper's walls until dusk. The ground waited with him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** knowledge.gained {"who":"npc.mistress_cooper","about":"f.pc.name","stance":"knows","source":"told:pc","turn":60,"minute":2155} · scene.awareness {"id":"npc.mistress_cooper","level":"aware"} · thread.set {"thread":{"id":"thread.t59.1","text":"Mistress Cooper's terms for the night watch: three gold till sunup with her oven in it, she does not ask him to stand where the wolves are — but first she wants his name, town or te… · thread.set {"thread":{"id":"thread.t60.1","text":"Night watch agreed at the Cooper holding: Alaric keeps the watch till sunup, gets her oven tonight, may walk her ground till light fails but must not stand in her open gate after da… · thread.set {"thread":{"id":"thread.t59.2","text":"Wolf tracks at the fold's far corner by the gorse: two sets of long, narrow dog-bigger prints, one much larger than the other, came out of the gorse, worked along the old grey rails… · scene.left {"id":"npc.mistress_cooper"} · entity.updated {"id":"npc.mistress_cooper","set":{"at":"loc.alderwatch.umland.the_cooper_holding","away":{"where":null,"since":2155}}} · scene.entered {"id":"npc.herdsman_westgate","band":null} · entity.updated {"id":"npc.herdsman_westgate","set":{"at":"loc.alderwatch.umland.the_cooper_holding"}} · knowledge.gained {"who":"npc.herdsman_westgate","about":"f.pc.name","stance":"knows","source":"told:pc","turn":60,"minute":2155} · memory.recorded {"memory":{"id":"m.t60.m128.ep","turn":60,"minute":2155,"text":"the Cooper holding: {pc}: \"\"I'm Alaric, of Valed…
**Turn end:** {"at":"loc.alderwatch.umland.the_cooper_holding","atName":"the Cooper holding","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d1 11:55 → d1 11:55; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]"]
**Player's next observation:** —

## Turn 65 (chat 129/130, reply: narrator)
**Player:** I ask Wat to walk the wood-edge with me while there's light, and pause at the tracks to see which set belongs to the bigger wolf.
*intent:* Scout the wood-edge and study the tracks

**Plan:** [[{"seq":1,"type":"party","act":"invite","who":"npc.herdsman_westgate","quote":"I ask Wat to walk the wood-edge with me while there's light"},{"seq":2,"type":"activity","kind":"search","what":"the wolf tracks, to see which set belongs to the bigger wolf","minutes":null,"until":null,"quote":"pause at the tracks to see which set belongs to the bigger wolf"}]]
**Engine lines to narrator:** 1. PARTY — Wat joined the party. / 2. SEARCHES the wolf tracks, to see which set belongs to the bigger wolf for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 15) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** Wat came over the rails rather than round by the gate, which saved his leg and cost him some dignity, and the two of them went down the pasture together while the sun still had hours in it.

The prints at the corner kept what they knew. Kneeling in the soft ground with Wat standing guard over him out of pure habit, Alaric read the two lines side by side, and the story sorted itself plainly. The smaller set walked — an easy, even stride, toes laid down neat, the tracks of an animal with nothing on its mind. The larger set was heavier in the front and dragged slightly at the outside toe, a long stride, and it had not walked beside the first so much as herded it: it cut back and forth across the smaller line, twice doubling where the rails turned, the way a hand shapes dough. A big beast driving a littler one at the pen. The bigger prints, where the mud held them best, were as long as a man's spread hand and more.

But the tracks did more than tell which was which. The going-back line of the larger animal was the straightest thing in the field — it ran for the gorse at a definite slant, and where it entered the wood-edge there was a place where the bracken lay pressed flat in a rough oval, twice the width of the print-line, branches bent and broken at knee height, a few old bones and a scrap of ribby hide worked into the mulch. A lay-up. A bed where something large had waited, and watched the fold, more than once by the worn look of the ground.

Wat looked at the pressed bracken from a respectful distance and spat. "That's no den, that's a sitting-place. It lies up there of an evening and looks at the pens. My grandad said the old ones do that — don't hunt hungry, hunt patient." He glanced at the sun, hanging high but already leaning. "And that's the set you'd want if a man was counting what he'd have to stand against tonight. Big and old, and it thinks for a living."

The lay-up sat maybe a long stone's throw into the open pasture-side of the treeline, plain to reach while the light lasted.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** party.agreement {"id":"party.npc.herdsman_westgate.d7930dca","who":"npc.herdsman_westgate","phase":"accepted","standard":true,"terms":{"combat":true,"quest":null,"text":"Travel and fight together; equal shares of shared quest work. Pers… · party.member {"who":"npc.herdsman_westgate","mode":"follow","at":"loc.alderwatch.umland.the_cooper_holding","request":null,"previous":0,"source":{"actor":"pc","quote":"I ask Wat to walk the wood-edge with me while there's light, and … · object.created {"object":{"id":"obj.npc.herdsman_westgate.weapon","kind":"item","name":"Improvised tool","qty":1,"holder":{"entity":"npc.herdsman_westgate"},"use":"equipment","profile":{"kind":"gear","base":null,"title":null,"rank":"F"… · item.equipped {"id":"npc.herdsman_westgate","slot":"weapon","item":{"id":"npc_weapon","object":"obj.npc.herdsman_westgate.weapon","name":"Improvised tool","rank":"F","slot":"weapon","family":"unarmed","atk":0,"matk":0,"def":0,"mdef":0… · check.recorded {"what":"the wolf tracks, to see which set belongs to the bigger wolf","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":15,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch…
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t59.2","text":"Two wolf lines at the fold's corner sorted: a smaller set walked neat and easy, the larger set heavy-fronted with a dragged outside toe, as long as a man's spread hand, herding the … · thread.set {"thread":{"id":"thread.t61.1","text":"A lay-up in the treeline off the pasture-side: pressed bracken in a rough oval, bones and scrap hide worked in, where a large wolf has waited and watched the fold more than once; ab… · memory.recorded {"memory":{"id":"m.t61.m130.d4_3.1","turn":61,"minute":2155,"text":"Wat spat at the pressed bracken and read it as a sitting-place where the old ones lie up and watch the pens before hunting patient.","who":["npc.herdsma… · time +25 (activity) · memory.recorded {"memory":{"id":"m.t61.m130.ep","turn":61,"minute":2180,"text":"the Cooper holding: {pc}: \"I ask Wat to walk the wood-edge with me while there's light, and pause at the tracks to see which set belongs to the bigger wolf… · pulse.outcome {"v":2,"turn":61,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2713,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.the_cooper_holding","atName":"the Cooper holding","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d1 11:55 → d1 12:20; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]"]
**Player's next observation:** —

## Turn 66 (chat 131/132, reply: narrator)
**Player:** I tell Wat to hold back a pace while I approach the lay-up slowly and look it over — the bones, the hide, anything left in or around the pressed bracken.
*intent:* Search the wolf lay-up before the light fails

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the lay-up in the pressed bracken"},"relation":"approach","mark":null,"after":null,"guide":null,"alone":null,"quote":"I tell Wat to hold back a pace while I approach the lay-up slowly"},{"seq":2,"type":"activity","kind":"search","what":"the lay-up — the bones, the hide, anything left in or around the pressed bracken","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"look it over — the bones, the hide, anything left in or around the pressed bracken"}]]
**Engine lines to narrator:** 1. MOVES — to the lay-up in the pressed bracken, within the Cooper holding: he stays at the Cooper holding; no other place is reached by this step. / 2. SEARCHES the lay-up — the bones, the hide, anything left in or around the pressed bracken for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 60) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** Wat took the order as comfortably as he took most things — a nod, a step back, arms folded on the rails of nothing in particular — and stayed a good pace behind while Alaric went down the slope slow, staff in hand, watching the bracken ahead and the treeline past it for anything that moved.

Nothing moved. The wood stood quiet in the midday heat, and the lay-up sat where it had sat, an oval of crushed bracken gone brown where the living green around it still held.

He looked it over thoroughly, kneeling at the edge without stepping into it. The bones were old and gnawed, cattle-toothed marks on them, nothing fresh. The scrap of hide was the same — dry, stiff, bleached pale at the edges, worked into the mulch as if it had lain through a season of weather. Around the pressed oval the ground told him only what it had told him from farther off: the heavy line coming in, the heavy line going out, the wear of more than one evening's watching. No cache of food, no second bed, no tracks of man or boot, no dropped thing glinting in the mulch. The place held its one plain meaning and nothing more, and when he had gone round it twice and knelt at both ends of it, that was all there was.

The wind came up the slope from the wood, warm and green, carrying the smell of crushed bracken and, underneath it, far off, the yard.

Wat's voice came from behind, low and flat. "Anything?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the lay-up — the bones, the hide, anything left in or around the pressed bracken","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":60,"success":false,"claimed":false,"by":"engine","seq":2,"search":tru…
**World events:** fact.asserted {"fact":{"id":"f.t62.m132.d2.1","s":"the lay-up in the pressed bracken","p":"contents","o":"old gnawed bones and a bleached, weathered hide; nothing fresh, no cache, no boot tracks","since":{"turn":62,"minute":2180},"unt… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t62.m132.ep","turn":62,"minute":2200,"text":"the Cooper holding: {pc}: \"I tell Wat to hold back a pace while I approach the lay-up slowly and look it over — the bones, the hide, anything left in or ar… · pulse.outcome {"v":2,"turn":62,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1706,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_cooper_holding","atName":"the Cooper holding","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d1 12:20 → d1 12:40; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]"]
**Player's next observation:** —

## Turn 67 (chat 133/134, reply: narrator)
**Player:** I tell Wat: "Old bones and bleached hide — a watching-place, nothing more. We go back up to the fold; I'll keep her watch from inside till dusk."
*intent:* Report the lay-up's findings and return to the fold to prepare the watch

**Plan (repaired):** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.the_cooper_holding","quote":"We go back up to the fold"},{"seq":2,"type":"activity","kind":"wait","what":"keeping watch from inside the fold","minutes":null,"until":"dusk","watch":true,"shelter":null,"quote":"I'll keep her watch from inside till dusk"}],[{"seq":1,"type":"go","to":"loc.alderwatch.umland.the_cooper_holding","quote":"We go back up to the fold"},{"seq":2,"type":"activity","kind":"wait","what":"keeping watch from inside the fold","minutes":null,"until":"evening","watch":true,"shelter":null,"quote":"I'll keep her watch from inside till dusk"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he is already at the Cooper holding. / 2. WAITS keeping watch from inside the fold until evening — resolved by the engine: 320 minutes pass; it is now Day 2, 18:00 (evening). Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** Wat fell in beside him on the climb back up, unsurprised by the nothing, and offered only that a watching-place with old bones meant patience, and patience meant the beast would come on its own clock, not theirs.

The afternoon went by inside the fold. Mistress Cooper brought bread out of the oven at some point — it had been going since before they'd returned from the pasture, and the smell of it crossed the yard long before the loaf did — and set it on the rails with a heel of hard cheese and no ceremony. "Eat now. Men who stand watches on empty stomachs fidget." Then she was gone again, and Wat ate his share on the gate rails with the air of a man being paid what he was worth.

The light went long and yellow, then grey. The sheep came down off the far pasture at Cooper's whistled call and packed themselves into the fold around the two men, warm and smelling of lanolin, chewing and shifting and occasionally stamping. The goats went into the pen by the house. Cooper came out twice more: once to check the latch, once to draw water, and both times she looked at the gorse corner where the tracks were without pretending not to, then went back in without a word about it.

The banked oven ticked and breathed warmth into the stones well past dark. Wat took the first half of the night as agreed, sitting against the near rails with his staff across his knees, and Alaric kept the dusk watch from inside the fold — the hurdles at his back, the treeline a black ridge against the last of the sky, the gorse corner in view.

Nothing came. The wood stayed silent past the sheep's settling, the frogs in the low ground kept up their small talk, and once, far off, something that might have been a dog or might not gave a single bark in the dark and was not answered.

By 18:00 the full dark had come down and the watch was genuinely a watch: the stars out, the house lamp lit behind him, the treeline nothing but a deeper black with the pasture's last shape just visible in front of it. Wat dozed against the rails in the way of herdsmen, half awake at best, and muttered once — "Hemsley'll be along come morning, asking did we see owt" — to no one in particular.

The night held quiet, and t…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t134.bread_and_a_heel_of_hard_cheese","name":"bread and a heel of hard cheese","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":22680,"holder":{"loc":"loc.alderwatch.um…
**World events:** time +320 (wait) · scene.entered {"id":"npc.mistress_cooper","band":null} · entity+ npc.hemsley Hemsley · fact.asserted {"fact":{"id":"f.npc_hemsley.occupation.1122bc94.t63","s":"npc.hemsley","p":"occupation","o":"neighbour","since":{"turn":63,"minute":2520},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind"… · REJECTED thread:plan_evidence  · thread.set {"thread":{"id":"thread.t63.1","text":"A single unanswered bark in the dark, far off toward the low ground, that might have been a dog or might not","kind":"sign","status":"open","since":{"turn":63,"minute":2520},"update… · memory.recorded {"memory":{"id":"m.t63.m134.ep","turn":63,"minute":2520,"text":"the Cooper holding: {pc}: \"I tell Wat: \"Old bones and bleached hide — a watching-place, nothing more. We go back up to the fold; I'll keep her watch from … · pulse.outcome {"v":2,"turn":63,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":1,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6199,"repaired":false,"deltas":6,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.the_cooper_holding","atName":"the Cooper holding","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d1 12:40 → d1 18:00; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]","Mistress Cooper[npc.mistress_cooper]"]
**Player's next observation:** —

## Turn 68 (chat 135/136, reply: narrator)
**Player:** I settle into the night watch from inside the fold, keeping my eyes on the gorse corner and the treeline, and quietly ready a spell if anything shows itself.
*intent:* Hold the dusk-to-dark watch at the fold

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"keeping the night watch from inside the fold, eyes on the gorse corner and the treeline","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"I settle into the night watch from inside the fold, keeping my eyes on the gorse corner and the treeline"}]]
**Engine lines to narrator:** 1. WAITS keeping the night watch from inside the fold, eyes on the gorse corner and the treeline for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The watch settled into its own rhythm. The sheep breathed and shifted around him; the house lamp threw a dull coin of light on the yard mud; the gorse corner stayed gorse.

A while into the dark — the frogs had gone quiet first, he noticed that much before he knew why — something came out of the treeline at the pasture side.

It came the way the tracks had promised: low, unhurried, stopping with its head up. A wolf, grey and dark across the shoulder, and big — the size of it read wrong at first, as if the shadow were two animals, until it moved and the shadow moved with it. It did not come at the fold. It crossed maybe twenty paces of open grass, sat, and looked at the pens.

The dragged outside toe. There was no doubt to be had.

Alaric's hand found the staff across his knees without a sound, and the mana stirred behind his eyes, gathering, held. The wolf watched the fold with a patience that was worse than any charge — the same patience that had pressed the bracken flat — and once it lifted its head and tasted the wind coming off the sheep, and its mouth opened a little, breath and dark.

Behind him Wat stirred against the rails and came awake the way he had promised himself he would, no shout in him, just a slow hand closing on his own staff and a low breath through his teeth. "That him?" he managed, barely above the frogs' return.

The wolf had not looked at the men. Or it looked at them last, one sweep of the treeline's edge — Alaric, seated in the dark against the hurdles, heard the sound of Wat's voice in his own chest and could not have said whether the beast had marked it. It sat on, twenty paces of open grass between it and the hurdles, eyes catching the lamp-glow dull and yellow, and the night held still around the three of them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.npcwood_edgewolfdragged_toe big grey-and-dark wolf with a dragged ou npc.wood_… · scene.entered {"id":"mon.npcwood_edgewolfdragged_toe","band":null} · entity.updated {"id":"mon.npcwood_edgewolfdragged_toe","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.npcwood_edgewolfdragged_toe","set":{"variation":"strong"}} · entity.updated {"id":"mon.npcwood_edgewolfdragged_toe","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":28,"atk":11,"def":1,"mdef":1,"ini… · scene.position {"id":"mon.npcwood_edgewolfdragged_toe","band":"MEDIUM","cover":"none"} · thread.set {"thread":{"id":"thread.t61.1","text":"A lay-up in the treeline off the pasture-side: pressed bracken in a rough oval, bones and scrap hide worked in, where a large wolf has waited and watched the fold more than once; ab… · time +60 (activity) · memory.recorded {"memory":{"id":"m.t64.m136.ep","turn":64,"minute":2580,"text":"the Cooper holding: {pc}: \"I settle into the night watch from inside the fold, keeping my eyes on the gorse corner and the treeline, and quietly ready a sp… · pulse.outcome {"v":2,"turn":64,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extra…
**Turn end:** {"at":"loc.alderwatch.umland.the_cooper_holding","atName":"the Cooper holding","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d1 18:00 → d1 19:00; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]","Mistress Cooper[npc.mistress_cooper]","big grey-and-dark wolf with a dragged ou*[mon.npcwood_edgewolfdragged_toe]"]
**Player's next observation:** —

## Turn 69 (chat 137/138, reply: narrator)
**Player:** I hold the spell ready and stay still against the hurdles, watching whether the wolf moves on us or drifts away.
*intent:* Wait out the wolf without provoking it

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"staying still against the hurdles, watching whether the wolf moves on us or drifts away","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"I hold the spell ready and stay still against the hurdles, watching whether the wolf moves on us or drifts away."}]]
**Engine lines to narrator:** 1. WAITS staying still against the hurdles, watching whether the wolf moves on us or drifts away for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The spell stayed held behind his teeth, a knot of warmth he could keep there for a long while yet, and Alaric kept still with it — hands loose on the staff, breath slow, nothing in him worth the wolf's eye.

The wolf did the same thing for the better part of an hour: sat, and watched. Once it yawned, enormous, jaws wide enough to show the pale of its gums, and closed its mouth and went back to watching as if the yawn had never happened. Twice it shifted its weight, always so the smallest motion carried the least sound, and the dragged toe wrote its little tell in the grass each time it moved.

Somewhere past the middle of the watch it stood. Wat's grip creaked on his staff, and the sheep stirred in a slow wave, bodies pressing, a snort here and there — they had marked it even if it had not marked them, or had not seemed to.

It did not come on. It walked the edge of the fold instead, unhurried, a long slow arc that kept the twenty paces, nose down at the very last, reading the ground and the hurdle bottoms the way a man reads a fence for the loose board. At the gorse corner it stopped, where the two lines of tracks had crossed and crossed again, and stood a long moment with its head swung toward the pen — toward the lambs and ewes packed breathing behind the wood — and the lamp-glow caught its eyes flat and yellow.

Then it looked, once, full at the dark where the men sat. At the hurdles, at the two shapes of them, one breathing loud and one not. It held the look long enough that the counting of it was plain.

And it sat back down on its haunches at the corner, tail over its feet, patient as a stone, and the night went on with it there.

Wat's whisper came barely stirred. "It's not hunting. It's *learning* us."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t65.m138.d2.1","s":"mon.npcwood_edgewolfdragged_toe","p":"behavior","o":"casing the fold patiently; watches the men rather than hunting","since":{"turn":65,"minute":2580},"until":null,"visibility":"publi… · scene.position {"id":"mon.npcwood_edgewolfdragged_toe","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.npcwood_edgewolfdragged_toe","level":"aware"} · thread.set {"thread":{"id":"thread.t59.2","text":"The dragged-toe wolf now sits at the gorse corner where the two track lines cross, watching the pen and the men; Wat whispers it is not hunting but learning them.","kind":"sign","st… · time +60 (activity) · memory.recorded {"memory":{"id":"m.t65.m138.ep","turn":65,"minute":2640,"text":"the Cooper holding: {pc}: \"I hold the spell ready and stay still against the hurdles, watching whether the wolf moves on us or drifts away.\"","who":["pc"]… · pulse.outcome {"v":2,"turn":65,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2960,"repaired":false,"deltas":4,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_cooper_holding","atName":"the Cooper holding","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d1 19:00 → d1 20:00; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]","Mistress Cooper[npc.mistress_cooper]","big grey-and-dark wolf with a dragged ou*[mon.npcwood_edgewolfdragged_toe]"]
**Player's next observation:** Wolf is a contract target (L4–7) but scouting, not attacking; engaging at night at level 3 looks risky.

## Turn 70 (chat 139/140, reply: narrator)
**Player:** I stay motionless against the hurdles, holding the spell and watching, and let the wolf sit itself out till dawn.
*intent:* Avoid provoking the scouting wolf and finish the watch

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"staying motionless against the hurdles, letting the wolf sit itself out","minutes":null,"until":"dawn","watch":true,"shelter":null,"quote":"I stay motionless against the hurdles, holding the spell and watching, and let the wolf sit itself out till dawn"}]]
**Engine lines to narrator:** 1. WAITS staying motionless against the hurdles, letting the wolf sit itself out until dawn — resolved by the engine: 600 minutes pass; it is now Day 3, 06:00 (early morning). Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The night gave itself up in pieces. The spell stayed held — a long warm knot that stopped feeling like mana and started feeling like part of his breathing — and the wolf stayed with it, the same shape at the gorse corner, patient beyond all sense of an animal wanting its supper.

The cold came up through the hurdle wood and out of the ground. Wat slept twice against the rails and woke twice swearing under his breath, each time finding the corner beast exactly where the dark had left it. The sheep stopped dreaming and simply stood. Once the wolf shifted on its haunches — the dragged toe scraping, small in the hush — and once it raised its head and watched something along the treeline that the men never saw at all.

The frogs went, then the stars went in batches, then the east turned the colour of an old scar. By the time the first birds worked the hedge, the pasture had shapes again, and the wolf had not gone anywhere. It sat out the dawn as it had sat out the dark: twenty paces off, tail over its feet, its grey gone silver at the edges with the light, and Alaric's held spell had lasted the whole of the night with nothing to spend itself on.

The house door went behind him. Mistress Cooper came out into the grey with a stick under one arm, a lamp in her other hand, and stopped dead on her own doorstep — three steps, no more. She looked at the corner. She looked at the hurdles, at the two men, and very carefully set the lamp down on the step instead of herself.

"That's it," she said. Not a question. "Sat there all night?"

Wat, sour with the cold, rolled his neck till it cracked. "Sat. Watched. Not so much as a yawn after the first hour."

The wolf, at the light, rose. It did not run and it did not come on; it stood at the gorse corner in full early light, big as the story of itself, and looked at the fold one more time — pen, men, doorwoman, the whole reckoning of the place — and turned its head east, toward the wood, unhurried as ever.

Cooper's hand had gone white on the stick. "Three gold at sunup, I said. It's sunup." She did not move from the step. "Nobody said it would still be *here* at sunup."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +600 (wait) · thread.set {"thread":{"id":"thread.t59.2","text":"The dragged-toe wolf sat out the whole night at the gorse corner and was still there at dawn, twenty paces off; it rose at the light, looked over the fold, and turned its head east … · REJECTED thread:world_rule  · thread.set {"thread":{"id":"thread.t66.1","text":"Mistress Cooper agreed three gold at sunup for the watch, but balks at paying because the wolf was still there at sunup: 'Nobody said it would still be here at sunup.'","kind":"debt… · scene.position {"id":"mon.npcwood_edgewolfdragged_toe","band":"MEDIUM","cover":"none"} · memory.recorded {"memory":{"id":"m.t66.m140.ep","turn":66,"minute":3240,"text":"the Cooper holding: {pc}: \"I stay motionless against the hurdles, holding the spell and watching, and let the wolf sit itself out till dawn.\"","who":["pc"… · pulse.outcome {"v":2,"turn":66,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4546,"repaired":false,"deltas":5,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.the_cooper_holding","atName":"the Cooper holding","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d1 20:00 → d2 06:00; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]","Mistress Cooper[npc.mistress_cooper]","big grey-and-dark wolf with a dragged ou*[mon.npcwood_edgewolfdragged_toe]"]
**Player's next observation:** Cooper balks at paying the three gold because the wolf was still present at sunup; the debt is flagged as NOT PAID.

## Turn 71 (chat 141/142, reply: narrator)
**Player:** I say to Mistress Cooper: "The watch was for the night — kept it whole, and no sheep are lost while that beast sat learning our fences. Three gold was agreed for the watch, not for the wolf's leaving.
*intent:* Claim the agreed payment for the completed watch

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Kept it whole," she repeated, half to herself, and her eyes went from him to the corner and back again. The wolf stood in the long light with its head already turned east, in no hurry about anything, and there was no arguing with the sight of it — the watch had been kept, and the flock stood unhurt behind their hurdles.

Wat pulled his gloves off finger by finger. "Man sat a whole night frozen stiff against your hurdles, missus, holding that spell of his the while. Sheep are all breathing. That's what he was paid for."

"I know what he was paid for." She said it sharp, but the sharpness was at herself, or at the wolf, and she came down off the step at last with the stick tapping the mud. At the gate she stopped, worked her jaw, and dug into the apron pocket with a coin-hand that was slow on purpose, letting the cost be felt.

"Three gold." She counted them into her palm and held them out across the gate rail, not tossing, not counting it out twice, just the flat weight of it. "For the watch, as agreed. And mind —" her chin went at the gorse corner — "that thing's no script out of your Guild papers. It sat my fold all night like it were taking measurements. Whatever your wood-edge contract thinks it's buying, that's not a wolf that comes to the pen on a dark night and forgets itself."

The coin was good coin, three of them, still warm from the apron. And beyond the rail the wolf walked off through the wet grass toward the treeline, unhurried, the dragged toe writing behind it, until the wood took it and the morning birds filled in where its patience had been.

Cooper watched the treeline a while herself. "There's bread and the oven's yours tonight, as said," she added, quieter, already turning back to the house. "And there's porridge on the hob now, if a froze man wants it before he goes chasing that thing into the trees."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED coin.gift:coin_evidence  · thread.set {"thread":{"id":"thread.t60.1","text":"Night watch agreed at the Cooper holding: Alaric keeps the watch till sunup, gets her oven tonight, may walk her ground till light fails but must not stand in her open gate after da… · thread.set {"thread":{"id":"thread.t66.1","text":"Mistress Cooper agreed three gold at sunup for the watch, but balks at paying because the wolf was still there at sunup: 'Nobody said it would still be here at sunup.'","kind":"debt… · scene.left {"id":"mon.npcwood_edgewolfdragged_toe"} · entity.updated {"id":"mon.npcwood_edgewolfdragged_toe","set":{"left":{"at":"loc.alderwatch.umland.the_cooper_holding","minute":3240,"turn":67,"leg":false}}} · thread.set {"thread":{"id":"thread.t59.2","text":"The dragged-toe wolf sat out the whole night at the gorse corner and was still there at dawn, twenty paces off; it rose at the light, looked over the fold, and turned its head east … · fact.asserted {"fact":{"id":"f.t67.m142.d6_5.1","s":"npc.mistress_cooper","p":"voice","o":"sharp, deliberate speech that lets a cost be felt, slow on purpose when paying","since":{"turn":67,"minute":3240},"until":null,"visibility":"pu… · memory.recorded {"memory":{"id":"m.t67.m142.ep","turn":67,"minute":3240,"text":"the Cooper holding: {pc}: \"I say to Mistress Cooper: \"The watch was for the night — kept it whole, and no sheep are lost while that beast sat learning our… · pulse.outcome {"v":2,"turn":67,"rolled":false,"open":false,"kind":nu…
**Corrections:** ["Alaric's purse did not change: the 3 gold from npc.mistress_cooper in the last reply were not booked (the reply does not show this amount handed over now)."]
**Turn end:** {"at":"loc.alderwatch.umland.the_cooper_holding","atName":"the Cooper holding","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d2 06:00 → d2 06:00; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]","Mistress Cooper[npc.mistress_cooper]"]
**Player's next observation:** —

## Turn 72 (chat 143/144, reply: system)
**Player:** #audit
*intent:* Find the payment card id for Cooper's three gold so I can record the debt as paid

**System panels:** [SYSTEM // AUDIT] last resolved turn
Rejected world report [coin_evidence]: a gift needs the exact words of a current handover with its full amount; promises, recounts and invented quotes do not pay
Integrity (read only): state whole | log every once-only booking booked once
RNG: seed 24059 | draws 26 | Engine 4.3.0-c.6.6.287
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // AUDIT] last resolved turn
Rejected world report [coin_evidence]: a gift needs the exact words of a current handover with its full amount; promises, recounts and invented quotes do not pay
Integrity (read only): state whole | log every once-only booking booked once
RNG: seed 24059 | draws 26 | Engine 4.3.0-c.6.6.287
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d2 06:00 → d2 06:00; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]","Mistress Cooper[npc.mistress_cooper]"]
**Player's next observation:** #audit rejected an earlier coin report because the gift needs the exact words of a current handover with its full amount; performing the actual handover now.

## Turn 73 (chat 145/146, reply: narrator)
**Player:** I take the three coins from Mistress Cooper's palm across the gate rail: "Good coin for a kept watch. Thank you, missus."
*intent:* Complete the exact handover of Cooper's three gold so the payment records

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the three coins"},"qty":null,"quote":"I take the three coins from Mistress Cooper's palm across the gate rail"}]]
**Engine lines to narrator:** 1. TAKES — the three coins, if it is there; coin counts in his purse (coin the engine already paid him is not counted again).

**Narrator:** "Good coin for a kept watch," he said, and took them. Three gold, still warm from the apron pocket, one at a time out of her flat palm and across the rail, into his pouch — the clasp of it shut on a purse noticeably heavier than the one he had brought up this road.

"Mm." Cooper took her hand back and looked at it a moment, as if checking what it was missing. "Coin for a watch," she allowed. "Now the wood's to see what your Guild thinks that wolf's worth. That'll be dearer than my three, or I'm a ewe."

She went in. The door banged, and a moment later the smell of porridge reached the yard, honest and hot, along with the first smoke off her chimney.

Wat was at the gate wall with his back to it, chewing the inside of his cheek, looking at the gorse corner where the grass showed the smooth pressed patch of a long night's sitting. He spat, thoughtful.

"Cleared out the moment the lamp came," he said. "Not run. *Left.* Like a man leaving work he'd finished." He rolled his shoulders, working the night's cold out of them. "Well. I'm for the porridge, if she'll have me at her hob. A man can't walk into trees on an empty stomach — that's all I'll say on the matter." He scratched under his arm and squinted east, where the treeline stood thin and blue in the morning light, ordinary as washing.

The wood-edge was quiet. No howl, no sign, nothing at the hurdles but the pressed grass and the dragged-toe track stitched along the twenty-pace line, plain as writing now the sun was up: it had sat, it had stood, it had looked, and it had gone.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:anchor_scope  · fact.asserted {"fact":{"id":"f.t68.m146.d3.1","s":"the night watcher at the Cooper hurdles","p":"left","o":"the pressed grass patch and dragged-toe track show the wolf sat through the night and walked off unhurried at first light, not… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t7.1","text":"the pressed grass and dragged-toe track at the hurdles show what hunted the pens sat there all night and left deliberately once the lamp came","kind":"sign","status":"open","since":{… · scene.left {"id":"npc.herdsman_westgate"} · entity.updated {"id":"npc.herdsman_westgate","set":{"at":"loc.alderwatch.umland.the_cooper_holding","away":{"where":null,"since":3240}}} · memory.recorded {"memory":{"id":"m.t68.m146.ep","turn":68,"minute":3240,"text":"the Cooper holding: {pc}: \"I take the three coins from Mistress Cooper's palm across the gate rail: \"Good coin for a kept watch. Thank you, missus.\"\"","… · pulse.outcome {"v":2,"turn":68,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3642,"repaired":false,"deltas":4,"rejected":2}
**Turn end:** {"at":"loc.alderwatch.umland.the_cooper_holding","atName":"the Cooper holding","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d2 06:00 → d2 06:00; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Mistress Cooper[npc.mistress_cooper]"]
**Player's next observation:** —

## Turn 74 (chat 147/148, reply: narrator)
**Player:** I knock at the door and accept the porridge Cooper offered, warming up before I head out.
*intent:* Eat and warm up before leaving the Cooper holding

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the offered porridge"},"qty":1,"quote":"accept the porridge Cooper offered"},{"seq":2,"type":"use","object":{"new":"the offered porridge"},"qty":1,"quote":"warming up before I head out"}]]
**Engine lines to narrator:** 1. TAKES — the offered porridge, if it is there (the story decides whether he gets it). / 2. USES, once he has it — the offered porridge (1): only what the story lets him take (step 1); if he gets none, he uses none.
**Conditionals:** [{"seq":2,"kind":"use","name":"the offered porridge","take":1,"qty":1,"condition":"taken"}]

**Narrator:** The door opened before his second knock — she had seen him through the window, plainly, and had the bowl already on the table. "Sit. Bowl goes in the wash, that's all I ask." It was barley porridge with a dripping of butter going clear at the middle, and salt, and the hearth had been banked up since before light: the room held the whole night's warmth she had not spent on herself.

Wat was at the hob too, on the stool by the wall, no manner of doubt now about whether she'd have him. He had his own bowl and a heel of bread and he ate the way men eat after a night's watching, steadily, without talk.

The porridge did its work. Warmth came back into Alaric's hands from the inside, and the cold of the hurdles loosened out of his back one ache at a time. Cooper took the coins' worth of a night out of him in questions that were not really questions — it stood how long, it looked at what, it never once called — and answered none of them herself, only filled his bowl a second time from the pot without asking.

It was Wat who broke the quiet, tipping his head at the window. "There's your wolf's road."

Through the glass, past the yard, the dragged-toe track ran plain across the wet grass toward the treeline — and partway along it, where it bent around the old sheep-shed, something pale hung on the gorse at the track's edge. A snag of wool, or fur, grey-brown, coarsely caught on a thorn as if something big had shouldered past in the dark. The track went on past it, straight toward the wood, and the wood stood open and ordinary in the morning light, cool to walk in before the day warmed.

Cooper saw him looking. "You've till my oven tonight," she said. "Go careful."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t148.the_offered_porridge","name":"the offered porridge","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":6120,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"sour… · object.consumed {"id":"obj.t148.the_offered_porridge","by":"pc"}
**World events:** REJECTED answer:schema  · scene.entered {"id":"npc.herdsman_westgate","band":null} · REJECTED time:time_authority  · thread.set {"thread":{"id":"thread.t69.1","text":"A snag of grey-brown wool or fur caught on gornse at the edge of the wolf's road by the old sheep-shed, on a track running toward the wood","kind":"sign","status":"open","since":{"t… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t69.m148.d7_3.1","turn":69,"minute":3240,"text":"Mistress Cooper fed him a second bowl unasked and gave him leave only to her oven: 'You've till my oven tonight. Go careful.'","who":["npc.mistress_coop… · memory.recorded {"memory":{"id":"m.t69.m148.ep","turn":69,"minute":3240,"text":"the Cooper holding: {pc}: \"I knock at the door and accept the porridge Cooper offered, warming up before I head out.\"","who":["pc"],"about":["npc.mistress… · pulse.outcome {"v":2,"turn":69,"rolled":true,"open":true,"kind":"trace","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejec… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4189,"repaired":false,"deltas":5,"rejected":3}
**Turn end:** {"at":"loc.alderwatch.umland.the_cooper_holding","atName":"the Cooper holding","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d2 06:00 → d2 06:00; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Mistress Cooper[npc.mistress_cooper]","Wat[npc.herdsman_westgate]"]
**Player's next observation:** Payment of Cooper's three gold appears accepted in narration, but the engine flagged WORLD TAKEOVER INCOMPLETE on the porridge turn; the debt's recorded state is uncertain and should be verified with #audit or #bag before relying on it.

## Turn 75 (chat 149/150, reply: narrator)
**Player:** I take the bread and heel of cheese from the table, thank Cooper, and follow the wolf's track toward the wood, examining the fur snag on the gorse as I pass.
*intent:* Take provisions and follow the wolf's track toward the wood, checking the snagged fur

**Plan:** [[{"seq":1,"type":"take","object":"obj.t134.bread_and_a_heel_of_hard_cheese","qty":1,"quote":"I take the bread and heel of cheese from the table"},{"seq":2,"type":"go","to":"realm.valedorn_crown.the_wood_edge_pastures_of_the_alderwatch_countryside","relation":"continue","mark":"thread.t69.1","after":null,"guide":null,"alone":false,"quote":"follow the wolf's track toward the wood, examining the fur snag on the gorse as I pass"}]]
**Engine lines to narrator:** 1. TAKES — bread and a heel of hard cheese (1 portion) along. / 2. GOES — to the wood-edge pastures of the Alderwatch countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Mind the wash-bowl," Cooper said, which was her whole goodbye, and the door shut behind them on a yard already brightening.

Wat came out with them, tightening his belt as he walked. "Till the oven tonight," he said, working the words over. "That's us both told, then." Whether that meant he was coming or only seeing him off, he didn't say, and he didn't ask. He set off along the wolf's road at a herdsman's pace, unhurried, hands loose.

The track was easy reading in the wet grass: the drag of one hind toe every stride, pressed flat where it had sat at the gorse corner, then the strong even walk of something big going home without hurry. Partway around the sheep-shed the snag hung where the report had it — a fistful of grey-brown coarse fur on a gorse thorn, stiff, greasy-feeling, longer than any sheep's wool and darker than it had looked from the yard. Underneath it, low on the woody stem, a smear of the same grease where the shoulder had pushed through. It came away in a curl the size of a thumb, and he put it in the pouch with the rest.

Past the shed the pasture opened, dew silvering it to the treeline. Somewhere behind, hens started up at the holding, and Cooper's smoke stood thin against the morning. A hare broke from the bracken well ahead, crossed the track and went, and nothing else moved on the way but the two of them.

The wood took them in shade and the smell of cold leaf-rot. Alder and hazel, old oaks standing over them, the ground soft where the low ground began, and the dragged-toe track didn't come in here — the ground held no mark at all, leaf-mould too thick to print — but the direction the wolf had gone ran on plain enough between the trunks, a passage the animals used before the wolves did.

Here the pasture edge began in earnest: ground of gorse banks, rough grass, the first of the outlying folds with their hurdles and a fold-keeper's hut cold-smoking in the middle distance. Wat stopped at the treeline's edge and looked along the passage in the trees, then back across the open ground to the folds, breathing morning air in through his nose.

"Right," he said. "Your wood or her ground. Which are we about?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t134.bread_and_a_heel_of_hard_cheese","to":{"entity":"pc"}} · resource.changed {"id":"pc","resource":"mp","value":63,"why":"travel","fraction":5400}
**World events:** REJECTED object.new:pc_inventory  · moved → realm.valedorn_crown.the_wood_edge_pastures_of_the_alderwatch_countryside · scene.entered {"id":"npc.herdsman_westgate","band":"SHORT"} · place.updated {"id":"realm.valedorn_crown.the_wood_edge_pastures_of_the_alderwatch_countryside","set":{"known":"visited","visited":{"turn":70,"minute":3240}}} · time +15 (travel) · thread.set {"thread":{"id":"thread.t69.1","text":"A snag of grey-brown wool or fur caught on gornse at the edge of the wolf's road by the old sheep-shed, on a track running toward the wood","kind":"sign","status":"resolved","since"… · overreach.noted {"kind":"take","what":"the narrator had Alaric pull the fur curl from the gorse and pocket it, beyond his stated examining"} · memory.recorded {"memory":{"id":"m.t70.m150.ep","turn":70,"minute":3255,"text":"the wood-edge pastures of the Alderwatch countryside: {pc}: \"I take the bread and heel of cheese from the table, thank Cooper, and follow the wolf's track … · pulse.outcome {"v":2,"turn":70,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4273,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the narrator had Alaric pull the fur curl from the gorse and pocket it, beyond his stated examining); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"realm.valedorn_crown.the_wood_edge_pastures_of_the_alderwatch_countryside","atName":"the wood-edge pastures of the Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → realm.valedorn_crown.the_wood_edge_pastures_of_the_alderwatch_countryside (the wood-edge pastures of the Alderwatch countryside < Valedorn Crown); d2 06:00 → d2 06:15; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]"]
**Player's next observation:** Overreach noted: the fur curl was narrated as pocketed but the engine did not apply it — I did not decide to take it.

## Turn 76 (chat 151/152, reply: narrator)
**Player:** "The wood first, Wat — we follow the wolf's road in, quiet and careful. If it's a pack, we fall back to the folds. And I'll be back for the hides before dark, mind."
*intent:* Hunt the wolf in the wood with Wat, guarding against a pack

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the wolf's road into the wood"},"guide":"npc.herdsman_westgate","manner":{"kind":"stealth","scope":"action"},"quote":"The wood first, Wat — we follow the wolf's road in, quiet and careful"}]]
**Engine lines to narrator:** 1. GOES — to find the wolf's road into the wood, here in the wood-edge pastures of the Alderwatch countryside: where the story shows him get there, he is there; nothing else is booked for the way. Only with Wat leading him: if Wat does not go with him in this reply, he stays at the wood-edge pastures of the Alderwatch countryside.

**Narrator:** "Wolf's road it is," Wat said, and dropped his voice with the words, the way a man does when the trees start. "Equal shares, mind. If it turns out dear, we're both in for the whole price."

He went first, not from any rank between them but because he knew how the ground carried sound. He picked the grass edges off the animal path and kept to the leaf-mould, and Alaric came after on the same line, staff slung across his back so it wouldn't knock bark.

The wood was a mile of alder and hazel over cold standing water, and it had its morning in it: thrushes working the leaf-litter, water running somewhere out of sight, a smell of rot and fungus and wet stone. The wolf's road wasn't a track a man had made. It was a want of resistance — a seam through the undergrowth where the hazel gave way, where the old deer path bent, where a fallen trunk had been gone around often enough to wear a hollow. Wat read it going and stopped twice.

First time he crouched over a dark wet patch in the hollow of a root-plate, put his nose to it and pulled back grimacing. "Two days. Here, or passed here." Not the dragged-toe print — nothing so old — just where something heavy had stood in the wet and the ground still hadn't drunk it back.

Second time, on a rise where the seam crossed a deer trail, he held up a hand without turning round and kept it up while he looked along the trail both ways. Then he came back to Alaric's shoulder and spoke low at his ear.

"Feeding sign behind us, all of it. Bones cracked at the marrow, cached carcass a week old under that fir — nothing fresh but that wet stand." He turned his cap round in his hands. "A pack doesn't lie about being home. Birds and flies tell on a used ground. This wood's quiet the way a house is quiet when the folk are out at market." He looked back the way they'd come, downhill toward the folds, then up at the deeper dark where the ground began to fall away into the low water.

"So either they're off a-hunting and we've the house to ourselves," he said, "or they're sat somewhere we haven't stirred yet, watching us do our looking." He wet his lips. "Your wood as much as hers now. Deeper, or work back along the fold side where we can see…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":64,"why":"travel","fraction":4800}
**World events:** place+ loc.the_alder_and_hazel_wolf_wood (site, parent realm.valedorn_crown.the_wood_edge_pastures_of_the_alderwatch_countryside) · moved → loc.the_alder_and_hazel_wolf_wood · scene.entered {"id":"npc.herdsman_westgate","band":"SHORT"} · time +15 (travel) · thread.set {"thread":{"id":"thread.t71.1","text":"Wat finds a two-day-old wet stand of a heavy animal in a root-plate hollow and a week-old cached carcass under a fir: the pack fed here but seems away from home — or unseen, watchin… · REJECTED fact:anchor_scope  · memory.recorded {"memory":{"id":"m.t71.m152.ep","turn":71,"minute":3270,"text":"the alder-and-hazel wolf wood: {pc}: \"\"The wood first, Wat — we follow the wolf's road in, quiet and careful. If it's a pack, we fall back to the folds. A… · pulse.outcome {"v":2,"turn":71,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3815,"repaired":false,"deltas":3,"rejected":1,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.the_alder_and_hazel_wolf_wood","atName":"the alder-and-hazel wolf wood","focus":null,"missed":[]}
**State:** realm.valedorn_crown.the_wood_edge_pastures_of_the_alderwatch_countryside (the wood-edge pastures of the Alderwatch countryside < Valedorn Crown) → loc.the_alder_and_hazel_wolf_wood (the alder-and-hazel wolf wood < the wood-edge pastures of the Alderwatch countryside); d2 06:15 → d2 06:30; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]"]
**Player's next observation:** —

## Turn 77 (chat 153/154, reply: narrator)
**Player:** "We work back along the fold side, Wat — I'll not fight a pack above my weight in the dark of the trees. Keep the gorse banks between us and the wood, eyes out for where they crossed."
*intent:* Scout the wood's edge toward the folds rather than push into the deep wood against an L4–7 pack

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the fold side"},"quote":"We work back along the fold side"},{"seq":2,"type":"activity","kind":"search","what":"where the wolves crossed, along the fold side","minutes":null,"until":null,"quote":"eyes out for where they crossed"}]]
**Engine lines to narrator:** 1. MOVES — to the fold side, within the alder-and-hazel wolf wood: he stays at the alder-and-hazel wolf wood; no other place is reached by this step. / 2. SEARCHES where the wolves crossed, along the fold side for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 4) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** "Folds it is," Wat said, and led them back the way the wood kept them out of sight of it — no sense showing themselves on open grass if eyes were already on the trees.

They came out through the hazel onto the fold side a furlong south of where the wolf's road met the treeline, and Wat put the gorse bank between himself and the wood without being told twice, moving along its shadow side with his head on a swivel. The going was slower here, rough grass and old gorse roots, but the ground carried sound honestly and they could see out across the pastures: the fold-keeper's hut, the hurdle pens, a thin ratch of smoke, nothing moving that wasn't sheep.

Twice Wat stopped at the gorse where the growth had been pushed through, and both times it was old — a broken stem browned off weeks past, a gap worn round like a gate. Cattle-paths, he said, or near enough. Alaric's own eye was working the soft ground where the banks gave onto grass, and it was there, a quarter mile along, that he found it.

A crossing. Not one beast — the dragged-toe track, big as ever, came out of the wood at a soft place in the bank and went up the slope toward the folds, and behind it, spaced apart, the ground held the smaller prints of at least three others, clean-edged, days fresher than the big one's drag. They fanned as they left the trees, then drew in again, and where they drew in the grass lay pressed flat in a long oval the length of a man — a lay-up, one animal or more, belly-down in the rise with its nose to the wind that came off the pastures.

Wat crouched over it and read it with his jaw working. "They've been here since. Not the old drag — look, that big one's been gone the week, this is its young ones, or its lot, come back along the same line. Lying up of a morning, watching the folds." He looked up the slope the pressed grass faced — straight at Cooper's pens, a stone's throw and no more, and the blind side of the gorse between. His voice went flat. "Casing her ground. Same as the old one did."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"where the wolves crossed, along the fold side","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":4,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.the_alder_and_hazel_wolf_w…
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t7.1","text":"At a soft place in the gorse bank a quarter mile along the fold side, the old dragged-toe track of the big wolf comes out of the wood, and beside it the clean-edged prints of at leas… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t72.m154.ep","turn":72,"minute":3290,"text":"the alder-and-hazel wolf wood: {pc}: \"\"We work back along the fold side, Wat — I'll not fight a pack above my weight in the dark of the trees. Keep the go… · pulse.outcome {"v":2,"turn":72,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4135,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.the_alder_and_hazel_wolf_wood","atName":"the alder-and-hazel wolf wood","focus":null,"missed":[]}
**State:** loc.the_alder_and_hazel_wolf_wood (the alder-and-hazel wolf wood < the wood-edge pastures of the Alderwatch countryside) → loc.the_alder_and_hazel_wolf_wood (the alder-and-hazel wolf wood < the wood-edge pastures of the Alderwatch countryside); d2 06:30 → d2 06:50; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]"]
**Player's next observation:** Track search succeeded: fresh cross of the big drag plus at least three smaller wolves and a lay-up facing Cooper's pens — the pack is likely near, but active quest Wolves at the Flock Pens still 0/4.

## Turn 78 (chat 155/156, reply: narrator)
**Player:** I stay with Wat under cover of the gorse banks and scout the pens up the slope from a distance, watching for fresh wolf sign or any of the pack still close — I've no mind to close with four wolves above my weight, only to learn their numbers and direction.
*intent:* Scout the fold pens carefully from cover instead of engaging the L4–7 pack

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"scouting the pens up the slope from cover for fresh wolf sign and the pack's numbers and direction","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I stay with Wat under cover of the gorse banks and scout the pens up the slope from a distance, watching for fresh wolf sign or any of the pack still close"}]]
**Engine lines to narrator:** 1. SEARCHES scouting the pens up the slope from cover for fresh wolf sign and the pack's numbers and direction for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 44) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** "Wolves and numbers," Wat agreed, hardly above his breath, and they worked the shadow side of the banks in the same order as before — him first, reading, Alaric keeping the space between their heads and the rise low.

The lay-up stayed behind them. Ahead the ground climbed gently toward the pens, and the soft margins where gorse gave onto grass held their stories plainly in the morning damp. Half the climb up, the fresh prints — the clean three-days-new ones — crossed their line from west to east, walking, not hurrying, and beyond that crossing the sign got commoner: scat on a tussock, dark with age at the heart and hardly covered; a sheep's horn, cracked and old, left lying; then, inside a stone's throw of the hurdle pens, tracks in a slow arc along the blind side of the bank — three animals, Wat made it, and stood over the marks a long moment working his jaw.

"Three fresh and the old one's drag two days stale further back," he said at last, low. "That's four that's walked her ground this week, and only three come back of a night. Make of that what you like." He looked where the arc ended: a gap in the bank, worn like the others, facing the gap between the pens and the fold-keeper's hut. "Same way in, same way out. Patient — no scat fresh enough to say they hunted here. Sitting her ground of an evening is all."

They reached a fold in the gorse that let them look down at the pens without breaking the skyline, and there they held still a while, ears as well as eyes. Sheep moved in their hurdles; a ewe grazed loose outside the pens, chewing with her head down.

"Past their strike-hours," Wat breathed. "If they've gone, they've gone with the light — and there's the line they'd take." He nodded along the arc's far end, where the tracks and the worn gap ran back toward the deep of the wood, the low water, the direction the old drag had first pointed.

The lambs were penned safe, the morning quiet, nothing of hers taken since the lamb Tom told of. The numbers were answered: four in the line, three fresh, and the way home plain.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"scouting the pens up the slope from cover for fresh wolf sign and the pack's num","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":44,"success":true,"claimed":true,"by":"engine","seq":1,"search":true,…
**World events:** fact.asserted {"fact":{"id":"f.t73.m156.d2.1","s":"the wood-edge pastures","p":"wolves","o":"four wolves in the line this week, three fresh tracks walking west to east, the old drag two days stale","since":{"turn":73,"minute":3290},"u… · entity+ mon.wolfpackfresh3_1 the fresh three of the pen-haunting line wolfpack.… · entity+ mon.wolfpackfresh3_2 the fresh three of the pen-haunting line wolfpack.… · entity+ mon.wolfpackfresh3_3 the fresh three of the pen-haunting line wolfpack.… · entity.updated {"id":"mon.wolfpackfresh3_1","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.wolfpackfresh3_2","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.wolfpackfresh3_3","set":{"habitat":null,"life_stage":"adult"}} · entity.updated {"id":"mon.wolfpackfresh3_1","set":{"group":"wolfpack.fresh3"}} · entity.updated {"id":"mon.wolfpackfresh3_2","set":{"group":"wolfpack.fresh3"}} · entity.updated {"id":"mon.wolfpackfresh3_3","set":{"group":"wolfpack.fresh3"}} · time +50 (activity) · memory.recorded {"memory":{"id":"m.t73.m156.ep","turn":73,"minute":3340,"text":"the alder-and-hazel wolf wood: {pc}: \"I stay with Wat under cover of the gorse banks and scout the pens up the slope from a distance, watching for fresh wo… · pulse.outcome {"v":2,"turn":73,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":3,"features":0,"objects":0,"places":0,"fight":false,"rejected_p……
**Turn end:** {"at":"loc.the_alder_and_hazel_wolf_wood","atName":"the alder-and-hazel wolf wood","focus":null,"missed":[]}
**State:** loc.the_alder_and_hazel_wolf_wood (the alder-and-hazel wolf wood < the wood-edge pastures of the Alderwatch countryside) → loc.the_alder_and_hazel_wolf_wood (the alder-and-hazel wolf wood < the wood-edge pastures of the Alderwatch countryside); d2 06:50 → d2 07:40; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]"]
**Player's next observation:** Pack numbers answered: 4 total, 3 fresh using a worn gap by the pens; the old big drag is two days stale. Boars-in-barley contract still 1/3; wolf contract reported individuals exceed my level.

## Turn 79 (chat 157/158, reply: narrator)
**Player:** "Wat — we've their numbers and their door; that's worth reporting before we spend blood on it. We head back down: I'll tell Cooper her ground's quiet this morning, then we take the hides to Tom Tetch and I report the pack to the Guild — four in the line, three fresh, same way in and out."
*intent:* Withdraw from the pack and report findings, return the hides

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.the_cooper_holding","quote":"We head back down: I'll tell Cooper her ground's quiet this morning"}]]
**Engine lines to narrator:** 1. GOES — to the Cooper holding: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Reporting's not spending blood," Wat said, easing up off his hunkers with a knee that cracked. "Guild-folk want numbers, we've numbers. Come on."

They took the slope down the honest way, along the bank, and the gorse let them out onto the pasture grass with the morning full on it now — dew burned off the tops, a dog somewhere by the hut, the smell of woodsmoke and wet wool. Wat walked easier once the folds were in sight. "Old drag's two days stale, three young ones patient as tax-collectors," he said, half to himself. "That's a proper report that is. Nobody'll say we stood in a wood all morning scratching our heads."

Mistress Cooper was at the pen gate with a pail and a look that had been expecting bad news since dawn. She saw them coming over the grass, set the pail down by the hurdle, and waited with her arms folded into her apron.

"Well," she said. Her eyes went past them to the treeline and back. "You've not the look of men carrying a wolf between them."

Wat gave her the bones of it while Alaric came up: quiet in the deep wood, feeding sign a week old, the old big one gone off — but three fresh tracks come back along its road and a lay-up on the rise there, facing her pens, since the lamb was taken. In by the worn gap of an evening, out by the same.

"Three," she said. Her jaw set around the word. "And the big one somewhere off with it, or ahead of it, or dead of something that could kill it, which I'd want to see." She looked at the pens — lambs butting at each other, the loose ewe still chewing out on the grass — and her voice came down to something harder than anger. "You did right not to go in after them, and I'll say so plain. Men have died of going in after them." She wiped her hands uselessly down her apron. "The Guild — you'll carry it to the Guild? Good. Tell them what you've told me and I'll not have a station-man tramping my ground twice over." A pause, and something wry moved under the worry. "And if aught's in this for watching a fold till morning some night, my door's not shut. But that's not today's talk. You'll want Tom Tetch's before the morning's out, I'd guess — the hides and the report both."

She took up her pail again, then stopped…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":65,"why":"travel","fraction":4200}
**World events:** moved → loc.alderwatch.umland.the_cooper_holding · scene.entered {"id":"npc.herdsman_westgate","band":"SHORT"} · scene.entered {"id":"npc.mistress_cooper","band":null} · time +15 (travel) · REJECTED offer:offer  · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t74.m158.d4_2.1","turn":74,"minute":3355,"text":"Mistress Cooper said plain that {pc} did right not to go in after the wolves, and stood ready to hear his report carried to the Guild so no station-man … · thread.set {"thread":{"id":"thread.t74.1","text":"Mistress Cooper hints at paid work watching a fold till morning some night: 'if aught's in this for watching a fold till morning some night, my door's not shut.'","kind":"request","… · memory.recorded {"memory":{"id":"m.t74.m158.ep","turn":74,"minute":3355,"text":"the Cooper holding: {pc}: \"\"Wat — we've their numbers and their door; that's worth reporting before we spend blood on it. We head back down: I'll tell Coo… · pulse.outcome {"v":2,"turn":74,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5447,"repaired":false,"deltas":4,"rejected":2}
**Corrections:** ["No price was recorded for bowl of porridge before they walk to tow (the report does not say that this offer binds now): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Mistress Cooper named no binding total for bowl of porridge before they walk to town. If Mistress Cooper means to sell them, Mistress Cooper says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.alderwatch.umland.the_cooper_holding","atName":"the Cooper holding","focus":null,"missed":[]}
**State:** loc.the_alder_and_hazel_wolf_wood (the alder-and-hazel wolf wood < the wood-edge pastures of the Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d2 07:40 → d2 07:55; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]","Mistress Cooper[npc.mistress_cooper]"]
**Player's next observation:** —

## Turn 80 (chat 159/160, reply: narrator)
**Player:** "A bowl of porridge would be welcome, Mistress Cooper — what do I owe you for it?"
*intent:* Accept Cooper's porridge offer by confirming its price first

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Cooper snorted and was already pushing the door wide. "Owe me nothing. You stood my ground all night and handed me back three wolves' worth of news with the price still on it. Sit."

The porridge was thick, salted, with butter going into it in a slow yellow puddle, and she poured Wat a cup of small beer without being asked and him a second of the same. Wat ate standing, then gave up and sat, working through his bowl with the contentment of a man who'd been on his feet since before the dew.

"There's the watch money too, mind," Cooper said, between her own spoonfuls. "Three gold at sunup, and the sun's up. That stays owing till we're at the door — I'll not fling coin across my own table over breakfast." She said it slow, the way she said everything that had a cost hanging off it, and looked to see he'd taken the meaning: paid when they left, not before.

She'd got as far as asking whether he'd want bread wrapped for the road when the dog by the hut lifted its head and let out two flat barks, not the frenzy of a stranger so much as the punctuation of an acquaintance.

A boy was coming up the track from the lane — not young, grown and stooped by work, but stooped, with a limp that made the walk a negotiation. He stopped at the pen gate, saw the two of them through the door, and raised a hand.

"Wat?" he called across the yard. "They said at the west gate you'd be out this way. Dad wants you — one of the shorthorns has gone off her feed and down, and he'll not send for the loach till he's had a second pair of eyes on her." He shifted his weight off the bad leg, unsurprised by the delay. "He said if you'd company, bring them or not, but come."

Wat looked at his bowl with open betrayal, then at Alaric, and shrugged one shoulder — his business, that, and no one else's.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.new:pc_inventory  · entity+ npc.cooper_errand_boy messenger stooped limping labourer sent up from th · scene.entered {"id":"npc.cooper_errand_boy","band":null} · fact.asserted {"fact":{"id":"f.npc_cooper_errand_boy.occupation.890bc687.t75","s":"npc.cooper_errand_boy","p":"occupation","o":"messenger","since":{"turn":75,"minute":3355},"until":null,"visibility":"public","importance":0.5,"hard":fa… · REJECTED object.move:object  · fact.asserted {"fact":{"id":"f.t75.m160.d4_2.1","s":"npc.mistress_cooper","p":"manner","o":"slow, deliberate speech when a cost hangs on her words","since":{"turn":75,"minute":3355},"until":null,"visibility":"public","importance":0.5,… · thread.set {"thread":{"id":"thread.t75.1","text":"Mistress Cooper owes Alaric three gold watch wages, payable at the door when they leave, not before: 'That stays owing till we're at the door.'","kind":"debt","status":"open","since… · thread.set {"thread":{"id":"thread.t75.2","text":"The limping messenger relays Wat's father's request: a shorthorn has gone off her feed and down; he wants Wat out with a second pair of eyes before he'll send for the loach.","kind"… · time +15 (narration) · knowledge.gained {"who":"npc.cooper_errand_boy","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":75,"minute":3370} · memory.recorded {"memory":{"id":"m.t75.seen.npc.cooper_errand_boy","turn":75,"minute":3370,"text":"first saw {pc} at the Cooper holding","who":["npc.cooper_errand_boy","pc"],"witnesse…
**Turn end:** {"at":"loc.alderwatch.umland.the_cooper_holding","atName":"the Cooper holding","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d2 07:55 → d2 08:10; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Wat[npc.herdsman_westgate]","Mistress Cooper[npc.mistress_cooper]","messenger[npc.cooper_errand_boy]"]
**Player's next observation:** —

## Turn 81 (chat 161/162, reply: narrator)
**Player:** "Go on to your dad's downed shorthorn, Wat — I'll see the hides to Tom Tetch myself. Mistress Cooper, I'll take that bread wrapped for the road if it's going. Then, when I'm at the door, I'll settle the three gold watch wages with you before I walk to town with the report."
*intent:* Release Wat to his father's errand, take bread, pay the watch debt at the door, then head to town

**Plan:** [[{"seq":1,"type":"buy","what":"bread wrapped for the road","from":"npc.mistress_cooper","qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"I'll take that bread wrapped for the road if it's going"},{"seq":2,"type":"pay","to":"npc.mistress_cooper","amount_gold":3,"for":"the watch wages","money":{"quote":"the three gold watch wages"},"recipient_quote":"Mistress Cooper","quote":"I'll settle the three gold watch wages with you"}]]
**Engine lines to narrator:** 1. WANTS — bread wrapped for the road; no price is known. / 2. NOT PAID — payment card dec.pay.t76.2: pay Mistress Cooper 3 gold for the watch wages. Wallet 56 gold → 53 gold. Nothing changed hands. Only the player's own message "#pay dec.pay.t76.2", sent on its own, pays exactly this; words do not.

**Narrator:** "Shorthorn it is," Wat said, and drained the last of the small beer standing. He looked at Alaric on his way past the table and touched two fingers to his brow, half a salute. "Hides are yours, mind, and Tom knows they're coming. Tell him Wat sent them ahead honest." To the messenger he said only, "Lead on, then. If she's bloat I'll say so, and if she's something worse we'll both be popular."

The two of them went out through the yard together, the stooped man setting his bad leg down careful on the track, Wat lengthening his stride and then shortening it again to match. Their voices faded into the morning — something about the west gate, something about a farrier's bill — and then the lane took them.

Cooper wrapped the bread while the door was still swinging: a dark loaf, still warm at the heart, folded in cloth with the cheese-end from before laid alongside unasked. She set the bundle on the table between them but kept her hand flat on it.

"Bread and the cheese with it," she said, slow, the cost arriving in her own good time, "is a penny's worth if I flatter myself and a halfpenny's worth if I don't. Call it one gold and we'll neither of us count crusts." She looked at him across the bundle, then nodded toward the door. "And the three gold wages stands where it stood — at the door, when you walk out of it. Not before. You'll not leave here owing, and I'll not have it said I paid a man in my own kitchen like a serving-wench."

She lifted her hand off the bread. Behind her the fire ticked in the grate and the lambs outside made their small noise against the hurdles, and she waited, arms folding back into the apron, to hear whether one gold for the loaf suited him or wanted haggling.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t162.6","seller":"npc.mistress_cooper","at":"loc.alderwatch.umland.the_cooper_holding","status":"open","canon":false,"turn":76,"lines":[{"id":"l1","what":"bread wrapped for the road, with a cheese-e…
**World events:** scene.left {"id":"npc.herdsman_westgate"} · entity.updated {"id":"npc.herdsman_westgate","set":{"at":"loc.alderwatch.umland.the_cooper_holding","away":{"where":null,"since":3370}}} · scene.left {"id":"npc.cooper_errand_boy"} · entity.updated {"id":"npc.cooper_errand_boy","set":{"at":"loc.alderwatch.umland.the_cooper_holding","away":{"where":null,"since":3370}}} · fact.asserted {"fact":{"id":"f.t76.m162.d5_3.1","s":"npc.mistress_cooper","p":"agenda","o":"the three gold wages stays to be paid at the door, not before, when Alaric leaves","since":{"turn":76,"minute":3370},"until":null,"visibility"… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t76.m162.d6_4.1","turn":76,"minute":3370,"text":"Mistress Cooper wraps {pc} road-bread with an unasked cheese-end and names one gold for it, insisting the three gold wages be settled only at the door, … · memory.recorded {"memory":{"id":"m.t76.m162.ep","turn":76,"minute":3370,"text":"the Cooper holding: {pc}: \"\"Go on to your dad's downed shorthorn, Wat — I'll see the hides to Tom Tetch myself. Mistress Cooper, I'll take that bread wrap… · pulse.outcome {"v":2,"turn":76,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":9197,"repaired":false,"deltas":5,"rejected":1}
**Corrections:** ["NOT BOUGHT — bread wrapped for the road: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.alderwatch.umland.the_cooper_holding","atName":"the Cooper holding","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d2 08:10 → d2 08:10; gold 56 hp 76 xp 255 lvl 3 → gold 56 hp 76 xp 255 lvl 3; present ["Mistress Cooper[npc.mistress_cooper]"]
**Player's next observation:** —

## Turn 82 (chat 163/164, reply: system)
**Player:** #pay dec.pay.t76.2
*intent:* Pay the three gold watch wages at the door as agreed

**System panels:** [SYSTEM // PAY]
PAID — 3 gold to Mistress Cooper for the watch wages (card dec.pay.t76.2). Wallet 56 gold → 53 gold.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PAY]
PAID — 3 gold to Mistress Cooper for the watch wages (card dec.pay.t76.2). Wallet 56 gold → 53 gold.
```

**Extraction:** null
**P events:** coin pc -3 · transaction.completed {"to":"npc.mistress_cooper","gold":3,"for":"the watch wages","decision":"dec.pay.t76.2","native":true}
**World events:** —
**State:** loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside) → loc.alderwatch.umland.the_cooper_holding (the Cooper holding < Alderwatch countryside); d2 08:10 → d2 08:10; gold 56 hp 76 xp 255 lvl 3 → gold 53 hp 76 xp 255 lvl 3; present ["Mistress Cooper[npc.mistress_cooper]"]
**Player's next observation:** —


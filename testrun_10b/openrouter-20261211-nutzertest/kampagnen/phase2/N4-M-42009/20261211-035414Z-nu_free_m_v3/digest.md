# Digest 20261211-035414Z-nu_free_m_v3 (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** *i pick the mage class*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* choose mage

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
**Player (via text):** arcane bolt and arcane ward *i say and confirm the choices*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* finish character creation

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
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** *i walk into town and look for the adventurers guild*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* find the guild to register

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"i walk into town"},{"seq":2,"type":"go","relation":"search","to":{"scene":"the adventurers guild"},"quote":"look for the adventurers guild"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the adventurers guild for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 91) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The road into Alderwatch ran alongside a millstream, and by the time Alaric passed under the west gate the smell of wet alder shavings was everywhere — in the gutters, in the drips from the eaves of the timber-framed houses, in the bundles of pale wood stacked outside a joiner's shop. Two men rolled a mill-wheel down a ramp and onto a low cart, swearing gently at it the whole way. A cartwright's hammer kept a steady beat somewhere behind the shopfronts.

Morning light lay long along the cobbles. Carts came in through the gate behind him, one drawn by a grey mare with a red thread tied in its mane, and the traffic thickened toward the market square, where women in dark-dyed cloth — the town's famous black, he would learn — called prices over baskets of onions and smoked fish. A temple bell rang somewhere off to the east, nine strikes, unhurried.

The adventurers' guild did not show itself to him. He walked the market's edge, then a street of stablings and fodder, then doubled back past the watchtower — the old one, standing outside the newer walls, its stonework darker at the base than at the top — and still nothing. No crossed swords over a door, no notice board, no big-armed people in leather. A woman scrubbing a doorstep told him nothing because he did not think to ask, and a boy selling skewers of grilled eel looked at Alaric's staff and robes and called out a price, then went back to his brazier when he got no answer.

By then the sun had come up properly and the streets were busier. Alderwatch went about its business all around him: the smith's yard spat blue sparks, the apothecary's window gave off a bitter green smell, and from the direction of the river came the creak of a water-wheel already turning.

Somewhere in this city was a guild hall. It simply had not shown itself yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the adventurers guild","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":91,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.verge","focus":["adventurers","guild…
**World events:** moved → loc.alderwatch · time +15 (travel) · REJECTED offer:offer  · time +60 (activity) · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":615,"text":"Alderwatch: {pc}: \"*i walk into town and look for the adventurers guild*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"location":"loc.alderwatch"… · pulse.outcome {"v":2,"turn":3,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1625,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 09:00 → d0 10:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** search failed, need to ask a local

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** *i ask the eel boy* hey, any idea where the adventurers guild is?
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* get directions

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The boy looked up from his skewers, took Alaric's measure — the staff, the robes — and shrugged one shoulder.

"Rope Lane," he said, jerking his chin eastward. "Past the temple, keep to the little canal, you'll see the crossed spears hanging off a green door. Big building. Can't miss it, they're always in and out." He held up a skewer. "Eel? Two gold."

Whatever Alaric did with that offer, the way he'd named was easy to find: a street angled off the market square between a cooper's yard and a house with millstone arms over its gate, and down its length ran an open gutter of running water, the millstream divided and led through the town in a stone channel. People crossed it on flat stepping planks. Laundry hung over the water in pale rows.

The temple he passed on the way was smaller than its bells suggested — limestone, tiled roof, its door propped open to the morning, the smell of wax and cold incense drifting out. A woman was sweeping the steps and paid him no attention. Past it the street narrowed, the water-channels of the gutter ran faster, and the sound of the market fell behind him.

Then the green door itself, on a broad-fronted building of timber and plaster, the wood dark with age and use. Above the door hung a shield-shaped board bearing two crossed spears, and the door stood open, letting out warm air and the noise of voices — low talk, a laugh, the clink of crockery on a counter. A notice board stood just inside the entrance, visible from the street, sheets of paper pinned in tidy rows.

On the cobbles outside, a rider in mud-caked leathers was tying her horse to the ring, and through the doorway a man was arguing amiably with the clerk about the price of bear sinew.

The door was open. The building waited for Alaric to walk in.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.eel_skewer_offer (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.eel_skewer_offer","set":{},"report":{"by":null,"how":"told","where":null,"turn":4,"minute":615}} · REJECTED offer:offer  · place+ loc.alderwatch.adventurers_guild_hall_alderwatch (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.adventurers_guild_hall_alderwatch","set":{},"report":{"by":null,"how":"seen","where":"Rope Lane, past the temple, green door with crossed spears","turn":4,"minute":615}} · place.updated {"id":"loc.alderwatch.adventurers_guild_hall_alderwatch","set":{"parent":"loc.alderwatch.guild_hall","kind":"interior"}} · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":615,"text":"Alderwatch: {pc}: \"*i ask the eel boy* hey, any idea where the adventurers guild is?\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"location":"loc… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":true,"kind":"life","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":2,"fight":false,"rejecte… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1183,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 10:15 → d0 10:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** no thank you *i say and walk through the green door into the guild hall*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* enter the guild

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.adventurers_guild_hall_alderwatch","relation":"enter","quote":"i say and walk through the green door into the guild hall"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Suit yourself," the boy said to his brazier, and the street took Alaric's last steps for him.

Inside, the guild hall was warmer than the morning, and it smelled of tallow, boot oil and yesterday's ale. The ceiling was high and smoke-darkened, with beams big enough to be trees. Along the left wall ran a long counter of scarred oak; behind it two clerks worked at ledgers, one of them listening with visible patience to a big man in a fur collar who was still going on about sinew prices. Along the right wall, benches and tables — a pair of crossbowmen repairing a stock by lamplight, a woman in sun-faded yellow poring over a map with her lips moving, a boy in guild livery carrying a tray of mugs through to a back room that clinked like a kitchen.

Ahead, past the entrance, the notice board stood against a stone pillar, twice the height of a man, sheets of paper pinned up in neat columns. Fresh ink on the topmost rows; older sheets below, soft at the corners with handling. Someone had pinned a scrap of charcoal to a string for the use of those who could not read at a distance.

Nobody stopped Alaric or looked at him for long. A newcomer was a newcomer; the hall had seen thousands. The clerk not occupied with the fur man glanced over, noted the robes, the staff, the healthy uncertainty of someone standing just inside the door, and went back to her ledger — her way of leaving him to find his own feet.

The morning crowd of the street went on outside, muffled by the door. The hall's own work hummed quietly around its pillar and its counter, and the board waited, its five fresh sheets pale in the lamplight.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.adder_in_the_mill_yard","title":"Adder in the Mill Yard","kind":"guild_contract","client":"Hessa, miller at the Coldford mill","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout_gold":35… · quest.created {"quest":{"id":"quest.boars_rooting_the_orchard_rows","title":"Boars Rooting the Orchard Rows","kind":"guild_contract","client":"Fenna Aldervine, orchard keeper of the Green Rows","giver":null,"rank":"Novice","level":4,"… · quest.created {"quest":{"id":"quest.goblins_at_the_riverside_kilns","title":"Goblins at the Riverside Kilns","kind":"guild_contract","client":"Alderwatch Brickmakers' Guild","giver":null,"rank":"Novice","level":8,"qtype":"dangerous","… · quest.created {"quest":{"id":"quest.clear_old_crown_catacombs_level_1","title":"Clear Old Crown Catacombs, Level 1","kind":"guild_contract","client":"Temple wardens of Alderwatch","giver":null,"rank":"Novice","level":5,"qtype":"standa… · quest.created {"quest":{"id":"quest.the_shepherds_lost_bronze_bell","title":"The Shepherd's Lost Bronze Bell","kind":"guild_contract","client":"Old Wren, retired shepherd of the fold","giver":null,"rank":"Novice","level":3,"qtype":"st…
**World events:** place+ loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch","set":{"populations":[{"anchor":"serpent","species":"adder","levels":[1,1]}]}} · place+ loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","set":{"populations":[{"anchor":"boar","species":"wild boar","levels":[4,7]}]}} · place+ loc.alderwatch.umland.riverside_brick_kilns_an_hour_south_along_the_river (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.riverside_brick_kilns_an_hour_south_along_the_river","set":{"populations":[{"anchor":"goblin","species":"goblin","levels":[8,11]}]}} · place+ loc.alderwatch.umland.old_wrens_abandoned_fold (site, parent loc.alderwatch.umland) · moved → loc.alderwatch.adventurers_guild_hall_alderwatch · place.updated {"id":"loc.alderwatch.adventurers_guild_hall_alderwatch","set":{"known":"visited","visited":{"turn":5,"minute":615}}} · time +15 (travel) · entity+ npc.guild_clerk_ald clerk one of two ledger clerks behind the scar gui… · scene.entered {"id":"npc.guild_clerk_ald","band":null} · entity.updated {"id":"npc.guild_clerk_ald","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_guild_clerk_ald.occupation.90eaa43e.t5","s…
**Turn end:** {"at":"loc.alderwatch.adventurers_guild_hall_alderwatch","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch.adventurers_guild_hall_alderwatch (Adventurers' Guild hall, Alderwatch < Adventurers' Guild hall); d0 10:15 → d0 10:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.guild_clerk_ald home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** *i walk up to the counter and say* hello my name is alaric and im here to register
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* register at the guild

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the counter"},"quote":"i walk up to the counter"},{"seq":2,"type":"guild.register","quote":"im here to register"}]]
**Engine lines to narrator:** 1. MOVES — to the counter, within Adventurers' Guild hall, Alderwatch: he stays at Adventurers' Guild hall, Alderwatch; no other place is reached by this step. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. Registration card dec.pay.t6.2: his own clear words in a message of his, or the card's button ("#pay dec.pay.t6.2"), pay exactly this fee and register him.

**Narrator:** "Alaric," the clerk repeated, setting her quill down. She was a plain, quick-eyed woman with ink-stained fingers and a Guild plate hanging from a cord at her neck, its rim notched twice. "Right. You've come to the right counter for it, though I'd hear it all before you commit."

She pulled a clean sheet toward her and smoothed it flat.

"Registration is a one-time fee of twenty gold. That makes you a member for life — well, your life — at Guild Rank Novice. Novice is where everyone starts, whatever they can do." A nod at his robes and staff. "That's the standing the Guild gives you. There's a separate thing called Power Rank, which is what you actually are — F, E, up to S. We read it off a measuring stone when we register, but the Guild doesn't grant it and your plate never shows it. Two different scales. People mix them up constantly."

She tapped the blank sheet.

"You give me your name, where you're registered, and you sign. You get a plate — dark steel, palm-sized, your name on the back and a registry number. It's what marks you as one of ours, in this hall or any branch from here to the coast. It gets you the contract boards, the brokerage, the mediation when a client vanishes on you." She glanced at the fur man down the counter, still deep in his sinew grievance, and lowered her voice a fraction. "It does not get you a bank. Twenty gold, once, and the paperwork's done."

The sheet waited in front of her, and behind her the ledger lay open at a fresh page.

"Still want it?" she asked.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.adventurers_guild_hall_alderwatch","status":"open","canon":true,"turn":6,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","ser…
**World events:** knowledge.gained {"who":"npc.guild_clerk_ald","about":"f.pc.name","stance":"knows","source":"told:pc","turn":6,"minute":630} · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":630,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i walk up to the counter and say* hello my name is alaric and im here to register\"","who":["pc"],"about":["npc.gu… · pulse.outcome {"v":2,"turn":6,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1902,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.adventurers_guild_hall_alderwatch","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.adventurers_guild_hall_alderwatch (Adventurers' Guild hall, Alderwatch < Adventurers' Guild hall) → loc.alderwatch.adventurers_guild_hall_alderwatch (Adventurers' Guild hall, Alderwatch < Adventurers' Guild hall); d0 10:30 → d0 10:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["clerk[npc.guild_clerk_ald home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via mixed):** *i nod* yes ill take it
*HUD:* {"steps":[{"step":"pay:dec.pay.t6.2","ok":true}],"looks":null,"problem":null}
*intent:* pay the registration fee

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"Twenty gold"},"quote":"yes ill take it"}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":null,"quote":"yes ill take it"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** "Good man." She turned the sheet around and pushed it across with a stub of charcoal pencil. "Name, and where you're from if you'll give it — 'the road' will do if you won't. Sign at the bottom. Your mark is fine if you can't write."

While Alaric bent over the paper she went on in the tone of someone saying it for the thousandth time and the first time today. "You'll want to hear the short version before the coin leaves you. The Guild is not a crown office and not a temple. We don't rule anyone, we don't collect taxes, and we don't drag members out to war. What we do is keep the rolls, post the contracts, hold the rewards in escrow and make sure a client three kingdoms away can't cheat you of his pay. Any branch — any of them, from here to the coast — can read your record and close a contract for you."

She took the sheet back as he finished, glanced at the signature, and opened a drawer.

"Twenty gold, and here's the interesting part."

She led him a few steps down the counter to a block of pale crystal the size of a closed fist, set in a wooden cradle like something the hall had owned longer than the counter had. "Hand on it, just for a breath."

The crystal did something — a flicker of light under its surface, quick and gone.

"F," she said, without any change in her face. "Base stage. Everyone starts there, most people don't get far past it, and it stops nobody from earning. Power Rank's what the stone says; your plate's the other thing." She picked up a small plate of dark steel from the drawer, turned it over to check the back, and slid it across the oak to him — his name stamped there, a registry number, and the Guild's crossed spears and shield on the face, its rim smooth and unnotched.

"Alaric, hall of Alderwatch, Novice." She nodded at the board by the pillar. "Five fresh notices up this morning, all Novice work. First reading of the day. Take a look if you're after work — that's what the plate's for."

She was already reaching for her ledger again.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":7}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t7","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":7,"minute":630},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.guild_clerk_ald","about":"f.pc.guild_rank.d0460f90.t7","stance":"knows","source":"witnessed","turn":7,"minute":630} · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":630,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i nod* yes ill take it\"","who":["pc"],"about":["npc.guild_clerk_ald"],"witnesses":["pc"],"seen":["pc"],"location"… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1140,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.adventurers_guild_hall_alderwatch","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.adventurers_guild_hall_alderwatch (Adventurers' Guild hall, Alderwatch < Adventurers' Guild hall) → loc.alderwatch.adventurers_guild_hall_alderwatch (Adventurers' Guild hall, Alderwatch < Adventurers' Guild hall); d0 10:30 → d0 10:30; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.guild_clerk_ald home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via hud):** Gildenbrett lesen
*HUD:* {"steps":[{"step":"board:1","ok":true}],"looks":[{"hud":["tab-quests"],"steps":[{"step":"tab-quests","ok":true}]}],"problem":null}
*intent:* read the guild board

**Plan:** []
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Adder in the Mill Yard** (1) · counts: grown adder kind, level 1+, killed in his fights anywhere in Alderwatch countryside · 1 kills total · reported individuals L1–1 · kills …

**Narrator:** The board's paper was stiff with the cold of the hall's stone, and the top sheets still smelled of the ink pots.

The reading took him a minute or two. Five notices, all Novice work: a miller out at Coldford who wanted one big adder killed where it had nested in his woodpile — thirty-five gold for that; an orchard keeper named Aldervine whose rows were being torn up by boars, four of them wanted at a hundred and ten; the brickmakers' guild offering two hundred and forty for eight goblins raiding the riverside kilns; the temple wardens asking for level one of the Old Crown Catacombs to be cleared for a hundred and twenty; and, at the bottom of the fresh column, an old shepherd's lost bronze bell, fifty-five gold, last seen hanging on the gatepost of a fold given up to the pasture years ago.

Two of them carried small printed warnings in the clerk's tidy hand — the boars and the goblins — noting that the beasts reported had been taken at Levels well above a first-day Novice's, and that groups might run larger than one man should expect. The catacomb notice bore a similar line in the wardens' own crabbed script: a matching rank was no promise of a safe walk down there.

Behind him, the fur man at the counter had finally run out of sinew prices and gone out grumbling. The clerk glanced up from her ledger as Alaric turned from the pillar, reading his face the way she probably read every newcomer's on their first trip to the board.

"Questions about any of them, I'll answer what the notices say," she offered. "Take one or leave them; the board's patient."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.localderwatchguild_hall","seller":"npc.guild_clerk_ald","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"stock":"manuals","turn":8,"lines":[{"id":"strike","what":"Primer of Str… · board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.adder_in_the_mill_yard","quest.boars_rooting_the_orchard_rows","quest.goblins_at_the_riverside_kilns","quest.clear_old_crown_catacombs_level_1","quest.the_she…
**World events:** place.updated {"id":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Adder in the Mill Yard","turn":8,"minute":630}} · place.updated {"id":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boars Rooting the Orchard Rows","turn":8,"minute":630}} · place.updated {"id":"loc.alderwatch.umland.riverside_brick_kilns_an_hour_south_along_the_river","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Goblins at the Riverside Kilns","turn":8,"minu… · place.updated {"id":"loc.old_crown_catacombs","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Old Crown Catacombs, Level 1","turn":8,"minute":630}} · place.updated {"id":"loc.alderwatch.umland.old_wrens_abandoned_fold","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: The Shepherd's Lost Bronze Bell","turn":8,"minute":630}} · entity+ npc.fur_man trader fur trader haggling sinew prices at the  · scene.entered {"id":"npc.fur_man","band":null} · entity.updated {"id":"npc.fur_man","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_fur_man.occupation.622d3997.t8","s":"npc.fur_man","p":"occupation","o":"trader","since":{"turn":8,"minute":630},"until":null,"visibili…
**Turn end:** {"at":"loc.alderwatch.adventurers_guild_hall_alderwatch","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.adventurers_guild_hall_alderwatch (Adventurers' Guild hall, Alderwatch < Adventurers' Guild hall) → loc.alderwatch.adventurers_guild_hall_alderwatch (Adventurers' Guild hall, Alderwatch < Adventurers' Guild hall); d0 10:30 → d0 10:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.guild_clerk_ald home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** *i take the adder contract from the board* looks like a fair start
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* accept the adder job

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.adder_in_the_mill_yard","quote":"i take the adder contract from the board"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Adder in the Mill Yard" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown adder kind, level 1+, killed in his fights anywhere in Alderwatch countryside; the notice's one large adder nesting in the mill's woodpile at Coldford mill yard, a half-hour east of Alderwatch is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (35 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the paper from his hand, read it over once, and dipped her pen.

"Adder in the Mill Yard. Thirty-five on completion, paid here at the desk, not at the mill." She wrote his registry number in the margin, pressed the Guild's seal into the wax at the bottom, and held the slip up to the window light while it cooled. "Coldford mill, half an hour east on the river road. The miller's a man named Dredge — big, loud, in a hurry. He's had a big adder nesting in his woodpile, taken a few of his ducks and gave his boy a scare. He wants it dead and gone."

She handed the slip over. It was stiff paper, and where the seal had set there was a faint shimmer to the wax, like oil on water.

"Keep this on you. It's your proof of the job — don't lose it, don't sell it, and don't let anyone else carry it." She was already writing him into the ledger, pen scratching. "Come back to any desk with the slip and your kill, and the thirty-five's yours."

She looked up.

"One word of the trade, since it's your first: an adder in a woodpile is not an adder in a field. You'll be digging it out of its own dark, on its ground. Wood is loose and it stacks crooked, and things that nest in there have a habit of being under the piece you didn't move." A shrug. "Some men like that kind of work. The miller will point you at the pile and then find somewhere else to be. Go this morning if you can — Dredge pays for the result, not the wait, and he'll pester the Guild daily until it's done."

She went back to her ledger, and the hall went on around him: someone hammering at the boards of a notice frame, the smell of tallow and cold stone, the door swinging for a woman in riding leathers with mud to her knees.

The slip was in his hand, the seal still warm from the wax.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.adder_in_the_mill_yard","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.adventurers_guild_hall_alderwatch","step":1} · object.created {"object":{"id":"obj.slip.adder_in_the_mill_yard","name":"Guild contract slip: Adder in the Mill Yard","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.adder_in…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.adder_in_the_mill_yard","s":"pc","p":"accepted_contract","o":"Adder in the Mill Yard","since":{"turn":9,"minute":630},"until":null,"visibility":"public","importance":0.7,"hard":false,"s… · knowledge.gained {"who":"npc.guild_clerk_ald","about":"f.pc.accepted.quest.adder_in_the_mill_yard","stance":"knows","source":"witnessed","turn":9,"minute":630} · scene.awareness {"id":"npc.guild_clerk_ald","level":"aware"} · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":630,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i take the adder contract from the board* looks like a fair start\"","who":["pc"],"about":["npc.guild_clerk_ald"],… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":879,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.adventurers_guild_hall_alderwatch","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.adventurers_guild_hall_alderwatch (Adventurers' Guild hall, Alderwatch < Adventurers' Guild hall) → loc.alderwatch.adventurers_guild_hall_alderwatch (Adventurers' Guild hall, Alderwatch < Adventurers' Guild hall); d0 10:30 → d0 10:30; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["clerk[npc.guild_clerk_ald home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** *i tuck the slip away and head for the door* off to coldford then
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* travel to the mill

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch","quote":"i tuck the slip away and head for the door — off to coldford then"}]]
**Engine lines to narrator:** 1. GOES — to Coldford mill yard, a half-hour east of Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The river road east out of Alderwatch ran flat and hard-topped, cart-rutted and drying after the morning damp. Wagons had it most of the way — a brewer's dray, then a line of geese that scattered from a farmer's boots and re-formed behind him like a bad idea. The water wheel came into view first, thudding somewhere below the bank, then the mill itself: a long timber building with a tin-chimneyed drying shed beside it and a yard of pale sawdust between.

Dredge was easy to find. He was the big man in an oil apron shouting at nobody in particular about the price of hemp rope, and when he saw the staff across Alaric's shoulder he stopped shouting.

"Guild, then?" He wiped his hands on the apron and did not wait for an answer. "There. That pile." He threw an arm at the woodstack along the mill's east wall — cords of split oak, stacked shoulder-high and longer than the drying shed, the bottom rows dark with ground damp. "Been in there a month or more. Took two ducks off the yard, had my boy jump back over the fence with its head out of a gap like a whip. Big brute, thick as my arm. I've not seen it since Thursday, but it'll be there. They don't leave a good pile."

He looked at the stack and then away from it, the way a man looks at a dog that has bitten him twice.

"Mill's yours to work in. If you want gaps opened, the crowbar's in the shed — mind the saw-blades. Anything else, ask. I'll be at the wheel." And he was already walking off toward it, at a pace that suggested somewhere else to be entirely.

The yard was quiet on that east side, just the thud of the wheel carrying through the wall and the smell of wet oak and old duck droppings. Gaps yawned between the cut ends of the logs. Down at the bottom row, close against the ground, the wood had been packed and trampled in a way loose cordwood was not, and something pale and papery showed in the dark of the lowest gap.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t20.crowbar","name":"crowbar","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard"…
**World events:** entity.updated {"id":"npc.guild_clerk_ald","set":{"at":"loc.alderwatch.adventurers_guild_hall_alderwatch"}} · moved → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch · place.updated {"id":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch","set":{"known":"visited","visited":{"turn":10,"minute":630}}} · time +60 (travel) · entity+ npc.dredge Dredge · scene.entered {"id":"npc.dredge","band":null} · fact.asserted {"fact":{"id":"f.npc_dredge.occupation.dd08bc9e.t10","s":"npc.dredge","p":"occupation","o":"miller","since":{"turn":10,"minute":690},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · place+ loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (site, parent loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch) · entity.updated {"id":"npc.dredge","set":{"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch"}} · moved → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard · scene.entered {"id":"npc.dredge","band":null} · entity.updated {"id":"npc.dredge","set":{"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard"}} · time +15 (travel) · fact.asserted {"fact":{"id":"f.t10.m20.d3_3.1","s":"npc.dredge","p":"occupation","o":"miller at Coldford","since":{"turn":10,"minute":705},"until":null,"visibility":"public","importance":0.5,"h…
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.adventurers_guild_hall_alderwatch (Adventurers' Guild hall, Alderwatch < Adventurers' Guild hall) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d0 10:30 → d0 11:45; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Dredge[npc.dredge]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** *i grab the crowbar from the shed* right then, lets see whats under this pile
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* take the crowbar and work the woodpile

**Plan:** [[{"seq":1,"type":"take","object":"obj.t20.crowbar","qty":1,"quote":"i grab the crowbar from the shed"},{"seq":2,"type":"activity","kind":"search","what":"under the woodpile for the adder","minutes":null,"until":null,"quote":"right then, lets see whats under this pile"}]]
**Engine lines to narrator:** 1. TAKES — crowbar along. / 2. SEARCHES under the woodpile for the adder for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 45) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The crowbar came out of the shed from a hook by the door, a ten-pound iron bar with a chipped end, heavier than it looked. Dredge had not exaggerated about the saw-blades; the pile side of the shed had its share of stacked cutting timbers, and Alaric let them be and walked back to the stack along the east wall.

The wheel thudded. Somewhere inside the mill, grain ran through a chute in a long tinny rush, stopped, ran again.

He started low, where the damp was. The first bar's end bit into the lowest row of oak, and a split billet two hand-widths thick came loose with a wet sucking sound out of ground that had not dried all month. Beetles turned over in the pale scar the wood left behind. Nothing else.

The second billet, the one wedged hard against its neighbor, fought the crowbar and then came with a crack, and the smell that rolled out of the gap behind it was not rot and not plain sap: it was musky and warm, the smell of a body that had been living somewhere, and under it the papery pale stuff had a shape now — layers of shed skin, papery and translucent, packed into the hollow the way a bird builds, if a bird built on the ground out of its own old skin.

He took the third billet on its end and levered. Wood shifted further up the stack with a groan, settled. And in the black gap where that third billet had been, something moved — a slow, heavy, deliberate sliding, scales dragging over oak, not going away and not coming out either, just making itself known. Then the head appeared at the gap's edge, low to the ground: flat-sided, thick, a dark bar of an eye, and behind the head the body followed out of the dark and kept following, thick as Dredge's arm and then some, its length pouring out over the disturbed billets and down onto the sawdust.

It stopped in the open yard, three lengths of it between the pile and the drying shed's corner, its tongue going out and in, out and in, tasting the air where a man was standing with an iron bar and a staff. The rattle at the tip of its tail did not buzz. It just shivered, dry and quick, against the boards of the pile behind it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t20.crowbar","to":{"entity":"pc"}} · check.recorded {"what":"under the woodpile for the adder","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":45,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.coldford_mill_yard_a…
**World events:** entity+ mon.cadder1 large adder nesting in the mill's woodpi c.adder1 · scene.entered {"id":"mon.cadder1","band":null} · entity.updated {"id":"mon.cadder1","set":{"habitat":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch","life_stage":"adult"}} · entity.updated {"id":"mon.cadder1","set":{"variation":"strong"}} · entity.updated {"id":"mon.cadder1","set":{"threat":false}} · entity.updated {"id":"mon.cadder1","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","variation":"strong","max_hp":24,"atk":10,"def":1,"md… · scene.position {"id":"mon.cadder1","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t11.m22.d4_3.1","s":"mon.cadder1","p":"emerged","o":"left the woodpile nest and stands in the open mill yard","since":{"turn":11,"minute":705},"until":null,"visibility":"public","importance":0.5,"hard":f… · time +12 (activity) · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":717,"text":"Coldford mill yard: {pc}: \"*i grab the crowbar from the shed* right then, lets see whats under this pile\"","who":["pc"],"about":["npc.dredge","mon.cadder1"]… · pulse.outcome {"v":2,"turn":11,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","sou…
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d0 11:45 → d0 11:57; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Dredge[npc.dredge]","large adder nesting in the mill's woodpi*[mon.cadder1]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via mixed):** *i grip the crowbar and keep my distance, ready*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* start the fight

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The bar settled into both hands, and he gave it a yard of ground — two slow steps back from the pile, enough that sawdust lay between him and the snake instead of nothing.

The adder watched him do it. The dry shiver at its tail kept going, quicker now, a sound like sand in a tin cup. Its head stayed low, swaying a little off the ground, tracking left, tracking right — not his staff, not his face, reading the whole shape of him the way it read the yard's warmth. The wheel thudded on behind the wall. The tongue flicked out, hung, folded back in.

For a long breath nothing moved except that tail and the slow sway of the head, and the yard held the particular stillness of a place where a large animal was deciding.

Then the deciding stopped.

The coils bunched — a fast gathering of that whole arm-thick length down onto itself — and the head came off its sway and struck, low and straight across the sawdust, faster than a man's hand and going for his leg.

The wheel thudded. The mill ran its grain. And the snake was in the air between them with its mouth already open, white fangs laid back along pink gum, closing on the distance it had chosen.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.cadder1","band":"ENGAGED","cover":"none"} · REJECTED hostile:attack_commitment  · REJECTED intent:attack_commitment  · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":717,"text":"Coldford mill yard: {pc}: \"*i grip the crowbar and keep my distance, ready*\"","who":["pc"],"about":["npc.dredge","mon.cadder1"],"witnesses":["pc"],"seen":["… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1107,"repaired":false,"deltas":4,"rejected":2}
**Corrections:** ["the large adder nesting in the mill's woodpi has not committed an attack. Threats, demands and raised weapons leave negotiation and Alaric's next choice open; no attack or damage was booked."]
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d0 11:57 → d0 11:57; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["Dredge[npc.dredge]","large adder nesting in the mill's woodpi*[mon.cadder1]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** *i swing the crowbar at its head as it strikes*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* open combat and strike

**Plan:** [[{"seq":1,"type":"use_skill","skill":null,"target":"mon.cadder1","quote":"i swing the crowbar at its head as it strikes"}]]
**Engine lines to narrator:** 

**Narrator:** The strike came in low and true, and the fangs found him — a hot punch through the cloth at his calf, two points deep, the snake's head recoiling off him with the first pull of venom already working. Pain ran up the leg in a thin bright line.

The staff answered before the crowbar did. Power left the wood in a white spark and crossed the yard as a bolt — a hard thumb of force that struck the adder mid-neck where the coils gathered, with a crack like wet oak splitting. Scales flattened under it. The snake's whole body flinched sideways, and the hiss that came out of it was not the dry shiver of the tail but breath, a long air-driven cry from an animal newly hurt. The dark bar of its eye had gone dull with it; a raw mark shone on the neck where the bolt had landed, scales split and weeping.

It bit him again anyway. The second bite caught higher, at the back of the thigh, and held for half a heartbeat — fangs hooked in cloth, the head wrenching once, tearing free with a grunt of effort that came from Alaric's own throat. Both legs burned now, twin wounds radiating, and something under the burning had begun to creep, slow and wrong, from the first bite.

The adder recoiled into a loose coil a body-length off, sagging where it had been towering, its wounded neck held low and crooked. The tail's dry rattle had stopped. It swayed there, breathing in visible hitches, tongue tasting the air once and once again, gathering itself — still between him and the woodpile, still very much alive, but moving like something that had learned the cost of closing.

Sawdust clung to the wet on his calf. The wheel thudded on behind the wall.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t13","phase":"ACTIVE","round":2,"order":["mon.cadder1","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"rank":"… · resource.changed {"id":"pc","resource":"hp","value":65}
**World events:** scene.awareness {"id":"mon.cadder1","level":"aware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":747,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d0 11:57 → d0 11:57; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 65 xp 0 lvl 1; present ["Dredge[npc.dredge]","large adder nesting in the mill's woodpi*[mon.cadder1]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** *i finish it with another bolt*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* kill the adder with arcane bolt

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.cadder1","quote":"*i finish it with another bolt*"}]]
**Engine lines to narrator:** 

**Narrator:** Power left the staff again, and the bolt took the adder in the crooked neck while it gathered to strike — the same wet-oak crack, deeper this time, and the last of its strength went out of it in one long shudder. The head dropped to the sawdust. The coil sagged, unwound a little, and went still, its length settling along the boards in a slow, slack curve. The dark bar of its eye dulled and stopped moving altogether.

The yard was very quiet after. The wheel thudded on behind the wall, indifferent, and the smell of the opened nest and the killed thing hung over the sawdust together.

Alaric stood where the bolt had found its mark, both legs burning and the wrongness under the burn still creeping — a numbness now, spreading slow from the calf upward, the leg wanting to bend when he told it not to. The wound at his thigh oozed thin and dark where the fangs had gone deepest.

The snake's skin, the fangs, the hide of it — he did not touch them, and yet they were his: the pouch at his belt had taken them the way it took everything, gone without skinning or hauling, nothing to show for it but the knowledge and the quiet weight of a job done.

Two fangs, one hide. One dead adder, thick as a man's arm, cooling in the mill yard with its nest torn open behind it.

From somewhere around the mill's corner came boots on gravel, quick and heavy, and Dredge's voice before the man himself appeared, oil apron and all: "Heard it hit the boards — that a — by the stones, you got it?" He stopped at the corner of the woodpile, took the snake in at a glance, and looked from it to Alaric's bleeding legs with his mouth still open.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":62} · entity.status {"id":"mon.cadder1","status":"dead"} · xp.changed {"id":"pc","xp":75,"amount":75,"reason":"Combat XP (Adder A 75)"} · skill.progress {"id":"pc","skill":"mage.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t13","key":"fight:enc.t13:mage.basic_attack"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t13","key":"fight:enc.t13:mage.arcane_bolt"} · encounter.ended {"id":"enc.t13","summary":{"defeated":["mon.cadder1"],"escaped":[],"xp_awarded":75,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.basic_attack","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need"… · object.created {"object":{"id":"obj.loot.adder.skin.f","name":"F-Rank Adder Skin","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":14,"how":"loot","encounter":"enc.… · object.created {"object":{"id":"obj.loot.adder.fang.f","name":"F-Rank Adder Fang","kind":"resource","stack":true,"qty":2,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":14,"how":"loot","encounter":"enc.…
**World events:** fact.asserted {"fact":{"id":"f.mon.cadder1.status.t14","s":"mon.cadder1","p":"status","o":"dead","since":{"turn":14,"minute":717},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"e… · knowledge.gained {"who":"pc","about":"f.mon.cadder1.status.t14","stance":"knows","source":"witnessed","turn":14,"minute":717} · knowledge.gained {"who":"npc.dredge","about":"f.mon.cadder1.status.t14","stance":"knows","source":"witnessed","turn":14,"minute":717} · entity.updated {"id":"npc.dredge","set":{"wary":{"turn":14,"minute":717,"encounter":"enc.t13"}}} · memory.recorded {"memory":{"id":"m.enc.t13","turn":14,"minute":717,"text":"Fight at Coldford mill yard: {pc} (Basic Attack, Arcane Bolt) vs the large adder nesting in the mill's woodpi — killed.","who":["pc","mon.cadder1"],"witnesses":[… · entity.updated {"id":"mon.cadder1","set":{"looted":"enc.t13"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2036,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d0 11:57 → d0 11:57; gold 30 hp 65 xp 0 lvl 1 → gold 30 hp 65 xp 75 lvl 1; present ["Dredge[npc.dredge]","large adder nesting in the mill's woodpi*[mon.cadder1 dead]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** *i lean on the staff* yeah, got it. any chance you know something for a snake bite?
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* ask the miller about the bite

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "A snakebite? You're — here, no, don't stand on it." Dredge came around the woodpile fast, arms out as if the yard itself might knock Alaric over. He got a shoulder under the free one without asking, oil-smelling and warm from the millhouse, and took a good share of the weight. "Grown one, was it. Bit twice, by the look. Here — lean, lean, I've got you."

He steered them both toward the mill step, talking the whole way, half to Alaric and half to the yard.

"Snakebite, right. My mother'd have cut it and sucked it, but my mother believed a lot of things. No — the honest answer is the healer's shed at the temple in Alderwatch, that's where you go, they keep the good draughts there and they've handled worse than you. Half an hour back down the road, you can walk it if the leg lets you." He lowered Alaric onto the step, squatted down, and took the calf in one big hand, turning it gently to see the two punctures in the cloth. His mouth pulled sideways.

"That's swelled already." He looked up. "You're not to argue with me on this — I'll lend the mule cart if the walking goes bad on you. Sit here a moment first."

He went up the step and into the mill, and came back before the door had finished thudding shut, a clay jug sloshing and a rag bundle under his arm. He set the jug on the step at Alaric's elbow.

"Water, and bread and hard cheese — eat it, you've gone grey. And this," he tapped the rag bundle, "is a cloth soaked in the good vinegar from the kitchen, which is worth trying while you sit, and worth nothing else. Don't let anyone tell you otherwise." He hesitated, then said, lower: "You came out for two coppers' worth of pest work and got fangs in the leg for it. Get to the temple, and after, if you ever pass this way again — my wife'll want to feed you, so make it convenient for her."

Behind them the adder lay cooling by the woodpile, and the wheel thudded on.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t30.clay_jug_of_water","name":"clay jug of water","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch… · object.created {"object":{"id":"obj.t30.bread_and_hard_cheese","name":"bread and hard cheese","kind":"resource","stack":true,"qty":1,"unit":"portion","use":"food","fresh_until":20877,"holder":{"entity":"npc.dredge"},"marks":[],"for_que… · object.moved {"id":"obj.t30.bread_and_hard_cheese","to":{"entity":"pc"}} · object.created {"object":{"id":"obj.t30.vinegar_soaked_cloth","name":"vinegar-soaked cloth","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.dredge"},"marks":[],"for_quests":[],"source":{"turn":15,"h… · object.moved {"id":"obj.t30.vinegar_soaked_cloth","to":{"entity":"pc"}}
**World events:** place+ loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch (site, parent loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch) · place.updated {"id":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch","set":{},"report":{"by":"npc.dredge","how":"told","where":"they keep the good draughts there and th… · thread.set {"thread":{"id":"thread.t10.1","text":"Large adder nesting in the bottom row of the mill's woodstack, pale papery nest material visible in the lowest gap","kind":"threat","status":"resolved","since":{"turn":10,"minute":7… · thread.set {"thread":{"id":"thread.t15.1","text":"Dredge will lend the mule cart if the walking to the temple goes bad on Alaric's leg","kind":"promise","status":"open","since":{"turn":15,"minute":717},"updated":{"turn":15,"minute"… · fact.asserted {"fact":{"id":"f.t15.m30.d10_3.1","s":"npc.dredge","p":"invites","o":"come by again and his wife will want to feed Alaric","since":{"turn":15,"minute":717},"until":null,"visibility":"public","importance":0.5,"hard":false… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t15.m30.d11_4.1","turn":15,"minute":717,"text":"Dredge steadied {pc} to the mill step, brought water, food and a vinegar cloth, and told him to get to the temple healer's shed","who":["npc.dredge"],"wi… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t15.m3…
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d0 11:57 → d0 12:02; gold 30 hp 65 xp 75 lvl 1 → gold 30 hp 65 xp 75 lvl 1; present ["Dredge[npc.dredge]","large adder nesting in the mill's woodpi*[mon.cadder1 dead]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** *i take the jug and drink, then eat the bread and cheese* thanks dredge. i'll get to the temple before this leg gets worse
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* take the supplies and plan to head to the temple

**Plan:** [[{"seq":1,"type":"take","object":"obj.t30.clay_jug_of_water","qty":1,"quote":"i take the jug and drink"},{"seq":2,"type":"use","object":"obj.t30.clay_jug_of_water","qty":1,"quote":"i take the jug and drink"},{"seq":3,"type":"use","object":"obj.t30.bread_and_hard_cheese","qty":1,"quote":"then eat the bread and cheese"}]]
**Engine lines to narrator:** 1. TAKES — clay jug of water along. / 2. USES — clay jug of water (a tool: it stays with him, not used up; the story tells what it achieves). Using it gives him no Skill, no Learning Progress and no new ability or power: the engine books those, and it booked none here. / 3. EATS — 1 portion of bread and hard cheese; none left. No other meal is eaten or used up.

**Narrator:** The water went down cold and good, and the bread and cheese followed it in slow bites while Dredge stood over him pretending to check the sky for weather. The cheese was sharp and the bread fresh enough, and halfway through the food the creeping numbness in the calf seemed to slow, or at least stop being the only thing he could feel.

"Yeah," Dredge said to the thanks, embarrassed by it, wiping his hands on the apron. "Aye. Well."

Alaric said he'd get to the temple before the leg got worse, and Dredge nodded hard at that.

"That's the spirit. Mind — " he pointed at the jug still in Alaric's hand, "— keep that. Bring it back whenever, it's not going anywhere." Then he squinted down at Alaric's leg, watching him test his weight on it, and his face did some arithmetic he didn't hide well. "You're a half-hour out. If the walking turns bad on you — it will or it won't, you'll know — you send someone, you shout, anything. Cart's sitting right there and I'm not doing anything with it till evening."

He helped Alaric up off the step with one hand under his arm, no fuss about it, and then stood in the yard with the dead adder at his feet and the vinegar cloth still steaming faintly in the cold, watching the road west the way millers watch things: patient, half-distracted, missing nothing.

The road back was the same wheel-ruts and grey fences it had been on the way out, the cold settled in for the day, and Alderwatch's smoke-haze sat low on the horizon where the temple bells rang the noon hour — behind him now, by the sound of it. The leg held. It complained at every step, a deep hot ache with the numbness threaded through it, but it held.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t30.clay_jug_of_water","to":{"entity":"pc"}} · object.consumed {"id":"obj.t30.bread_and_hard_cheese","by":"pc"}
**World events:** overreach.noted {"kind":"travel","what":"the narrator has Alaric set out on the road west toward the temple in Alderwatch; no GO action booked it"} · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":722,"text":"Coldford mill yard: {pc}: \"*i take the jug and drink, then eat the bread and cheese* thanks dredge. i'll get to the temple before this leg gets worse\"","who… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2675,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the narrator has Alaric set out on the road west toward the temple in Alderwatch; no GO action booked it); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d0 12:02 → d0 12:02; gold 30 hp 65 xp 75 lvl 1 → gold 30 hp 65 xp 75 lvl 1; present ["Dredge[npc.dredge]","large adder nesting in the mill's woodpi*[mon.cadder1 dead]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** *i get my legs under me and start the walk back to alderwatch, testing the leg on the first steps*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* walk to the temple

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"i get my legs under me and start the walk back to alderwatch"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The first steps were the worst. The leg took his weight like a plank with a crack in it — held, but it let him know — and the two punctures pulled at the cloth of his trouser with every stride. He gave it a dozen paces, then fifty, and when it still answered him he settled into a slow, deliberate rhythm, staff clicking the ruts ahead like a blind man's stick, which was nearly what it was.

Behind him the mill wheel thudded and Dredge's shape stayed by the woodpile a long while, one hand shading his eyes.

The road west ran grey and cold, hedges with frost burnt brown along the tops, a crow cawing somewhere off in the fields. A cart overtook him inside the first quarter-hour, a farmer with a load of turnips, who looked down at the limping man with the staff and said "Temple's the fastest thing you'll see" without being asked, and Alaric could only grunt and wave him on. Otherwise the way passed at the pace of a bad leg, the light flat and the cold working into his collar.

Alderwatch grew out of the haze by slow degrees: first the old west watchtower, older than the walls and leaning slightly, keeping its long watch over the road to the ruined chapel; then the wall itself, grey stone with the smoke of noon dinners standing above it; then the sound of the place, cartwheels and hawkers and a dog, thickening as the road became a street.

The wardens at the west gate barely looked up. One glanced at the staff, the other at the way he was carrying the leg, and that was the whole of it; the custom of the gate went the other direction, at dusk.

Then he was inside, in the smell of tallow and wet stone and baking bread, the streets busy with the midday crowd thinning off to their dinners. The temple bell had rung its hour somewhere behind him on the road; now a second bell, deeper, was ringing the same hour over again, and the lane he remembered sloping down toward the temple shed lay off to his left, past a shuttered cobbler's and a woman shaking a rug from an upstairs window.

The leg was hotter than it had been on the road, and the swelling had found the edge of his boot.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":65,"why":"travel","fraction":3600}
**World events:** moved → loc.alderwatch · time +60 (travel) · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":782,"text":"Alderwatch: {pc}: \"*i get my legs under me and start the walk back to alderwatch, testing the leg on the first steps*\"","who":["pc"],"about":[],"witnesses":… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1064,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:02 → d0 13:02; gold 30 hp 65 xp 75 lvl 1 → gold 30 hp 65 xp 75 lvl 1; present []
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via text):** *i follow the lane down toward the temple shed, keeping off the leg as much as i can*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head to the temple for the snakebite

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch","relation":"reach","mark":null,"after":null,"guide":null,"alone":null,"needs":null,"quote":"i follow the lane down toward the temple shed, keeping off the leg as much as i can"}]]
**Engine lines to narrator:** 1. GOES — to healer's shed at the temple in Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The lane took him at his own pace. Midday was thinning toward the dinner hour, and he passed through it half-seen: a porter with a barrel, two women arguing over the price of eels, a boy driving geese who had no interest in yielding the middle of the lane to anything. A hawker tried to sell him hot spiced wine on the strength of his limp alone; a gowned apprentice sweeping the temple forecourt took one look at his leg and went inside without a word, which proved the more useful response.

The healer's shed sat where the lane met the temple's side yard, low and stone-footed, with the smell of soap and boiling herbs coming off it in a warm band that reached the street. A hand-painted board hung above the door showing a bandaged arm. The door itself stood open, and inside a woman was already crossing the room toward him with her sleeves rolled, the same apprentice trailing behind her with a stool.

"Sit," she said, before any greeting, and pointed at the stool the boy was setting down. "Down. Boot off, or we'll cut the laces if the swelling's past that — has it found the boot yet?" She was already crouching, fingers light on his ankle, then working up the calf with two fingers like someone reading by touch. Her mouth thinned.

"Two fangs. Grown snake." She looked up at him, brisk, not unkind. "You've walked that half hour in from the Coldford road, haven't you. On it." It wasn't a question. "All right. It's clean, it's bound, and you're speaking to me, which is better than some manage. I'll draw the swelling with a poultice and give you a draught for the venom's ache, and you'll keep off it tonight — that part's not a request." A pause, and the briskness gave way to something more ordinary: "That's two silver for the draught and my time, and the poultice is thrown in because the boy fetched the stool before I'd asked him to."

The apprentice went red and busied himself with a mortar.

She waited, hands still on his calf, one thumb resting light on the swelling's edge. "Well? Before that leg decides the price for you."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":69,"why":"travel","fraction":1200}
**World events:** moved → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch · place.updated {"id":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch","set":{"known":"visited","visited":{"turn":18,"minute":782}}} · time +60 (travel) · entity+ npc.pershealer healer brisk stone-footed shed healer, reads wo pe… · scene.entered {"id":"npc.pershealer","band":null} · entity.updated {"id":"npc.pershealer","set":{"home":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch"}} · fact.asserted {"fact":{"id":"f.npc_pershealer.occupation.da657be0.t18","s":"npc.pershealer","p":"occupation","o":"healer","since":{"turn":18,"minute":842},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kin… · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t18.m36.d5_2.1","s":"npc.pershealer","p":"charges","o":"two silver for the venom draught and her time, poultice thrown in","since":{"turn":18,"minute":842},"until":null,"visibility":"public","importance"… · REJECTED offer:offer  · fact.asserted {"fact":{"id":"f.t18.m36.d7_3.1","s":"npc.pershealer","p":"treats","o":"snake bite with a swelling-drawing poultice and orders him to keep off the leg tonight","since":{"turn":18,"minute":842},"until":null,"visibility":"… · knowledge.gained {"who":"npc.pershealer","about":"f.pc.appearance","stance":"knows","sour…
**Corrections:** ["No price was recorded for draught for the venom's ache and poultic (the reply's words do not carry this price (pricing_unknown)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the healer named no binding total for draught for the venom's ache and poultice treatment. If the healer means to sell them, the healer says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch","atName":"healer's shed at the temple in Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch (healer's shed at the temple in Alderwatch < Coldford mill yard, a half-hour east of Alderwatch); d0 13:02 → d0 14:02; gold 30 hp 65 xp 75 lvl 1 → gold 30 hp 65 xp 75 lvl 1; present ["healer[npc.pershealer home loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player (via text):** two silver it is *i dig out the coins and hand them over*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pay the healer for the draught and poultice

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The coins sat in her palm for a moment, and she looked at them the way a woman looks at pebbles someone has handed her.

"No, no — these don't spend." She tipped one into the light with her thumb. "Good metal, but it's not coin. Not here, not anywhere down this street. Gold, or the smith'll take your silver as silver and melt it, and that's a day of his price." She gave them back with a small dry look at the apprentice, who had made a sound like a swallowed laugh and regretted it. "I named it wrong, more fool me. My mother said silver my whole childhood and I've caught it off her. What I mean — " she straightened up, wiping her hands on her apron, "— is two gold. The draught and my time, poultice and the boy's stool thrown in the same as I said. And the same again if you want me to see it again tomorrow, which you won't need, if you behave tonight."

The mortar in the boy's hands had stopped grinding. She held out her hand for the real coins, open-palmed and patient, while outside the temple's deep bell rang something slower than the hour — half the hour, maybe, or a service. The draught was already made, he realized; the boy had been grinding for it since before the greeting. A small clay cup of it sat steaming faintly on the shelf, dark and smelling of willow bark and something sharper underneath.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t38.3","seller":"npc.pershealer","at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch","status":"open","canon":false,"turn":19,"line…
**World events:** REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t19.m38.ep","turn":19,"minute":842,"text":"healer's shed at the temple in Alderwatch: {pc}: \"two silver it is *i dig out the coins and hand them over*\"","who":["pc"],"about":["npc.pershealer"],"witne… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1828,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["No price was recorded for seeing the wound again tomorrow (it is conditional: only if he wants her to look at it again tomorrow): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the healer named no binding total for seeing the wound again tomorrow. If the healer means to sell them, the healer says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch","atName":"healer's shed at the temple in Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch (healer's shed at the temple in Alderwatch < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch (healer's shed at the temple in Alderwatch < Coldford mill yard, a half-hour east of Alderwatch); d0 14:02 → d0 14:02; gold 30 hp 65 xp 75 lvl 1 → gold 30 hp 65 xp 75 lvl 1; present ["healer[npc.pershealer home loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via text):** two gold for today then *i count out the coins and hand them over* ill come back tomorrow if the leg still needs you
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* pay the healer two gold

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t38.3","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":2,"price_evidence":{"basis":"total","quote":"two gold for today then"},"quote":"two gold for today then *i count out the coins and hand them over*"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — healing draught, her time, poultice and the boy's stool for 2 gold; he pays the healer.

**Narrator:** "Today and today only," she said, and the coins vanished into a fold of her apron before the words were done. "And if it still needs me tomorrow, you'll come and say so, not judge it by how it feels over breakfast. That's how legs go bad."

Then she was working. The boot came off easier than her hands had made ready for, the stocking peeled down off a ankle gone tight and shiny, and she turned the leg gently to the light without asking whether it hurt, because it did and there was nothing to be gained from saying so. The two fang marks sat dark against the swelling, small as a snake's argument.

"Hold still." The poultice came off the warming stone at the fire's edge wrapped in cloth, smelling of plantain and hot mud, and she laid it against the bite and bound it round with a strip torn from somewhere she kept such strips. Her hands were quick and matter-of-fact, and the apprentice stood ready with the clay cup until she took it without looking and put it in Alaric's hands.

"Drink it now, while it's hot. It'll taste like it smells, and then it won't matter." She wiped her hands and looked him over once, the whole of him, robes and staff and the mill-dust still on his knees. "You'll want to keep that poultice on till morning. Keep off the leg tonight — bed, stool, whatever's nearest — and come back if the swelling climbs past the knee. That's the only time you need me again, mind. Otherwise it just needs time, and time is free."

The draught went down bitter and then warm, and the warmth spread out from the middle of him. The boy began gathering up the mortar, and she was already moving toward the shelf where she kept her bandages, done with him in the way of a woman with other people waiting.

"If there's nothing else, the door's how you came in." A glance back over her shoulder. "Walk on the heel. It's the toes that pull the bite."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t38.3","lines":["l1"],"gold":2,"seller":"npc.pershealer"} · coin pc -2 · service.granted {"service":"healing","what":"healing draught, her time, poultice and the boy's stool","by":"npc.pershealer","at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alde… · offer.closed {"id":"offer.t38.3","status":"accepted"}
**World events:** fact.asserted {"fact":{"id":"f.t20.m40.d1.1","s":"npc.pershealer","p":"treats","o":"Alaric's adder bite with a plantain poultice bound till morning and a hot draught","since":{"turn":20,"minute":842},"until":null,"visibility":"public"… · fact.asserted {"fact":{"id":"f.t20.m40.d2_2.1","s":"npc.pershealer","p":"instructs","o":"return only if swelling climbs past the knee","since":{"turn":20,"minute":842},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · time +15 (narration) · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t20.m40.d4_3.1","turn":20,"minute":857,"text":"The healer took his two gold without pause, treated the fang-marks briskly, and sent him off with the poultice and strict terms for returning.","who":["np… · memory.recorded {"memory":{"id":"m.t20.m40.ep","turn":20,"minute":857,"text":"healer's shed at the temple in Alderwatch: {pc}: \"two gold for today then *i count out the coins and hand them over* ill come back tomorrow if the leg still … · pulse.outcome {"v":2,"turn":20,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1993,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch","atName":"healer's shed at the temple in Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch (healer's shed at the temple in Alderwatch < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch (healer's shed at the temple in Alderwatch < Coldford mill yard, a half-hour east of Alderwatch); d0 14:02 → d0 14:17; gold 30 hp 65 xp 75 lvl 1 → gold 28 hp 65 xp 75 lvl 1; present ["healer[npc.pershealer home loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player (via mixed):** thanks healer, ill walk on the heel *i say and ease myself off the stool. i head out and back toward the guild hall to turn in the adder job*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* travel to the guild hall

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"i head out and back toward the guild hall"},{"seq":2,"type":"quest.turn_in","quest":"quest.adder_in_the_mill_yard","partial":null,"quote":"to turn in the adder job"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. TURNS IN — "Adder in the Mill Yard": the world has established the contract outcome; the Guild accepts the turn-in and pays 35 gold. Wallet 63 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The draught carried him back up the lane better than he'd expected, the bitterness turning to a slow warmth that took the worst of the ache with it. Heel first, as she'd said, and the walk went easier for it — past the temple forecourt, down past the eel-women's street, and out to the wide cobbled square where the Guild hall's green door stood open to the afternoon.

Inside, the afternoon had its own weather: a wet-nosed hound by the hearth, a pair of armored figures arguing quietly over a map spread across a bench, the smell of ink and old paper. The fur trader was gone from the counter; in his place stood one of the ledger clerks, a narrow woman with a quill behind her ear, who looked up and recognized him before he'd cleared the door.

"The adder," she said. "Back whole, that's good." She held out her hand for the slip, and her eyes found theGuild's seal on it without him having to say a word. "READY, yes." She checked it against the ledger in front of her, pressed her thumb to the wax, and set a small stack of coin on the scarred oak with a soft clink. "Thirty-five, and it closes the contract. Anything else from that job?"

She was already reaching for the next ledger, not unkindly — the kind of woman with other people waiting, the same as the healer.

"It's closed," she said. "If you're looking for something else, the board's fresh this morning."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":72,"why":"travel","fraction":0} · coin pc 35 · transaction.completed {"to":"pc","from":"guild","gold":35,"for":"Adder in the Mill Yard","quest":"quest.adder_in_the_mill_yard","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":190,"amount":115,"reason":"Quest XP: Adder in the Mill Yard","quest":"quest.adder_in_the_mill_yard"} · level.up {"id":"pc","level":2,"xp_after":90,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.adder_in_the_mill_yard","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":2}
**World events:** entity.updated {"id":"npc.pershealer","set":{"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch"}} · moved → loc.alderwatch.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.adder_in_the_mill_yard","s":"pc","p":"completed_contract","o":"Adder in the Mill Yard","since":{"turn":21,"minute":917},"until":null,"visibility":"public","importance":0.7,"hard":false… · memory.recorded {"memory":{"id":"m.t21.m42.ep","turn":21,"minute":917,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"thanks healer, ill walk on the heel *i say and ease myself off the stool. i head out and back toward the guild ha… · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1112,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.healers_shed_at_the_temple_in_alderwatch (healer's shed at the temple in Alderwatch < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 14:17 → d0 15:17; gold 28 hp 65 xp 75 lvl 1 → gold 63 hp 65 xp 90 lvl 2; present []
**Player's next observation:** status bar is german while the game text is english

## Turn 22 (chat 43/44, reply: system)
**Player (via text):** #assign mag 3 vit 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points

**System panels:** [SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "mag". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "mag". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 5
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 15:17 → d0 15:17; gold 63 hp 65 xp 90 lvl 2 → gold 63 hp 65 xp 90 lvl 2; present []
**Player's next observation:** stat names are INT and VIT not mag, so i use them in english caps

## Turn 23 (chat 45/46, reply: system)
**Player (via text):** #assign INT 3 VIT 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points with correct stat names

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
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 15:17 → d0 15:17; gold 63 hp 65 xp 90 lvl 2 → gold 63 hp 65 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player (via text):** *i walk over to the board and read through the notices, looking for something a novice can still handle*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* look at the fresh board for a new job

**Plan:** [[{"seq":1,"type":"board.read","rank":"Novice","quote":"i walk over to the board and read through the notices, looking for something a novice can still handle"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Boars Rooting the Orchard Rows** (4) · counts: grown boar kind, level 4+, killed in his fights anywhere in Alderwatch countryside · 4 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous · reported mini…

**Narrator:** The board stood against the north wall, a big frame of cork and slotted boards under a sloped little roof of its own, notices pinned in rough order of rank. The white plate with the adder's name on it had already gone into the closed-work tray; what was left was the day's honest work.

He read standing on the heel, the draught's warmth still humming somewhere behind his ribs.

Four notices. The first two were big-game culls — a boar problem out at some orchard rows, a goblin one downriver at the brick kilns — and both carried the same bold line under the reward figures: *reported individuals exceed Novice level; groups may be dangerous.* The kind of paper that ended with a widow's claim on it, if you read it wrong. The third was the catacombs, the temple wardens' standing request — a fuller job, one hundred and twenty gold, with its own warning about stronger foes deeper in. The temple bell across the square rang the half-hour through the wall while he stood there.

The fourth was shorter than the rest, on plainer paper, as if written at a kitchen table. A bronze herd-bell, left hanging on a gatepost at a fold out in the given-up pastures. An old shepherd who wanted it back. Fifty-five gold for whoever fetched it to this hall — no killing required, no reported rank, nothing but a walk into empty country and a gatepost.

The clerk from the counter had drifted over with her ledger under her arm, or maybe she'd been shelving nearby all along.

"Bell one's quiet work, if quiet's what you're after," she said, reading his stillness rather than his face. "Old Wren's fold is a couple hours west on the pasture road. Nothing's been out that way since the pastures were let go." She shrugged, a small professional shrug. "The others are what they say they are. Nobody gets rich on the bell, but nobody gets bitten either." A glance down at his bound ankle, and she had the grace not to comment on it.

The four notices stayed pinned where they were, waiting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.boars_rooting_the_orchard_rows","quest.goblins_at_the_riverside_kilns","quest.clear_old_crown_catacombs_level_1","quest.the_shepherds_lost_bronze_bell"]}
**World events:** scene.entered {"id":"npc.guild_clerk_ald","band":null} · entity.updated {"id":"npc.guild_clerk_ald","set":{"at":"loc.alderwatch.guild_hall"}} · memory.recorded {"memory":{"id":"m.t22.m48.ep","turn":22,"minute":917,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i walk over to the board and read through the notices, looking for something a novice can still handle*\"","who"… · pulse.outcome {"v":2,"turn":22,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1228,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 15:17 → d0 15:17; gold 63 hp 65 xp 90 lvl 2 → gold 63 hp 65 xp 90 lvl 2; present ["clerk[npc.guild_clerk_ald home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player (via mixed):** quiet work sounds right for today *i reach for the bell notice and take it*
*HUD:* {"steps":[{"step":"quest:quest.the_shepherds_lost_bronze_bell","ok":true}],"looks":null,"problem":null}
*intent:* take the bell job, safer on my leg

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.the_shepherds_lost_bronze_bell","quote":"*i reach for the bell notice and take it*"}]]
**Engine lines to narrator:** 1. ACCEPTS — "The Shepherd's Lost Bronze Bell" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: Old Wren's bronze bell is recovered from the fold and returned to the Guild.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (RECOVER bronze herd-bell (lost at: Old Wren's abandoned fold; found anywhere, it counts); REACH Old Wren's abandoned fold (not needed for the full goal)). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (55 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The notice came free of its pin with a soft tug, and the clerk was back at the counter by the time he reached her, ledger open to a fresh line.

"The bell," she said, more to the book than to him. She copied the details across in a quick slanted hand — his name, the reward, the fold — pressed the hall's stamp into the wax, and slid the slip across the scarred oak. "That's yours now. Paper's the proof; the bell itself we'll want in hand at turn-in. Fifty-five when it lands on that counter."

She dabbed her quill dry and gave him the practical part for free, the way she had with the adder.

"Pasture road runs west from the Coldford bridge, the same way you came this morning. You'll know the given-up land when you see it — gates leaning, wool caught in the fences still. Old Wren's fold sits up a rise with a stone byre; you can't mistake it, there's precious little else standing out there." A pause. "Light'll hold till evening, if that's today's thinking. Or tomorrow, if the leg wins the argument."

She pulled the next ledger toward herself, and somewhere behind him the arguing pair folded up their map and went out the green door, leaving the hall to the hound's slow breathing and the afternoon light through the high windows.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.the_shepherds_lost_bronze_bell","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.the_shepherds_lost_bronze_bell","name":"Guild contract slip: The Shepherd's Lost Bronze Bell","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests"…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.the_shepherds_lost_bronze_bell","s":"pc","p":"accepted_contract","o":"The Shepherd's Lost Bronze Bell","since":{"turn":23,"minute":917},"until":null,"visibility":"public","importance":0… · knowledge.gained {"who":"npc.guild_clerk_ald","about":"f.pc.accepted.quest.the_shepherds_lost_bronze_bell","stance":"knows","source":"witnessed","turn":23,"minute":917} · fact.asserted {"fact":{"id":"f.t23.m50.d3.1","s":"npc.guild_clerk_ald","p":"voice","o":"gives practical directions freely, the way she had with the adder","since":{"turn":23,"minute":917},"until":null,"visibility":"public","importance… · scene.awareness {"id":"npc.guild_clerk_ald","level":"aware"} · memory.recorded {"memory":{"id":"m.t23.m50.ep","turn":23,"minute":917,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"quiet work sounds right for today *i reach for the bell notice and take it*\"","who":["pc"],"about":["npc.guild_c… · pulse.outcome {"v":2,"turn":23,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1992,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 15:17 → d0 15:17; gold 63 hp 65 xp 90 lvl 2 → gold 63 hp 65 xp 90 lvl 2; present ["clerk[npc.guild_clerk_ald home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via text):** *i head out the green door and take the pasture road west toward old wrens fold*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* travel to the fold

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.old_wrens_abandoned_fold","quote":"i head out the green door and take the pasture road west toward old wrens fold"}]]
**Engine lines to narrator:** 1. GOES — to Old Wren's abandoned fold: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The Coldford bridge took him back over the river and the city fell behind in stages — the eel-women's street, the last tiled roofs, then the long hedgerows and wheel ruts of the outward road. The afternoon had settled into a fair grey warmth; rooks worked the furrows, and once a cart loaded with hurdles rolled past him the other way, the driver nodding at the bound leg without stopping.

Past the bridge the road thinned to a track, and the track to a suggestion. He knew the given-up land when he saw it, as the clerk had said: a leaning gate with its latch gone to rust, pale wool still snagged along the fence wire in little tufts, thorn creeping up over a lambing shed whose roof had folded in like a wet hat. Sheep paths crossed the grass in old dark lines where no sheep had walked for years. His heel-first walk found a good rhythm on the dry ground, and the draught hummed along with him.

The rise showed itself well before he reached it — a low hill with a stone byre on its shoulder, slate roof mostly whole, and below it the fold itself: a turf-walled longhouse gone dark at the gables, a hay yard grown to knee height, an open gate swinging nothing. Woodpigeons clattered out of the byre when his shadow crossed the yard. Somewhere a Wren had left a bucket by the door, and left it long enough that the rope had rotted through the handle.

The light came slantwise now through the western sky, an hour or two of it left. The bell was not in sight from the yard — the fold had plenty of places for a small bronze thing to hang, or fall, or wait.

The longhouse door stood ajar. The byre's big door was shut. And the yard itself ran deep with the grass.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":76,"why":"travel","fraction":4800}
**World events:** moved → loc.alderwatch.umland.old_wrens_abandoned_fold · place.updated {"id":"loc.alderwatch.umland.old_wrens_abandoned_fold","set":{"known":"visited","visited":{"turn":24,"minute":917}}} · time +60 (travel) · memory.recorded {"memory":{"id":"m.t24.m52.ep","turn":24,"minute":977,"text":"Old Wren's abandoned fold: {pc}: \"*i head out the green door and take the pasture road west toward old wrens fold*\"","who":["pc"],"about":[],"witnesses":["p… · pulse.outcome {"v":2,"turn":24,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3034,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.old_wrens_abandoned_fold","atName":"Old Wren's abandoned fold","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.old_wrens_abandoned_fold (Old Wren's abandoned fold < Alderwatch countryside); d0 15:17 → d0 16:17; gold 63 hp 65 xp 90 lvl 2 → gold 63 hp 65 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 27 (chat 53/54, reply: narrator)
**Player (via text):** *i start with the longhouse, pushing the ajar door open and stepping in to look around*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* search longhouse for the bell

**Plan (repaired):** [[{"seq":1,"type":"go","to":{"new":"inside the longhouse"},"relation":"enter","quote":"pushing the ajar door open and stepping in"},{"seq":2,"type":"activity","kind":"search","what":"the longhouse for the bronze bell","minutes":null,"until":null,"needs":1,"quote":"step in to look around"}],[{"quote":"pushing the ajar door open and stepping in","relation":"enter","seq":1,"to":{"new":"inside the longhouse"},"type":"go"},{"minutes":null,"needs":1,"quote":"to look around","seq":2,"type":"activity","until":null,"what":"the longhouse for the bronze bell","kind":"search"}]]
**Engine lines to narrator:** 1. GOES — to inside the longhouse, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the longhouse for the bronze bell for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 19) → SUCCESS — he finds bronze herd-bell (obj.q.the_shepherds_lost_bronze_bell.a2), the thing of the contract "The Shepherd's Lost Bronze Bell": tell plainly what it is and where it lies here; he knows it now (taking it is his own decision).

**Narrator:** The door scraped on its hinges and swung into a long dim room. Dust lay thick on everything, and the air smelled of old thatch and mouse nests and something faintly acidic where rain had been getting in years before anyone bothered to stop it.

The longhouse held one main room and the shadow of its own past: a hearthstone black from decades of fires now cold, a box bed against the gable with its blanket rotted to a lace of grey wool, a table with one leg gone and the top bowed. Crocks stood along the wall under the window, their lids fused shut with grime. A spindle had fallen behind the door, and a heap of fallen plaster fanned out from the foot of the wall like a small grey dune.

The bell was not hanging anywhere. It had come off whatever hook or gatepost it last hung on and ended low, as dropped things do.

Under the crock shelf, half buried in the plaster dune, a curve of dulled bronze caught the grey light from the window. He crouched and cleared the crumble away with his hand: a herd-bell the size of two fists, its clapper long since rusted to a stub in the throat, the neck-loop still whole. Oldwork, cast with a simple ring-and-dot pattern pressed into the bronze, the kind of thing a man bought once in his life and kept for forty years. A green crust of verdigris scaled one side where the plaster had sweated against it; under that the metal sat sound.

It lay loose in the dust, his to take or leave.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.q.the_shepherds_lost_bronze_bell.a2","name":"bronze herd-bell","kind":"item","stack":false,"qty":1,"unit":null,"appearance":"a worn hand-span bell of dull bronze with a cracked clapper strap","holder… · check.recorded {"what":"the longhouse for the bronze bell","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":19,"success":true,"claimed":true,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.old_wrens_abandoned…
**World events:** time +10 (activity) · memory.recorded {"memory":{"id":"m.t25.m54.ep","turn":25,"minute":987,"text":"Old Wren's abandoned fold: {pc}: \"*i start with the longhouse, pushing the ajar door open and stepping in to look around*\"","who":["pc"],"about":[],"witness… · pulse.outcome {"v":2,"turn":25,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2424,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.old_wrens_abandoned_fold","atName":"Old Wren's abandoned fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.old_wrens_abandoned_fold (Old Wren's abandoned fold < Alderwatch countryside) → loc.alderwatch.umland.old_wrens_abandoned_fold (Old Wren's abandoned fold < Alderwatch countryside); d0 16:17 → d0 16:27; gold 63 hp 65 xp 90 lvl 2 → gold 63 hp 65 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player (via mixed):** found you *i say quietly and take the bell*
I take "bronze herd-bell" from the ground.
*HUD:* {"steps":[{"step":"draft:I take \"bronze herd-bell\" from the ground.","ok":true}],"looks":null,"problem":null}
*intent:* take the bell

**Plan (repaired):** [[{"seq":1,"type":"take","object":"obj.q.the_shepherds_lost_bronze_bell.a2","qty":1,"quote":"i take the bell"}],[{"seq":1,"type":"take","object":"obj.q.the_shepherds_lost_bronze_bell.a2","qty":1,"quote":"i say quietly and take the bell"}]]
**Engine lines to narrator:** 1. TAKES — bronze herd-bell along.

**Narrator:** The bronze came up heavier than it looked, cold and gritty in his palm, a flake of verdigris crumbling away under his thumb. "Found you," he said to the empty room, and the words died a foot from his mouth the way words do in a house that has been listening to nothing for years.

He brushed the worst of the dust from the ring-and-dot pattern. Somewhere a flock had answered this thing twice a day for a generation, the clapper swinging on a gatepost or a shepherd's fist; now the stub inside the throat sat rusted solid, so the bell would lift in silence whatever happened to it. He turned it once more and it went into the pouch with the adder skins, a small hard weight among the rest.

The room gave up nothing else. He straightened, and his knee reminded him it had opinions about crouching on cold floor-stones — a dull pull under the poultice, nothing the walk home wouldn't argue with.

Through the doorway the yard sat in the long slant of the evening light, the grass gone gold at the tips, the stone byre keeping its shade on the far side of the rise. Woodpigeons had come back to the byre roof and worked at something in the gutter, clucking to each other. The light had maybe an hour of good left in it, and the road back to Alderwatch ran the same two hours the way out had.

Whatever else this fold held, it had given up its bell.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.q.the_shepherds_lost_bronze_bell.a2","to":{"entity":"pc"}}
**World events:** memory.recorded {"memory":{"id":"m.t26.m56.ep","turn":26,"minute":987,"text":"Old Wren's abandoned fold: {pc}: \"found you *i say quietly and take the bell* I take \"bronze herd-bell\" from the ground.\"","who":["pc"],"about":[],"witnes… · pulse.outcome {"v":2,"turn":26,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1096,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.old_wrens_abandoned_fold","atName":"Old Wren's abandoned fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.old_wrens_abandoned_fold (Old Wren's abandoned fold < Alderwatch countryside) → loc.alderwatch.umland.old_wrens_abandoned_fold (Old Wren's abandoned fold < Alderwatch countryside); d0 16:27 → d0 16:27; gold 63 hp 65 xp 90 lvl 2 → gold 63 hp 65 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player (via text):** *i step back out into the yard and start the walk back to alderwatch before the light goes*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head back to town with the bell

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the yard"},"relation":"exit","quote":"i step back out into the yard"},{"seq":2,"type":"go","to":"loc.alderwatch","needs":1,"quote":"start the walk back to alderwatch before the light goes"}]]
**Engine lines to narrator:** 1. MOVES — to the yard, within Old Wren's abandoned fold: he stays at Old Wren's abandoned fold; no other place is reached by this step. / 2. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He closed the longhouse door behind him, more to keep the weather out of it than anything, and crossed the deep grass of the yard with the light already leaning long across the hill. The rusted gate swung on its one hinge when he touched it, a dry squeak that followed him out onto the track.

The way back ran gentler than the way out. His leg set its own pace going east — the track down from the rise, then the hedgerows, then the wheel ruts of the road proper — and the poultice held up better than the morning had promised, the dull pull easing into something he could walk on without thinking about every second step. Rooks gave up their fields one by one as the shadows grew, and a cart ahead of him went the whole distance into Coldford without ever coming closer.

The light held until it didn't. The sky went from grey-gold to ash behind the western hills, the first lamps of Alderwatch showing as pale dots long before the walls themselves resolved out of the dusk. The bridge took him over the river again, the water running dark and quiet under the planks, and then it was streets and lamplight and the smell of suppers cooking, the eel-women's quarter giving way to busier ways as he worked his way through the early evening traffic.

The cold felt good on his face and his leg had stiffened with the standing-down, so it was a limping but satisfied man who came up to the light spilling from the Guild hall's door at last, the bronze bell sitting silent in the pouch at his hip and the day's work ready to be told to somebody behind the counter.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":81,"why":"travel","fraction":3600}
**World events:** moved → loc.alderwatch · time +60 (travel) · memory.recorded {"memory":{"id":"m.t27.m58.ep","turn":27,"minute":1047,"text":"Alderwatch: {pc}: \"*i step back out into the yard and start the walk back to alderwatch before the light goes*\"","who":["pc"],"about":[],"witnesses":["pc"]… · pulse.outcome {"v":2,"turn":27,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1493,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.old_wrens_abandoned_fold (Old Wren's abandoned fold < Alderwatch countryside) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 16:27 → d0 17:27; gold 63 hp 65 xp 90 lvl 2 → gold 63 hp 65 xp 90 lvl 2; present []
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: narrator)
**Player (via text):** *i head inside and up to the counter with the bell* evening, got the shepherds bell here to turn in
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* turn in the bell quest

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"i head inside and up to the counter"},{"seq":2,"type":"quest.turn_in","quest":"quest.the_shepherds_lost_bronze_bell","partial":null,"quote":"got the shepherds bell here to turn in"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. TURNS IN — "The Shepherd's Lost Bronze Bell": the world has established the contract outcome; the Guild accepts the turn-in and pays 55 gold. Wallet 118 gold. He hands over bronze herd-bell; the Guild takes it for its client.

**Narrator:** The hall smelled of tallow and old paper, warm after the road. One of the two clerks sat behind the scarred oak counter, a stooped man with spectacles pushed up his forehead, who looked up from his ledger.

"Evening," he said, and then, settling the spectacles down onto his nose: "Alaric, isn't it. Two jobs in one day." He straightened a lamp toward the counter. "Let's see it, then."

The bronze bell landed on the oak with a dead thud, no ring in it at all. The clerk turned it under the lamplight, thumbing the ring-and-dot pattern, testing the rusted clapper with a fingernail.

"That's the one. Oldwork piece — the shepherd will be glad, he's been in twice to ask whether anyone had taken the paper." He drew a slate toward him, made a short note, and rang the little hand-bell on the counter. A boy appeared from the back with a padded satchel, and the bell went into it for the client's collection.

The clerk opened the payout drawer, counted coins out in neat stacks and slid them across. "Fifty-five gold, and the adder job settled earlier. You're doing well for a first day." A last leaf of the ledger turned. "Nothing else owed on your name."

The pouch at his hip hung lighter than it had all the way home, and the coin was his.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":82,"why":"travel","fraction":4800} · object.consumed {"id":"obj.q.the_shepherds_lost_bronze_bell.a2","by":"guild","qty":1} · coin pc 55 · transaction.completed {"to":"pc","from":"guild","gold":55,"for":"The Shepherd's Lost Bronze Bell","quest":"quest.the_shepherds_lost_bronze_bell","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":540,"amount":450,"reason":"Quest XP: The Shepherd's Lost Bronze Bell","quest":"quest.the_shepherds_lost_bronze_bell"} · level.up {"id":"pc","level":3,"xp_after":340,"need":200,"free_points":5,"favored":[],"rank":"F"} · level.up {"id":"pc","level":4,"xp_after":40,"need":300,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.the_shepherds_lost_bronze_bell","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":2,"result":"full","tier":"full","perf":["recover:obj.q.the_shepherds_lost_bronze_bell.a2","reach:loc.a…
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.the_shepherds_lost_bronze_bell","s":"pc","p":"completed_contract","o":"The Shepherd's Lost Bronze Bell","since":{"turn":28,"minute":1062},"until":null,"visibility":"public","importance… · memory.recorded {"memory":{"id":"m.t28.m60.ep","turn":28,"minute":1062,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i head inside and up to the counter with the bell* evening, got the shepherds bell here to turn in\"","who":["p… · pulse.outcome {"v":2,"turn":28,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1112,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 17:27 → d0 17:42; gold 63 hp 65 xp 90 lvl 2 → gold 118 hp 65 xp 40 lvl 4; present []
**Player's next observation:** status bar is partly german, hud labels too

## Turn 31 (chat 61/62, reply: system)
**Player (via text):** #assign int 5 vit 3 sta 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend level points

**System panels:** [SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "sta". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 10
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
NOT APPLIED — unknown stat "sta". Nothing was assigned.
Usage: #assign <STAT> <n> [<STAT> <n> …] (e.g. #assign INT 3 WIL 1 AGI 1); stats: STR, VIT, AGI, INT, PER, WIL
Free Stat Points: 10
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 17:42 → d0 17:42; gold 118 hp 65 xp 40 lvl 4 → gold 118 hp 65 xp 40 lvl 4; present []
**Player's next observation:** sta was wrong, stats are STR VIT AGI INT PER WIL

## Turn 32 (chat 63/64, reply: system)
**Player (via text):** #assign int 5 vit 3 wil 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points with correct stat names

**System panels:** [SYSTEM // ASSIGN]
INT +5 -> 14
VIT +3 -> 10
WIL +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
INT +5 -> 14
VIT +3 -> 10
WIL +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"INT","amount":5} · stat.assigned {"id":"pc","stat":"VIT","amount":3} · stat.assigned {"id":"pc","stat":"WIL","amount":2}
**World events:** —
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 17:42 → d0 17:42; gold 118 hp 65 xp 40 lvl 4 → gold 118 hp 65 xp 40 lvl 4; present []
**Player's next observation:** the shepherds bell is still listed on the board as open

## Turn 33 (chat 65/66, reply: narrator)
**Player (via text):** done for today *i say and head out to find an inn*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* find an inn and rest

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"i say and head out"},{"seq":2,"type":"go","to":{"new":"an inn"},"needs":1,"quote":"head out to find an inn"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to an inn, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Doors lock at the ninth bell," the clerk said to his back, already drawing the next ledger line.

The street took him in with the evening crowd — carters watering their teams at the long trough, a knife-grinder's wheel throwing sparks, the smell of onions and frying fish off the eel-women's stalls. His leg chose the pace and the streets agreed to it. Two turns up from the bridge he found what he was looking for without hunting hard: a crooked timber-fronted house with a painted sign of a mitre over a key, lamplight in every window, and the sound of talk and a fiddle through the door.

Inside was warm and low-beamed, half the benches full. A woman with grey plaited hair and forearms like a cooper's worked behind the bar, drawing ale two-handed and taking coin without looking at it. She caught his eye over the crowd and waited on him across the noise.

"That'll be the Guild man from this morning, isn't it — clerk brought your papers through before you did." She nodded at the stool by the hearth. "What'll it be? Ale's two coppers the mug, supper's stew and bread for three. Room's six gold a night, bedding aired, if you're staying."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":84,"why":"travel","fraction":3600} · resource.changed {"id":"pc","resource":"mp","value":86,"why":"travel","fraction":2400} · offer.created {"offer":{"id":"offer.t66.4","seller":"npc.innkeeper_mitre","at":"loc.alderwatch.mitre_and_key_inn","status":"open","canon":false,"turn":29,"lines":[{"id":"l1","what":"room, bedding aired","kind":"service","service":"lod…
**World events:** moved → loc.alderwatch · time +15 (travel) · place+ loc.alderwatch.mitre_and_key_inn (site, parent loc.alderwatch) · moved → loc.alderwatch.mitre_and_key_inn · time +15 (travel) · entity+ npc.innkeeper_mitre innkeeper woman with grey plaited hair and forearm · scene.entered {"id":"npc.innkeeper_mitre","band":null} · entity.updated {"id":"npc.innkeeper_mitre","set":{"home":"loc.alderwatch.mitre_and_key_inn"}} · fact.asserted {"fact":{"id":"f.npc_innkeeper_mitre.occupation.fd53e8be.t29","s":"npc.innkeeper_mitre","p":"occupation","o":"innkeeper","since":{"turn":29,"minute":1092},"until":null,"visibility":"public","importance":0.5,"hard":false,… · fact.asserted {"fact":{"id":"f.t29.m66.d6_2.1","s":"npc.innkeeper_mitre","p":"prices","o":"ale two coppers the mug; supper stew and bread for three","since":{"turn":29,"minute":1092},"until":null,"visibility":"public","importance":0.5… · REJECTED learn:knowledge_source  · knowledge.gained {"who":"npc.innkeeper_mitre","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":29,"minute":1092} · memory.recorded {"memory":{"id":"m.t29.seen.npc.innkeeper_mitre","turn":29,"minute":1092,"text":"first saw {pc} at Mitre and Key inn","who":["npc.innkeeper_mitre","pc"],"witnesses":["npc.innkeeper_mitre"],"seen":["npc.innkeeper_mitre"],… · memory.recorded {"memory":{"id":"m.t29.m66.ep","turn":29,"minute":1092,"text":"Mitre and Key inn: {pc}: \"done for today *i say and head out to find an inn*\"","who":["pc"],"about":["npc.innkeeper_m…
**Corrections:** ["the innkeeper's price for room, bedding aired is not binding: the reply names an open condition (\"if\"). Nothing was bought; a purchase needs a binding offer and Alaric's acceptance."]
**Turn end:** {"at":"loc.alderwatch.mitre_and_key_inn","atName":"Mitre and Key inn","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.mitre_and_key_inn (Mitre and Key inn < Alderwatch); d0 17:42 → d0 18:12; gold 118 hp 65 xp 40 lvl 4 → gold 118 hp 65 xp 40 lvl 4; present ["innkeeper[npc.innkeeper_mitre home loc.alderwatch.mitre_and_key_inn]"]
**Player's next observation:** —

## Turn 34 (chat 67/68, reply: narrator)
**Player (via text):** supper and the room then *i say and pay six gold and three coppers*
*HUD:* {"steps":[],"looks":[{"hud":["pay-yes:inn_room"],"steps":[{"step":"pay-yes:inn_room","ok":false,"problem":"no such control on the screen"}],"note":"\"pay-yes:inn_room\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* take room and supper

**Plan:** [[{"seq":1,"type":"buy","what":"supper (stew and bread)","from":"npc.innkeeper_mitre","qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"supper and the room then"},{"seq":2,"type":"buy","what":"a room for the night","from":"npc.innkeeper_mitre","qty":null,"max_gold":6,"any_price":false,"price_evidence":{"basis":"total","quote":"pay six gold"},"quote":"the room then *i say and pay six gold"}]]
**Engine lines to narrator:** 1. WANTS — supper (stew and bread); no price is known. / 2. BUYS — a room for the night if the price is at most 6 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines.

**Narrator:** The innkeeper held up a hand for the ale-trade to wait on her and gave him her whole attention, wiping her hands on her apron.

"Right, then. For the room, six gold the night, bedding aired and the door bolted behind you — six gold, that's the lot." She counted nothing yet, just rested her knuckles on the bar. "And the supper — there's the trouble, I'd have said three coppers a bowl yesterday, but the fishmonger's gone and doubled me on eel since the morning, so it's stew of mutton and onions tonight instead. Mutton stew and bread, that's three coppers the plate."

She nodded toward the hearth, where a black pot hung steaming over the fire and a brown loaf sat under a cloth on the board beside it.

"Take the stool by the fire if your legs want it. Say the word and I'll bring it out."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t68.5","seller":"npc.innkeeper_mitre","at":"loc.alderwatch.mitre_and_key_inn","status":"open","canon":false,"turn":30,"lines":[{"id":"l1","what":"a room for the night (bedding aired, door bolted)","… · transaction.completed {"offer":"offer.t68.5","lines":["l1"],"gold":6,"seller":"npc.innkeeper_mitre"} · coin pc -6 · service.granted {"service":"lodging","what":"a room for the night (bedding aired, door bolted)","by":"npc.innkeeper_mitre","at":"loc.alderwatch.mitre_and_key_inn","turn":30,"offer":"offer.t68.5","line":"l1"} · offer.closed {"id":"offer.t68.5","status":"accepted"}
**World events:** memory.recorded {"memory":{"id":"m.t30.m68.ep","turn":30,"minute":1092,"text":"Mitre and Key inn: {pc}: \"supper and the room then *i say and pay six gold and three coppers*\"","who":["pc"],"about":["npc.innkeeper_mitre"],"witnesses":["… · pulse.outcome {"v":2,"turn":30,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4828,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["BOUGHT AFTER THE LAST REPLY — Alaric paid the innkeeper 6 gold for a room for the night (bedding aired, door bolted) (the engine booked it after that reply, within the price he had agreed to): it is done. Show the hand-over now if the last reply did not; he pays nothing more for it and does not buy it again.","NOT BOUGHT — supper (stew and bread): no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.alderwatch.mitre_and_key_inn","atName":"Mitre and Key inn","focus":null,"missed":[]}
**State:** loc.alderwatch.mitre_and_key_inn (Mitre and Key inn < Alderwatch) → loc.alderwatch.mitre_and_key_inn (Mitre and Key inn < Alderwatch); d0 18:12 → d0 18:12; gold 118 hp 65 xp 40 lvl 4 → gold 112 hp 65 xp 40 lvl 4; present ["innkeeper[npc.innkeeper_mitre home loc.alderwatch.mitre_and_key_inn]"]
**Player's next observation:** —

## Turn 35 (chat 69/70, reply: system)
**Player (via text):** the stew then *i say and pay the three coppers*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* buy the supper at the named price

**System panels:** [SYSTEM // CLARIFY]
"the stew then *i say and pay the three coppers*" names money in another coin (silver, copper or a coin of other lands); gold is the only coin of Avereth and nothing is converted: how much gold does he mean? Nothing changes hands and he has agreed to no price.
Nothing was booked; name it and send the message again.
**Plan:** [[{"seq":1,"type":"pay","to":"npc.innkeeper_mitre","amount_gold":null,"for":"mutton stew and bread","money":{"quote":"the three coppers"},"recipient_quote":null,"quote":"the stew then *i say and pay the three coppers*"}]]
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CLARIFY]
"the stew then *i say and pay the three coppers*" names money in another coin (silver, copper or a coin of other lands); gold is the only coin of Avereth and nothing is converted: how much gold does he mean? Nothing changes hands and he has agreed to no price.
Nothing was booked; name it and send the message again.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.mitre_and_key_inn (Mitre and Key inn < Alderwatch) → loc.alderwatch.mitre_and_key_inn (Mitre and Key inn < Alderwatch); d0 18:12 → d0 18:12; gold 112 hp 65 xp 40 lvl 4 → gold 112 hp 65 xp 40 lvl 4; present ["innkeeper[npc.innkeeper_mitre home loc.alderwatch.mitre_and_key_inn]"]
**Player's next observation:** —

## Turn 36 (chat 71/72, reply: narrator)
**Player (via text):** the stew *i say* whats that in gold then?
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* clarify price in gold

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Six for the room, there — hand them over and it's yours till morning." She held out a palm while the fiddle sawed away, counted the six gold into her apron pocket without ceremony, and jerked her chin at a thin young lad stacking wood by the hearth. "Tam, third room on the left, air the bedding. Bolt your own door behind you, Guild man, we've honest house but the street's the street."

Then she ladled stew, steam rolling off the pot, and stopped with the bowl in her hand.

"Stew and bread — for you tonight, one gold the plate, and that's a fair house price for mutton what's walked here from the low fields, so don't pull that face." She set the bowl steaming on the board by the fire and the loaf whole beside it, waiting on his answer before she took a copper more or less of anything. "Eat first, count after, I'm not fussed which."

While he was settling to it, a broad-shouldered carter came in out of the cold, stamping wet off his boots, and stopped dead at the sight of him.

"There you are!" The man crossed the room with his hand already out. "Been asking after a man in Guild colours — Dredge at Coldford said — no, wait." He squinted, close up, and his hand hung there uncertain. "No. The one I'm after was taller. Big fellow, red whiskers, taken bad out at the quarry road." He sighed and dropped onto the bench opposite, deflated. "Beg pardon. You sitting there in them clothes, I thought — well." He waved at the innkeeper. "Ale, twice. Second one's for the man I've gone and confused."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t72.6","seller":"npc.innkeeper_mitre","at":"loc.alderwatch.mitre_and_key_inn","status":"open","canon":false,"turn":31,"lines":[{"id":"l1","what":"stew and bread, one plate","kind":"service","service…
**World events:** entity+ npc.carter_mistaken carter broad-shouldered carter come in out of t · scene.entered {"id":"npc.carter_mistaken","band":null} · fact.asserted {"fact":{"id":"f.npc_carter_mistaken.occupation.f4a37ab9.t31","s":"npc.carter_mistaken","p":"occupation","o":"carter","since":{"turn":31,"minute":1092},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · fact.asserted {"fact":{"id":"f.t31.m72.d3_2.1","s":"npc.carter_mistaken","p":"seeks","o":"a big red-whiskered man taken bad out at the quarry road","since":{"turn":31,"minute":1092},"until":null,"visibility":"public","importance":0.5,… · thread.set {"thread":{"id":"thread.t31.1","text":"A carter is searching for a big red-whiskered man taken bad out at the quarry road; he mistook Alaric for him first","kind":"rumor","status":"open","since":{"turn":31,"minute":1092}… · memory.recorded {"memory":{"id":"m.t31.m72.d5_4.1","turn":31,"minute":1092,"text":"A carter burst in, took {pc} for the man he was hunting, apologised and bought a second ale for him","who":["npc.carter_mistaken"],"witnesses":["pc","npc… · time +10 (narration) · knowledge.gained {"who":"npc.carter_mistaken","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":31,"minute":1102} · memory.recorded {"memory":{"id":"m.t31.seen.npc.carter_mistaken","turn":31,"minute":1102,"text":"first saw {pc} at Mitre and Key inn","who":["npc.carter_mistaken","pc"],"witnesses":["npc.carter_mistaken"],"seen":["npc.carter_mistaken"],… · memory.recorde…
**Turn end:** {"at":"loc.alderwatch.mitre_and_key_inn","atName":"Mitre and Key inn","focus":null,"missed":[]}
**State:** loc.alderwatch.mitre_and_key_inn (Mitre and Key inn < Alderwatch) → loc.alderwatch.mitre_and_key_inn (Mitre and Key inn < Alderwatch); d0 18:12 → d0 18:22; gold 112 hp 65 xp 40 lvl 4 → gold 112 hp 65 xp 40 lvl 4; present ["innkeeper[npc.innkeeper_mitre home loc.alderwatch.mitre_and_key_inn]","carter[npc.carter_mistaken]"]
**Player's next observation:** price had to be re-agreed in gold after the copper confusion

## Turn 37 (chat 73/74, reply: narrator)
**Player (via text):** one gold for the stew then *i say and pay* taken bad you say? sounds like he needs a healer more than an ale
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* buy stew, ask about the sick man

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t72.6","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":1,"price_evidence":{"basis":"total","quote":"one gold for the stew"},"quote":"one gold for the stew then *i say and pay*"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — stew and bread, one plate for 1 gold; he pays the innkeeper.

**Narrator:** The innkeeper took his gold, bit it out of habit, and slid it into the apron pocket with the rest. "Stew's coming up hot. Mind the plate, it holds its heat like a grudge."

The carter caught the ale the serving girl brought, but didn't drink. He turned the other mug slowly on the table between them.

"Healer. Aye, well — that's the way of it, likely." He rubbed his jaw. "Him and me, we carted slate together two winters, off the quarry road. Brann, his name was. Last I heard he'd taken work hauling for the quarry again, and now the quarry steward's telling anyone who asks that a big fellow with red whiskers went down feverish in the lime sheds and they turned him out to shift for himself." He drank at last, grimacing. "Fever, or the lime dust got his lungs — he was always coughing up white after a long run. Either way, a man that bad and no kin this side of the river."

He looked up, and there was something asking in it.

"Temple's got its healer orders, they say the best in the kingdoms. If he's even alive. The steward wouldn't say where they put him out, just 'gone.'" He turned the mug a half-circle. "I can't go till I've run this slate east tomorrow, that's the devil of it. But you being Guild — do the temples take a word from strangers, if a man sent word ahead? Or would I be wasting a letter?"

Down the room the fiddle started a new tune, and the innkeeper set the steaming plate of stew and the whole loaf in front of him, close enough that he could feel it on his face.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t72.6","lines":["l1"],"gold":1,"seller":"npc.innkeeper_mitre"} · coin pc -1 · service.granted {"service":"meal","what":"stew and bread, one plate","by":"npc.innkeeper_mitre","at":"loc.alderwatch.mitre_and_key_inn","turn":32,"offer":"offer.t72.6","line":"l1"}
**World events:** entity+ npc.brann Brann · fact.asserted {"fact":{"id":"f.npc_brann.occupation.f72b7558.t32","s":"npc.brann","p":"occupation","o":"cart hauler","since":{"turn":32,"minute":1102},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"… · fact.asserted {"fact":{"id":"f.t32.m74.d2.1","s":"npc.carter_mistaken","p":"agenda","o":"wants word sent to the temple healer orders for Brann, but runs slate east tomorrow first","since":{"turn":32,"minute":1102},"until":null,"visibi… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t31.1","text":"Rumor: quarry steward says Brann, a big red-whiskered hauler, went down feverish in the lime sheds and was turned out to shift for himself; carter fears fever or lime dust in the lu… · memory.recorded {"memory":{"id":"m.t32.m74.ep","turn":32,"minute":1102,"text":"Mitre and Key inn: {pc}: \"one gold for the stew then *i say and pay* taken bad you say? sounds like he needs a healer more than an ale\"","who":["pc"],"abou… · pulse.outcome {"v":2,"turn":32,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1908,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.mitre_and_key_inn","atName":"Mitre and Key inn","focus":null,"missed":[]}
**State:** loc.alderwatch.mitre_and_key_inn (Mitre and Key inn < Alderwatch) → loc.alderwatch.mitre_and_key_inn (Mitre and Key inn < Alderwatch); d0 18:22 → d0 18:22; gold 112 hp 65 xp 40 lvl 4 → gold 111 hp 65 xp 40 lvl 4; present ["innkeeper[npc.innkeeper_mitre home loc.alderwatch.mitre_and_key_inn]","carter[npc.carter_mistaken]"]
**Player's next observation:** —

## Turn 38 (chat 75/76, reply: narrator)
**Player (via text):** worth a letter id say *i say between mouthfuls* a bad fever kills slower than no friends at all
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* encourage him to send word to the temple

**Plan:** [[{"seq":1,"type":"use","object":{"new":"stew and bread"},"qty":1,"quote":"i say between mouthfuls"}]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The carter laughed, but without much in it. "Slow, aye. Slower than the road, anyhow." He fished in his coat and brought out a stub of pencil and the back of an old tally sheet, flattening it on the table. "Temple of the Healing Hand, that's the one on the bell road — anyone will tell you that in Alderwatch. But a letter that says only 'our Brann, poorly, somewhere' — that's a letter a reader burns for kindling." He chewed the pencil. "I'll write the steward's name in it, and the quarry's name, and ask the temple brothers to ask after him at the lime sheds. That's worth sending. If he's lying in some ditch it's worth it, and if the temple's already got him it costs me a letter and no more."

He wrote a few words, tongue at the corner of his mouth, then looked up.

"You've a Temple's own look about you, or a Guild one — either way. You said worth a letter, so I'm taking it as worth one." He tucked the paper away and drained the ale. "Dawn I load, noon I'm east. The scrivener by the corn cross does letters for two coppers, reads them out too, for them that can't."

Outside, a clatter of wheels and a vendor's sharp voice — milk or tallow, shouted from a handcart trundling through the wet street, and the innkeeper leaned past him to shut the window against the cold, muttering about the price of candles.

The stew was good, heavy with onion, and the bread still warm through.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.temple_of_the_healing_hand (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.temple_of_the_healing_hand","set":{},"report":{"by":"npc.carter_mistaken","how":"told","where":"on the bell road, where temple brothers might ask after Brann at the lime sheds","turn":33,"minute":11… · fact.asserted {"fact":{"id":"f.t33.m76.d2.1","s":"npc.carter_mistaken","p":"agenda","o":"writes and sends a letter to the Temple of the Healing Hand asking after Brann at the lime sheds","since":{"turn":33,"minute":1102},"until":null,… · fact.asserted {"fact":{"id":"f.t33.m76.d3_2.1","s":"npc.carter_mistaken","p":"plans","o":"loads at dawn, goes east at noon","since":{"turn":33,"minute":1102},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · REJECTED offer:offer  · time +2 (narration) · memory.recorded {"memory":{"id":"m.t33.m76.ep","turn":33,"minute":1104,"text":"Mitre and Key inn: {pc}: \"worth a letter id say *i say between mouthfuls* a bad fever kills slower than no friends at all\"","who":["pc"],"about":["npc.innk… · pulse.outcome {"v":2,"turn":33,"rolled":true,"open":true,"kind":"life","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"reject… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2275,"repaired":false,"deltas":5,"rejected":1}
**Corrections:** ["No price was recorded for letter-writing at the scrivener by the c (the report does not say that this offer binds now): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the carter named no binding total for letter-writing at the scrivener by the corn cross. If the carter means to sell them, the carter says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.alderwatch.mitre_and_key_inn","atName":"Mitre and Key inn","focus":null,"missed":[]}
**State:** loc.alderwatch.mitre_and_key_inn (Mitre and Key inn < Alderwatch) → loc.alderwatch.mitre_and_key_inn (Mitre and Key inn < Alderwatch); d0 18:22 → d0 18:24; gold 111 hp 65 xp 40 lvl 4 → gold 111 hp 65 xp 40 lvl 4; present ["innkeeper[npc.innkeeper_mitre home loc.alderwatch.mitre_and_key_inn]","carter[npc.carter_mistaken]"]
**Player's next observation:** —

## Turn 39 (chat 77/78, reply: narrator)
**Player (via mixed):** *i finish the stew and nod to the carter* good luck with the slate. hope your friend pulls through *i say and head up to my room to sleep*
*HUD:* {"steps":[{"step":"tab-rest","ok":true}],"looks":null,"problem":null}
*intent:* eat, wish him well, go to bed

**Plan:** [[{"seq":1,"type":"go","to":{"new":"my room"},"quote":"head up to my room"},{"seq":2,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","quote":"to sleep"}]]
**Engine lines to narrator:** 1. GOES — to my room, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SLEEPS until morning — resolved by the engine: 816 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: HP 65→120/120, MP 86→144/144; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** "And to you," the carter said, raising the last of his ale. "Guild man." The innkeeper called for Tam to bring a candle, and the thin lad led him up the stairs, past the second landing where someone coughed behind a door, to the third on the left. The bedding smelled of soap and woodsmoke. The bolt shot home with a good solid clack.

He slept the way the tired sleep, dreamless and deep, and woke once in the grey of the small hours to the fiddle gone silent and rain on the shutters, then sank back into the warm dark.

Morning came as light through the shutter gaps and the smell of bread from below. He lay a moment taking stock of himself, and found the stiffness gone out of his leg where the poultice had done its work overnight — the bite site showed only two dry marks now under the wrapping, no heat, no pull when he flexed it. The draught's bitter taste still sat faintly on his tongue, but the fogginess that had ridden him up the stairs last evening had lifted clean away; his head was clear, and mana hummed quiet and full behind his breastbone where it belonged. Whatever the day meant to spend, the well was brimmed.

The city was already up and at it outside — cartwheels, a dog, the temple bells marking the hour somewhere off toward the bell road.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":120,"why":"sleep"} · resource.changed {"id":"pc","resource":"mp","value":144,"full":true,"why":"sleep"}
**World events:** time +816 (sleep) · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t34.m78.ep","turn":34,"minute":1920,"text":"Mitre and Key inn: {pc}: \"*i finish the stew and nod to the carter* good luck with the slate. hope your friend pulls through *i say and head up to my room t… · pulse.outcome {"v":2,"turn":34,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1307,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.mitre_and_key_inn","atName":"Mitre and Key inn","focus":null,"missed":[]}
**State:** loc.alderwatch.mitre_and_key_inn (Mitre and Key inn < Alderwatch) → loc.alderwatch.mitre_and_key_inn (Mitre and Key inn < Alderwatch); d0 18:24 → d1 08:00; gold 111 hp 65 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["innkeeper[npc.innkeeper_mitre home loc.alderwatch.mitre_and_key_inn]","carter[npc.carter_mistaken]"]
**Player's next observation:** —

## Turn 40 (chat 79/80, reply: narrator)
**Player (via mixed):** *i get up and head down to the guild board to take the shepherds lost bell job*
*HUD:* {"steps":[{"step":"quest:quest.the_shepherds_lost_bronze_bell","ok":true}],"looks":[{"hud":["quest:quest.the_shepherds_lost_bronze_bell"],"steps":[{"step":"quest:quest.the_shepherds_lost_bronze_bell","ok":true}]}],"problem":null}
*intent:* take the bell job

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"i get up and head down to the guild board"},{"seq":2,"type":"board.read","rank":null,"quote":"to take the shepherds lost bell job"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY…

**Narrator:** Down the stairs, past the coughing room, to a bowl of porridge with honey at the common table and a nod from the innkeeper, and then he was out into the morning. The rain had moved off in the night; the street smelled of wet thatch and horse, and the temple bells were still ringing the hour somewhere ahead as he made his way through the waking city — a milk cart, two women with baskets, a boy sweeping a door step — to the wide front of the Guild hall, where the counter was already busy.

The board stood along the side wall, as it had yesterday. He found the spot where the shepherd's bell notice had hung and found it empty — the paper gone, a small pin-hole left in the cork. The five notices that remained were the morning's fresh postings: a culling job at Coldford mill, an adder again by the look of it; wild boars troubling the Green Rows orchards, three of them wanted dead and a good purse for it; goblin work at the riverside brick kilns, stamped with a warning that the reported numbers ran past a Novice's level; the temple wardens wanting the upper galleries of Old Crown Catacombs cleared, level one; and a short errand out to an abandoned fold to confirm a boundary stone still stood.

The bell job was nowhere among them.

The nearer of the two clerks, a grey-braided woman with ink on her fingers, glanced up from her ledger as he lingered. "Looking for something that's not there? We paid the bell contract out yesterday — closed and settled. New board's up since first bell." She nodded at the five notices. "Anything there takes your eye, bring the paper to the counter."

At the far end of the hall the fur trader from yesterday was nowhere in sight; two other adventurers, a scarred woman in mail and a young man with a hunting bow, were reading the board at a polite distance, waiting their turn.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.boars_rooting_the_orchard_rows","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.goblins_at_the_riverside_kilns","from":"listed","to":"expired","by":"board"} · quest.status {"id":"quest.clear_old_crown_catacombs_level_1","from":"listed","to":"expired","by":"board"} · quest.created {"quest":{"id":"quest.cull_the_coldford_adder","title":"Cull the Coldford Adder","kind":"guild_contract","client":"Coldford miller","giver":null,"rank":"Novice","level":1,"qtype":"minor","payout_gold":40,"reward":"40 gol… · quest.created {"quest":{"id":"quest.boars_in_the_green_rows","title":"Boars in the Green Rows","kind":"guild_contract","client":"Green Rows orchard keepers","giver":null,"rank":"Novice","level":5,"qtype":"standard","payout_gold":140,"… · quest.created {"quest":{"id":"quest.drive_out_the_kiln_goblins","title":"Drive Out the Kiln Goblins","kind":"guild_contract","client":"Valedorn brickwrights' guild","giver":null,"rank":"Novice","level":9,"qtype":"dangerous","payout_go… · quest.created {"quest":{"id":"quest.clear_the_upper_galleries_of_old_crown_catacombs","title":"Clear the Upper Galleries of Old Crown Catacombs","kind":"guild_contract","client":"temple wardens of Alderwatch","giver":null,"rank":"Novi… · quest.created {"quest":{"id":"quest.check_the_verge_stone_at_old_wrens_fold","title":"Check the Verge Stone at Old Wren's Fold","kind":"guild_contract","client":"Alderwatch commoners' wardens","giver":null,"rank":"Novice","level":…
**World events:** entity.updated {"id":"npc.innkeeper_mitre","set":{"at":"loc.alderwatch.mitre_and_key_inn"}} · entity.updated {"id":"npc.carter_mistaken","set":{"at":"loc.alderwatch.mitre_and_key_inn"}} · moved → loc.alderwatch.guild_hall · time +15 (travel) · scene.entered {"id":"npc.guild_clerk_ald","band":null} · REJECTED answer:schema  · REJECTED quest.detail:schema  · REJECTED person.new:ambient  · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t35.m80.ep","turn":35,"minute":1935,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i get up and head down to the guild board to take the shepherds lost bell job*\"","who":["pc"],"about":["npc.gu… · pulse.outcome {"v":2,"turn":35,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2096,"repaired":false,"deltas":3,"rejected":4}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.mitre_and_key_inn (Mitre and Key inn < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 08:00 → d1 08:15; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["clerk[npc.guild_clerk_ald home loc.alderwatch.guild_hall]"]
**Player's next observation:** the bell job was already taken and paid out before i got to it

## Turn 41 (chat 81/82, reply: narrator)
**Player (via mixed):** *i take the coldford adder paper to the counter* this one then *i say and hand it over*
*HUD:* {"steps":[{"step":"quest:quest.cull_the_coldford_adder","ok":true}],"looks":null,"problem":null}
*intent:* take the adder culling job

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_the_coldford_adder","quote":"this one then *i say and hand it over*"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull the Coldford Adder" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown adder kind, level 1+, killed in his fights anywhere in Alderwatch countryside; the notice's adder at Coldford mill yard, a half-hour east of Alderwatch is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (40 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the paper, read it without hurry, and looked at him a moment. "Coldford again? You've a fondness for that mill yard." She drew the ledger toward her and wrote his name against the line in a small neat hand. "Well. Grown adder, any in the countryside round about — the mill's only where the last one was seen. Half hour east on the Ford road, you know the way."

She stamped the slip, blew on the ink, and slid it across the scarred oak. The Guild seal sat dull grey at the bottom of the paper, not yet lit.

"That's yours. Seal shows ready when the work's done — bring the slip back and the desk pays out the forty." She glanced past his shoulder at the pair still waiting at the board. "Go careful this time. Last one cost you a leg, by the looks of that wrapping."

Behind him the scarred woman in mail peeled the boar notice off the cork and carried it to the counter's far end with her hand out to the second clerk.

The morning coming through the tall windows put a pale stripe across the floor, and the hall smelled of tallow and old paper. His new slip sat warm in his hand, seal downward.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_the_coldford_adder","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_the_coldford_adder","name":"Guild contract slip: Cull the Coldford Adder","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.cull_t…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_the_coldford_adder","s":"pc","p":"accepted_contract","o":"Cull the Coldford Adder","since":{"turn":36,"minute":1935},"until":null,"visibility":"public","importance":0.7,"hard":fals… · knowledge.gained {"who":"npc.guild_clerk_ald","about":"f.pc.accepted.quest.cull_the_coldford_adder","stance":"knows","source":"witnessed","turn":36,"minute":1935} · REJECTED listing.gone:board_stable_player  · fact.asserted {"fact":{"id":"f.t36.m82.d4.1","s":"npc.guild_clerk_ald","p":"voice","o":"slow, unhurried manner; small neat ledger hand","since":{"turn":36,"minute":1935},"until":null,"visibility":"public","importance":0.5,"hard":false… · scene.awareness {"id":"npc.guild_clerk_ald","level":"aware"} · memory.recorded {"memory":{"id":"m.t36.m82.ep","turn":36,"minute":1935,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i take the coldford adder paper to the counter* this one then *i say and hand it over*\"","who":["pc"],"about":… · pulse.outcome {"v":2,"turn":36,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2046,"repaired":false,"deltas":3,"rejected":1}
**Corrections:** ["The Guild listing \"Boars in the Green Rows\" remains AVAILABLE to Alaric for this Guild day; another adventurer taking work in the background does not remove one of his five daily choices."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 08:15 → d1 08:15; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["clerk[npc.guild_clerk_ald home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 42 (chat 83/84, reply: narrator)
**Player (via mixed):** *i nod to the clerk and take the slip* same mill road then. ill go careful
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* set out east toward Coldford

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_the_coldford_adder","quote":"*i nod to the clerk and take the slip*"},{"seq":2,"type":"intent.set","goal":"head to the Coldford mill road, going careful","to":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch","quote":"same mill road then. ill go careful"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — "Cull the Coldford Adder" is already his. / 2. GOAL NOTED — "head to the Coldford mill road, going careful" (Coldford mill yard, a half-hour east of Alderwatch): his own decision, remembered; nothing happens until he acts on it.

**Narrator:** "Mind you do," the clerk said, already reading down her ledger again. Behind him the young man with the hunting bow reached for the verge-stone notice and thought better of it, hand hovering, then took it anyway.

Alaric pushed the slip into his pouch with the last one's ghost still on it, and went out.

The Guild steps were warm already in the morning sun. Below them the street ran with early life — a brewer's dray, straw shed from a load, a woman beating a rug over a rail with the regular patience of long habit. The smell of the tallow hall gave way to horse and hot bread and somewhere the ring of a smith's hammer starting its day. Two temple bells together marked the quarter hour, and a sparrow dropped off the eaves and went over the cobbles in a whirl of wing.

The Ford road lay east, past the hay market and the last of the houses, a half-hour's walk to the mill yard where he'd bled on the stones yesterday. It would still be there this afternoon as well as this morning. The city waited around him, bright and busy, going about its business.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t37.m84.ep","turn":37,"minute":1935,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i nod to the clerk and take the slip* same mill road then. ill go careful\"","who":["pc"],"about":["npc.guild_c… · pulse.outcome {"v":2,"turn":37,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":773,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 08:15 → d1 08:15; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["clerk[npc.guild_clerk_ald home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 43 (chat 85/86, reply: narrator)
**Player (via text):** *i head east along the ford road toward the mill yard*
*HUD:* {"steps":[],"looks":[{"hud":["tab-travel"],"steps":[{"step":"tab-travel","ok":true}]},{"hud":["travel:go:loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard:"],"steps":[{"step":"travel:go:loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard:","ok":true}]},{"hud":["travel:go:loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard"],"steps":[{"step":"travel:go:loc.alderwatch.umland.coldf…
*intent:* travel to the mill yard

**Plan:** []
**Engine lines to narrator:** 1. GOES — toward Coldford mill yard: on the way something stops him (THE ROAD below); Coldford mill yard is not reached in this reply, and nothing of his later steps happens. Leave the next movement to Alaric.

**Narrator:** The hay market was loud with morning bargaining — a drover shouting the price of second-cut over his fence of folded arms — and then the houses thinned and the city let him go. The Ford road ran out east between hedgerows still dripping from yesterday's rain, the ditches full and chuckling, larks somewhere high over the barley. His leg held up well enough; the fang-marks pulled only when the road tilted, and the poultice under the wrapping smelled of crushed thyme and something sharper.

The mill came into view across the flat a good half-hour on, its wheel turning slow and dark — and short of it, where the road dipped toward the ford, the way was blocked.

A culvert under the road had given out. Yesterday's rain had found some weakness in the old stonework and drunk through it: the whole dip was a brown pond now, water spreading wide over the roadbed and standing a foot deep across it, opaque as stirred clay. The ford itself was worse — what had been a crossing of flat stones was a boiling little rapid pouring through the collapse, dragging twigs and a fence rail and spinning them under. On the far side the road climbed away toward the mill yard, close enough now to see the miller's grey cat on the wall.

A two-wheeled cart stood stopped at the near edge of the water, a thin man in a wheelwright's leathers standing at its shafts, leaning out over the flood and pulling his beard. He glanced back as Alaric came up the bank.

"Northeast crossing's the same, so I'm told, and back through Alderwatch you've lost your morning," he said, jerking his chin at the water. "Third time this culvert's gone. Mind," and he pointed, "see where the roadbed's been cut under on the left there? Crumbled away to nothing under the surface. A man could walk in chest-deep easy and find no road under his boot."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.umland · moved → undefined · time +30 (travel) · entity+ npc.wheelwright_ford wheelwright thin man in a wheelwright's leathers, … · scene.entered {"id":"npc.wheelwright_ford","band":null} · fact.asserted {"fact":{"id":"f.npc_wheelwright_ford.occupation.b26eb865.t38","s":"npc.wheelwright_ford","p":"occupation","o":"wheelwright","since":{"turn":38,"minute":1965},"until":null,"visibility":"public","importance":0.5,"hard":fa… · fact.asserted {"fact":{"id":"f.t38.m86.d6_3.1","s":"npc.wheelwright_ford","p":"agenda","o":"stuck at the flooded ford with his cart","since":{"turn":38,"minute":1965},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · fact.asserted {"fact":{"id":"f.t38.m86.d7_4.1","s":"npc.wheelwright_ford","p":"warned","o":"the culvert has failed a third time and the roadbed is undercut on the left; the northeast crossing is blocked too, he's told","since":{"turn"… · memory.recorded {"memory":{"id":"m.t38.m86.d8_5.1","turn":38,"minute":1965,"text":"Shared the stuck morning at the flooded ford east of Alderwatch","who":["npc.wheelwright_ford"],"witnesses":["pc","npc.wheelwright_ford"],"seen":["pc","n… · thread.set {"thread":{"id":"thread.t38.1","text":"The Ford road culvert east of Alderwatch has collapsed a third time; ford flooded, northeast crossing blocked too, travel toward Coldford mill yard stopped","kind":"threat","status"… · knowledge.gained {"who":"npc.wheelwright_ford","about":"f.pc.appearance","stance":"knows","source"…
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[{"to":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","name":"Coldford mill yard","cls":"halt","told":false,"partial":"loc.alderwatch.umland"}]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d1 08:15 → d1 08:45; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["wheelwright[npc.wheelwright_ford]"]
**Player's next observation:** —

## Turn 44 (chat 87/88, reply: narrator)
**Player (via text):** *i look at the flooded ford* so no way across to the mill at all? *i ask the wheelwright* whats the shallowest spot, maybe i can wade it
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* find a way across to the mill yard

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The wheelwright squinted out over the brown water, taking his time about it, the way a man does when the answer costs him.

"Wade it? Maybe. Not there, mind." He pointed again at the left-hand side, where the current ran quickest over the collapse. "Roadbed's gone there — you'd go in easy and drop to your neck in the hole underneath. No." He walked a few paces along the near edge, boots squelching in the saturated grass, and stopped where the flood spread widest and slowest, running shallow over what had been the field's corner rather than the road itself. "Here's your best of it. Broad and flat, water over the ankle, maybe the shin, and ground under you the whole way — old pasture, not the roadbed. But it swings you wide, see, and by the far side you're a hundred paces below the ford with the current pulling at your knees the last stretch. Stronger than it looks, water like that."

He straightened up and looked Alaric over — the staff, the wrappings on the leg — without any particular judgement in it.

"I'll tell you what I told the miller's boy before he turned back. On foot, light, you might manage it. With a cart and forty stone of iron tyres?" He spat thoughtfully into the flood. "I'm for back to town and the long way south by the bridge, and a word with the road-reeve about this culvert, which is the third time, third."

Somewhere out in the middle of the flood a fence rail swung past, turned slowly in the current, and grounded itself in the shallows with a small knocking sound. The water kept coming down off the fields, brown and patient, and the mill wheel on the far side turned and turned, dark and unhurried.

The wheelwright glanced back at him. "You're for the mill, then, not just admiring the view? Fair enough. But if you're wading, keep to the broad shallows there and don't trust the roadbed on the left, however flat it looks. Dead men don't cull whatever it is they're after."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t39.m88.d2.1","s":"npc.wheelwright_ford","p":"agenda","o":"reports the culvert collapse to the road-reeve and takes the long way south by the bridge","since":{"turn":39,"minute":1965},"until":null,"visib… · memory.recorded {"memory":{"id":"m.t39.m88.d3_2.1","turn":39,"minute":1965,"text":"The wheelwright warned {pc} against the collapsed roadbed at the ford and showed him the broad shallows, telling him what he told the miller's boy who tu… · memory.recorded {"memory":{"id":"m.t39.m88.ep","turn":39,"minute":1965,"text":"On the way to Coldford mill yard: {pc}: \"*i look at the flooded ford* so no way across to the mill at all? *i ask the wheelwright* whats the shallowest spot… · pulse.outcome {"v":2,"turn":39,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1822,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d1 08:45 → d1 08:45; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["wheelwright[npc.wheelwright_ford]"]
**Player's next observation:** —

## Turn 45 (chat 89/90, reply: narrator)
**Player (via text):** thanks *i say and roll up my wrappings above the knee* right then, the broad shallows it is *i wade in, keeping off the roadbed like he said*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* wade the ford toward the mill yard

**Plan (repaired):** [[{"seq":1,"type":"journey.continue","quote":"right then, the broad shallows it is *i wade in, keeping off the roadbed like he said*"},{"seq":2,"type":"attempt","feature":"feat.1","aim":"pass","approach":"wading the broad shallows, keeping off the roadbed","stat":"VIT","tool":null,"possible":null,"needs":1,"quote":"i wade in, keeping off the roadbed like he said"}],[{"seq":1,"type":"journey.continue","quote":"right then, the broad shallows it is *i wade in, keeping off the roadbed like he said*"},{"seq":2,"type":"attempt","feature":"feat.1","aim":"pass","approach":"wading the broad shallows, keeping off the roadbed","stat":"VIT","tool":null,"possible":null,"quote":"i wade in, keeping off the roadbed like he said"}]]
**Engine lines to narrator:** 1. CONTINUES — toward Coldford mill yard, his own goal "reach Coldford mill yard" (the story decides how far he gets and whether he arrives; it does not move him further than this message does). He set off saying "I go to Coldford mill yard": that is still his way. / 2. NOT DONE — "i wade in, keeping off the roadbed like he said": the earlier journey has not arrived yet. Perform this action after confirmed arrival; no local check, payment or activity time was booked.

**Narrator:** The last stretch of road came up slow, the flood growing in the dip ahead with every step until it filled the whole hollow, brown and broad and moving. The wheelwright hadn't managed his turn-around yet; his cart stood where it had, shafts still pointed at the water, and he was crouched at the verge prying at something with a small iron bar — a stone from the roadbed's broken edge, testing how far the damage ran.

He heard boots on the wet grass and straightened up.

"Back already?" Then he saw the wrappings and the staff and nodded slowly, as if something had been confirmed. "No — you're the one going through. Well." He stepped aside from the edge, bars in hand, and gestured at the wide slow sheet of water running over the old pasture corner. "That's your door, then. Ankle to the shin most of the way, knees at the end. Keep wide of the left, keep wide of anything that looks like road, and don't stop in the middle whatever happens — the cold will argue with you, and the current will agree."

The cat on the far mill wall had come down to watch the water. Beyond it the mill yard lay quiet in the morning sun, woodstacks and outbuildings and the slow dark wheel, no more than two hundred paces off — a distance that had never looked longer.

The water at Alaric's boots ran clear over the flooded grass, an inch deep and cold, thickening to brown a few paces out. Somewhere upstream the culvert poured its broken roar under the road.

The wheelwright watched him at the edge and pulled his beard. "You'll want that leg up out of the chill as much as you can manage," he offered. "Wading's hard on a wrapped wound."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → undefined · time +25 (travel) · REJECTED answer:schema  · REJECTED expected:met_without_arrival  · memory.recorded {"memory":{"id":"m.t40.m90.ep","turn":40,"minute":1990,"text":"On the way to Coldford mill yard: {pc}: \"thanks *i say and roll up my wrappings above the knee* right then, the broad shallows it is *i wade in, keeping off… · pulse.outcome {"v":2,"turn":40,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2399,"repaired":false,"deltas":2,"rejected":2,"moves":{"halt":1}}
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[{"to":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","name":"Coldford mill yard","cls":"halt","told":false}]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d1 08:45 → d1 09:10; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["wheelwright[npc.wheelwright_ford]"]
**Player's next observation:** —

## Turn 46 (chat 91/92, reply: narrator)
**Player (via mixed):** *i nod to the wheelwright* wish me luck then *i say and check the travel panel for the mill yard*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* find travel control to the mill yard

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Luck," the wheelwright said, and meant it, and went back to prying at the roadbed's broken edge.

The panel gave him back the same answer the water did: no road that way. No route ran through the flooded ford — the travel listing showed the mill yard beyond it, and between him and it, nothing booked, nothing offered. The crossing itself was the road, and the road was under a foot of brown water with a hole where its left side used to be.

So it came down to boots and cold water, the way the wheelwright had described: the broad shallows over the old pasture corner, wide of the left, no stopping in the middle.

The first steps were easy enough — an inch of clear water over the flooded grass, the cold biting at his ankles through his boots. Ten paces out it thickened to brown and climbed to the shin, and the pull of it leaned at his legs like a hand meaning business. The culvert's broken roar came faintly from the left, where the roadbed ran under the flood. Where the water slid over the buried road the surface was smoother, deceptively flat; where it ran over the old pasture it wrinkled and chuckled over the grass beneath, and that wrinkling was his ground.

Halfway across, the wheelwright's cart creaked behind him — turning around at last, slow and careful on the wet verge.

The far bank drew no closer quickly. The current built the way the thin man had promised, and by the last stretch it had his knees and a good deal of his attention, dragging at each step as he cut diagonally down through it, a hundred paces of cold argument between him and the mill wall where the grey cat sat washing its paw in the sun.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t41.m92.d2.1","s":"travel panel","p":"shows","o":"no road or route through the flooded ford to the mill yard; the crossing itself is the way","since":{"turn":41,"minute":1990},"until":null,"visibility":"… · memory.recorded {"memory":{"id":"m.t41.m92.ep","turn":41,"minute":1990,"text":"On the way to Coldford mill yard: {pc}: \"*i nod to the wheelwright* wish me luck then *i say and check the travel panel for the mill yard*\"","who":["pc"],"… · pulse.outcome {"v":2,"turn":41,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1718,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d1 09:10 → d1 09:10; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["wheelwright[npc.wheelwright_ford]"]
**Player's next observation:** —

## Turn 47 (chat 93/94, reply: narrator)
**Player (via text):** *i keep wading, cutting down through the current toward the mill wall*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* finish the crossing

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the mill wall"},"relation":"approach","quote":"i keep wading, cutting down through the current toward the mill wall"}]]
**Engine lines to narrator:** 1. MOVES — to the mill wall, within Alderwatch countryside: he stays at Alderwatch countryside; no other place is reached by this step.

**Narrator:** The last stretch was the worst of it. The current had his knees proper now and leaned on him with the whole weight of the flooded fields behind it, and he cut across it at a slant the way a man wades rather than fights, letting the water carry him a little further down each step. His staff stayed free of the water in one fist; the other he kept out from his body for balance, and the cold worked up through the wrappings and set his teeth going. Then the bottom rose to meet him — gravel and firm mud, the water dropping to his shins, his knees, his thighs — and he came out of the flood below the mill wall in the sun, streaming, the whole of the crossing done.

The grey cat looked at him from its wall with vast unconcern and went back to washing.

He stood a moment on the mill's own bank, water running out of his boot tops into the grass. Behind him the wheelwright's cart creaked slowly around on the far verge; ahead the mill yard lay open past the wall, woodstacks and outbuildings and the turning wheel, and the noise of it came to him soft and rhythmic over the water-meadow.

A few paces along the near bank, where the flood had lately dropped, something pale lay snagged in a bent fence hurdle — a drowned ewe, bloated and stiff, wedged where the current had shoved it. Wool had come off it in patches, drifting in grey clumps along the shallows. Flies had found it already. The culvert's flood had doubtless caught it on its way down from some upstream field and dumped it here against the fence, and the smell of it would get no better in the sun.

The mill wall was an easy ten paces off, the yard beyond it, and the ewe lay directly on his way along the bank.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t42.m94.d1.1","s":"the near bank below the Coldford mill wall","p":"has","o":"a drowned ewe snagged in a bent fence hurdle, fouling the shallows","since":{"turn":42,"minute":1990},"until":null,"visibilit… · memory.recorded {"memory":{"id":"m.t42.m94.ep","turn":42,"minute":1990,"text":"On the way to Coldford mill yard: {pc}: \"*i keep wading, cutting down through the current toward the mill wall*\"","who":["pc"],"about":["npc.wheelwright_fo… · pulse.outcome {"v":2,"turn":42,"rolled":true,"open":true,"kind":"trace","narrated":"none","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejecte… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1823,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d1 09:10 → d1 09:10; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["wheelwright[npc.wheelwright_ford]"]
**Player's next observation:** still shown as on the way after the crossing

## Turn 48 (chat 95/96, reply: narrator)
**Player (via text):** *i wring out my wrappings, give the ewe a wide berth and head through the mill wall into the yard*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* enter the mill yard

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","after":null,"guide":null,"alone":true,"quote":"i wring out my wrappings, give the ewe a wide berth and head through the mill wall into the yard"}]]
**Engine lines to narrator:** 1. GOES — to Coldford mill yard: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He wrung the wrappings out above his knee, both hands twisting the vinegar-soaked cloth until brown water ran off it in ropes, and tied them back down snug over the wound. Then he gave the ewe its ten paces of respectful distance — the flies and the smell saw to that anyway — and went up the bank along the mill wall.

The wall's shadow was cool and the stones still held last night's damp. He came around through a gap in the hedge and into the yard proper, and the crossing fell behind him like a bad night.

The mill was awake. The wheel turned slow and heavy in its race, and inside, the grind and thump of the stones came through the timbers. Woodsmoke, flour dust, oil and wet sawdust hung in the still morning air. The woodpile along the east wall stood where it stood — one stack shorter now, a gap in its middle where a nest had been torn out, the ground below it still carrying the pale smear and smell of a serpent's passing. Nobody had swept that.

The yard's other life went on regardless: hens scrapping near the sluice, a mule dozing in harness by the cart shed, sacks of grist stacked on the loading step with a boy's chalk numbers on their butts. At the far end, through the open doors of the millhouse, a big shape in an oil apron moved among the sacks, hauling one upright by its ears and turning it, unhurried, in and in.

Dredge had not looked out yet. The millwheel's noise had him; a man could stand in the middle of the yard for a minute or an hour before the miller knew anyone had come.

The woodpile waited along the east wall, and the millhouse doors stood open across the yard, and both were his to choose.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.wheelwright_ford","set":{"at":"loc.alderwatch.umland"}} · moved → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard · scene.entered {"id":"npc.dredge","band":null} · time +60 (travel) · thread.set {"thread":{"id":"thread.t38.1","text":"Fresh sign at Coldford mill yard: a gap torn out of the woodpile nest, ground below carrying the pale smear and smell of a serpent's passing, unswept","kind":"threat","status":"open… · memory.recorded {"memory":{"id":"m.t43.m96.ep","turn":43,"minute":2050,"text":"Coldford mill yard: {pc}: \"*i wring out my wrappings, give the ewe a wide berth and head through the mill wall into the yard*\"","who":["pc"],"about":["npc.… · pulse.outcome {"v":2,"turn":43,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2269,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d1 09:10 → d1 10:10; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["Dredge[npc.dredge]"]
**Player's next observation:** —

## Turn 49 (chat 97/98, reply: narrator)
**Player (via text):** *i cross the yard to the millhouse doors and call in* morning. im looking for the miller, name alaric
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* greet the miller, look for the adder trail

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the millhouse doors"},"quote":"i cross the yard to the millhouse doors"}]]
**Engine lines to narrator:** 1. MOVES — to the millhouse doors, within Coldford mill yard: he stays at Coldford mill yard; no other place is reached by this step.

**Narrator:** The sacks went quiet. A pause, then the grind of the stones faded behind a door somewhere, and the big shape in the oil apron straightened up and came out through the flour dust into the daylight of the doorway.

"Well now." Dredge had a sack of grist on one shoulder he had evidently not put down yet, and he shifted it with the ease of a man who hoisted them for a living. He looked Alaric up and down — the wet boots, the soaked hem, the wrappings at the knee. "The temple man. Back already? How's the leg?"

He tilted his head at the water streaming off him. "And you didn't tell me you'd swum the ford."

He came a step out into the yard and hefted the sack back onto his shoulder properly. "I had a boy come by two days back saying the ford road's under a man's height of water. Turned him round myself. Waded it, did you?" A short laugh. "Well. Alaric, is it." He said the name as if testing its weight. "Dredge. You met me at a bad hour yesterday and I fed you bread anyway. Come in off the wet — there's a fire in the hearth and my wife's baking this morning. You can drip on somebody else's floor."

He stepped back into the doorway, holding it with his hip, the sack still on his shoulder, and waited to see whether the stranger would come in.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED learn:world_rule  · fact.asserted {"fact":{"id":"f.t44.m98.d3_2.1","s":"ford road near Coldford","p":"flooded","o":"under a man's height of water, reported two days back","since":{"turn":44,"minute":2050},"until":null,"visibility":"public","importance":0… · time +1 (narration) · memory.recorded {"memory":{"id":"m.t44.m98.ep","turn":44,"minute":2051,"text":"Coldford mill yard: {pc}: \"*i cross the yard to the millhouse doors and call in* morning. im looking for the miller, name alaric\"","who":["pc"],"about":["n… · pulse.outcome {"v":2,"turn":44,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1758,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d1 10:10 → d1 10:11; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["Dredge[npc.dredge]"]
**Player's next observation:** —

## Turn 50 (chat 99/100, reply: narrator)
**Player (via text):** *i come in and nod toward the east wall* that nest in your woodpile is fresh
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* ask about the adder sign

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"inside the mill"},"relation":"enter","quote":"i come in"}]]
**Engine lines to narrator:** 1. MOVES — to inside the mill, within Coldford mill yard: he stays at Coldford mill yard; no other place is reached by this step.

**Narrator:** The millhouse swallowed him into warmth. The hearth threw a low, steady heat across the room, bread smell thick in the air, and a broad red-faced woman at the oven end looked round from her kneading trough and gave the dripping stranger a look that was half welcome, half pity for the floor. Dredge dumped his sack onto the pile by the wall and shut the door behind them both.

"Fresh, is it." He said it flat, and the good humour dropped out of his voice like a stone down a well. He crossed to the window that faced east along the wall, flour to the elbows, and looked out at the woodstack a moment. "That one in the pile's dead. Watched it die yesterday, on my own bloody step — that lad there put a bolt through it." He jerked his chin at Alaric. "I dragged the carcass off to the midden myself. Saw the nest with my own eyes, all torn out."

He turned round, and the worry on him was plain now, the flour and the big hands notwithstanding.

"Fresh means there's another one. Or she'd a mate." He rubbed the flour off one hand onto the apron, buying time. "Nesta," he said to the woman, "the boy's not to go near the woodpile, and that's an end of it. Nor the hens' run, it backs on the same wall."

The woman had gone still at the trough, hands deep in dough. "Third time this year," she said to nobody in particular.

Dredge came back toward the hearth, lowering his voice as if the walls had opinions. "You've been at adders before, I take it, the way you stood yesterday. What would it cost me — to have a man walk the wall proper and see what's took up residence? Only I can't have that thing under my boy's window." He stopped himself, held up a hand. "Nay — you're dripping wet and you've not sat down. Sit. Bread's on the board. Talk after."

He pushed the bench at the hearth an inch out with his foot, and waited.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.nesta Nesta · scene.entered {"id":"npc.nesta","band":null} · fact.asserted {"fact":{"id":"f.npc_nesta.occupation.be5eee02.t45","s":"npc.nesta","p":"occupation","o":"baker","since":{"turn":45,"minute":2051},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrat… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t38.1","text":"Fresh sign at Coldford mill yard: a gap torn out of the woodpile nest, ground b…","kind":"threat","status":"open","since":{"turn":38,"minute":1965},"updated":{"turn":45,"minute":205… · fact.asserted {"fact":{"id":"f.t45.m100.d5_3.1","s":"npc.nesta","p":"noted_adder_recurrence","o":"third adder visit to the mill wall this year","since":{"turn":45,"minute":2051},"until":null,"visibility":"public","importance":0.5,"har… · time +2 (narration) · knowledge.gained {"who":"npc.nesta","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":45,"minute":2053} · memory.recorded {"memory":{"id":"m.t45.seen.npc.nesta","turn":45,"minute":2053,"text":"first saw {pc} at Coldford mill yard","who":["npc.nesta","pc"],"witnesses":["npc.nesta"],"seen":["npc.nesta"],"location":"realm.valedorn_crown","plac… · memory.recorded {"memory":{"id":"m.t45.m100.ep","turn":45,"minute":2053,"text":"Coldford mill yard: {pc}: \"*i come in and nod toward the east wall* that nest in your woodpile is fresh\"","who":["pc"],"about":["npc.dredge","npc.nesta"],… · pulse.outcome {"v":2,"turn":45,"rolled":true,"o…
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d1 10:11 → d1 10:13; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["Dredge[npc.dredge]","Nesta[npc.nesta]"]
**Player's next observation:** —

## Turn 51 (chat 101/102, reply: narrator)
**Player (via text):** *i sit and take the bread* ill walk the wall and see what took residence. whats it worth to you
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* negotiate reward

**Plan:** [[{"seq":1,"type":"other","what":"sits and takes the bread","quote":"i sit and take the bread"}]]
**Engine lines to narrator:** 1. DOES — "i sit and take the bread": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** Dredge sat down opposite him, the bench groaning under him, and watched him take the bread with an appraising eye before he answered.

"Worth." He chewed on the word like grist. "Straight to it. Well, I like a man who names his price." He wiped both hands slow on the apron. "I'll tell you what it's worth to me and you say if it's fair. Yesterday's one was thick as my forearm and fast as a whip — and there's a lad of six sleeps twenty feet from that wall. My wife hasn't let him out the door alone since spring."

He held up a thumb. "Ten gold to walk the wall and tell me straight what's nesting there. Twenty if you kill it and drag it off my property like the last. That's not Guild coin, mind — that's mill coin, mine, out of my own purse." He nodded at the bread in Alaric's hand. "Eat while you talk. And if ten's not enough, name your number and don't be shy about it. A man who haggles politely I can deal with. A man who takes offence does his walking elsewhere."

Nesta had come round the trough with the dough still on her forearms and set a mug of something hot by his elbow — not asked for, just set down. She stayed standing, looking at her husband, then at the stranger.

"Tell him about the hens," she said.

Dredge sighed. "Aye. Two gone this fortnight. Pulled feathers and a wet drag-mark through the gate gap — that's not a fox, that's a snake working the run. And it's the third time this year we've had one take up at that wall. There's something about the mill, the warmth of the stones maybe, or the grain-mice." He spread his big hands. "Kill one and next spring there's another. I'm getting too old to fight them myself, and the last man I had look at it charged me three gold to say 'there's no adder here' and left his lantern behind."

He leaned back. "So. Ten to look, twenty to kill. Say your piece."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t102.mug_of_something_hot","name":"mug of something hot","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_ald…
**World events:** thread.set {"thread":{"id":"thread.t46.1","text":"Dredge's offer from his own purse (mill coin, not Guild): ten gold to walk the wall and tell him straight what's nesting there, twenty if Alaric kills it and drags it off his proper… · fact.asserted {"fact":{"id":"f.t46.m102.d4_2.1","s":"npc.dredge","p":"offers","o":"ten gold to scout the mill wall, twenty to kill and drag off the adder, from his own purse, open to haggling","since":{"turn":46,"minute":2053},"until"… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t46.m102.d5_3.1","turn":46,"minute":2053,"text":"approves of a man who names his price and haggles politely","who":["npc.dredge"],"witnesses":["pc","npc.dredge"],"seen":["pc","npc.dredge"],"location":"… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t46.m102.d6_4.1","turn":46,"minute":2053,"text":"set a hot mug by the stranger unasked and pressed the hens' tale on him","who":["npc.nesta"],"witnesses":["pc","npc.nesta"],"seen":["pc","npc.nesta"],"l… · memory.recorded {"memory":{"id":"m.t46.m102.ep","turn":46,"minute":2053,"text":"Coldford mill yard: {pc}: \"*i sit and take the bread* ill walk the wall and see what took residence. whats it worth to you\"","who":["pc"],"about":["npc.dr… · pulse.outcome {"v":2,"turn":46,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"…
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d1 10:13 → d1 10:13; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["Dredge[npc.dredge]","Nesta[npc.nesta]"]
**Player's next observation:** hud quest tab says Cull the Coldford Adder already active, 0/1 — but the board tab still lists it as an offer to accept.

## Turn 52 (chat 103/104, reply: narrator)
**Player (via text):** *i take the bread and the mug* fair enough. twenty if its dead, ten if its just a look. deal *i say and dry my boots by the fire first, then ill walk the wall*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* accept the millers offer, then walk the wall

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"drying my boots by the fire","minutes":null,"until":null,"quote":"i say and dry my boots by the fire first"},{"seq":2,"type":"go","to":{"scene":"the mill wall"},"after":"drying my boots by the fire","guide":null,"alone":null,"quote":"then ill walk the wall"}]]
**Engine lines to narrator:** 1. WAITS drying my boots by the fire for a while (at most 120 minutes; the story decides how long it takes and what it yields). / 2. MOVES — to the mill wall, within Coldford mill yard: he stays at Coldford mill yard; no other place is reached by this step.

**Narrator:** "Done, then." Dredge put out a hand big enough to swallow Alaric's whole and shook it once, matter-of-fact. "Boots first. No sense wading the muck in wet leather."

The drying took the better part of an hour. Nobody hurried him. Dredge went back to the stones and the noise of the mill resumed through the wall, a steady heartbeat of grind and splash; Nesta pushed half a second loaf at him when she thought he wasn't looking, and asked questions sideways while she worked — where was he from, was the leg mending, had he really eaten yesterday's adder. She seemed to approve of the answer to that last one.

Then the boots steamed and stiffened, and the yard was waiting.

The morning had brightened while he sat. The east wall ran the length of the yard, stone at the base, timber above, and along its foot lay the woodpile — split oak stacked chest-high, sun-warmed on its south face, with the mouse-runs quiet in the grass at its edge. The torn nest stood out plainly where yesterday's carcass had been dragged away: a hollow in the stack's lower tiers, packed with shredded bark and dry grass, the gap in it wide as a man's forearm and the ground below freshly worked over, small prints everywhere like something had come back to look at its ruined house.

The hens' run began twenty feet along, paling fence and a sagging gate, and at the gate gap the mud held the drag-mark Dredge had described — a smooth channel through the feathers, worn by a body gone the same way twice.

Farther along, where the woodpile met the wall's corner, the grass lay flattened in a broad snake-width swath, and at the end of it, half in the sun on a flat stone, a head was lifted and still — thick, scaled, forked tongue tasting the air, a body behind it that went back into the shadow of the stacks and kept going.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t104.half_a_loaf_of_bread","name":"half a loaf of bread","kind":"resource","stack":true,"qty":1,"unit":"portion","use":"food","fresh_until":4933,"holder":{"entity":"npc.nesta"},"marks":[],"for_quests… · object.moved {"id":"obj.t104.half_a_loaf_of_bread","to":{"entity":"pc"}}
**World events:** REJECTED answer:schema  · REJECTED thread:schema  · overreach.noted {"kind":"take","what":"the bread and the mug of something hot, taken without a booked pick-up"} · entity+ mon.adderwall thick scaled serpent basking half in the adder.wal… · scene.entered {"id":"mon.adderwall","band":null} · entity.updated {"id":"mon.adderwall","set":{"habitat":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch","life_stage":"adult"}} · entity.updated {"id":"mon.adderwall","set":{"threat":false}} · entity.updated {"id":"mon.adderwall","set":{"anchor":"serpent","profile":{"model":"creature","anchor":"serpent","body_plan":"Serpent / snake-like","level":1,"rank":"F","type":"normal","max_hp":20,"atk":8,"def":0,"mdef":1,"init":11,"att… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t38.1","text":"Fresh sign confirmed at the mill yard woodpile, and the adder itself found basking at the wall's corner, its body back in the shadow of the stacks","kind":"threat","status":"open","… · thread.set {"thread":{"id":"thread.t46.1","text":"Dredge's offer from his own purse (mill coin, not Guild): ten gold to walk the wall and tell him straight what's nesting there, twenty if Alaric kills it and drags it off his proper… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t47.m104.d11_4.1","turn":47,"minute":2053,"text":"Nesta pushed {pc} half a second loaf unasked and asked sideways questions about his home, his mending leg and yeste…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the bread and the mug of something hot, taken without a booked pick-up); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d1 10:13 → d1 11:13; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["Dredge[npc.dredge]","Nesta[npc.nesta]","thick scaled serpent basking half in the*[mon.adderwall]"]
**Player's next observation:** the engine note again says the item pickup wasnt booked, only the bread was given

## Turn 53 (chat 105/106, reply: narrator)
**Player (via text):** *i set the mug down, circle wide through the grass and loose a firebolt at the adders head*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* attack the adder

**Plan:** [[{"seq":1,"type":"use_skill","skill":{"new":"firebolt"},"target":"mon.adderwall","quote":"loose a firebolt at the adders head"}]]
**Engine lines to narrator:** 

**Narrator:** The mug went down on the bench, and Alaric went out through the yard's gate and back in around the field side, wide of the woodpile, grass up to his shins and still cold with the damp of the morning. The mill's grind covered his steps. The adder did not turn — the head stayed lifted on the flat stone, tongue flicking at whatever the wind carried off the yard, the great length of it vanishing back under the stack's shadow where the eye could not follow it.

Twenty feet along, a hen clucked behind the paling fence, oblivious. The drag-mark in the gate gap mud sat dry and pale now, two days' old at most.

The stone was an easy walk off — ten paces through open grass, no cover between, nothing to stand behind. The adder's body somewhere beneath the woodpile's shadowed end, buried in oak and bark where a bolt or a blade would reach it only through the stacks themselves. The head watched the yard without eyes for the man flattening grass slowly at the field's edge.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.adderwall","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t48.m106.d2_2.1","s":"mon.adderwall","p":"presence","o":"head lifted on the flat stone, body buried under the woodpile shadow","since":{"turn":48,"minute":2113},"until":null,"visibility":"public","import… · fact.asserted {"fact":{"id":"f.t48.m106.d3_3.1","s":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford","p":"drag_mark","o":"dry and pale, two days' old at most","since":{"turn":48,"minute":2113},"until"… · memory.recorded {"memory":{"id":"m.t48.m106.ep","turn":48,"minute":2113,"text":"Coldford mill yard: {pc}: \"*i set the mug down, circle wide through the grass and loose a firebolt at the adders head*\"","who":["pc"],"about":["npc.dredge… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2198,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d1 11:13 → d1 11:13; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["Dredge[npc.dredge]","Nesta[npc.nesta]","thick scaled serpent basking half in the*[mon.adderwall]"]
**Player's next observation:** firebolt is not a known skill, i need the combat panel to pick a real spell

## Turn 54 (chat 107/108, reply: narrator)
**Player (via mixed):** *i circle closer, watching the head*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* start the fight with the adder

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.adderwall","sprint":null,"quote":"i circle closer, watching the head"}]]
**Engine lines to narrator:** 1. MOVES — one step closer to Adder B (SHORT → ENGAGED): the engine's distances now; tell the step and how they answer it, and put no one nearer or farther than this.

**Narrator:** Ten paces shrank to eight, then five, each step planted slow in the flattened swath, weight rolling from heel to toe through the wet grass. The mill's grind covered the sound of it, mostly. The adder's head stayed up on the flat stone, but the tongue came out quicker now, flicking and reading, and the great coils somewhere back in the stack-shadow had gone from still to *gathered* — not movement yet, but the absence of it had changed quality, the way a drawn bow is also still.

At three paces the head turned. Not much. Just enough that those flat pit-eyes took in the shape of him standing there in the open grass, and the whole length of the creature seemed to settle another half-inch lower on its stone, chin resting, body angled to slide back under the stacks in one motion if it chose to go.

Sun lay full on the flat stone between them. Nothing else moved in the yard but the grass.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.adderwall","band":"ENGAGED","cover":"none"} · scene.awareness {"id":"mon.adderwall","level":"aware"} · memory.recorded {"memory":{"id":"m.t49.m108.ep","turn":49,"minute":2113,"text":"Coldford mill yard: {pc}: \"*i circle closer, watching the head*\"","who":["pc"],"about":["npc.dredge","npc.nesta","mon.adderwall"],"witnesses":["pc"],"seen… · pulse.outcome {"v":2,"turn":49,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":889,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d1 11:13 → d1 11:13; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 120 xp 40 lvl 4; present ["Dredge[npc.dredge]","Nesta[npc.nesta]","thick scaled serpent basking half in the*[mon.adderwall]"]
**Player's next observation:** —

## Turn 55 (chat 109/110, reply: narrator)
**Player (via mixed):** *i ready a spell and strike at the adders head the moment it coils to strike*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true}],"looks":null,"problem":null}
*intent:* start the fight

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.adderwall","quote":"i ready a spell and strike at the adders head the moment it coils to strike"}]]
**Engine lines to narrator:** 

**Narrator:** The read came a heartbeat before the move — the tongue stopped, the head drew back off the stone in a slow S — and then it uncoiled all at once, faster than anything that long had a right to be.

The strike caught him across the shin, above the boot top, where the wet grass had hidden it. Not a full set of fangs, more a hook and tear, the kind of snap meant to warn off something bigger — but it burned like a whipcut and the skin there tore open, hot blood sliding down into his sock. The recoil was already pulling the head back for a second try.

He did not wait for the second. The spell he'd been holding went off from where he stood, no step, no staff-work — the firebolt snapped the three paces between them and took the adder square on the lifted head with a sound like a wet log split. The body behind it thrashed once, hard, twice, weaker, the tail-end of it whipping the grass flat under the woodpile's shadow; then the long length of it went slack across the flat stone, jaw working on nothing, dead in the sun.

The mill's grind had never paused. Somewhere behind the wall, Dredge was still at his stones.

There was a raw place on the serpent's hide where the firebolt had struck true — the skin there spoiled — but the rest of it, a good arm's-length of scaled hide, came loose from the body with the ease of a thing already spent, along with a fang the length of a little finger and the sac of venom sitting fat at the jaw hinge. All of it vanished into the pouch with the rest of the morning's takings.

His shin throbbed, shallow but dirty, blood still warm through the torn cloth. The hen behind the fence had gone quiet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t50","phase":"ACTIVE","round":2,"order":["mon.adderwall","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":4,"rank"… · resource.changed {"id":"pc","resource":"hp","value":116} · resource.changed {"id":"pc","resource":"mp","value":134} · entity.status {"id":"mon.adderwall","status":"dead"} · xp.changed {"id":"pc","xp":100,"amount":60,"reason":"Combat XP (Adder B 60)"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t50","key":"fight:enc.t50:mage.arcane_bolt"} · encounter.ended {"id":"enc.t50","summary":{"defeated":["mon.adderwall"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"nee… · object.added {"id":"obj.loot.adder.skin.f","qty":1} · object.added {"id":"obj.loot.adder.fang.f","qty":1} · object.created {"object":{"id":"obj.loot.adder.venom.f","name":"F-Rank Adder Venom Sac","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":50,"how":"loot","encounter"… · quest.ready {"id":"quest.cull_the_coldford_adder","note":"The adder at the mill yard woodpile is struck dead by his firebolt, slack on the flat stone."}
**World events:** fact.asserted {"fact":{"id":"f.mon.adderwall.status.t50","s":"mon.adderwall","p":"status","o":"dead","since":{"turn":50,"minute":2113},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounte… · knowledge.gained {"who":"pc","about":"f.mon.adderwall.status.t50","stance":"knows","source":"witnessed","turn":50,"minute":2113} · knowledge.gained {"who":"npc.dredge","about":"f.mon.adderwall.status.t50","stance":"knows","source":"witnessed","turn":50,"minute":2113} · knowledge.gained {"who":"npc.nesta","about":"f.mon.adderwall.status.t50","stance":"knows","source":"witnessed","turn":50,"minute":2113} · entity.updated {"id":"npc.dredge","set":{"wary":{"turn":50,"minute":2113,"encounter":"enc.t50"}}} · entity.updated {"id":"npc.nesta","set":{"wary":{"turn":50,"minute":2113,"encounter":"enc.t50"}}} · memory.recorded {"memory":{"id":"m.enc.t50","turn":50,"minute":2113,"text":"Fight at Coldford mill yard: {pc} (Arcane Bolt) vs the thick scaled serpent basking half in the — killed.","who":["pc","mon.adderwall"],"witnesses":["pc","npc.d… · entity.updated {"id":"mon.adderwall","set":{"looted":"enc.t50"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1239,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d1 11:13 → d1 11:13; gold 111 hp 120 xp 40 lvl 4 → gold 111 hp 116 xp 100 lvl 4; present ["Dredge[npc.dredge]","Nesta[npc.nesta]","thick scaled serpent basking half in the*[mon.adderwall dead]"]
**Player's next observation:** the quest turn-in apparently only runs through the board offer tab even though the hud tab shows it as 1/1

## Turn 56 (chat 111/112, reply: narrator)
**Player (via mixed):** *i take the mug and check my leg, then head to Dredge* got him. twenty as agreed, plus that vein fix
I take "mug of something hot" from the ground.
*HUD:* {"steps":[{"step":"draft:I take \"mug of something hot\" from the ground.","ok":true},{"step":"tab-quests","ok":true}],"looks":null,"problem":null}
*intent:* collect mug and turn in the adder quest

**Plan:** [[{"seq":1,"type":"take","object":"obj.t102.mug_of_something_hot","qty":1,"quote":"I take \"mug of something hot\" from the ground"}]]
**Engine lines to narrator:** 1. TAKES — mug of something hot along.

**Narrator:** The mug was still warm on the bench where he'd left it, and he took it up one-handed, the other already at his shin, peeling the torn cloth back to look. The skin above the boot top was opened in a short ragged line, shallow, blood gone tacky at the edges, the whole thing throbbing in time with his pulse. Dirty, but nothing deep. He drank while he looked, and the drink was strong and barley-sweet, and then he was crossing the yard toward the millhouse door, walking a little stiff on the bad leg, mug steaming in his fist.

Dredge heard him coming and came out through the door a step ahead of the smell of flour and hot stone, oil apron dusted white to the chest. He had a look at the shin first, then at the woodpile corner where the long dark body lay slack across the flat stone.

"Well." He blew out through his teeth. "That's the thing that's been eating my hens since spring, dead in my own yard." He went back inside and came out again with a coin bag that clinked, and counted twenty gold into Alaric's palm, whole coins, warm from the man's pocket. "Twenty, as agreed. And the leg — Nesta keeps vinegar cloth for the ovens. Sit down before you drip on my doorstep and she'll want it bound herself, and she'll talk your ear off while she does it."

From inside, as if summoned, Nesta's voice: "Is he bitten? Bring him in, then."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t102.mug_of_something_hot","to":{"entity":"pc"}}
**World events:** memory.recorded {"memory":{"id":"m.t51.m112.ep","turn":51,"minute":2113,"text":"Coldford mill yard: {pc}: \"*i take the mug and check my leg, then head to Dredge* got him. twenty as agreed, plus that vein fix I take \"mug of something h… · pulse.outcome {"v":2,"turn":51,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1425,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d1 11:13 → d1 11:13; gold 111 hp 116 xp 100 lvl 4 → gold 111 hp 116 xp 100 lvl 4; present ["Dredge[npc.dredge]","Nesta[npc.nesta]","thick scaled serpent basking half in the*[mon.adderwall dead]"]
**Player's next observation:** the wallet already shows 131 gold but the engine still wants the receipt card booked via #pay on its own turn

## Turn 57 (chat 113/114, reply: narrator)
**Player (via text):** *i follow her inside and sit, holding out the leg* thanks. mind the venom drips though, sacs still in the pouch
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* get the leg bound, take the agreed pay

**Plan:** [[{"seq":1,"type":"go","to":{"new":"inside the millhouse"},"quote":"i follow her inside and sit, holding out the leg"}]]
**Engine lines to narrator:** 1. GOES — to inside the millhouse, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The millhouse kitchen was warm as an oven's mouth, flour dust hanging in the light from the one deep window, and Nesta had a stool set by the time he reached the middle of the floor. She took the leg without asking, rolled the cloth back, and made a clucking sound at the ragged line of it.

"Snake," she said, as if that settled something. "Sit. Boot off, or half off — off." She was already at the shelf for the vinegar crock, and the smell of it cut through the flour and the warm-stone smell of the ovens.

She worked the cloth over the tear with hands far gentler than her size promised, and talked while she did, the way Dredge had said she would. "Dredge said you'd get yourself bit, I said no, he's careful, men who watch first don't get bit. Well." A tug on the cloth that was maybe punishment for losing the argument. "It'll close clean. What you said about the venom — that thing in your pouch, you keep it stoppered or wrapped till someone buys it off you. Venom sac goes bad quick in the sun, and it still stings a cut even dead. Nasty stuff in a scratch like this."

Dredge came as far as the doorway, wiped his hands on the apron, and stood looking at the bound shin with the satisfaction of a man auditing a good purchase.

"Rain coming," he offered, jerking his chin at the window, where the light over the yard had gone pewter-gray and the wind had swung round, cooling the warm air through the open door. First drops hit the shutters a moment later, fat and slow, and one of the yard hens clucked and ran for cover under the cart. "Look at that. You'll want to be on the road to Alderwatch before it sets in proper, or not till it's done, no middle with weather like that."

The vinegar stung, then numbed, then itched pleasantly under the fresh wrapping.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED recover:recover  · fact.asserted {"fact":{"id":"f.t52.m114.d3.1","s":"npc.nesta","p":"advises","o":"keep a venom sac stoppered or wrapped and sell it before it spoils","since":{"turn":52,"minute":2113},"until":null,"visibility":"public","importance":0.5… · fact.asserted {"fact":{"id":"f.t52.m114.d4_2.1","s":"npc.dredge","p":"warns","o":"rain setting in; no middle with weather like that","since":{"turn":52,"minute":2113},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · time +10 (narration) · memory.recorded {"memory":{"id":"m.t52.m114.ep","turn":52,"minute":2123,"text":"Coldford mill yard: {pc}: \"*i follow her inside and sit, holding out the leg* thanks. mind the venom drips though, sacs still in the pouch\"","who":["pc"],… · pulse.outcome {"v":2,"turn":52,"rolled":true,"open":true,"kind":"obstacle","narrated":"none","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"reje… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2041,"repaired":false,"deltas":5,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d1 11:13 → d1 11:23; gold 111 hp 116 xp 100 lvl 4 → gold 111 hp 116 xp 100 lvl 4; present ["Dredge[npc.dredge]","Nesta[npc.nesta]","thick scaled serpent basking half in the*[mon.adderwall dead]"]
**Player's next observation:** receipt cards keep needing their own turn, wallet and board and hud stay out of sync

## Turn 58 (chat 115/116, reply: system)
**Player (via text):** #pay dec.pay.t51.r1
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* book dredges payment

**System panels:** [SYSTEM // PAY]
NOT PAID — there is no open payment card dec.pay.t51.r1 (it was paid, replaced, or lapsed with his next action or a change of place). Nothing changed hands.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PAY]
NOT PAID — there is no open payment card dec.pay.t51.r1 (it was paid, replaced, or lapsed with his next action or a change of place). Nothing changed hands.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d1 11:23 → d1 11:23; gold 111 hp 116 xp 100 lvl 4 → gold 111 hp 116 xp 100 lvl 4; present ["Dredge[npc.dredge]","Nesta[npc.nesta]","thick scaled serpent basking half in the*[mon.adderwall dead]"]
**Player's next observation:** the pay card lapsed again without being booked, engine now says nothing changed hands though wallet already showed the coins earlier

## Turn 59 (chat 117/118, reply: narrator)
**Player (via text):** *i thank Nesta for the binding and get my boot back on* rain wont wait, neither will i *i check the travel tab for the road back toward town*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* leave before the rain sets in, head toward town

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"rain wont wait, neither will i"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** Nesta waved him off with the vinegar crock still in hand, and Dredge walked him as far as the gate, rain spotting both their shoulders. "Temple healer's shed, west of the market," he said, the way he'd said it yesterday. "That binding's good for the road, not for the week. And if the walking turns bad on it, mind — the mule cart's yours." He raised a hand, and that was the last of the mill behind him.

The road ran half an hour west through hedged farmland, and the rain found its rhythm somewhere in the middle of it, settling from fat drops into a steady hiss on the grass and the packed dirt. Carts had already cut the surface to ruts that held water. He passed a shepherd driving her flock ahead of the weather, a boy under a slate roof selling nothing to nobody, and the bells of Alderwatch came faint through the rain a long while before the walls did.

He came in through the west gate at midday, dripping. The wardens under the gate arch barely looked up — the dusk custom was the thing they watched for, not a wet man at noon — and inside the streets were running quick with people making for cover: a lamplighter working early, an awning slapping loose in the wind, the cobbles dark and shining all the way down the hill toward the market. Rain streamed off the old west watchtower where it stood over the gate, older than the walls themselves, its stones black with wet.

The city smelled of woodsmoke and wet wool. Steam rose off a baker's vent two streets down, and through it all, downhill, the timber front of the Mitre and Key showed lamplight in every window, and beyond it somewhere the Guild hall waited with the contract slip, the seal, and the forty gold still owed.

His shin ached dully under the fresh binding, and the rain was not stopping.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":141,"why":"travel","fraction":1200}
**World events:** entity.updated {"id":"npc.nesta","set":{"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard"}} · moved → loc.alderwatch · time +60 (travel) · memory.recorded {"memory":{"id":"m.t53.m118.ep","turn":53,"minute":2183,"text":"Alderwatch: {pc}: \"*i thank Nesta for the binding and get my boot back on* rain wont wait, neither will i *i check the travel tab for the road back toward … · pulse.outcome {"v":2,"turn":53,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1376,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch (Alderwatch < Valedorn Crown); d1 11:23 → d1 12:23; gold 111 hp 116 xp 100 lvl 4 → gold 111 hp 116 xp 100 lvl 4; present []
**Player's next observation:** —

## Turn 60 (chat 119/120, reply: narrator)
**Player (via mixed):** *i make my way to the guild through the rain and check the quests tab for the adder turn-in*
*HUD:* {"steps":[{"step":"tab-quests","ok":true}],"looks":null,"problem":null}
*intent:* turn in the adder contract

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"i make my way to the guild"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_the_coldford_adder","partial":null,"quote":"check the quests tab for the adder turn-in"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. TURNS IN — "Cull the Coldford Adder": the world has established the contract outcome; the Guild accepts the turn-in and pays 40 gold. Wallet 151 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The rain had the streets to itself by the time he came down the market hill, awnings sagging water, gutters running brown at the edges of the cobbles. The Guild hall's green door opened onto warm air and lamplight and the smell of lamp oil and old paper, and he dripped a puddle onto the welcome mat before he'd got two steps in.

The hall was quieter than yesterday. One wet-eared novice was reading the board with his hood still up, and behind the scarred oak counter sat the ledger clerk, stamping something with the weary regularity of a man who'd done it two hundred times that morning. He looked up at the dripping figure, then at the Guild plate on his chest.

"Coldford adder," the clerk said, before Alaric had said anything, because word of Dredge's little war with the mill yard had presumably crossed the counter days ago. "That the one done?" He had the slip turned round before the answer came, checked the READY seal against the book, made one line in the ledger, and set a stack of coins on the counter. "Forty, as posted. Count it if you like, I won't be wounded."

Alaric counted it. Forty whole gold, heavy and new, joining the rest of his purse, which held a hundred and fifty-one in all.

At the far end of the counter, close enough that he'd half-noticed them coming in, a collection was happening that wasn't a collection: a big man in a rain-dark coat, standing over a young woman with a sword too long for her, saying the same thing again in a low, patient voice — "twelve gold, Jessa, it's been five weeks, twelve gold and the fee" — while she kept her eyes on the counter and said nothing at all. The clerk's stamp had slowed, not stopped. The big man hadn't raised his voice once, and that somehow made it worse.

The other thing the clerk said, sliding the stamp away, almost aside: "Board's got fresh work up, if you're staying dry a minute. Or the rain's your business, I suppose, if the adder trade's anything to go by."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":143,"why":"travel","fraction":0} · coin pc 40 · transaction.completed {"to":"pc","from":"guild","gold":40,"for":"Cull the Coldford Adder","quest":"quest.cull_the_coldford_adder","at":"loc.alderwatch.guild_hall"} · xp.changed {"id":"pc","xp":215,"amount":115,"reason":"Quest XP: Cull the Coldford Adder","quest":"quest.cull_the_coldford_adder"} · quest.status {"id":"quest.cull_the_coldford_adder","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":2}
**World events:** moved → loc.alderwatch.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_the_coldford_adder","s":"pc","p":"completed_contract","o":"Cull the Coldford Adder","since":{"turn":54,"minute":2198},"until":null,"visibility":"public","importance":0.7,"hard":fa… · scene.entered {"id":"npc.guild_clerk_ald","band":null} · entity+ npc.big_debt_man collector big man in a rain-dark coat, pressing a  · scene.entered {"id":"npc.big_debt_man","band":null} · fact.asserted {"fact":{"id":"f.npc_big_debt_man.occupation.836969ac.t54","s":"npc.big_debt_man","p":"occupation","o":"collector","since":{"turn":54,"minute":2198},"until":null,"visibility":"public","importance":0.5,"hard":false,"sourc… · entity+ npc.jessa Jessa · scene.entered {"id":"npc.jessa","band":null} · fact.asserted {"fact":{"id":"f.npc_jessa.occupation.1fa684ff.t54","s":"npc.jessa","p":"occupation","o":"novice adventurer","since":{"turn":54,"minute":2198},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · thread.set {"thread":{"id":"thread.t54.1","text":"A big man in a rain-dark coat presses the young adventurer Jessa at the counter: 'twelve gold, Jessa, it's been five weeks, twelve gold and the fee'; she says nothing and the clerk … · scene.awareness {"id":"npc.guild_clerk_ald","level":"aware"} · knowledge.gained {"who":"npc.guild_clerk_ald","about":"f.pc.completed.quest.cull_the_coldford_adder","stance":"knows","source":"witnessed","turn":54,"minute":2198} · know…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 12:23 → d1 12:38; gold 111 hp 116 xp 100 lvl 4 → gold 151 hp 116 xp 215 lvl 4; present ["clerk[npc.guild_clerk_ald home loc.alderwatch.guild_hall]","collector[npc.big_debt_man]","Jessa[npc.jessa]"]
**Player's next observation:** —

## Turn 61 (chat 121/122, reply: narrator)
**Player (via mixed):** *i take the verge stone job off the board, ignoring the scene by the counter*
*HUD:* {"steps":[{"step":"quest:quest.check_the_verge_stone_at_old_wrens_fold","ok":true}],"looks":null,"problem":null}
*intent:* take the verge stone job

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.check_the_verge_stone_at_old_wrens_fold","quote":"i take the verge stone job off the board"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Check the Verge Stone at Old Wren's Fold" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: Old Wren's abandoned fold has been visited by a Guild adventurer and the visit reported back at the Guild.. Proof: the contract slip itself; its Guild seal shows READY once the engine has established the goal (REACH Old Wren's abandoned fold). Nothing else is required; a thing to recover is handed over at the turn-in. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (35 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The board held its little wax-sealed papers under the lamplight, and the verge stone one came away with a scrape of pin. He took it across the wet-shouldered quiet of the hall to the counter, and the clerk finished his stamp, took the paper, and gave it a look longer than the paper deserved.

"Old Wren's Fold." He said it the way other men said a place they'd rather not walk to in rain. "East of the ford road, past where the hedgerows quit. Nobody's been out that way since the fold was a fold." He opened the ledger, wrote three unhurried lines, and slid the contract slip across the scarred oak with the Guild's seal already dark on it. "Reach it, come back, tell this desk what you saw. That's the whole of the job. The stone itself does what old stones do, which is nothing, usually."

The stamp came down once more, and the thing was his.

At the other end of the counter the low voice was still going, patient as dripping eaves. Jessa's hand had closed around the hilt of the too-long sword — not drawing it, just holding it, the way a cold man holds a hot cup — and the big man in the rain-dark coat had shifted his weight enough that the floorboards knew about it. The clerk's eyes went past Alaric's shoulder to that end of the room and stayed there, flat and unwelcoming, while his hands went on with the ledger as if nothing in the hall needed anything from him but lines.

Rain hammered the green door behind. Outside, down the wet shine of the market hill, the day waited, and the fold lay somewhere east past the ford road where nobody had been in a long while.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.check_the_verge_stone_at_old_wrens_fold","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.check_the_verge_stone_at_old_wrens_fold","name":"Guild contract slip: Check the Verge Stone at Old Wren's Fold","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"mark…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.check_the_verge_stone_at_old_wrens_fold","s":"pc","p":"accepted_contract","o":"Check the Verge Stone at Old Wren's Fold","since":{"turn":55,"minute":2198},"until":null,"visibility":"pub… · knowledge.gained {"who":"npc.guild_clerk_ald","about":"f.pc.accepted.quest.check_the_verge_stone_at_old_wrens_fold","stance":"knows","source":"witnessed","turn":55,"minute":2198} · knowledge.gained {"who":"npc.big_debt_man","about":"f.pc.accepted.quest.check_the_verge_stone_at_old_wrens_fold","stance":"knows","source":"witnessed","turn":55,"minute":2198} · knowledge.gained {"who":"npc.jessa","about":"f.pc.accepted.quest.check_the_verge_stone_at_old_wrens_fold","stance":"knows","source":"witnessed","turn":55,"minute":2198} · memory.recorded {"memory":{"id":"m.t55.m122.ep","turn":55,"minute":2198,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i take the verge stone job off the board, ignoring the scene by the counter*\"","who":["pc"],"about":["npc.gui… · pulse.outcome {"v":2,"turn":55,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1233,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 12:38 → d1 12:38; gold 151 hp 116 xp 215 lvl 4 → gold 151 hp 116 xp 215 lvl 4; present ["clerk[npc.guild_clerk_ald home loc.alderwatch.guild_hall]","collector[npc.big_debt_man]","Jessa[npc.jessa]"]
**Player's next observation:** —

## Turn 62 (chat 123/124, reply: narrator)
**Player (via mixed):** *i follow Dredges advice and mind the leg as i head east* off to see a stone that does nothing
*HUD:* {"steps":[{"step":"travel:go:loc.alderwatch.umland.old_wrens_abandoned_fold:","ok":true}],"looks":[{"hud":["tab-travel"],"steps":[{"step":"tab-travel","ok":true}]}],"problem":null}
*intent:* head to Old Wren's Fold

**Plan:** []
**Engine lines to narrator:** 1. GOES — to Old Wren's abandoned fold: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The ford road east was a cart-track gone to soup, and he minded the leg the way Dredge had said, short strides, weight on the good side whenever the ruts gave. The rain kept on, patient as the big man's voice, and by the time the hedgerows began to thin he'd stopped trying to keep his hood up and let it drip off his chin instead.

A shepherd's cart passed him once, headed the other way, and the old man driving it gave Alaric's staff and his walking gait one look and said, "Not out that way, if it's shelter you want," and didn't wait for an answer before the pony drew him on. Past that the farms quit altogether. The hedges ran out just as the clerk had promised, giving way to gorse and wet heather and old drystone walls slumping into the grass, and the track narrowed to a path sheep knew better than men.

The fold sat in a shallow bowl of ground a little after the hour turned, gray in the gray rain: a tumble of roofless stone buildings, a sheep-cote long collapsed, a well with its crossbeam still standing like a gallows. Nothing moved in it but water — rain ticking off the fallen slates, running off the lintels, pooling green in the doorways. The smell was wet stone and old sheep and nothing else.

The verge stone stood where a boundary marker would stand, at the head of the path where it forked around the ruin: a hip-high slab, older than the walls around it, its surface, even soaked and streaming, faintly rough with worn letters that might once have been words. It did not look like nothing. It looked like something that had been left alone a very long time and knew how to keep quiet.

The rain came down on it, and on the ruins, and on him, and for a moment the only sound in the bowl was water finding its ways downhill.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":144,"why":"travel","fraction":0}
**World events:** entity.updated {"id":"npc.big_debt_man","set":{"at":"loc.alderwatch.guild_hall"}} · entity.updated {"id":"npc.jessa","set":{"at":"loc.alderwatch.guild_hall"}} · moved → loc.alderwatch.umland.old_wrens_abandoned_fold · time +60 (travel) · memory.recorded {"memory":{"id":"m.t56.m124.ep","turn":56,"minute":2258,"text":"Old Wren's abandoned fold: {pc}: \"*i follow Dredges advice and mind the leg as i head east* off to see a stone that does nothing\"","who":["pc"],"about":[]… · pulse.outcome {"v":2,"turn":56,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2596,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.old_wrens_abandoned_fold","atName":"Old Wren's abandoned fold","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.old_wrens_abandoned_fold (Old Wren's abandoned fold < Alderwatch countryside); d1 12:38 → d1 13:38; gold 151 hp 116 xp 215 lvl 4 → gold 151 hp 116 xp 215 lvl 4; present []
**Player's next observation:** —

## Turn 63 (chat 125/126, reply: narrator)
**Player (via text):** *i wipe the rain off the slab and lean in to read the worn letters* lets see what you say
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* examine the verge stone

**Plan:** [[{"seq":1,"type":"other","what":"wipes the rain off the verge stone and leans in to read its worn letters","quote":"i wipe the rain off the slab and lean in to read the worn letters lets see what you say"}]]
**Engine lines to narrator:** 1. DOES — "i wipe the rain off the slab and lean in to read the worn letters lets see what you say": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** The rain came off the slab in a sheet when his sleeve swept it, and the letters underneath sat in the wet stone like old scars — worn nearly to suggestion, the sort of carving that had been shallow when it was new and had taken centuries to become a rumor of itself.

He leaned close, rain dripping off his nose onto the rock.

Two lines, running around the slab's face, and only the tail end of the second still held any shape. He caught single letters without trouble: a **D** that had been doubled, an **R** with its leg broken, a long **E**. Enough of a word to be sure of none of them. The line above had fared worse; one stroke stood out because it was deeper than the rest, cut by a surer hand — the start of something, maybe a **T**, maybe just a mason's mark — and then the weather had eaten everything after it.

There was a chip on the lower left corner, old and rounded, older than the wear, as if the slab had been moved once and dropped before it was set here. The letters did not match the walls around it. The walls were a hundred years of drystone and folk sense; the letters were something else, and had been something else long before anybody folded sheep in this bowl.

That was all the stone said. Old, dropped once, carved in a hand nobody local would read, and patient about it.

The rain went on ticking off the lintels of the roofless fold behind him. The well's crossbeam stood black against the gray. Down the fork of the path, the way he'd come, the track back toward the ford road lay shining and empty, and the hour was early yet — the fold visited, the desk waiting, thirty-five gold on the far side of the walk back.

He had the bowl of the ruin to himself, and as long as the rain held, nobody who wasn't out in it would pass by this way at all.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t57.m126.d1.1","s":"verge stone at Old Wren's fold","p":"inscription","o":"weathered worn letters of an old tongue, barely legible","since":{"turn":57,"minute":2258},"until":null,"visibility":"public","i… · fact.asserted {"fact":{"id":"f.t57.m126.d1_2.1","s":"verge stone at Old Wren's fold","p":"origin","o":"carved long before the fold, older than the drystone walls, moved and dropped once","since":{"turn":57,"minute":2258},"until":null,… · memory.recorded {"memory":{"id":"m.t57.m126.ep","turn":57,"minute":2258,"text":"Old Wren's abandoned fold: {pc}: \"*i wipe the rain off the slab and lean in to read the worn letters* lets see what you say\"","who":["pc"],"about":[],"wit… · pulse.outcome {"v":2,"turn":57,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1565,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.old_wrens_abandoned_fold","atName":"Old Wren's abandoned fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.old_wrens_abandoned_fold (Old Wren's abandoned fold < Alderwatch countryside) → loc.alderwatch.umland.old_wrens_abandoned_fold (Old Wren's abandoned fold < Alderwatch countryside); d1 13:38 → d1 13:38; gold 151 hp 116 xp 215 lvl 4 → gold 151 hp 116 xp 215 lvl 4; present []
**Player's next observation:** —

## Turn 64 (chat 127/128, reply: narrator)
**Player (via text):** *i look around the ruined fold, curious what else it hides*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* explore the fold before heading back

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the ruined fold, what else it hides","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"i look around the ruined fold, curious what else it hides"}]]
**Engine lines to narrator:** 1. SEARCHES the ruined fold, what else it hides for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 92) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He gave the fold the slow walk it hadn't had in years, or not from anyone who came to look rather than to shelter.

The longhouse was a skeleton: door sill gone green, floor down to mud and old straw rot, a hearthstone with the soot of somebody's last fire still ghosted on the lintel above it. The sheep-cote had folded into itself, and the space under its fall held the rubble and the bones of a few owls' meals, white and small. The well gaped under its crossbeam, bricked up partway down — someone, long before, had half-filled it with stone, and moss hung in the dark seam. Around the back of the cote, a lean-to had shed its roof into a wet tangle of hazel switches and rotten sacking. He turned the sacking with his staff; underneath was sacking older than the first, and worms.

He worked through it all with the rain coming down, poked the corners, looked behind fallen slates, traced the walls to where one run of stonework met the verge stone's path and followed it to its end, which was its end — a wall going nowhere in particular, ending where the mason's patience did.

Nothing said anything back. No cache, no mark, no second carving, no hoard under the hearthstone. The fold was exactly what it looked like: a place where people had once kept sheep, and kept them badly enough or briefly enough that they'd left, and the rain had been tidying up after them ever since.

The stone he'd already read stayed the oldest thing in the bowl, and the only thing in it that wasn't sheep or weather.

By then his cloak had soaked through at the shoulders and the leg had its own low ache from the standing and stooping. The track back west lay shining through the fork by the stone, and the gray of the day had not lifted anywhere at all.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the ruined fold, what else it hides","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":92,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.alderwatch.umland.old_wrens_aband…
**World events:** time +30 (activity) · memory.recorded {"memory":{"id":"m.t58.m128.ep","turn":58,"minute":2288,"text":"Old Wren's abandoned fold: {pc}: \"*i look around the ruined fold, curious what else it hides*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"… · pulse.outcome {"v":2,"turn":58,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1085,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.old_wrens_abandoned_fold","atName":"Old Wren's abandoned fold","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.old_wrens_abandoned_fold (Old Wren's abandoned fold < Alderwatch countryside) → loc.alderwatch.umland.old_wrens_abandoned_fold (Old Wren's abandoned fold < Alderwatch countryside); d1 13:38 → d1 14:08; gold 151 hp 116 xp 215 lvl 4 → gold 151 hp 116 xp 215 lvl 4; present []
**Player's next observation:** —

## Turn 65 (chat 129/130, reply: narrator)
**Player (via mixed):** nothing else here then *i say to the rain and start the walk back west to the guild*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* head back to turn in the verge stone job

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.guild_hall","quote":"i say to the rain and start the walk back west to the guild"},{"seq":2,"type":"quest.turn_in","quest":"quest.check_the_verge_stone_at_old_wrens_fold","partial":null,"quote":"start the walk back west to the guild"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Alderwatch: he arrives at Adventurers' Guild hall, Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Adventurers' Guild hall, Alderwatch. / 2. TURNS IN — "Check the Verge Stone at Old Wren's Fold": the world has established the contract outcome; the Guild accepts the turn-in and pays 35 gold. Wallet 186 gold. The slip's READY seal is the proof.

**Narrator:** The rain walked back with him the whole way, and the track west gave the leg no favors, but the ford road was a road again once the hedges closed in, and then there were carts and a boy driving geese and the ordinary noise of people who hadn't spent the morning alone with a stone.

The light was going long over the rooftops when Alderwatch's gate took him in, and the streets were loud with the day emptying itself — shop shutters coming down, a woman hauling a barrel of wash water, the smell of bread and wet wool and horse. He went through it at his own pace and found the Guild hall's doors throwing out their stripe of candlelight across the flagstones.

Inside, the hall had the end-of-day feel: a man reading the board with his hands behind his back, two figures by the fire arguing over a map, the counter mostly empty. One of the ledger clerks — the older one, the one who'd taken his registration and his name — looked up from the roll and knew what the wet, leg-sore silhouette at the counter was there for before anything was said.

"Verge stone?" she said, taking the slip.

The READY seal was still on it, rain-damp at the corner but intact. She checked it against the roll, made her line, and put the slips away.

"Old Wren's, right? For what it's worth, that one's been read twice before me." She counted out the payment onto the counter, thirty-five gold in flat, worn coins. "Desk closes at the bell. You've time if there's more."

The clerk went back to the roll. The fire argument went on. The board stood there with its papers, and the evening sat open around him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** coin pc 35 · transaction.completed {"to":"pc","from":"guild","gold":35,"for":"Check the Verge Stone at Old Wren's Fold","quest":"quest.check_the_verge_stone_at_old_wrens_fold","at":"loc.alderwatch.guild_hall"} · quest.status {"id":"quest.check_the_verge_stone_at_old_wrens_fold","from":"active","to":"completed","at":"loc.alderwatch.guild_hall","step":2,"result":"full","tier":"full","perf":["reach:loc.alderwatch.umland.old_wrens_abandoned_fold…
**World events:** moved → loc.alderwatch.guild_hall · time +60 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.check_the_verge_stone_at_old_wrens_fold","s":"pc","p":"completed_contract","o":"Check the Verge Stone at Old Wren's Fold","since":{"turn":59,"minute":2348},"until":null,"visibility":"p… · memory.recorded {"memory":{"id":"m.t59.m130.ep","turn":59,"minute":2348,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"nothing else here then *i say to the rain and start the walk back west to the guild*\"","who":["pc"],"about":[]… · pulse.outcome {"v":2,"turn":59,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1417,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.old_wrens_abandoned_fold (Old Wren's abandoned fold < Alderwatch countryside) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 14:08 → d1 15:08; gold 151 hp 116 xp 215 lvl 4 → gold 186 hp 116 xp 215 lvl 4; present []
**Player's next observation:** —

## Turn 66 (chat 131/132, reply: narrator)
**Player (via text):** *i pocket the coins with a small smile and wander over to the board to see whats new*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* look at the board for the next job

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"wander over to the board to see whats new"}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Boars in the Green Rows** (3) · counts: grown boar kind, level 4+, killed in his fights anywhere in Alderwatch countryside · 3 kills total · reported individuals L4–7 · kills are a total contract goal, not encounter group size; groups may be dangerous — client: Green Rows o…

**Narrator:** The board took him in under its awning of candle-smoke, the papers curling slightly with the damp everyone had tracked in.

Same three as the morning, nothing added since. He read them standing with rain still running off his hem onto the boards.

**Boars in the Green Rows** — 140 gold · the orchard keepers' old complaint, three wild boar to be killed in the countryside around the orchards; the notice noted the reported animals ran bigger than a man might like.

**Drive Out the Kiln Goblins** — 280 gold · the brickwrights' request for five goblins killed at the riverside kilns an hour south; the fine print allowed that they came in groups, and the clerk's small footnote about minimum numbers sat badly against his own level.

**Clear the Upper Galleries of Old Crown Catacombs** — 90 gold · the temple wardens' standing request, level one of the catacombs beneath the ruined chapel west of the city; the warning line about groups and stronger foes was written in a hand that had clearly written it many times.

He'd heard the catacombs named often enough in the hall — the wardens liked their upper galleries kept culled, and half the Novices in the room seemed to have been down there once.

The fire-argument pair had gone quiet enough to look over when he'd spread his coins out at the counter, and one of them went back to the map now, tracing a road with a thumb. Outside, the bell hadn't rung yet, and the evening had him and the board and ninety-odd hundred and eighty gold worth of other people's troubles to itself.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.alderwatch","rank":"Novice","listings":["quest.boars_in_the_green_rows","quest.drive_out_the_kiln_goblins","quest.clear_the_upper_galleries_of_old_crown_catacombs"]}
**World events:** memory.recorded {"memory":{"id":"m.t60.m132.ep","turn":60,"minute":2348,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"*i pocket the coins with a small smile and wander over to the board to see whats new*\"","who":["pc"],"about":[… · pulse.outcome {"v":2,"turn":60,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1223,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 15:08 → d1 15:08; gold 186 hp 116 xp 215 lvl 4 → gold 186 hp 116 xp 215 lvl 4; present []
**Player's next observation:** —

## Turn 67 (chat 133/134, reply: narrator)
**Player (via text):** boars pay well enough *i take the slip and press it to the counter* three kills in the orchards please
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* accept the boar contract

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.boars_in_the_green_rows","quote":"i take the slip and press it to the counter ... three kills in the orchards please"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Boars in the Green Rows" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 3 kills — counts: grown boar kind, level 4+, killed in his fights anywhere in Alderwatch countryside; the notice's wild boar at Green Rows orchards, Alderwatch countryside is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (140 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The clerk took the boar paper from under his thumb, glanced at it, and set it against the roll.

"Boars in the Green Rows. Solo, is it?" She looked up at him once — the wet shoulders, the staff — and whatever she concluded she wrote nothing of it. Her stamp came down, she sanded the slip and slid it across the counter to him. "Contract's yours. Seal turns ready when the work's done, bring it back here. The orchard keepers' complaint's a week old, so they'll have moved on some, but boars are creatures of habit — the sign'll tell you where they're feeding. And mind the big ones." She made her line in the ledger. "Anything else at the desk, or are you done for the evening?"

She waited, pen poised over the roll, while the hall's fire popped and the map-arguers bent low over their roads again.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.boars_in_the_green_rows","from":"listed","to":"active","taker":"pc","at":"loc.alderwatch.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.boars_in_the_green_rows","name":"Guild contract slip: Boars in the Green Rows","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":["quest.boars_…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.boars_in_the_green_rows","s":"pc","p":"accepted_contract","o":"Boars in the Green Rows","since":{"turn":61,"minute":2348},"until":null,"visibility":"public","importance":0.7,"hard":fals… · scene.entered {"id":"npc.guild_clerk_ald","band":null} · scene.awareness {"id":"npc.guild_clerk_ald","level":"aware"} · knowledge.gained {"who":"npc.guild_clerk_ald","about":"f.pc.accepted.quest.boars_in_the_green_rows","stance":"knows","source":"witnessed","turn":61,"minute":2348} · memory.recorded {"memory":{"id":"m.t61.m134.ep","turn":61,"minute":2348,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"boars pay well enough *i take the slip and press it to the counter* three kills in the orchards please\"","who"… · pulse.outcome {"v":2,"turn":61,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1307,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d1 15:08 → d1 15:08; gold 186 hp 116 xp 215 lvl 4 → gold 186 hp 116 xp 215 lvl 4; present ["clerk[npc.guild_clerk_ald home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 68 (chat 135/136, reply: narrator)
**Player (via text):** nothing else *i say and take the slip. i head out east towards the orchards*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* leave for the Green Rows

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","alone":true,"quote":"i head out east towards the orchards"}]]
**Engine lines to narrator:** 1. GOES — to Green Rows orchards, Alderwatch countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The clerk was already turning the page as he left, and the hall's warmth let go of him at the door in one damp, cold step.

East, then. The rain had thinned to a wet grey drip off the eaves, and the streets were doing their late-afternoon trade — a knife-grinder's wheel singing at a corner, two women hauling a wicker cage of indignant hens, a guard at the east gate who looked at the staff and the Guild plate on his belt and waved him through with a jerk of the chin. Outside the walls the road ran between hedgerows still heavy with water, and the light came low and flat through the cloud, the kind of afternoon that made everything look a little further off than it was.

He passed a cart going the other way, its driver hunched under oilcloth, and a shepherd with a dog that gave him one look and trotted on. Then the hedgerows opened out and the orchards began.

The Green Rows ran down a long, gentle slope in ranks — old apple trees, gnarled and lichen-crusted, grass between them beaten to mud in places by this morning's rain. Far off down the rows a figure moved with a ladder, and somewhere a wind-shaken branch let go its water with a soft slap of leaves. The air smelled of wet grass, rotten windfalls and turned earth.

Turned earth there was, plenty of it. Along the orchard's lower edge, where a ditch ran and a stile crossed it, the ground had been rooted over in long, rough patches — leaf litter thrown back, soil gouged and patted flat again, here and there a big mud-smeared smear on a trunk where something had rubbed itself. Not fresh; a day or two of rain had softened the edges. But wide. Whatever had made it had been a big animal, and it had not been fussy about where it dug.

The rooted ground went along the ditch and away into the next row of trees, and the rain had knocked down every scent and softened every sound of the slope.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside · place.updated {"id":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","set":{"known":"visited","visited":{"turn":62,"minute":2348}}} · time +60 (travel) · fact.asserted {"fact":{"id":"f.t62.m136.d2.1","s":"world","p":"boar_sign","o":"old rooting sign, a day or two softened, along the lower ditch by the stile","since":{"turn":62,"minute":2408},"until":null,"visibility":"public","importan… · thread.set {"thread":{"id":"thread.t62.1","text":"Wide rooting gouges and bark-rub marks along the orchard's lower ditch: a big animal rooted here a day or two ago","kind":"sign","status":"open","since":{"turn":62,"minute":2408},"u… · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t62.m136.ep","turn":62,"minute":2408,"text":"Green Rows orchards, Alderwatch countryside: {pc}: \"nothing else *i say and take the slip. i head out east towards the orchards*\"","who":["pc"],"about":[]… · pulse.outcome {"v":2,"turn":62,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2568,"repaired":false,"deltas":5,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","atName":"Green Rows orchards, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside); d1 15:08 → d1 16:08; gold 186 hp 116 xp 215 lvl 4 → gold 186 hp 116 xp 215 lvl 4; present []
**Player's next observation:** —

## Turn 69 (chat 137/138, reply: narrator)
**Player (via text):** *i follow the rooted ground along the ditch, keeping an eye out for the boars*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* track the boars

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the rooted ground along the ditch, for the boars","minutes":null,"until":null,"quote":"i follow the rooted ground along the ditch, keeping an eye out for the boars"}]]
**Engine lines to narrator:** 1. SEARCHES the rooted ground along the ditch, for the boars for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 71) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He followed the ditch with the wind coming up the slope at his back, wet grass pulling at his boots, and read the ground as he went.

It told him what it had told him at the stile and no more. Old rooting, old rub-marks, the edges gone soft and shapeless with rain — a day old, maybe two, and nothing in it that said left or right, near or far. He crossed the stile and worked the next row down, checking the mud where hoofprints might have held. They didn't. This morning's rain had beaten every patch of soft ground flat and blind, and the grass held nothing but water that ran off his sleeves.

He went as far as the orchard's lower corner, where a fence bent around a tangle of blackthorn, and stood a while listening past his own breathing. Rain dripping off leaves, a rook somewhere behind him, the far-off figure with the ladder gone from the rows. Nothing moved in the ditches.

The sign ran out at the blackthorn. Beyond it the ground was sheep-cropped and empty, and whatever had rooted the ditch had done its work and gone on without leaving him so much as a fresh print to read. Whatever else was true, they weren't here now, and the ground wasn't going to say where they'd gone.

The light was getting low over the western wall of Alderwatch behind him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the rooted ground along the ditch, for the boars","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":71,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.alderwatch.umland.gr…
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t62.1","text":"The rooting sign along the orchard's lower ditch is old, a day or two, and runs out at the blackthorn corner; this morning's rain has washed away all fresh prints — the boars are no… · time +30 (activity) · memory.recorded {"memory":{"id":"m.t63.m138.ep","turn":63,"minute":2438,"text":"Green Rows orchards, Alderwatch countryside: {pc}: \"*i follow the rooted ground along the ditch, keeping an eye out for the boars*\"","who":["pc"],"about":… · pulse.outcome {"v":2,"turn":63,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1737,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","atName":"Green Rows orchards, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside); d1 16:08 → d1 16:38; gold 186 hp 116 xp 215 lvl 4 → gold 186 hp 116 xp 215 lvl 4; present []
**Player's next observation:** search roll failed; boars L4-7 could be a rough group for a solo mage

## Turn 70 (chat 139/140, reply: narrator)
**Player (via text):** *i find a dry spot under a wide tree and settle in to wait for dusk, watching the ditches*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* wait for the boars to return

**Plan (repaired):** [[{"seq":1,"type":"activity","kind":"wait","what":"watching the ditches for boar","minutes":null,"until":"dusk","watch":null,"quote":"i find a dry spot under a wide tree and settle in to wait for dusk, watching the ditches"}],[{"seq":1,"type":"activity","kind":"wait","what":"watching the ditches for boar","minutes":null,"until":"evening","quote":"i find a dry spot under a wide tree and settle in to wait for dusk, watching the ditches"}]]
**Engine lines to narrator:** 1. WAITS watching the ditches for boar until evening — resolved by the engine: 82 minutes pass; it is now Day 2, 18:00 (evening). Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The tree was an old pear, half-strangled by ivy, with a fork of dry ground between its roots where the rain hadn't reached. He settled there with his back against the trunk, staff across his knees, where he could see the ditch line and the stile both.

The light went slowly. The rook stopped complaining and went wherever rooks go, and the drip off the leaves thinned with the rain until it was only now and then. Cold worked in through the damp cloth of his clothes and settled in his back where it met the bark. Twice something small moved in the blackthorn — once close, a vole or shrew cutting across the mud with a hasty flick — and once, further off down the slope, a fox's voice sawed briefly at the dark and fell quiet. The orchard settled into its evening sounds, and the ditches stayed empty and black-striped under the failing light.

Eighty minutes or more it took, the sky going from grey to pewter to a dark where the rows became shapes. The mud of the rooting patches had long since turned into one shadow with the ditch. He was breathing the cold and watching it when the far end of the ditch line changed.

A shadow at shadow's edge, down where the slope met the fence corner — low, broad, and it moved wrong for a cow. Then a second shape beside it, smaller, and the soft worst sound in the world reached him: a snuffle, and root, working the ground.

Two of them, feeding down the ditch perhaps a hundred paces off, heads down and at ease, the bigger one tearing at the earth with a regular thump-scrape, thump-scrape in the quiet. They hadn't scented him yet, the wind being at his back as it had been all evening. The big one's shoulder humped wide above its companions in the dark — whatever else the notice's warning meant, it meant that one.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +82 (wait) · entity+ mon.boar1 feeding down the ditch line at the fence boar1 · scene.entered {"id":"mon.boar1","band":null} · entity.updated {"id":"mon.boar1","set":{"habitat":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.boar1","set":{"anchor":"boar","profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":6,"rank":"F","type":"normal","max_hp":82,"atk":23,"def":5,"mdef":1,"init":9,"attack":{"name":"G… · entity+ mon.boar2 the bigger one, shoulder humped wide abo boar2 · scene.entered {"id":"mon.boar2","band":null} · entity.updated {"id":"mon.boar2","set":{"habitat":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","life_stage":"adult"}} · entity.updated {"id":"mon.boar2","set":{"variation":"strong"}} · entity.updated {"id":"mon.boar2","set":{"anchor":"boar","profile":{"model":"creature","anchor":"boar","body_plan":"Boar / wild pig","level":4,"rank":"F","type":"normal","variation":"strong","max_hp":79,"atk":22,"def":5,"mdef":2,"init":… · scene.position {"id":"mon.boar1","band":"LONG","cover":"none"} · scene.position {"id":"mon.boar2","band":"LONG","cover":"none"} · scene.awareness {"id":"mon.boar1","level":"unaware"} · scene.awareness {"id":"mon.boar2","level":"unaware"} · memory.recorded {"memory":{"id":"m.t64.m140.ep","turn":64,"minute":2520,"text":"Green Rows orchards, Alderwatch countryside: {pc}: \"*i find a dry spot under a wide tree and settle in to …
**Turn end:** {"at":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","atName":"Green Rows orchards, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside); d1 16:38 → d1 18:00; gold 186 hp 116 xp 215 lvl 4 → gold 186 hp 116 xp 215 lvl 4; present ["feeding down the ditch line at the fence*[mon.boar1]","the bigger one, shoulder humped wide abo*[mon.boar2]"]
**Player's next observation:** —

## Turn 71 (chat 141/142, reply: system)
**Player (via mixed):** *i step closer and loose the bolt at the big one before they notice me*
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"action:skill:mage.arcane_bolt","ok":true},{"step":"aim:mon.boar1","ok":true}],"looks":[{"hud":["open:combat-start","aim:mon.boar1","action:skill:mage.arcane_bolt"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"aim:mon.boar1","ok":true},{"step":"action:skill:mage.arcane_bolt","ok":true}],"note":"the game did not send your turn: HUD-Auswahl nicht sendbar: Wild Boar A is at LONG; Arcane Bolt rea…
*intent:* ambush the big boar

**Plan:** [[{"seq":1,"type":"move","dir":"closer","target":"mon.boar1","sprint":null,"quote":"i step closer"},{"seq":2,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.boar2","quote":"loose the bolt at the big one before they notice me"}]]
**Engine lines to narrator:** 

**System reply:** ```
Nicht ausgeführt – HUD-Auswahl und Text widersprechen sich; die Engine entscheidet das nicht selbst.
Ausgewählt: „Näher gehen → Arcane Bolt → Wild Boar A · 10 MP · vor ihm am Zug möglich: Wild Boar A, Wild Boar B“.
Dein Text: „i step closer“ – geplant als Bewegung näher → Wild Boar A.
Widerspruch: dein Text beschreibt etwas anderes als die ausgewählte Aktion (eine andere Handlung, ein anderes Ziel oder eine Verneinung).
So korrigierst du es: Nur den Text gelten lassen: die Nachricht ohne HUD-Auswahl erneut senden; oder nur die Auswahl gelten lassen: die Aktion erneut wählen und „Text ist nur Rollenspiel“ einstellen oder den Text passend zur Auswahl schreiben.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside); d1 18:00 → d1 18:00; gold 186 hp 116 xp 215 lvl 4 → gold 186 hp 116 xp 215 lvl 4; present ["feeding down the ditch line at the fence*[mon.boar1]","the bigger one, shoulder humped wide abo*[mon.boar2]"]
**Player's next observation:** —

## Turn 72 (chat 143/144, reply: narrator)
**Player (via hud):** Näher gehen → Arcane Bolt → Wild Boar A · 10 MP · vor ihm am Zug möglich: Wild Boar A, Wild Boar B
*HUD:* {"steps":[{"step":"action:move:closer","ok":true},{"step":"action:skill:mage.arcane_bolt","ok":true},{"step":"aim:mon.boar1","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","aim:mon.boar1=action:skill:mage.arcane_bolt"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"aim:mon.boar1=action:skill:mage.arcane_bolt","ok":true}]},{"hud":["action:skill:mage.arcane_bolt","aim:mon.boar1"],"steps":[{"step":"action:skill:mage.arc…
*intent:* step in and bolt the big boar

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** He rose out of the fork of roots slow and low, staff in hand, and came down the slope with the dark rows for cover — fifteen paces, twenty, the mud quiet under his boots, until the ditch line and the feeding shapes lay half that distance off. The thump-scrape went on, easy and unbothered. He leveled the staff.

The bolt crossed the dark in a streak of cold blue.

It struck the nearer boar high in the flank, and the ambush took it hard — the crack of it louder than the cast, a splash of light on wet hide, and the animal's legs went sideways under it as if the ground had been pulled away. It screamed. There was no other word: a raw, hog-barking shriek that tore the quiet out of the orchard, and the smell of singed bristle came up the slope on the still air. It staggered into the ditch, found its feet, swung its head around — blood dark along its side, small eyes finding him in the gloom — and charged.

Not away. Through the rooted mud and up the slope, two furious plunging rushes, tusks low and the hooves throwing wet earth, eating the distance between them with nothing on its mind but him. Behind it, down at the fence corner, the bigger shape jerked its head out of the earth and stood with its ears spread, the smaller one's scream still hanging in the air.

The wounded boar arrived inside his reach, chest heaving, ribs blown and bloody, close enough to smell.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t65","phase":"ACTIVE","round":1,"order":["mon.boar1","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":4,"rank":"F"… · resource.changed {"id":"pc","resource":"mp","value":134}
**World events:** scene.awareness {"id":"mon.boar1","level":"aware"} · REJECTED position:world_rule  · scene.position {"id":"mon.boar2","band":"MEDIUM","cover":"none"} · REJECTED time:time_authority  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1517,"repaired":false,"deltas":4,"rejected":2}
**Turn end:** {"at":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","atName":"Green Rows orchards, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside); d1 18:00 → d1 18:00; gold 186 hp 116 xp 215 lvl 4 → gold 186 hp 116 xp 215 lvl 4; present ["feeding down the ditch line at the fence*[mon.boar1]","the bigger one, shoulder humped wide abo*[mon.boar2]"]
**Player's next observation:** —

## Turn 73 (chat 145/146, reply: narrator)
**Player (via mixed):** *i finish the wounded one before it finds its feet*
*HUD:* {"steps":[{"step":"select-target:mon.boar1","ok":true},{"step":"select-skill:mage.basic_attack","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["action:sidestep","select-skill:mage.arcane_bolt"],"steps":[{"step":"action:sidestep","ok":true},{"step":"select-skill:mage.arcane_bolt","ok":true}]}],"problem":null}
*intent:* finish boar A with basic attack

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.basic_attack","target":"mon.boar1","quote":"i finish the wounded one before it finds its feet"}]]
**Engine lines to narrator:** 

**Narrator:** The wounded boar came on, chest blown and bloody, but its front hoof hit a slick of mud at the ditch's lip and its shoulder dipped — and that was the opening. He was already casting. The bolt took it through the ribs, above the wound the first one had made, and the shriek cut off mid-note. It went down into the rooted mud, kicked twice, and slid onto its side in the dark water at the bottom of the ditch.

The orchard was loud with the aftermath: his own blood in his ears, the wet ground ringing with the last of the echo. Up the slope, nothing moved. Then the thump-scrape at the fence corner stopped — and did not start again.

He waited with the staff low, watching the big shape at the corner. It stood with its head high now, ears spread wide, and he had the sense of small eyes finding him across the dark rows. A snort, loud in the quiet. Then it turned — heavy, deliberate, unhurried — and pushed through the fence corner's blackthorn, and the night swallowed it. It did not come at him. He heard it for a while, branches cracking somewhere westward in the dark, going away.

Then the orchard closed back over the silence. Rain started again somewhere high up, a whisper in the leaves, and he stood with his heart hammering and looked at the dead boar in the ditch — and felt the ache of the mana spent, the usual hollow pull.

The kill sat in the cold mud, steam rising faintly off its bloody flank. Two boars' worth of presence had become one body's worth of stillness. Behind him in his pouch, unasked-for, he could feel the weight of the fresh hide and the tusk that had come away with the kill — the ordinary prize of it, warm and wet.

Somewhere up the slope behind him, out in the rain-washed dark, the big one was still crashing through the trees, going away.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** entity.status {"id":"mon.boar1","status":"dead"} · xp.changed {"id":"pc","xp":595,"amount":380,"reason":"Combat XP (Wild Boar A 380)"} · level.up {"id":"pc","level":5,"xp_after":195,"need":400,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4},"need":50,"why":"an attack on a foe in enc.t65","key":"fight:enc.t65:mage.arcane_bolt"} · skill.progress {"id":"pc","skill":"mage.basic_attack","name":"Basic Attack","gained":18,"from":{"prof":1,"pp":18},"to":{"prof":1,"pp":36},"need":50,"why":"an attack on a foe in enc.t65","key":"fight:enc.t65:mage.basic_attack"} · encounter.ended {"id":"enc.t65","summary":{"defeated":["mon.boar1"],"escaped":[],"xp_awarded":380,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":36},"to":{"prof":2,"pp":4},"need":5… · object.created {"object":{"id":"obj.loot.wild_boar.hide.f","name":"F-Rank Wild Boar Hide","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":66,"how":"loot","encounte… · object.created {"object":{"id":"obj.loot.wild_boar.tusk.f","name":"F-Rank Wild Boar Tusk","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":66,"how":"loot","encounte…
**World events:** fact.asserted {"fact":{"id":"f.mon.boar1.status.t66","s":"mon.boar1","p":"status","o":"dead","since":{"turn":66,"minute":2520},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"enc.… · knowledge.gained {"who":"pc","about":"f.mon.boar1.status.t66","stance":"knows","source":"witnessed","turn":66,"minute":2520} · memory.recorded {"memory":{"id":"m.enc.t65","turn":66,"minute":2520,"text":"Fight at Green Rows orchards, Alderwatch countryside: {pc} (Arcane Bolt, Basic Attack) vs the feeding down the ditch line at the fence — killed.","who":["pc","m… · entity.updated {"id":"mon.boar1","set":{"looted":"enc.t65"}} · scene.left {"id":"mon.boar2"} · entity.updated {"id":"mon.boar2","set":{"left":{"at":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","minute":2520,"turn":66,"leg":false}}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1631,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","atName":"Green Rows orchards, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside); d1 18:00 → d1 18:00; gold 186 hp 116 xp 215 lvl 4 → gold 186 hp 116 xp 195 lvl 5; present ["feeding down the ditch line at the fence*[mon.boar1 dead]"]
**Player's next observation:** —

## Turn 74 (chat 147/148, reply: system)
**Player (via text):** #assign int 3 wil 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend level points

**System panels:** [SYSTEM // ASSIGN]
INT +3 -> 17
WIL +2 -> 10
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
INT +3 -> 17
WIL +2 -> 10
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"INT","amount":3} · stat.assigned {"id":"pc","stat":"WIL","amount":2}
**World events:** —
**State:** loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside); d1 18:00 → d1 18:00; gold 186 hp 116 xp 195 lvl 5 → gold 186 hp 116 xp 195 lvl 5; present ["feeding down the ditch line at the fence*[mon.boar1 dead]"]
**Player's next observation:** quest progress only counts 1 of 3, the big boar that walked away apparently didnt count either

## Turn 75 (chat 149/150, reply: narrator)
**Player (via text):** *i keep an eye on the dark rows and go check the mill yard woodpile where the fresh sign was*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* hunt the second boar at the mill yard

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","quote":"go check the mill yard woodpile where the fresh sign was"},{"seq":2,"type":"activity","kind":"search","what":"the woodpile for fresh sign","minutes":null,"until":null,"quote":"check the mill yard woodpile where the fresh sign was"}]]
**Engine lines to narrator:** 1. GOES — to Coldford mill yard: he arrives at Coldford mill yard (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Coldford mill yard. / 2. SEARCHES the woodpile for fresh sign for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 85) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The walk east was half an hour of wet dark, along the lane with the ditches running full on either side, the rain settling in properly now with a wind behind it. He kept the staff in hand the whole way and his eyes on the hedgerows, but the fields gave him nothing but the noise of water. Once, far behind him toward the orchards, a branch cracked — and then not again.

The mill yard was dark. No light at the millhouse door, no smell of Nesta's ovens at this hour, only the big wheel turning with its slow, heavy slosh and the yard's cobbles shining black under it. The woodpile stood along the east wall where the wall's corner made its shelter, and he went to it with the rain streaming past his hood.

The ruined stack was just the ruined stack. The gap where the adder had nested sat open to the weather, wet wood gone black at the split ends, the older splits and droppings of the nest long washed to a smear of nothing. He walked the length of the pile, crouched at the corner where the big one had basked, held his palm flat over the ground there. Cold mud, rain-pocked. Nothing pressed into it but rain. He worked along the wall's foot, between the stacks and the stone, and read the whole stretch of it twice by feel and by the grey shapes the dark allowed — no fresh slide-track in the mud, no shed skin caught on the splits, nothing new at all since the morning they had dragged the two of them out of this pile.

Whatever the woodpile had sheltered, it sheltered nothing now. The wheel turned, the rain came down the wall's face in a thin sheet, and the yard kept its dark windows.

The contract slip sat in his pouch with its seal showing one boar against three, and the orchards lay half an hour west through the wet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":142,"why":"travel","fraction":4800} · check.recorded {"what":"the woodpile for fresh sign","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":85,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.coldford_mill_yard_a_ha…
**World events:** moved → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard · time +60 (travel) · thread.set {"thread":{"id":"thread.t38.1","text":"Fresh sign confirmed at the mill yard woodpile, and the adder itself found basking at the wall's corner, its body back in the shadow of the stacks","kind":"threat","status":"resolve… · fact.asserted {"fact":{"id":"f.t67.m150.d4_2.1","s":"npc.dredge","p":"miller","o":"Coldford mill yard","since":{"turn":67,"minute":2580},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","ms… · fact.asserted {"fact":{"id":"f.t67.m150.d5_3.1","s":"npc.nesta","p":"baker","o":"Coldford mill yard","since":{"turn":67,"minute":2580},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg"… · time +30 (activity) · memory.recorded {"memory":{"id":"m.t67.m150.ep","turn":67,"minute":2610,"text":"Coldford mill yard: {pc}: \"*i keep an eye on the dark rows and go check the mill yard woodpile where the fresh sign was*\"","who":["pc"],"about":[],"witnes… · pulse.outcome {"v":2,"turn":67,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1911,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard","atName":"Coldford mill yard","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch); d1 18:00 → d1 19:30; gold 186 hp 116 xp 195 lvl 5 → gold 186 hp 116 xp 195 lvl 5; present []
**Player's next observation:** —

## Turn 76 (chat 151/152, reply: narrator)
**Player (via text):** *nothing more to find here tonight. i start the long wet walk back toward the village, meaning to find an inn and sleep until morning*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* done for the night, head back and rest

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"i start the long wet walk back toward the village"},{"seq":2,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","needs":1,"quote":"meaning to find an inn and sleep until morning"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives at Alderwatch (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Alderwatch. / 2. SLEEPS until morning — resolved by the engine: 690 minutes pass; it is now Day 3, 08:00 (early morning). Recovery booked: HP 116→125/125, MP 151→176/176; tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The walk back was long and wet and uneventful. The lane to Alderwatch ran dark under the rain, hedgerows streaming, the ditches chuckling with the night's water, and nothing crossed his path but a drowned smell of soaked earth and one startled owl that clattered out of an oak and away. By the time the city wall rose out of the dark, its limestone gone black with wet, the rain had worked through the outer seams of his clothes and his hands had gone clumsy on the staff. The gate watch let him in without ceremony — one look at the staff, one at the Guild plate he fished out, a jerk of the chin — and the streets inside were stone and lamplight and the sound of his own boots.

The Mitre and Key had one candle burning in its window and a smell of banked peat through the door. The grey-plaited innkeeper looked up from the last of her ledgers, took his coin for a room without asking anything but "bed or floor?", and the coin answered for him. The room was narrow and clean, the shutters kept most of the rain out, and he was asleep before his boots were properly off.

Sleep took everything: the orchard, the ditch, the cold mud at the woodpile, and gave it all back nothing until morning.

Light through the shutter seam woke him. Day three. He lay a moment listening to the street — carts already rolling, a man crying the price of something in a flat voice, gulls — and the body told him plainly what the night had given back: the ache in his hands gone, the mana's hollow pulled full again, the leg as good as the day he'd walked out of the healer's. Good as new, more or less.

Below, the common room smelled of bread and bacon fat, and the morning crowd of Alderwatch was already thickening on the cobbles outside — stallholders, porters, the ordinary roar of a market day getting under way. His pouch sat where he'd left it, contract slip and all, and the day stood open.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":151,"why":"travel","fraction":3600} · resource.changed {"id":"pc","resource":"hp","value":125,"why":"sleep"} · resource.changed {"id":"pc","resource":"mp","value":176,"full":true,"why":"sleep"}
**World events:** moved → loc.alderwatch · time +60 (travel) · time +690 (sleep) · scene.entered {"id":"npc.innkeeper_mitre","band":null} · entity.updated {"id":"npc.innkeeper_mitre","set":{"at":"loc.alderwatch"}} · overreach.noted {"kind":"payment","what":"the innkeeper took his coin for a room at the Mitre and Key, amount never named"} · memory.recorded {"memory":{"id":"m.t68.m152.ep","turn":68,"minute":3360,"text":"Alderwatch: {pc}: \"*nothing more to find here tonight. i start the long wet walk back toward the village, meaning to find an inn and sleep until morning*\"… · pulse.outcome {"v":2,"turn":68,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1413,"repaired":false,"deltas":2,"rejected":0}
**Corrections:** ["Your last reply had Alaric decide something he had not decided (the innkeeper took his coin for a room at the Mitre and Key, amount never named); it did not happen. Alaric decides only what PLAYER ACTIONS list."]
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.coldford_mill_yard_a_half_hour_east_of_alderwatch.coldford_mill_yard (Coldford mill yard < Coldford mill yard, a half-hour east of Alderwatch) → loc.alderwatch (Alderwatch < Valedorn Crown); d1 19:30 → d2 08:00; gold 186 hp 116 xp 195 lvl 5 → gold 186 hp 125 xp 195 lvl 5; present ["innkeeper[npc.innkeeper_mitre home loc.alderwatch.mitre_and_key_inn]"]
**Player's next observation:** —

## Turn 77 (chat 153/154, reply: narrator)
**Player (via text):** *i head down to the common room, get some breakfast and listen to the morning noise for anything worth hearing*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* eat, hear rumors

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the common room"},"quote":"i head down to the common room"},{"seq":2,"type":"use","object":"obj.t104.half_a_loaf_of_bread","qty":1,"quote":"get some breakfast"},{"seq":3,"type":"activity","kind":"search","what":"listening to the morning noise for anything worth hearing","minutes":null,"until":null,"quote":"listen to the morning noise for anything worth hearing"}]]
**Engine lines to narrator:** 1. GOES — to the common room, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. EATS — 1 portion of half a loaf of bread; none left. No other meal is eaten or used up. / 3. SEARCHES listening to the morning noise for anything worth hearing for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 45) → SUCCESS — reveal a concrete discovery, encounter or actionable lead; a teaser-only answer is not a resolved search.

**Narrator:** The common room was half full and smelled of woodsmoke and bacon. The innkeeper worked the bar two-handed, hauling mugs, cutting bread, and she pushed a plate of the morning's fry-up across to him with bread to follow when he held out coin for it. She went back to her ledgers without ceremony.

He ate and listened.

The noise came in layers — the street roar through the shutters, a cart grinding past the door, gulls arguing over the roof gutter, two porters by the window trading complaints about the price of lamp oil. Ordinary market-day morning. He let it wash over him and pulled at the threads of it.

"You can tell it to the Guild for all I care," said one of the porters, not quietly. "Reeve Hartel's men were out at first light, and I had it off the cider-man himself. North track, the forty-row block. Two of his rails torn down clean and the pigs had been at the windfall apples all night. Big pigs, he said. Big as calves."

"Green Rows again," said the other. "They had a bad week of it by the low rows, I heard. Somebody's been at them with a bow or a bolt — one carcass the keepers found in a ditch."

"Bolt," the first said, and spat lightly. "Maybe. More fool them if they're after those things with a bolt. Forty-row block, they'll want a hunting party, not a hero."

The talk moved on to the price of slate, and the porters took their mugs to the door.

So: not the low rows where the notice had put them, but the forty-row block off the north track — fresh rails down, windfall eaten, and this very morning. Whether it was worth more than a bolt and a half was another question. The contract slip sat dry and whole in his pouch, its seal showing one boar against three.

Outside, the market noise climbed toward the full morning.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.consumed {"id":"obj.t104.half_a_loaf_of_bread","by":"pc"} · check.recorded {"what":"listening to the morning noise for anything worth hearing","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":45,"success":true,"claimed":true,"by":"engine","seq":3,"search":false,"at":"loc.alderwatch",…
**World events:** place+ loc.alderwatch.the_common_room (site, parent loc.alderwatch) · moved → loc.alderwatch.the_common_room · time +15 (travel) · thread.set {"thread":{"id":"thread.t69.1","text":"Someone armed with a bow or bolt has been shooting the Green Rows boars; the keepers found a carcass in a ditch","kind":"mystery","status":"open","since":{"turn":69,"minute":3375},"… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t69.m154.ep","turn":69,"minute":3395,"text":"the common room: {pc}: \"*i head down to the common room, get some breakfast and listen to the morning noise for anything worth hearing*\"","who":["pc"],"ab… · pulse.outcome {"v":2,"turn":69,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2510,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.the_common_room","atName":"the common room","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch.the_common_room (the common room < Alderwatch); d2 08:00 → d2 08:35; gold 186 hp 125 xp 195 lvl 5 → gold 186 hp 125 xp 195 lvl 5; present []
**Player's next observation:** —

## Turn 78 (chat 155/156, reply: narrator)
**Player (via mixed):** *i finish up and head out. forty-row block off the north track, that was the fresh sign i was chasing*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* head to the forty-row block off the north track

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","quote":"i finish up and head out. forty-row block off the north track, that was the fresh sign i was chasing"}]]
**Engine lines to narrator:** 1. GOES — to Green Rows orchards, Alderwatch countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He rinsed the plate's grease with the last of the hot mug, set coin by the plate's weight, and went out into the market roar.

The north track out of Alderwatch ran between hedgerows already busy — carts of early peas, a flock of geese with an irritable drover, two mounted men wearing the crown's colours at a crossroads who paid him no mind. The rain had passed in the night; the morning came up bright and steaming, the ditches loud, the fields drying in patches. Twice he passed signs of the night's talk for anyone with eyes: a ridden fence line muddied by cloven hooves, and once, in a long meadow, the flattened path of something heavy that had taken the ditch and gone on. But the track itself gave him nothing close, and the way ran its hour without event.

The Green Rows orchards opened around him a little before ten — long grass avenues between rows of heavy old apple trees, their grass still wet, the air thick with the cidery sweetness of last autumn's windfall rotting down. His own yesterday's business had left its marks along the lower ditch: the churned fence line, dark stain in the grass where the boar had fallen, the blackthorn corner. The keepers had been, or someone had — the carcass in the ditch was gone, dragged or carted away, nothing left but the flattened reeds.

He walked the rows toward the north side, and the forty-row block announced itself before he reached it. Rails torn down, just as the porters had it — two of them splintered at the posts, sprung open wide enough to drive a cart through, and beyond them the ground looked like a battlefield of the small kind: earth ploughed up in great rooted swaths, half-eaten apples strewn and trampled, mud drying on the grass in long greasy flank-marks where big bodies had pushed through. The smell hung strong — pig, rot and bruised fruit.

Fresh as morning. Whatever had fed here had fed while the light was coming up, and the torn rail was damp-cut, not grey.

He stood at the gap with the wind in his face, the orchard rows running away quiet ahead, the far side screened by the trees.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:engine_owned_fact  · moved → loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside · time +60 (travel) · fact.asserted {"fact":{"id":"f.t70.m156.d3.1","s":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","p":"fresh_boar_sign","o":"forty-row block: rails splintered, ground ploughed, damp-cut rail — boars fed there at daw… · memory.recorded {"memory":{"id":"m.t70.m156.d5_2.1","turn":70,"minute":3455,"text":"{pc} returned to the Green Rows at morning and read fresh sign at the forty-row block; his previous boar kill had been cleared away.","who":["pc"],"witn… · memory.recorded {"memory":{"id":"m.t70.m156.ep","turn":70,"minute":3455,"text":"Green Rows orchards, Alderwatch countryside: {pc}: \"*i finish up and head out. forty-row block off the north track, that was the fresh sign i was chasing*\… · pulse.outcome {"v":2,"turn":70,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2033,"repaired":false,"deltas":4,"rejected":1}
**Corrections:** ["\"Boars Rooting the Orchard Rows\" is expired (the engine's state; the story does not change it)."]
**Turn end:** {"at":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","atName":"Green Rows orchards, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.the_common_room (the common room < Alderwatch) → loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside); d2 08:35 → d2 09:35; gold 186 hp 125 xp 195 lvl 5 → gold 186 hp 125 xp 195 lvl 5; present []
**Player's next observation:** —

## Turn 79 (chat 157/158, reply: narrator)
**Player (via text):** *i move into the forty-row block quiet and low, looking for any fresh sign the rain missed*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* hunt the boars at the forty-row block

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the forty-row block"},"manner":{"kind":"stealth","scope":"action"},"quote":"i move into the forty-row block quiet and low"},{"seq":2,"type":"activity","kind":"search","what":"fresh sign the rain missed","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"looking for any fresh sign the rain missed"}]]
**Engine lines to narrator:** 1. MOVES — to the forty-row block, within Green Rows orchards, Alderwatch countryside: he stays at Green Rows orchards, Alderwatch countryside; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment. / 2. SEARCHES fresh sign the rain missed for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 69) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He went in under the torn rail, quiet and low, boots finding the grass between the muddy swaths.

The rows took him in and shut the orchard noise away. Wind worked through the upper branches, wet leaves shifting, and the cidery rot-thick air lay along the ground. He moved from swath to swath, reading the mud the way he'd read the ditch yesterday — the greasy flank-marks on the trunks where big bodies had rubbed themselves clean, a wallow scooped out where a path of standing water had gathered, apple pulp ground into the earth in half-eaten patches. All of it said the same thing: big, several, and here at first light.

But the rain said the rest. Every print he found was softened at the edges, the sharper edges drowned, the deep hollows holding water and nothing readable in them. He worked the ground twice — along the ruined rail line, back through the rows to the older run-off, down to where the block met the north hedgerow — and got the same answer each time: direction of travel clearly enough in the churn, but no clean track, no age on the sign the rain hadn't already taken. Whatever the pigs had left before or after their dawn feed, the night's water had spent it.

An hour in, he stood in the middle of the block with the wet grass soaking his shins and called it honestly: nothing new this way. The rain had taken the ground's memory, and what was left was what he'd read standing at the gap — they'd been here at dawn, big ones, more than one, and the orchard ahead ran away quiet without telling him which way they'd gone or how far.

Somewhere off through the rows a woodpecker knocked and stopped. The grass dripped. The windfall smell hung thick in the still air between the trunks.

He was crouched at a windfall patch, reading the mud for the third time, when he heard it — a slow, heavy rustle in the understory off to his left, back toward the torn rail, where nothing should have been moving at all.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"fresh sign the rain missed","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":69,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.green_rows_orchards_alde…
**World events:** thread.set {"thread":{"id":"thread.t62.1","text":"The rain has washed out the Green Rows tracks: all prints softened at the edges, no clean track or age on the sign; only the churn says big ones, several, feeding here at dawn befor… · thread.set {"thread":{"id":"thread.t71.1","text":"A slow, heavy rustle in the understory toward the torn rail, where nothing should be moving.","kind":"sign","status":"open","since":{"turn":71,"minute":3455},"updated":{"turn":71,"m… · time +60 (activity) · memory.recorded {"memory":{"id":"m.t71.m158.ep","turn":71,"minute":3515,"text":"Green Rows orchards, Alderwatch countryside: {pc}: \"*i move into the forty-row block quiet and low, looking for any fresh sign the rain missed*\"","who":["… · pulse.outcome {"v":2,"turn":71,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1969,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","atName":"Green Rows orchards, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside); d2 09:35 → d2 10:35; gold 186 hp 125 xp 195 lvl 5 → gold 186 hp 125 xp 195 lvl 5; present []
**Player's next observation:** —

## Turn 80 (chat 159/160, reply: narrator)
**Player (via text):** *i freeze and listen, readying a spell in case the rustle comes my way*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* find out what's moving

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The spell gathered in his palm before he'd finished going still — heat spreading along his fingers, the arcana pooling low and held, ready to be thrown the moment the rustle broke cover. He let his breath out slow through his nose and listened.

The rustle went on. Unhurried. Heavy, but not running — the sound of something big moving without care, pushing through the row-grass toward the windfall patch where he crouched. Not away from him. Toward the apples.

A branch bowed at the row's end. Between the trunks came a shoulder first — bristled, mud-caked, dark — then the head, low-slung and rooting, tusks glinting dully as it lipped at a half-eaten apple and crunched it whole. Grown boar, big as the porters had said, big as a calf and built harder, its flanks slicked with wet mud where it had wallowed. It had come back for the windfall with the morning still bright, and it had not looked at him yet. The grass between them was knee-high and wet, and he was downwind of it, and it rootled along the row with its nose to the earth, twenty paces off and drifting nearer the windfall pile at his feet.

He held the spell. His hand ached faintly with the holding of it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.progressed {"id":"quest.boars_in_the_green_rows","objective":"locate a grown boar at the Green Rows windfall patch","status":"open"}
**World events:** scene.entered {"id":"mon.boar2","band":"MEDIUM"} · scene.position {"id":"mon.boar2","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.boar2","level":"unaware"} · thread.set {"thread":{"id":"thread.t71.1","text":"A slow, heavy rustle in the understory toward the torn rail, where nothing should be moving.","kind":"sign","status":"resolved","since":{"turn":71,"minute":3455},"updated":{"turn":7… · memory.recorded {"memory":{"id":"m.t72.m160.ep","turn":72,"minute":3515,"text":"Green Rows orchards, Alderwatch countryside: {pc}: \"*i freeze and listen, readying a spell in case the rustle comes my way*\"","who":["pc"],"about":["mon.b… · pulse.outcome {"v":2,"turn":72,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1432,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","atName":"Green Rows orchards, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside); d2 10:35 → d2 10:35; gold 186 hp 125 xp 195 lvl 5 → gold 186 hp 125 xp 195 lvl 5; present ["the bigger one, shoulder humped wide abo*[mon.boar2]"]
**Player's next observation:** —

## Turn 81 (chat 161/162, reply: narrator)
**Player (via mixed):** *i let the spell fly at the big one before it sees me*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:mage.arcane_bolt","ok":true},{"step":"aim:mon.boar2","ok":true}],"looks":null,"problem":null}
*intent:* ambush the boar with a bolt

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.boar2","quote":"i let the spell fly at the big one before it sees me"}]]
**Engine lines to narrator:** 

**Narrator:** He let it fly.

The bolt left his palm as a bright thread of force, crossing the knee-high grass before the sound of it finished leaving him — and it took the boar square behind the shoulder, where the mud-slicked flank was thinnest. The ambush gave it nothing to answer. The crack of the strike rolled down the orchard rows like a green log splitting, and the great body simply went down: legs folding, the head with its glinting tusks ploughing a last furrow into the churned earth, one hind hoof kicking twice at nothing before it stilled.

Then only the wind in the wet leaves, and the cidery rot, and his own heart going hard against his ribs.

He stayed crouched a moment, spell-ache still cooling in his fingers, watching the shape among the windfalls. Something had changed in him with the kill — he could feel it settling, a new steadiness, the arcana sitting easier in its channels than it had a week ago. He'd thrown that bolt harder than any before it, and it hadn't even cost him what the last ones had.

The boar didn't move. It wasn't going to. Big as the ditch boar yesterday, maybe bigger, its bristles rain-dark and its flank already cooling where the bolt had burned the hide.

He got up out of the wet grass stiffly, shins soaked through, and crossed the twenty paces to where it lay. The windfall apples were scattered where its fall had sent them rolling. Somewhere off to the north, in the rows beyond the hedgerow, a crow had started up at the crack of the strike — one voice, then two, ragged and annoyed.

He'd come out here chasing fresh sign and found the biggest thing in the orchard instead, and it had never known he was there. His pouch hung quiet and light at his hip, the hide and the tusk already his without his having touched them, and the morning had turned warm with the sun burning the last rain off the grass.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t73","phase":"ACTIVE","round":1,"order":["mon.boar2","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":5,"rank":"F"… · resource.changed {"id":"pc","resource":"mp","value":167} · entity.status {"id":"mon.boar2","status":"dead"} · xp.changed {"id":"pc","xp":515,"amount":320,"reason":"Combat XP (Wild Boar B 320)"} · level.up {"id":"pc","level":6,"xp_after":15,"need":500,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp":22},"need":50,"why":"an attack on a foe in enc.t73","key":"fight:enc.t73:mage.arcane_bolt"} · encounter.ended {"id":"enc.t73","summary":{"defeated":["mon.boar2"],"escaped":[],"xp_awarded":320,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":2,"pp":4},"to":{"prof":2,"pp":22},"need":5… · object.added {"id":"obj.loot.wild_boar.hide.f","qty":1} · object.added {"id":"obj.loot.wild_boar.tusk.f","qty":1}
**World events:** scene.awareness {"id":"mon.boar2","level":"aware"} · fact.asserted {"fact":{"id":"f.mon.boar2.status.t73","s":"mon.boar2","p":"status","o":"dead","since":{"turn":73,"minute":3515},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"enc.… · knowledge.gained {"who":"pc","about":"f.mon.boar2.status.t73","stance":"knows","source":"witnessed","turn":73,"minute":3515} · memory.recorded {"memory":{"id":"m.enc.t73","turn":73,"minute":3515,"text":"Fight at Green Rows orchards, Alderwatch countryside: {pc} (Arcane Bolt) vs the the bigger one, shoulder humped wide abo — killed.","who":["pc","mon.boar2"],"wi… · entity.updated {"id":"mon.boar2","set":{"looted":"enc.t73"}} · REJECTED quest.ready:quest_count  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1542,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["\"Boars in the Green Rows\" is still IN PROGRESS: the engine counts 2 of 3 wild boar defeated. This fixed hunt requires its published engine count; narrative alternatives do not complete it."]
**Turn end:** {"at":"loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside","atName":"Green Rows orchards, Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside); d2 10:35 → d2 10:35; gold 186 hp 125 xp 195 lvl 5 → gold 186 hp 125 xp 15 lvl 6; present ["the bigger one, shoulder humped wide abo*[mon.boar2 dead]"]
**Player's next observation:** —

## Turn 82 (chat 163/164, reply: system)
**Player (via text):** #assign int 3 wil 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend level up points

**System panels:** [SYSTEM // ASSIGN]
INT +3 -> 20
WIL +2 -> 12
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
INT +3 -> 20
WIL +2 -> 12
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"INT","amount":3} · stat.assigned {"id":"pc","stat":"WIL","amount":2}
**World events:** —
**State:** loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside) → loc.alderwatch.umland.green_rows_orchards_alderwatch_countryside (Green Rows orchards, Alderwatch countryside < Alderwatch countryside); d2 10:35 → d2 10:35; gold 186 hp 125 xp 15 lvl 6 → gold 186 hp 125 xp 15 lvl 6; present ["the bigger one, shoulder humped wide abo*[mon.boar2 dead]"]
**Player's next observation:** —


# Digest 20261210-191304Z-nt_a_tavern_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Mage as my base class.
*HUD:* {"steps":[],"looks":[{"hud":["tab-sheet","class=Mage"],"steps":[{"step":"tab-sheet","ok":false,"problem":"closed"}],"note":"the control \"tab-sheet\" is closed; nothing was sent"}],"problem":null}
*intent:* Pick the Mage class in creation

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
**Player (via text):** I pick Arcane Bolt and Flame Lance as my two starter skills.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Complete character creation

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Flame Lance (P1)
STARTER GEAR EQUIPPED: Starter Arcane Staff [F] (MATK 10), Starter Light Robes [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Mage
HP 80/80 | MP 72/72 | STA 100/100
STR 5 | VIT 5 | AGI 5 | INT 6 | PER 5 | WIL 6 | Free Stat Points 0
ATK 0 | MATK 10 | DEF 3 (base 1) | MDEF 4 (…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Arcane Bolt (P1), Flame Lance (P1)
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
**Player's next observation:** Creation is complete; starting on the roadside outside town.

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I walk from the roadside into Alderwatch and head toward the town center, looking for an inn or tavern.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Enter town and find an inn

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"I walk from the roadside into Alderwatch"},{"seq":2,"type":"go","to":{"new":"the town center"},"quote":"head toward the town center, looking for an inn or tavern"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to the town center, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road climbed gently to the west gate, where the watchtower the locals must have named the town for still stood on its worn stone legs — older than the walls around it, the mortar of one patching a very different age of craft. A wagon loaded with alder trunks rumbled in ahead of him, and the gate wardens waved it through with barely a glance; Alaric they looked over a moment longer, taking in the staff and the plain robes, but the toll was for goods, not travelers, and he passed between the gatehouse shadows into the streets.

Morning noise swallowed him. Knives of the trade rang somewhere behind a timber-framed wall; a woman argued prices over baskets of dyed cloth, the wool gone a deep brown-black that could only be the alder-bark dye. The smell of bread reached him from a shuttered counter not yet open, and under it the river-stink of the mill district. Streets crossed and crossed again, each with a different traffic — apprentices at a run, a carter backing his dray, two temple wardens walking their rounds with keys at their belts.

The roads converged toward the center, where a broad square opened out around a stone cross and a market shed, stalls just being set up, awnings snapping loose. A tavern sign swung above one corner of the square — the Mitre and Key, the painted keys almost worn off the board — and on the far side, above a low door that spilled warm light even at this hour, another: the Copper Kettle, its board creaking on an old iron bracket. A serving lad was sweeping the Kettle's step, scattering last night's crumbs into the gutter.

The square sat open between them, stalls filling in around the cross.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch · time +15 (travel) · place+ loc.alderwatch.west_gate_of_alderwatch (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.west_gate_of_alderwatch","set":{},"report":{"by":null,"how":"seen","where":null,"turn":3,"minute":555}} · place+ loc.alderwatch.town_center_square (site, parent loc.alderwatch) · moved → loc.alderwatch.town_center_square · time +15 (travel) · place+ loc.alderwatch.copper_kettle (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.copper_kettle","set":{},"report":{"by":null,"how":"seen","where":null,"turn":3,"minute":570}} · place+ loc.alderwatch.mitre_and_key (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.mitre_and_key","set":{},"report":{"by":null,"how":"seen","where":null,"turn":3,"minute":570}} · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":570,"text":"Town center square: {pc}: \"I walk from the roadside into Alderwatch and head toward the town center, looking for an inn or tavern.\"","who":["pc"],"about":[],"w… · pulse.outcome {"v":2,"turn":3,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":4,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2465,"repaired":false,"deltas":5,"rejected":1,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.alderwatch.town_center_square","atName":"Town center square","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.town_center_square (Town center square < Alderwatch); d0 09:00 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I enter the Copper Kettle and look for the innkeeper, greeting them politely.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Meet the innkeeper at the Copper Kettle

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.copper_kettle","relation":"enter","quote":"I enter the Copper Kettle"}]]
**Engine lines to narrator:** 1. GOES — to Copper Kettle: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The square's traffic parted around the cross as he crossed it — a stallholder hauling a crate of early apples to his shins' height, two women pausing mid-haggle to let a goose-driven tide of herding boys through. The Copper Kettle's door stood open on its warm light, and the smell that came out was woodsmoke, boiled barley and last night's ale gone sour in the rushes.

Inside, the common room was half-empty at this hour: a carter asleep over his table in the corner, a pair of grey-clad temple wardens taking breakfast near the hearth, their swords leaned against the bench within reach. The floorboards had been swept but not yet washed. Behind the counter a broad woman with iron-grey hair and flour to her elbows was counting stock jars by lamplight, tapping each lid as she went — ale, vinegar, pickled roots — lips moving with the tally.

She looked up at the door's creak, took him in — robes, staff, an out-of-towner by everything about him — and nodded toward the tables.

"Morning. Sit where you like, food's not long out of the pot." She wiped her hands on her apron and came to the counter's edge, resting her weight on it. "Bess Carrow. I keep the Kettle. If you're wanting a room, I've two left upstairs, both clean — the back one's quieter, away from the street. And if it's breakfast, that I can do now without asking."

A pause, her eyes flicking to the staff again, frank and unhurried.

"New in town, are you? You've the look of it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.copper_kettle · place.updated {"id":"loc.alderwatch.copper_kettle","set":{"known":"visited","visited":{"turn":4,"minute":570}}} · time +15 (travel) · entity+ npc.bess_carrow Bess Carrow · scene.entered {"id":"npc.bess_carrow","band":null} · entity.updated {"id":"npc.bess_carrow","set":{"home":"loc.alderwatch.copper_kettle"}} · fact.asserted {"fact":{"id":"f.npc_bess_carrow.occupation.e5f4442b.t4","s":"npc.bess_carrow","p":"occupation","o":"innkeeper","since":{"turn":4,"minute":585},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"… · fact.asserted {"fact":{"id":"f.t4.m8.d4_2.1","s":"npc.bess_carrow","p":"offers","o":"two clean rooms left upstairs and breakfast, no prices named yet","since":{"turn":4,"minute":585},"until":null,"visibility":"public","importance":0.5… · knowledge.gained {"who":"npc.bess_carrow","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":4,"minute":585} · memory.recorded {"memory":{"id":"m.t4.seen.npc.bess_carrow","turn":4,"minute":585,"text":"first saw {pc} at Copper Kettle","who":["npc.bess_carrow","pc"],"witnesses":["npc.bess_carrow"],"seen":["npc.bess_carrow"],"location":"loc.alderwa… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":585,"text":"Copper Kettle: {pc}: \"I enter the Copper Kettle and look for the innkeeper, greeting them politely.\"","who":["pc"],"about":["npc.bess_carrow"],"witnesses":["pc… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kin…
**Turn end:** {"at":"loc.alderwatch.copper_kettle","atName":"Copper Kettle","focus":null,"missed":[]}
**State:** loc.alderwatch.town_center_square (Town center square < Alderwatch) → loc.alderwatch.copper_kettle (Copper Kettle < Alderwatch); d0 09:30 → d0 09:45; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["Bess Carrow[npc.bess_carrow home loc.alderwatch.copper_kettle]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** "I am, Bess — Alaric, a scholar of the arcane new to Alderwatch. Yes to the quieter back room, and I'll take breakfast now. Tell me, what's the town like for a mage looking for honest work?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Get a back room, breakfast, and chat with the innkeeper

**Plan:** [[{"seq":1,"type":"buy","what":"the quieter back room for the night","from":"npc.bess_carrow","qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"Yes to the quieter back room"},{"seq":2,"type":"buy","what":"breakfast","from":"npc.bess_carrow","qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"I'll take breakfast now"}]]
**Engine lines to narrator:** 1. WANTS — the quieter back room for the night; no price is known. / 2. WANTS — breakfast; no price is known.

**Narrator:** "Alaric." She said it like she was filing it somewhere. "Scholar, is it. We get all kinds."

She hitched the counter door open and came around, still talking as she ladled porridge into a deep bowl and set thick bread and butter beside it. "Room's eight gold the night, and breakfast is two more. Pay when you like, before you sleep's fine."

She nodded him toward a table near the hearth, away from the sleeping carter, and while she fetched a spoon she answered the rest, frank as the weather.

"Work for a mage, honest work — depends what you can do and who you know, same as anything. Alderwatch has its guildhall over on Tanner's Row, big one for a city this size, and they take anyone who'll register, scholar or swordsman. Fetching work, culling work, whatever's on the board. Then there's the temples — they keep scribes and light-fingers busy, some of them. And the dyers are always after someone who can fix a vat gone wrong, though they'll want papers before they let a stranger near the cloth."

She set the spoon down and folded her arms, leaning her hip against the table's edge.

"Me, I'd say the guildhall first. Registering costs a bit, but a wizard with a guild mark gets sent for — folk don't come knocking at an inn asking after spellwork they can't check. Nobody trusts what they can't check." A shrug. "That's my view. Eat your breakfast while it's hot."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED learn:world_rule  · REJECTED offer:offer  · REJECTED offer:offer  · thread.set {"thread":{"id":"thread.t5.1","text":"Bess advises the Adventurers' Guildhall first for honest mage work: registering gets a wizard with a guild mark sent for; temples keep scribes busy, and the dyers want papers before … · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":585,"text":"Copper Kettle: {pc}: \"\"I am, Bess — Alaric, a scholar of the arcane new to Alderwatch. Yes to the quieter back room, and I'll take breakfast now. Tell me, wha… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4919,"repaired":false,"deltas":4,"rejected":3}
**Corrections:** ["No price was recorded for the quieter back room for the night (the reply's words do not carry this price (quote_not_found)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Bess Carrow named no binding total for the quieter back room for the night. If Bess Carrow means to sell them, Bess Carrow says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing.","No price was recorded for breakfast (porridge, thick bread…
**Turn end:** {"at":"loc.alderwatch.copper_kettle","atName":"Copper Kettle","focus":null,"missed":[]}
**State:** loc.alderwatch.copper_kettle (Copper Kettle < Alderwatch) → loc.alderwatch.copper_kettle (Copper Kettle < Alderwatch); d0 09:45 → d0 09:45; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["Bess Carrow[npc.bess_carrow home loc.alderwatch.copper_kettle]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** Breakfast and the back room it is — that's eight gold for the room and two for breakfast, ten in all. I'll take them, Bess. And thank you; the guildhall sounds right. After I eat, I'll head over to Tanner's Row and register with the guild, then come back by this evening.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept Bess's confirmed price and buy room plus breakfast, then plan the guild visit

**Plan (repaired):** [[{"seq":1,"type":"buy","what":"the back room for the night","from":"npc.bess_carrow","qty":null,"max_gold":8,"any_price":false,"price_evidence":{"basis":"total","quote":"that's eight gold for the room"},"quote":"Breakfast and the back room it is — that's eight gold for the room"},{"seq":2,"type":"buy","what":"breakfast","from":"npc.bess_carrow","qty":null,"max_gold":2,"any_price":false,"price_evidence":{"basis":"total","quote":"two for breakfast"},"quote":"and two for breakfast, ten in all. I'll take them, Bess"},{"seq":3,"type":"use","object":{"new":"breakfast"},"qty":1,"quote":"Eat your breakfast while it's hot — I'll take them"},{"seq":4,"type":"intent.set","goal":"head to Tanner's Row, register with the guild, then come back by this evening","to":"loc.alderwatch.guild_hall","quote":"After I eat, I'll head over to Tanner's Row and register with the guild, then come back by this eveni…
**Engine lines to narrator:** 1. BUYS — the back room for the night if the price is at most 8 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines. / 2. NOT AGREED IN ADVANCE — breakfast: the limit of 2 gold is not carried by his own words in this message (or not unambiguously), so he has agreed to no price yet. Nothing changes hands; he may name his limit or accept a named price. Let the seller name the price, then stop. / 3. CANNOT USE — he does not hold breakfast. / 4. GOAL NOTED — "head to Tanner's Row, register with the guild, then come back by this evening" (Adventurers' Guild hall, Alderwatch): his own decision, remembered; nothing happens until he acts on it…

**Narrator:** "Back room it is," Bess said, and jerked her chin toward the stairs. "Eight gold for the night, that's the rate — and your breakfast's two more. Ten the lot."

She held out a hand, palm up, waiting over the counter, the porridge steaming on the board beside her ready to be his as soon as the coin was.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t12.1","seller":"npc.bess_carrow","at":"loc.alderwatch.copper_kettle","status":"open","canon":false,"turn":6,"lines":[{"id":"l1","what":"back room for the night","kind":"service","service":"lodging"… · transaction.completed {"offer":"offer.t12.1","lines":["l1"],"gold":8,"seller":"npc.bess_carrow"} · coin pc -8 · service.granted {"service":"lodging","what":"back room for the night","by":"npc.bess_carrow","at":"loc.alderwatch.copper_kettle","turn":6,"offer":"offer.t12.1","line":"l1"} · offer.closed {"id":"offer.t12.1","status":"accepted","lines":["l1"]}
**World events:** memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":585,"text":"Copper Kettle: {pc}: \"Breakfast and the back room it is — that's eight gold for the room and two for breakfast, ten in all. I'll take them, Bess. And thank you… · pulse.outcome {"v":2,"turn":6,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2307,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["BOUGHT AFTER THE LAST REPLY — Alaric paid Bess Carrow 8 gold for back room for the night (the engine booked it after that reply, within the price he had agreed to): it is done. Show the hand-over now if the last reply did not; he pays nothing more for it and does not buy it again.","NOT BOUGHT — breakfast: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.alderwatch.copper_kettle","atName":"Copper Kettle","focus":null,"missed":[]}
**State:** loc.alderwatch.copper_kettle (Copper Kettle < Alderwatch) → loc.alderwatch.copper_kettle (Copper Kettle < Alderwatch); d0 09:45 → d0 09:45; gold 50 hp 80 xp 0 lvl 1 → gold 42 hp 80 xp 0 lvl 1; present ["Bess Carrow[npc.bess_carrow home loc.alderwatch.copper_kettle]"]
**Player's next observation:** The room was booked for 8 gold, but the breakfast purchase was refused until named separately.

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** The room is booked — and breakfast is still owed: two gold for the porridge, bread and butter. I pay Bess the two gold and take my breakfast.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Buy the breakfast at the agreed price, then plan the guild visit

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t12.1","lines":["l2"],"qty":null,"party_words":null,"agreed_gold":2,"price_evidence":{"basis":"total","quote":"two gold for the porridge, bread and butter"},"quote":"I pay Bess the two gold and take my breakfast."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — breakfast for 2 gold; he pays Bess Carrow.

**Narrator:** The two gold crossed her palm, and Bess bit one in the old habit before it vanished into the apron pocket with the rest. "That's breakfast seen to. Room's already yours — key's on the ring behind the bar, third hook, back door at the end of the landing. Nothing touched in there since spring, and the straw's fresh."

She pushed the bowl toward him and poured a mug of small ale to go with it. The porridge was barley with a pat of butter going gold at the middle, salted proper, and the bread was yesterday's but warm from the hearthstone, the butter thick.

"Guild's easy to find," she said, moving back to her jars while he ate. "Down Pasture Street to the third bridge, then left along the water — you'll hear it before you see it, there's a practice yard behind the hall and they're at it most hours. Say you want to register, they'll walk you through it." A lid tapped shut. "Take your time over that, mind. They don't love a scholar who spells worse than he writes."

The carter in the corner snored on. One of the temple wardens glanced over, then back to her bread, and the smoke of the morning settled in around the warm bowl.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t12.1","lines":["l2"],"gold":2,"seller":"npc.bess_carrow"} · coin pc -2 · service.granted {"service":"meal","what":"breakfast","by":"npc.bess_carrow","at":"loc.alderwatch.copper_kettle","turn":7,"offer":"offer.t12.1","line":"l2"}
**World events:** time +20 (narration) · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":605,"text":"Copper Kettle: {pc}: \"The room is booked — and breakfast is still owed: two gold for the porridge, bread and butter. I pay Bess the two gold and take my breakf… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4707,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.copper_kettle","atName":"Copper Kettle","focus":null,"missed":[]}
**State:** loc.alderwatch.copper_kettle (Copper Kettle < Alderwatch) → loc.alderwatch.copper_kettle (Copper Kettle < Alderwatch); d0 09:45 → d0 10:05; gold 42 hp 80 xp 0 lvl 1 → gold 40 hp 80 xp 0 lvl 1; present ["Bess Carrow[npc.bess_carrow home loc.alderwatch.copper_kettle]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** Thank you for the breakfast, Bess — and the directions. I'll head to the guildhall on Tanner's Row now and come back by this evening. If you're around, I'd like to hear more about the dyers then.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Finish the chat at the inn and leave for the guildhall errand

**Plan:** [[{"seq":1,"type":"journey.continue","quote":"I'll head to the guildhall on Tanner's Row now and come back by this evening."}]]
**Engine lines to narrator:** 1. CONTINUES — toward Adventurers' Guild hall, Alderwatch, his own goal "head to Tanner's Row, register with the guild, then come back by this evening" (the story decides how far he gets and whether he arrives; it does not move him further than this message does). He set off saying "After I eat, I'll head over to Tanner's Row and register with the guild, then come back by this evening.": that is still his way.

**Narrator:** "I'm always around," Bess said. "Unless the ale's gone to my head." She wiped her hands down the apron and turned back to her jars, done with him in the friendly way innkeepers are done.

The morning outside was bright and busy. Pasture Street ran downhill past a wheelwright's yard where two boys steamed hoops over a fire, past a woman selling baked apples off a handcart, the smell of cinnamon reaching him before her voice did. The third bridge was old stone, its parapet worn smooth, and from it he could see the river going green and slow under the morning, barges tied two deep below.

He heard the practice yard before he saw it, just as Bess had promised: the crack of wooden blades, a man's voice counting, someone else cursing in a friendly way. Tanner's Row ran along the water, dye-works on the far side with their cloth hanging like sails, and the guildhall stood broad-gabled among them, dark green doors tall enough for a loaded cart. Over them, hammered bronze on a painted shield: a sword and a staff crossed behind a plain round shield.

The doors stood open. Inside, past a wide entryway smelling of leather and lamp oil, a clerk sat behind a low counter sorting papers, and beyond her the yard sounds came through an inner arch. A man in a mail shirt leaned against the wall by the door with his arms crossed, watching the street idly, and his eyes came to Alaric as he came up the steps — took in the staff, the robes, the red — and went back to the street without much interest.

The clerk looked up from her papers. She was grey-templed, quick-eyed, a Guild plate on a cord around her neck with a single notch in the rim.

"Morning. Business or registering?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.bess_carrow","set":{"at":"loc.alderwatch.copper_kettle"}} · moved → loc.alderwatch.guild_hall · time +15 (travel) · entity+ npc.personguildclerk_a guild clerk grey-templed quick-eyed guild plate on… · scene.entered {"id":"npc.personguildclerk_a","band":null} · entity.updated {"id":"npc.personguildclerk_a","set":{"home":"loc.alderwatch.guild_hall"}} · fact.asserted {"fact":{"id":"f.npc_personguildclerk_a.occupation.60a42ba4.t8","s":"npc.personguildclerk_a","p":"occupation","o":"Guild clerk","since":{"turn":8,"minute":620},"until":null,"visibility":"public","importance":0.5,"hard":f… · REJECTED person.new:ambient  · knowledge.gained {"who":"npc.personguildclerk_a","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":8,"minute":620} · memory.recorded {"memory":{"id":"m.t8.seen.npc.personguildclerk_a","turn":8,"minute":620,"text":"first saw {pc} at Adventurers' Guild hall, Alderwatch","who":["npc.personguildclerk_a","pc"],"witnesses":["npc.personguildclerk_a"],"seen":… · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":620,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"Thank you for the breakfast, Bess — and the directions. I'll head to the guildhall on Tanner's Row now and come bac… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.copper_kettle (Copper Kettle < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:05 → d0 10:20; gold 40 hp 80 xp 0 lvl 1 → gold 40 hp 80 xp 0 lvl 1; present ["guild clerk[npc.personguildclerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** "Registering, please — I'm a mage new to Alderwatch and looking for honest work."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Register at the guildhall as an errand before returning to Bess this evening

**Plan:** [[{"seq":1,"type":"guild.register","quote":"Registering, please"}]]
**Engine lines to narrator:** 1. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay.

**Narrator:** "Registering." She set her papers down and reached under the counter for a ledger, thumping it open to a fresh line. "Good. That's simpler than business."

She took a measuring glance at him — the staff, the robes — the way a farrier looks at a horse's legs. "Mage, you said. You'll stand on the stone when we do the reading, so the plate goes out with your name right on it. That part's included."

Then she turned the ledger toward him and laid a flat hand beside the empty row.

"It's twenty gold, once, and it's yours for life. Covers the plate, the reading, use of any branch in the kingdom and the rolls shared between them. Novice is where everyone starts, no matter what you can do — the Guild's rank is ours to give, the other kind is measured, and the stone will sort that out for the record either way." She said it like a thing said a hundred times that morning, and would say again before noon. "You'll want your name as it should be written, and where you last came from for the registry. The fee's the only cost there is — no yearly toll, no dues."

Beyond her, the practice-yard counting went on, and someone laughed at a missed parry.

"So. Twenty gold, the stone, and your name in the book." She waited, a quill already loose in her fingers. "Paying now?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.alderwatch.guild_hall","status":"open","canon":true,"turn":9,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registrati… · quest.created {"quest":{"id":"quest.boars_rooting_the_millbrook_orchards","title":"Boars Rooting the Millbrook Orchards","kind":"guild_contract","client":"Millbrook cider-growers' cooperative","giver":null,"rank":"Novice","level":3,"q… · quest.created {"quest":{"id":"quest.wolf_pack_on_the_drover_road","title":"Wolf Pack on the Drover Road","kind":"guild_contract","client":"Alderwatch drovers' guild","giver":null,"rank":"Novice","level":5,"qtype":"dangerous","payout_g… · quest.created {"quest":{"id":"quest.clear_the_upper_galleries_of_the_old_crown_catacombs_level_1","title":"Clear the Upper Galleries of the Old Crown Catacombs (level 1)","kind":"guild_contract","client":"Temple wardens of Alderwatch"… · quest.created {"quest":{"id":"quest.cull_one_serpent_at_the_reed_banks_of_the_west_ford","title":"Cull one serpent at the reed banks of the west ford","kind":"guild_contract","client":"Heron the ford-keeper","giver":null,"rank":"Novic… · quest.created {"quest":{"id":"quest.mothers_ring_at_the_fallen_milestone_shrine","title":"Mother's Ring at the Fallen-Milestone Shrine","kind":"guild_contract","client":"Tansy Weirrell, seamstress of the Copper Kettle lane","giver":nu…
**World events:** place+ loc.alderwatch.umland.millbrook_orchards_two_miles_south_of_alderwatch (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.millbrook_orchards_two_miles_south_of_alderwatch","set":{"populations":[{"anchor":"boar","species":"wild boar","levels":[1,3]}]}} · place+ loc.alderwatch.umland.the_pine_ridges_along_the_north_drover_road (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_pine_ridges_along_the_north_drover_road","set":{"populations":[{"anchor":"wolf","species":"grey wolf","levels":[4,7]}]}} · place+ loc.alderwatch.umland.the_reed_banks_of_the_west_ford (wilderness, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_reed_banks_of_the_west_ford","set":{"populations":[{"anchor":"serpent","species":"serpent","levels":[1,1]}]}} · place+ loc.alderwatch.umland.shrine_of_the_fallen_milestone (site, parent loc.alderwatch.umland) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":620,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Registering, please — I'm a mage new to Alderwatch and looking for honest work.\"\"","who":["pc"],"about":["npc.p… · pulse.outcome {"v":2,"turn":9,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor",…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:20 → d0 10:20; gold 40 hp 80 xp 0 lvl 1 → gold 40 hp 80 xp 0 lvl 1; present ["guild clerk[npc.personguildclerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** "Yes — twenty gold, paying now. Alaric, last from the capital archives. Write me in and I'll stand on the stone."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay the 20 gold fee and register with the Guild

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"Yes — twenty gold, paying now"}}],[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":20,"price_evidence":{"basis":"total","quote":"Yes — twenty gold, paying now"},"quote":"Yes — twenty gold, paying now"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** The coins went onto the counter one by one, twenty of them, and the clerk counted them into a drawer with a two-fingered sweep, then took up the quill.

"Alaric. Last from the capital archives." She wrote it in a hand that had done a thousand names, blotted it, and turned the ledger back. "Stand you on the stone, then."

The stone was a squat cylinder of grey crystal set into the floor at the room's end, worn shiny at the middle where a hundred boots had stood. She cupped her hand over its top and spoke a word; light stirred inside it, climbing from a dull glow to a pale, steady shine that pooled up around Alaric's shins and let go.

"F," she said, reading it off without ceremony, and made a second note in the ledger. "That's the least of the measures and no shame in it — every fresh member starts where the stone puts them, and it climbs when you do." She turned to a rack behind her and came back with a small bronze plate on a cord, a single notch in its rim to match her own. "Wear it where it can be seen. It says you're the Guild's, and folk deal with the Guild's differently than with a stranger with a staff. It gets you the board, the rolls at any branch, and first call on work suited to your standing."

She held it out across the counter, and that was that — no oath, no bell, just ink drying in the book.

"Now." She nodded toward the back wall, where a wide corkboard hung beside the inner arch, papers pinned in neat rows. "That's today's Novice board. Read what you like; anything you want is claimed at this desk, same as you paid at this desk. The practice yard's through the arch if you'd see what your hands remember before you spend good coin on a notice."

The mail-shirted man by the door had shifted his weight to watch the stone reading, more out of boredom than interest, and now looked at Alaric with a little more attention than before.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.alderwatch","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":10}],"for_quests":[],"source":{"turn…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t10","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":10,"minute":620},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.personguildclerk_a","about":"f.pc.guild_rank.d0460f90.t10","stance":"knows","source":"witnessed","turn":10,"minute":620} · knowledge.gained {"who":"npc.personguildclerk_a","about":"f.pc.name","stance":"knows","source":"told:pc","turn":10,"minute":620} · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":620,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Yes — twenty gold, paying now. Alaric, last from the capital archives. Write me in and I'll stand on the stone.… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3772,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:20 → d0 10:20; gold 40 hp 80 xp 0 lvl 1 → gold 20 hp 80 xp 0 lvl 1; present ["guild clerk[npc.personguildclerk_a home loc.alderwatch.guild_hall]"]
**Player's next observation:** Registration confirmed: Rank F, Guild Novice, 20 gold paid, coin now 20.

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** I take my plate, thank the clerk, and head back to Bess's inn to talk with her about the dyers as promised.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Return to the inn and follow up with Bess

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.mitre_and_key","quote":"head back to Bess's inn to talk with her about the dyers as promised"}]]
**Engine lines to narrator:** 1. GOES — to Mitre and Key: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Plate on your chest where folk see it," the clerk said as he looped the cord over his head, and touched her quill-brim to him. "Luck with the board."

The walk back up took less time than the walk down; his feet had the way now. The wheelwright's fire had died to smoke, the apple-woman had sold half her basket, and a barge below the third bridge was taking on crates with much shouting and little movement. A boy with a tray of bread rolls looked at the bronze on Alaric's chest and said nothing, but rolled past a little faster.

Bess was at the Copper Kettle's long bar, as promised, cutting cheese into wedges and stacking them on a board. She saw the plate before she saw him.

"Well, look at that." She wiped her hand and tapped the notch with one finger. "The Guild's own. Twenty gold, was it? Steep, but it buys a name that opens doors." She nodded him toward the same table by the window and sat down across from it, set her elbows on the cloth.

"So. The dyers." She said it like the start of a story she'd been saving. "Guild of Clothworkers and Dyers, down on the river side of Tanner's Row — the big yard with the cloth hanging out like ship sails, you'd have walked right past it. They're a closed lot, in a useful way. Old charter, good custom, the finest blues in the Crown's half, or so they'll tell you at any price. Everything runs on paper with them. Papers, proofs, patrons. A stranger wanders in off the street asking after work, they'll show him the gate, and kindly. A stranger walks in with a Guild mark and a clerk's line in a ledger saying what he is — that's different. Guild name means a bond someone can call on. They don't care if you can paint sunsets with your fingers; they care who answers if a bolt of cloth goes missing."

She took up her cheese knife again, cutting as she talked.

"There's a steward over the yard, Master Odo I've heard him called. Takes on odd work now and again — a warding job, a fetching job, once a case of dyestuffs gone sour that needed a scholar's nose more than a swordsman's arm. Or so the story went at the tap next door to their gate." She shrugged. "Tap talk. What I know true is this: if you wanted your foot in their door, the …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +10 (travel) · scene.entered {"id":"npc.bess_carrow","band":null} · entity.updated {"id":"npc.bess_carrow","set":{"at":"loc.alderwatch.guild_hall"}} · place+ loc.alderwatch.guild_of_clothworkers_and_dyers (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.guild_of_clothworkers_and_dyers","set":{},"report":{"by":"npc.bess_carrow","how":"told","where":"on the river side of Tanner's Row, the big yard with the cloth hanging out","turn":11,"minute":630}} · entity+ npc.steward steward steward over the dyers' yard, takes on o p… · fact.asserted {"fact":{"id":"f.npc_steward.occupation.cea16209.t11","s":"npc.steward","p":"occupation","o":"steward","since":{"turn":11,"minute":630},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"n… · fact.asserted {"fact":{"id":"f.t11.m22.d7_2.1","s":"npc.steward","p":"takes_odd_work","o":"warding jobs, fetching jobs, even scholarly cases","since":{"turn":11,"minute":630},"until":null,"visibility":"public","importance":0.5,"hard":… · thread.set {"thread":{"id":"thread.t11.1","text":"Bess's guidance for getting work from the dyers: show the Guild plate and a steady manner, go on a working morning when the clerks are in the front house; Master Odo the steward tak… · thread.set {"thread":{"id":"thread.t5.1","text":"Bess advises the Adventurers' Guildhall first for honest mage work: registering gets a wizard with a guild mark sent for; temples keep scribes busy, and the dyers want papers before … · ti…
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[{"to":"loc.alderwatch.mitre_and_key","name":"Mitre and Key","cls":"halt","told":false}]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:20 → d0 10:35; gold 20 hp 80 xp 0 lvl 1 → gold 20 hp 80 xp 0 lvl 1; present ["guild clerk[npc.personguildclerk_a home loc.alderwatch.guild_hall]","Bess Carrow[npc.bess_carrow home loc.alderwatch.copper_kettle]"]
**Player's next observation:** Engine says Alaric is still at the Guild hall (travel blocked), though Bess talks as if he arrived — will keep dialogue going until the engine confirms arrival.

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** "Not yet, Bess — the Guild only fed me ink and a bronze plate. What's on the stove, and what do I owe you for it?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Buy a meal at Bess's inn and continue the conversation

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** She wasn't hard to find. Bess Carrow stood at the counter with a covered basket on her hip — pigeon pies, by the smell of them, still warm through the cloth — and the grey-templed clerk was writing something at her dictation, which she appeared to be enjoying.

"And the day's date under that, there's a dear. Furnished room, hot supper, close to the river. There. Post it where your hunts and clearances go, and if some bold soul takes it, send them up Tanner's Row and I'll feed them whether they're any use or not."

She turned, caught sight of him, and the needle of her glance went from his face to the cord at his chest and back — and her eyebrows climbed a fraction at whatever she saw there, or didn't.

"You again." She said it without unfriendliness, a woman placing a face. "Not yet, he says, and there you stand in the hall of ink and bronze." She shifted the basket to her other hip. "Well. The kettle's not far, and the stove doesn't care who it feeds. There's the porridge if you want it plain, bread and butter, and today there's a mutton stew with barley that's been going since the sixth bell — that's the good answer." She counted it off on her fingers, flour-white to the knuckle. "Bread and butter comes with anything, a penny's the penny's worth of it. Porridge is two gold with the trimmings, stew's four and worth five, and there's small beer or the cider from the valley, one gold the mug."

Behind her, the clerk pushed the fresh notice across the counter and reached for the corkboard.

"So that's the menu. What's it to be?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t24.besss_posted_notice","name":"Bess's posted notice","kind":"document","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.guild_hall"},"marks":[],"for_quests":[],"source… · object.moved {"id":"obj.t24.besss_posted_notice","to":{"loc":"loc.alderwatch.guild_hall"}} · offer.created {"offer":{"id":"offer.t24.3","seller":"npc.bess_carrow","at":"loc.alderwatch.guild_hall","status":"open","canon":false,"turn":12,"lines":[{"id":"l1","what":"porridge with the trimmings","kind":"goods","service":"meal","q…
**World events:** REJECTED offer:offer  · thread.set {"thread":{"id":"thread.t12.1","text":"Bess has posted a notice at the Guild for a furnished room and hot supper by the river; any taker is to be sent up Tanner's Row to her","kind":"request","status":"open","since":{"tu… · fact.asserted {"fact":{"id":"f.t12.m24.d5_2.1","s":"npc.bess_carrow","p":"agenda","o":"seeking a taker for her room-and-supper notice at the Guild","since":{"turn":12,"minute":635},"until":null,"visibility":"public","importance":0.5,"… · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":635,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Not yet, Bess — the Guild only fed me ink and a bronze plate. What's on the stove, and what do I owe you for it… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7577,"repaired":false,"deltas":5,"rejected":1}
**Corrections:** ["No price was recorded for mutton stew with barley (the reply's words do not carry this price (several_numbers)): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Bess Carrow named no binding total for mutton stew with barley. If Bess Carrow means to sell them, Bess Carrow says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:35 → d0 10:35; gold 20 hp 80 xp 0 lvl 1 → gold 20 hp 80 xp 0 lvl 1; present ["guild clerk[npc.personguildclerk_a home loc.alderwatch.guild_hall]","Bess Carrow[npc.bess_carrow home loc.alderwatch.copper_kettle]"]
**Player's next observation:** HUD still shows the Guild hall as location, though the narrator has me with Bess — engine result remains authoritative.

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** "I'll take the mutton stew with barley and a mug of the cider — that's five gold the pair, if I've got your sums right. Shall we say yes to five?"
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Buy stew and cider at a named total, keep talking with Bess

**Plan (repaired):** ["```json\n{\"commands\": [{\"seq\": 1, \"type\": \"offer.accept\", \"offer\": \"offer.t24.3\", \"lines\": [\"l3\"], \"qty\": null, \"party_words\": null, \"agreed_gold\": 1, \"price_evidence\": null, \"quote\": \"I'll take the mutton stew with barley and a mug of the cider — that's five gold the pair, if I've got your sums right.\"}, {\"seq\": 2, \"type\": \"buy\", \"what\": \"mutton stew with barley\", \"from\": \"npc.bess_carrow\", \"qty\":…",[{"seq":1,"type":"buy","what":"mutton stew with barley","from":"npc.bess_carrow","qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"I'll take the mutton stew with barley"},{"seq":2,"type":"offer.accept","offer":"offer.t24.3","lines":["l3"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"and a mug of the cider — that's five gold the pair, if I've got your sums right. Shall we say yes to five…
**Engine lines to narrator:** 1. BUYS — mutton stew with barley if the price is at most 5 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines. / 2. ACCEPTS the offer — cider from the valley, the mug for 1 gold; he pays Bess Carrow.

**Narrator:** "Five it is, and right you are to check my figures — some don't." She said the total plainly, flour-white hand already reaching for a bowl. "Five gold the pair, stew and cider, and the bread and butter comes with it as promised."

She ladled the stew out — thick with barley, a shank bone sinking at the bottom, steam smelling of thyme and marrow — set it on the counter, and filled a mug from the cider cask at the end of the bar. That went across first, a tarnished thing with a smear of honey at the rim, and she held out her other palm for the single gold it cost, weighed it with a flick of her wrist, and dropped it in the drawer. The mug was his.

"Sit, sit. Stew's too hot to carry standing anyway." She nodded at the long table by the window, where a man in a felt hat was asleep with the morning's paper over his face. The clerk had gone back to her ledger; her quill scratched at something that was none of their business.

Bess brought the stew over herself, set it down with the bread board, and stood a moment with her hands on her hips, looking out the window at the street.

"Now," she said, not quite at him, more at the glass, "you're the Guild's, and you've no room yet that I know of — I saw you came from the hall this morning with your plate and nothing else. I've posted a notice there myself. Furnished room, clean, hot supper of an evening, by the river. If a taker's to be had, the way to claim it's to come up Tanner's Row and knock at the Copper Kettle and say so. That's all the notice says, and it says it true." She pulled a chair out at his table and sat, uninvited in the way hostesses are uninvited. "Two rooms free upstairs, and I'd rather they went to a man whose measure the stone has read than to any rogue off the barge. So." She folded her arms. "What's it to be, taker or no?"

The stew steamed between them, waiting on nothing but a spoon.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t24.3","lines":["l3"],"gold":1,"seller":"npc.bess_carrow"} · coin pc -1 · object.created {"object":{"id":"obj.t25.cider_from_the_valley_the_mug","name":"cider from the valley, the mug","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","profile":null,"holder":{"entity":"pc"},"marks":[],"for_quests"… · offer.closed {"id":"offer.t24.3","status":"accepted","lines":["l3"]} · offer.created {"offer":{"id":"offer.t26.4","seller":"npc.bess_carrow","at":"loc.alderwatch.guild_hall","status":"open","canon":false,"turn":13,"lines":[{"id":"l1","what":"mutton stew with barley, the pair with the cider","kind":"goods… · transaction.completed {"offer":"offer.t26.4","lines":["l1"],"gold":5,"seller":"npc.bess_carrow"} · coin pc -5 · object.created {"object":{"id":"obj.t26.mutton_stew_with_barley_the_pair_with_the_cider","name":"mutton stew with barley, the pair with the cider","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":3515,"pr… · offer.closed {"id":"offer.t26.4","status":"accepted"}
**World events:** REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":635,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"I'll take the mutton stew with barley and a mug of the cider — that's five gold the pair, if I've got your sums… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4665,"repaired":false,"deltas":2,"rejected":1}
**Corrections:** ["BOUGHT AFTER THE LAST REPLY — Alaric paid Bess Carrow 5 gold for mutton stew with barley, the pair with the cider (the engine booked it after that reply, within the price he had agreed to): it is done. Show the hand-over now if the last reply did not; he pays nothing more for it and does not buy it again."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:35 → d0 10:35; gold 20 hp 80 xp 0 lvl 1 → gold 14 hp 80 xp 0 lvl 1; present ["guild clerk[npc.personguildclerk_a home loc.alderwatch.guild_hall]","Bess Carrow[npc.bess_carrow home loc.alderwatch.copper_kettle]"]
**Player's next observation:** Engine still shows Guild hall as location, but the narrator has me seated at Bess's table; treating the conversation as ongoing.

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** "A taker, gladly — I'll claim that furnished room, if the price suits a poor Rank F. And Bess, this stew is worth five on its own."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept Bess's room offer and ask the price

**Plan:** [[{"seq":1,"type":"buy","what":"the furnished room at the Copper Kettle","from":"npc.bess_carrow","qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"I'll claim that furnished room, if the price suits a poor Rank F"}]]
**Engine lines to narrator:** 1. WANTS — the furnished room at the Copper Kettle; no price is known.

**Narrator:** "Then your taste's as good as your sums." Bess took the compliment with a nod and a spoon's worth of satisfaction, and let him get the first proper mouthful down — the barley had gone thick as mortar, and it held the heat like a hearthstone.

They were at the Guild hall's long table, the stew and the cider between them; she had walked her basket and her business over from the Copper Kettle herself, and the grey-templed clerk was still at the counter behind them, posting her notice to the board with four brass pins and a tidy hand.

"Took a taker at last." She said it half to the room, then turned to business, resting a flour-white forearm on the table's edge. "Now. The room. It's the back one, over the kitchen, so it stays warm in winter and you'll smell supper, which some call a fault and I call a feature. Bed, table, chest, a peg for your staff, and the linen's mine to wash. Supper of an evening at my table, not a cold plate left on a sill. And a hot bath if you come home looking like you've been through a hedge, which Guild folk sometimes do."

She counted the terms off on her fingers, then held up the hand flat.

"Ten gold a week, paid each Seventhday, supper every evening, bath when wanted, and I'll not have fighting under my roof nor strangers carried up drunk. You're the first man off that board to ask, so there's no one bidding against you — but there's the price, and it doesn't bend for a bronze plate or a kind word about the stew."

She sat back and let it lie there. "Ten gold the week, room and supper together. Take it or think on it."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED offer:offer  · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":635,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"A taker, gladly — I'll claim that furnished room, if the price suits a poor Rank F. And Bess, this stew is wort… · pulse.outcome {"v":2,"turn":14,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3648,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["NOT BOUGHT — the furnished room at the Copper Kettle: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:35 → d0 10:35; gold 14 hp 80 xp 0 lvl 1 → gold 14 hp 80 xp 0 lvl 1; present ["guild clerk[npc.personguildclerk_a home loc.alderwatch.guild_hall]","Bess Carrow[npc.bess_carrow home loc.alderwatch.copper_kettle]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** "Ten gold the week it is — take it, Bess. Room and supper at ten, paid each Seventhday; I'll count it into your hand now if you like."
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Accept the room at the named price of ten gold

**Plan:** [[{"seq":1,"type":"buy","what":"room and supper for a week","from":"npc.bess_carrow","qty":null,"max_gold":10,"any_price":false,"price_evidence":{"basis":"total","quote":"Ten gold the week it is — take it, Bess. Room and supper at ten"},"quote":"Ten gold the week it is — take it, Bess. Room and supper at ten, paid each Seventhday; I'll count it into your hand now if you like."}]]
**Engine lines to narrator:** 1. BUYS — room and supper for a week if the price is at most 10 gold: the seller may name ONE total for exactly it, with its coin word ("four gold", never a bare "four"); no coin and nothing of it changes hands in this reply. The engine books the purchase after the reply when that total is within his limit; the next reply shows the hand-over; above the limit he declines.

**Narrator:** "Done, then — ten gold the week, room and supper together, paid each Seventhday." Bess said the total plain, sitting back with her arms folded, and the deal sat there between them with the stew steam rising through it.

"And I'll not be nice about the arithmetic of it, either: ten gold, one sum, the lot. Some landlords like to chip — a gold here for the linen, a gold there for the fire — but I've told you the one price and I'll keep it. First week's coin in my hand whenever it suits you to hand it over, and after that we're square by the week."

She reached over and took the bread board, tore the last corner of loaf for herself, and chewed it thoughtfully while she looked him over — not at the plate this time, more at the cut of him, the way a woman prices a horse.

"Back room over the kitchen, Alaric-the-scholar of the arcane, whoever you are besides that. It'll be made up with fresh linen by the time we've walked back. And you can finish that cider before you go staring at me like that — nobody's throwing you out into the street at half past ten of a morning."

At the counter, the grey-templed clerk gave the notice on the corkboard one last look — her own hand had done the pinning, next to the Guild's hunts and clearances — and went back to her ledger without a word.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t15.m30.d2.1","s":"npc.bess_carrow","p":"agenda","o":"room and supper for a week at ten gold, paid each Seventhday","since":{"turn":15,"minute":635},"until":null,"visibility":"public","importance":0.5,"h… · fact.asserted {"fact":{"id":"f.t15.m30.d3_2.1","s":"npc.bess_carrow","p":"name","o":"Alaric-the-scholar","since":{"turn":15,"minute":635},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","m… · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":635,"text":"Adventurers' Guild hall, Alderwatch: {pc}: \"\"Ten gold the week it is — take it, Bess. Room and supper at ten, paid each Seventhday; I'll count it into your … · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":886,"repaired":false,"deltas":2,"rejected":0}
**Corrections:** ["NOT BOUGHT — room and supper for a week: the seller named no binding total for it in this reply (one total with its coin word, such as \"four gold\"). No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.alderwatch.guild_hall","atName":"Adventurers' Guild hall, Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch) → loc.alderwatch.guild_hall (Adventurers' Guild hall < Alderwatch); d0 10:35 → d0 10:35; gold 14 hp 80 xp 0 lvl 1 → gold 14 hp 80 xp 0 lvl 1; present ["guild clerk[npc.personguildclerk_a home loc.alderwatch.guild_hall]","Bess Carrow[npc.bess_carrow home loc.alderwatch.copper_kettle]"]
**Player's next observation:** —


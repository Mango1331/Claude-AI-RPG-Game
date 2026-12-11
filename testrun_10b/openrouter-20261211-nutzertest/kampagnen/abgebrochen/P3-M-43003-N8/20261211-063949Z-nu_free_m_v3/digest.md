# Digest 20261211-063949Z-nu_free_m_v3 (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** mage
*HUD:* {"steps":[],"looks":[{"hud":["class=mage"],"steps":[{"step":"class=mage","ok":false,"problem":"no such control on the screen"}],"note":"\"class\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* pick the mage class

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
**Player's next observation:** no skill keys listed on screen, trying assignment syntax

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** arcane bolt and flame lance
*HUD:* {"steps":[],"looks":[{"hud":["skill1=Arcane Bolt","skill2=Flame Lance"],"steps":[{"step":"skill1=Arcane Bolt","ok":false,"problem":"no such control on the screen"}],"note":"\"skill1\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* pick two starter skills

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
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** *i stretch and look around the roadside, then head into town*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* look around and head to the guild hall

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","quote":"then head into town"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The verge grass was still wet from the morning dew, and it clung to the hem of his robes as he stood. Down the road, past a pair of carts loaded with bundled hides, Ashbridge's wall came up grey and patched, the watchtower by the gate manned, a horn-shaped weathervane creaking on its post.

The walk took the better part of a quarter hour. The road dipped through a stand of alder where somebody had cut firewood in neat halves, and then it climbed again, and the sound of the city grew: hammers, a dog, the cry of a stall-holder. The gate guards were half-asleep at their post and waved him through without a second look.

Inside, the smell found him first — the tanneries. Urine and lime and boiled horn, sharp enough to taste, and under it woodsmoke and fresh bread from a baker's brazier near the first corner. Carts rumbled through the main street, and runners picked their way between the wheels with baskets on their hips. A boy dragged a rolled, cured hide twice his size toward a doorway hung with hides and antler racks.

Farther on, the street opened onto the river, and there was the bridge: a broad stone span over grey-green water, busy with foot traffic. Set into its parapet was a single blackened beam, older and darker than the stone around it, polished where a thousand hands had touched it. A returning hunter — a woman with a boar spear over her shoulder and mud to her knees — paused mid-stride to press her palm flat against it before passing on, without slowing or looking about.

A fish-stall by the bridge head had its boards down and its first catch laid out on straw. From somewhere above a smithy anvil rang in a steady two-beat rhythm. Morning light came slanting down the street, warming the stones.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.ashbridge · time +15 (travel) · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":555,"text":"Ashbridge: {pc}: \"*i stretch and look around the roadside, then head into town*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"location":"loc.ashb… · pulse.outcome {"v":2,"turn":3,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":652,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge (Ashbridge < Duskreach); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via mixed):** *i look for the adventurers guild hall*
*HUD:* {"steps":[{"step":"tab-travel","ok":true}],"looks":null,"problem":null}
*intent:* find the guild

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the adventurers' guild hall","minutes":null,"until":null,"quote":"i look for the adventurers guild hall"}]]
**Engine lines to narrator:** 1. SEARCHES the adventurers' guild hall for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 46) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He left the bridge behind and worked his way into the busier streets, past a cooper's yard where a man was singing to himself over a half-made barrel, past a general store with its shutters down and sacks of grain out front.

The hunt for a Guild hall turned up nothing. He passed a board by the well thick with notices — a lost goat, a reward for a runaway apprentice, a scrawled complaint about the tanner's drains — but none of it was Guild, and no painted sigil hung over any doorway he came to. He tried a lane off the main street, then another; both ended in houses and drying lines. Once he thought he caught the word "adventurer" from two porters resting on a wall, but they were arguing about a dice game, and it died when he drew near.

The morning crowd carried him along whether he wanted it or not: a herd of goats pushed through with a boy cursing behind them, a woman sold honey-cakes off a tray, a pair of travellers in Valedorn-cut cloaks studied a map at a corner with frowns. Nowhere, in any of it, a sign or a guide.

By the time the lane spat him back onto the main street by the fish-stall, the tanner smell was back in his nose and he was standing roughly where the bridge had put him to begin with. The smithy's two-beat rhythm rang on.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the adventurers' guild hall","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":46,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.ashbridge","focus":["adventurers","guild"…
**World events:** time +45 (activity) · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":600,"text":"Ashbridge: {pc}: \"*i look for the adventurers guild hall*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"location":"loc.ashbridge","place":"Ashbri… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":695,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge (Ashbridge < Duskreach); d0 09:15 → d0 10:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** search for the guild failed, PER check just missed

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** *i stop by the fish-stall and ask the vendor where the adventurers guild is*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* ask for directions to the guild hall

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The vendor was a broad woman with red forearms and a leather apron, sorting perch from pike into two heaps. She looked up at the question, then pointed back the way he had come with a fish still in her hand.

"Guild? Down the Bridge Street, past the fountain — keep the tannery on your left, you'll smell it before you see it, we all do — and it's the long hall with the grey timber front, on the corner where the road forks toward the south gate. Big painted sign over the door, shield and crossed swords. Can't miss it unless you're blind or a Foreigner's map-writer."

She flicked water off her hands onto her apron. "Door's open from midmorning. Tell them Marta sent you if they ask, though they never do." Then she turned back to her pike, and a customer with a basket took her attention, haggling over the price of two perch.

Behind him the crowd pressed on past the stall, and the direction she had pointed ran back up the main street toward a stone fountain visible two hundred paces off, where water tinkled and a knot of people stood filling buckets.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.marta Marta · fact.asserted {"fact":{"id":"f.npc_marta.occupation.c5c78228.t5","s":"npc.marta","p":"occupation","o":"fish vendor","since":{"turn":5,"minute":600},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"nar… · time +2 (narration) · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":602,"text":"Ashbridge: {pc}: \"*i stop by the fish-stall and ask the vendor where the adventurers guild is*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"loc… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1512,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge (Ashbridge < Duskreach); d0 10:00 → d0 10:02; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** thanks marta *i say and make my way back up toward the fountain, following her directions*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* follow directions to the guild

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the fountain"},"quote":"make my way back up toward the fountain, following her directions"}]]
**Engine lines to narrator:** 1. MOVES — to the fountain, within Ashbridge: he stays at Ashbridge; no other place is reached by this step.

**Narrator:** "Thanks, Marta," he said, and she was already reaching for the next pike, a hand lifting in something like acknowledgment.

The walk back up the main street ran against the morning flow. A carter swore at two men blocking the way with a handbarrow of split oak; a thread-seller called her prices in a voice that cut clean over the crowd. The fountain grew as he came to it, a stone basin gone dark at the spouts, a knot of buckets and elbows around it, a boy wringing out a rag he'd used to scrub a neighbor's boots unasked.

Just past it, at a shopfront with a striped awning, a thin man in a stained felt cap had hold of a young woman's basket strap. "You shorted me, is what. Two weeks I've dealt, and now the weights get funny?"

The woman pulled her arm free, not letting go of the basket. "You took the discount I gave, sir, and the scales were yours, not mine. Touch me again and I'll fetch the watch."

A half-circle of onlookers had formed with the comfortable slowness of people who liked knowing how things would go. The man's face worked; he spat, said something about never dealing there again, and let go of the strap — but stood his ground, muttering, in the way of a man deciding whether that was the end of it.

Beyond them, the street forked as Marta had promised. Down the left branch the tannery stink thickened; on the corner where the south road ran out, a long hall stood with a grey timber front, and above its door hung a painted sign the length of a cart: a shield crossed with two swords. A man in mail with a longbow slung at his back came out of it, jostling through the doorway, and turned toward the fountain — toward the argument.

The hall's door stood open, lamplit inside, a handful of figures moving at a long counter.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.disputant_cap shopkeeper thin man in a stained felt cap, claims … · scene.entered {"id":"npc.disputant_cap","band":null} · entity.updated {"id":"npc.disputant_cap","set":{"home":"loc.ashbridge"}} · fact.asserted {"fact":{"id":"f.npc_disputant_cap.occupation.3d3eec82.t6","s":"npc.disputant_cap","p":"occupation","o":"shopkeeper","since":{"turn":6,"minute":602},"until":null,"visibility":"public","importance":0.5,"hard":false,"sourc… · entity+ npc.stall_woman stall keeper young woman with a basket, says the s… · scene.entered {"id":"npc.stall_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_stall_woman.occupation.659c5440.t6","s":"npc.stall_woman","p":"occupation","o":"stall keeper","since":{"turn":6,"minute":602},"until":null,"visibility":"public","importance":0.5,"hard":false,"source"… · entity+ npc.mail_bowman adventurer man in mail with a longbow slung at his… · scene.entered {"id":"npc.mail_bowman","band":null} · fact.asserted {"fact":{"id":"f.npc_mail_bowman.occupation.7f355299.t6","s":"npc.mail_bowman","p":"occupation","o":"adventurer","since":{"turn":6,"minute":602},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{… · memory.recorded {"memory":{"id":"m.t6.m12.d4_4.1","turn":6,"minute":602,"text":"A quarrel at the fountain: a thin man accused a stall keeper of shorting him on weights, spat, and let go of her basket strap but stood his ground muttering… · time +5 (narration) · knowledge.gained {"who":"npc.disputant_cap","about":…
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge (Ashbridge < Duskreach); d0 10:02 → d0 10:07; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["shopkeeper[npc.disputant_cap home loc.ashbridge]","stall keeper[npc.stall_woman]","adventurer[npc.mail_bowman]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** *i walk into the guild hall and look for a clerk*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* find the guild clerk

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.guild_hall","quote":"i walk into the guild hall"}]]
**Engine lines to narrator:** 1. GOES — to Adventurers' Guild hall, Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He passed the fountain and its lingering squabble — the thin man still muttering at the edge of the half-circle, the mail-clad adventurer now standing with arms crossed between the two parties, saying something low that made the stall keeper's shoulders settle — and went on to the corner.

Inside, the hall smelled of tallow smoke and old paper. The long counter ran along the right wall, worn pale at the places hands rested; behind it a clerk with spectacles pushed up her greying hair was sorting slips into a crate, and at the far end two men argued over a map spread on a table, one stabbing a finger at it while the other shook his head. A pair of boots hung from a rafter by the door, burnt at the soles, as though somebody had decided they belonged there.

The clerk glanced up when the door let in the street noise, took Alaric's measure — robe, staff, no Guild mark — and went on sorting for a moment before she came to the counter.

"Morning. New in town?" She set both hands flat on the counter. "If you want the board, it's through there —" she nodded at an archway, beyond which a broad notice board stood in a second hall, a few people drifting in front of it. "If you want to register, I do that. Registration's a one-time twenty gold, includes your measuring and your slip book. If it's neither, tell me what, and I'll tell you who does it."

From the map table one of the men laughed, short and sharp, and the other started gathering the corners of the map. Somewhere behind the counter a second door opened and shut, and a voice called a question to the clerk that she ignored for the moment, eyes on Alaric.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.cull_a_lone_wolf_at_marrowfen_fields","title":"Cull a Lone Wolf at Marrowfen Fields","kind":"guild_contract","client":"Marrowfen farmstead, via the Ashbridge reeve","giver":null,"rank":"Novice","lev… · quest.created {"quest":{"id":"quest.boars_rooting_the_mill_croft","title":"Boars Rooting the Mill Croft","kind":"guild_contract","client":"Widow Hessa, miller of Cobblemill","giver":null,"rank":"Novice","level":3,"qtype":"standard","p… · quest.created {"quest":{"id":"quest.clear_web_lurkers_from_the_old_quarry_shed","title":"Clear Web-Lurkers from the Old Quarry Shed","kind":"guild_contract","client":"Quarrymaster Odo, Ashbridge stone-yard","giver":null,"rank":"Novice… · quest.created {"quest":{"id":"quest.clear_mossback_warrens_level_1","title":"Clear Mossback Warrens, Level 1","kind":"guild_contract","client":"Adventurers' Guild of Ashbridge, under crown charter","giver":null,"rank":"Novice","level"… · quest.created {"quest":{"id":"quest.walk_to_the_burners_hut_after_the_storm","title":"Walk to the Burner's Hut After the Storm","kind":"guild_contract","client":"Charcoal-burner's family, down from the umland","giver":null,"rank":"Nov…
**World events:** place+ loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford","set":{"populations":[{"anchor":"wolf","species":"grey wolf","levels":[1,1]}]}} · place+ loc.ashbridge.umland.cobblemill_croft_and_its_fence_lines_along_the_millrace (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.cobblemill_croft_and_its_fence_lines_along_the_millrace","set":{"populations":[{"anchor":"boar","species":"wild boar","levels":[1,3]}]}} · place+ loc.ashbridge.umland.the_old_quarry_shed_off_the_quarry_track (wilderness, parent loc.ashbridge.umland) · place.updated {"id":"loc.ashbridge.umland.the_old_quarry_shed_off_the_quarry_track","set":{"populations":[{"anchor":"arthropod","species":"giant web spider","levels":[4,7]}]}} · place+ loc.ashbridge.umland.the_old_charcoal_burners_hut (site, parent loc.ashbridge.umland) · REJECTED offer:guild_canon_price  · entity.updated {"id":"npc.disputant_cap","set":{"at":"loc.ashbridge"}} · entity.updated {"id":"npc.stall_woman","set":{"at":"loc.ashbridge"}} · entity.updated {"id":"npc.mail_bowman","set":{"at":"loc.ashbridge"}} · moved → loc.ashbridge.guild_hall · time +15 (travel) · entity+ npc.clerk_grey guild clerk clerk with spectacles and greying hair… · scene.entered {"id":"npc.clerk_grey","band":null} · entity.updated {"id":"npc.clerk_grey","set":{"home":"loc.ashbridge.guild_hall"}} · fact.asser…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 10:07 → d0 10:22; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** *i walk up to the counter* morning, im alaric and id like to register
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* register at the guild

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the counter"},"quote":"i walk up to the counter"},{"seq":2,"type":"guild.register","quote":"id like to register"}]]
**Engine lines to narrator:** 1. MOVES — to the counter, within Adventurers' Guild hall, Ashbridge: he stays at Adventurers' Guild hall, Ashbridge; no other place is reached by this step. / 2. REGISTERS — pending: the Guild's registration fee is 20 gold, one-time; a new member starts at Guild Rank Novice (the Guild's ranks run Novice to Legend); Power Rank (F to S) is a person's measured strength, a separate scale the Guild reads but never grants. Let the clerk name the fee and explain; stop there: he has not agreed to pay. Registration card dec.pay.t8.2: his own clear words in a message of his, or the card's button ("#pay dec.pay.t8.2"), pay exactly this fee and register him.

**Narrator:** "Morning, Alaric." She pulled a ledger toward her without opening it. "You want the measuring first, or the explanation first? Explanation first is my habit, so nobody's surprised later."

She counted it off on her fingers, brisk as a market trader.

"Twenty gold, one time. That buys your measuring on the stone, your plate, your registry number, and your standing on the rolls of this branch. What it doesn't buy is your rank. Guild Rank starts at Novice — that's what lets you take the low board — and it climbs with closed contracts. Power Rank's a different beast entirely: that's what the stone measures, what you actually are, and the Guild can't grant it, only read it. The two get confused in every tavern in the march, so I say it to everyone."

She patted the ledger. "You'll give me a name for the plate — Alaric, I have — and a hall of registration, which is this one, and that's about the whole of it. Twenty gold now, five minutes of standing on the stone, and you walk out a member."

She turned the ledger to face him and laid a lidded box of coin beside it, watching his hands rather than his face.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.registration","seller":"guild","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"turn":8,"lines":[{"id":"l1","what":"Guild registration fee","kind":"service","service":"guild_registratio…
**World events:** REJECTED learn:world_rule  · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":622,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i walk up to the counter* morning, im alaric and id like to register\"","who":["pc"],"about":["npc.clerk_grey"],"wi… · pulse.outcome {"v":2,"turn":8,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1325,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 10:22 → d0 10:22; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via mixed):** twenty it is *i pay the fee and step onto the stone for the measuring*
*HUD:* {"steps":[{"step":"pay:dec.pay.t8.2","ok":true}],"looks":null,"problem":null}
*intent:* register at the guild

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.registration","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"twenty it is *i pay the fee and step onto the stone for the measuring*"}]]
**Engine lines to narrator:** 1. PAYS — the Guild registration fee, 20 gold: registered at Guild Rank Novice; the crystal reads his Power Rank: F (his measured strength, a separate scale from the Guild's ranks); he receives his Guild plate. Paid: 20 gold. Desk, crystal measurement and handover are one service inside the Guild hall. Describe the routine in place; only actual witnesses know it.

**Narrator:** "Alaric. Good march name, that." She opened the ledger, wrote the line, and held out her palm.

The coin went across the counter in a flat stack she counted with her thumb without pretense of politeness — twenty, each flick of her nail ringing faint against the next — then into the till with a wooden clunk. She lifted a hatch at the counter's end and came round to his side, wiping her hands on her skirt.

Behind the counter stood the measuring stone: a slab of grey rock the height of a man, polished where a thousand palms had rested on it, a tall crystal set in an iron cradle at its top. She took his hand and laid it flat against the stone herself, matter-of-fact, the way a woman snares down a landed fish.

"Stand still. Don't push. Whatever you think you're doing, stop doing it — the stone doesn't care."

The crystal filled with a slow light, dim as a candle behind horn, then steadied. She read it without drama.

"F. That's the start of things — everyone's measured F once, or got there from it." She let his hand go and pointed at the stone's lip, where a groove had been worn deep by a century of thumbs. "You'll see men climb onto that groove and hold their breath over what the light does. Don't. It reads what's in you today, that's all."

She went back behind the counter, rummaged in a drawer of thin steel plates, and came up with one, fresh from the punch: dark steel, the crossed sword and staff behind a round shield, a single smooth rim — no notches yet — and she stamped the back over the counter with a practiced thump of the mallet.

"Alaric. Hall of Ashbridge." She pushed the plate across the counter with one finger. "That's yours. Keep it on you; every desk from here to Blackgate reads it. Notch stays blank till you close contracts and climb past Novice, and you want it to fill."

She slid the ledger shut. "Board's through the arch, and I've five fresh notices up from this morning. Mind the map table if it's crowded — they bite."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.registration","lines":["l1"],"gold":20,"seller":"guild"} · coin pc -20 · offer.closed {"id":"offer.registration","status":"accepted"} · guild.registered {"registered_name":"Alaric","rank":"Novice","branch":"loc.ashbridge","power_rank":"F"} · object.created {"object":{"id":"obj.guild_plate","name":"Guild plate","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[{"text":"Novice stamp","by":"guild","turn":9}],"for_quests":[],"source":{"turn"…
**World events:** fact.asserted {"fact":{"id":"f.pc.guild_rank.d0460f90.t9","s":"pc","p":"guild_rank","o":"Novice","since":{"turn":9,"minute":622},"until":null,"visibility":"public","importance":0.7,"hard":false,"source":{"kind":"engine"}}} · knowledge.gained {"who":"npc.clerk_grey","about":"f.pc.guild_rank.d0460f90.t9","stance":"knows","source":"witnessed","turn":9,"minute":622} · knowledge.gained {"who":"npc.clerk_grey","about":"f.pc.name","stance":"knows","source":"told:pc","turn":9,"minute":622} · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":622,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"twenty it is *i pay the fee and step onto the stone for the measuring*\"","who":["pc"],"about":["npc.clerk_grey"],"w… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1756,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 10:22 → d0 10:22; gold 50 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** *i pocket the plate and head through the archway to the notice board* thanks
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* look at the questboard

**Plan:** [[{"seq":1,"type":"take","object":"obj.guild_plate","qty":1,"quote":"i pocket the plate"},{"seq":2,"type":"go","to":{"scene":"the notice board"},"quote":"head through the archway to the notice board"},{"seq":3,"type":"board.read","rank":"Novice","quote":"head through the archway to the notice board"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he holds Guild plate already. / 2. MOVES — to the notice board, within Adventurers' Guild hall, Ashbridge: he stays at Adventurers' Guild hall, Ashbridge; no other place is reached by this step. / 3. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative…

**Narrator:** Show, don't tell: show the board hall, the board itself, the other readers, a couple of slips. Show the board with the five notices, one per line in the proper shape (title first, **Title** — reward · short description), the engine's reference data as the notices say what they say: title first, reward, short request as the catalogue shape demands, short request as the empty notch on his plate rim. Architect: analyze the instructions carefully.

The output-format instruction is just... yeah. Only story text, the five notices in the specified shape, one per line, the five notices in the board-hall scene, show the board hall, other readers, slips, then stop: no claim, no accept, no stamp. No accept yet. No accept yet. output: story only, second use of board format. Use one line per notice, title first, then reward · short request. Show the hall, the archway, other readers before the board, two men still arguing over a map could be here? No — map men were at counter hall. They were in the first hall. Keep them there. Other readers at the young man maybe eyeing the wolf job. A young man already copying one into a slip book. One per line. One per left arrow? No. One per line, title first, then reward · short request. Then stop at open decision: which notice he takes, if any — stop without naming that choice.

Then stop: he chooses which, if any, at the board — no accept yet, no claim, no clerk. No clerk follow. No clerk follows him; she stays behind the counter. Clerk stays behind counter. No clerk follows him through the archway.

C Architect: analyze the output-format instruction is just... yeah. "Show the board hall, the board, other readers, then the five notices, one per line, title first, reward · short request. Stop at open decision, no claim, no accept, no stamp." Fine.

The five notices in the proper shape:

**Cull a Lone Wolf at Marrowfen Fields** — 40 gold · kill a gaunt grey wolf taking geese at dusk at Marrowfen Fields, east of the river ford.
**Boars Rooting the Mill Croft** — 75 gold · kill 3 tusked wild boars breaking into the turnip strips at Cobblemill croft along the millrace.
**Clear Web-Lurkers from the Old Quarry Shed** — 150 gold · kill 4 giant …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locashbridgeguild_hall","seller":"npc.clerk_grey","at":"loc.ashbridge.guild_hall","status":"open","canon":true,"stock":"manuals","turn":10,"lines":[{"id":"strike","what":"Primer of Strike","… · board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.cull_a_lone_wolf_at_marrowfen_fields","quest.boars_rooting_the_mill_croft","quest.clear_web_lurkers_from_the_old_quarry_shed","quest.clear_mossback_warrens_lev…
**World events:** place.updated {"id":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Cull a Lone Wolf at Marrowfen Fields","turn":10,"minute":62… · place.updated {"id":"loc.ashbridge.umland.cobblemill_croft_and_its_fence_lines_along_the_millrace","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boars Rooting the Mill Croft","turn":10,"mi… · place.updated {"id":"loc.ashbridge.umland.the_old_quarry_shed_off_the_quarry_track","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Web-Lurkers from the Old Quarry Shed","turn":10,"min… · place.updated {"id":"loc.mossback_warrens","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear Mossback Warrens, Level 1","turn":10,"minute":622}} · place.updated {"id":"loc.ashbridge.umland.the_old_charcoal_burners_hut","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Walk to the Burner's Hut After the Storm","turn":10,"minute":622}} · entity+ npc.scarred_reader adventurer scarred woman with a crossbow slung at … · scene.entered {"id":"npc.scarred_reader","band":null} · fact.asserted {"fact":{"id":"f.npc_scarred_reader.occupation.c67bffc1.t10","s":"npc.scarred_reader","p":"occupation","o":"adventurer","since":{"turn":10,"minute":622},"until":null,"visibility":"public","importance":0.5,"h…
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 10:22 → d0 10:22; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via mixed):** *i take the wolf slip off the board* this one looks right for a first day
*HUD:* {"steps":[{"step":"quest:quest.cull_a_lone_wolf_at_marrowfen_fields","ok":true}],"looks":null,"problem":null}
*intent:* accept the wolf job

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.cull_a_lone_wolf_at_marrowfen_fields","quote":"i take the wolf slip off the board"}]]
**Engine lines to narrator:** 1. ACCEPTS — "Cull a Lone Wolf at Marrowfen Fields" at the Guild desk; the clerk logs it and hands him its contract slip. Contract memory: 1 kill — counts: grown wolf kind, level 1+, killed in his fights anywhere in Ashbridge countryside; the notice's a gaunt grey wolf that has been taking geese at dusk at Marrowfen Fields, east of the river ford is only where they were seen, not a condition. Proof: the contract slip itself; its Guild seal shows READY once the world has established the outcome (the engine marks it). No trophies or body parts are required or handed over; what he takes from his kills is his own loot. The stored objectives and any verification examples are continuity guidance, not mandatory steps or wording. Payout (40 gold), XP, completed-contract credit and promotion remain engine-owned at explicit turn-in.

**Narrator:** The slip came off its nail clean, wax seal and all, and the young man's voice caught up with him halfway to the arch — "the wolf? Well — good luck with it" — already fading behind him.

At the counter the clerk held out her hand before he said a word, took the slip, and laid it flat on the ledger. She checked the seal, wrote a line, and turned the slip over, pressing her stamp into the back with a solid two-handed thump. When she slid it back across, the seal on its face had changed: the dark wax gone reddish-brown, a bright ring set in the middle of it.

"That ring means it's yours and it's live. No other desk can give it to anyone else now." She closed the ledger. "The notice says the wolf was seen at Marrowfen Fields, east of the river ford, at dusk — that's where the geese went missing, that's all. The contract itself says one grey wolf, grown, killed anywhere in the countryside. Where you meet it and how is your affair."

She counted off on her fingers again, brisk as before.

"When it's dead, bring the slip back here — or any branch — and we pay the forty. No trophy wanted; whatever you take off the carcass is your own meat and hide." She paused, and her spectacles caught the window light. "One more thing, since it's your first: the notice says one wolf because one's been seen. Fields at dusk aren't a promise there's only one. Novice work it is, but it's still a wolf. Go hungry-thorough — eat, fill a waterskin, and mind the light goes early this time of year."

She was already reaching past him for the next person's paperwork. "Anything else, you know where the counter is."

The hall behind him smelled of tallow and damp wool, and the board's other slips still hung waiting on the far wall.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.status {"id":"quest.cull_a_lone_wolf_at_marrowfen_fields","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":1} · object.created {"object":{"id":"obj.slip.cull_a_lone_wolf_at_marrowfen_fields","name":"Guild contract slip: Cull a Lone Wolf at Marrowfen Fields","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"…
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.cull_a_lone_wolf_at_marrowfen_fields","s":"pc","p":"accepted_contract","o":"Cull a Lone Wolf at Marrowfen Fields","since":{"turn":11,"minute":622},"until":null,"visibility":"public","im… · knowledge.gained {"who":"npc.clerk_grey","about":"f.pc.accepted.quest.cull_a_lone_wolf_at_marrowfen_fields","stance":"knows","source":"witnessed","turn":11,"minute":622} · time +5 (narration) · scene.awareness {"id":"npc.clerk_grey","level":"aware"} · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":627,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i take the wolf slip off the board* this one looks right for a first day\"","who":["pc"],"about":["npc.clerk_grey… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1526,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 10:22 → d0 10:27; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["guild clerk[npc.clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** thanks *i say and head out, keeping an eye out for a trader or shop on the way*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* leave the guild and look for supplies

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford","quote":"i say and head out, keeping an eye out for a trader or shop on the way"}]]
**Engine lines to narrator:** 1. GOES — to Marrowfen Fields, east of the river ford: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The Guild door let out onto the morning street, and the city took him — carts on the setts, a hammer somewhere steady as a heartbeat, the smell of woodsmoke from a bread oven. He kept his eyes working as he went, and the eyes found what the town offered:

A general store two streets down from the fountain, its front open to the day — rope, dried meat in waxed paper twists, waterskins hung in a row by the door, a man inside weighing something on a brass balance. Further along, at the corner where the road bent toward the east gate, a trader had laid a handcart out with a canvas over it, selling what looked like provisions to a couple of drovers: hard cheese, onions, a barrel of pickled things with the lid off. Neither of them called to him; the general store man glanced up once and went back to his balance, and the cart trader was busy arguing a price with the drovers in low voices.

He walked on, keeping his own counsel, and the houses thinned. Then the east gate, the ford, the milestone, a fisherwoman on the far bank who gave him a nod and nothing else. The way ran through hedged lanes and over a rise, and about halfway along it came the one thing worth stopping his eyes for: a small party coming the other way — a carter with a laden cart and a boy on the seat beside him, and, walking at the cart's tail, a woman in worn riding leathers with a shortbow strung across her back. The carter touched his cap as they passed. "Morning. Fine day for it." The boy turned round to stare at Alaric's staff until the carter told him to mind the horse. Nobody stopped; nobody wanted anything; the road swallowed them behind him.

It was coming on half past the hour when the hedges gave out and the land opened — Marrowfen Fields, east of the river ford, just as the notice had it: long low pasture ground, wet in the hollows, a reed-choked ditch running along one side, and geese. A flock of them picked about the grass in the middle distance, white heads down, uneasy — the field they were taken from, and here at morning they were still here, still nervous about something.

The pasture had no fence worth the name and no other person in it. The light was good and would be for hours yet…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.clerk_grey","set":{"at":"loc.ashbridge.guild_hall"}} · moved → loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford · place.updated {"id":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford","set":{"known":"visited","visited":{"turn":12,"minute":627}}} · time +60 (travel) · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":687,"text":"Marrowfen Fields, east of the river ford: {pc}: \"thanks *i say and head out, keeping an eye out for a trader or shop on the way*\"","who":["pc"],"about":[],"… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":true,"kind":"meeting","narrated":"none","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejec… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2361,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford","atName":"Marrowfen Fields, east of the river ford","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford (Marrowfen Fields, east of the river ford < Ashbridge countryside); d0 10:27 → d0 11:27; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** *i move along the ditch edge toward the geese, quiet, watching the reeds for any sign of the wolf*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* scout for the wolf

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the geese"},"manner":{"kind":"stealth","scope":"action"},"quote":"i move along the ditch edge toward the geese, quiet"},{"seq":2,"type":"activity","kind":"search","what":"the reeds for any sign of the wolf","minutes":null,"until":null,"quote":"watching the reeds for any sign of the wolf"}]]
**Engine lines to narrator:** 1. MOVES — to the geese, within Marrowfen Fields, east of the river ford: he stays at Marrowfen Fields, east of the river ford; no other place is reached by this step. Detection awaits actual observers. Do not decide concealment. / 2. SEARCHES the reeds for any sign of the wolf for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 57) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The ditch edge gave dry footing, tussocks and old rush stubble, and he used it, setting each step down heel-first and slow. The reeds stood thick in the low stretch, shoulder-high in places, hissing faintly whenever the wind crossed them, and he watched them for a long while — the bend, the deep patch where the water sat black and still, the near bank and the far one.

Nothing looked back. No broken stems, no track in the soft mud that he could pick out, no shape crouched low, no bird startled out of cover ahead of him. The reeds held whatever they held as reeds do, and gave him nothing.

The geese had noticed him long before. They had stopped feeding, a dozen white heads up and turning his way, and as he came nearer along the ditch they shuffled together, drifting with small anxious steps toward the far side of the field, necks low, hissing among themselves — not at him, he thought, or not only at him. They kept glancing off toward the reed bed at the field's other end, the way birds do when something on their minds isn't the two-legged thing walking the ditch.

By the time he reached the middle of the pasture they had moved off a good fifty paces, gathered tight, still watching him. The sun stood well up now, warm on the wet grass. Somewhere beyond the fields a dog barked twice and quit. The reed bed at the far end of the field lay quiet and undisturbed, and nothing anywhere had yet shown him where the wolf slept or fed or watched from.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the reeds for any sign of the wolf","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":57,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.ashbridge.umland.marrowfen_fields_…
**World events:** fact.asserted {"fact":{"id":"f.loc_ashbridge_umland_mar.background_fauna.6cdcfd9d.t13","s":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford","p":"background_fauna","o":"12 white geese","since":{"turn":13,"minute":687},"un… · thread.set {"thread":{"id":"thread.t13.1","text":"The geese keep glancing toward the reed bed at the far end of the field, as if something other than Alaric worries them","kind":"sign","status":"open","since":{"turn":13,"minute":68… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":707,"text":"Marrowfen Fields, east of the river ford: {pc}: \"*i move along the ditch edge toward the geese, quiet, watching the reeds for any sign of the wolf*\"","who":… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1549,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford","atName":"Marrowfen Fields, east of the river ford","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford (Marrowfen Fields, east of the river ford < Ashbridge countryside) → loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford (Marrowfen Fields, east of the river ford < Ashbridge countryside); d0 11:27 → d0 11:47; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** my search failed but the geese clearly point at the far reed bed

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** *i head toward the reed bed at the far end, watching the geese for when they panic*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* find the wolf

**Plan:** [[{"seq":1,"type":"go","mark":"thread.t13.1","quote":"i head toward the reed bed at the far end, watching the geese for when they panic"}]]
**Engine lines to narrator:** 1. MOVES — to The geese keep glancing toward the reed bed at the far end of the field, as if something other than Alaric worries them, within Marrowfen Fields, east of the river ford: he stays at Marrowfen Fields, east of the river ford; no other place is reached by this step.

**Narrator:** He cut across the wet grass on the geese's line toward the far reed bed, and the flock's mood told the ground better than any track. Twenty paces from the reeds their nerve went all at once — a wild gabble, wings hammering — and the whole flock lifted, wheeled low over the ditch and crowded up onto the far hedge line in a straggling white row.

The reed bed answered the noise with nothing. Wind worked through it, the same low hiss as before.

Then the smell found him. Old fish and blood, faint but steady, coming off the reeds' near edge.

It was a wallow — a broad flattened patch in the wet grass where the reeds had been pressed down and sprung back, black mud churned and dried to grey, feathered over with white. Goose feathers, plenty of them, and at the margin of the flattened ground two neat rows of prints the size of his spread hand, four toes and a pad, pressed deep in the soft mud where something had crouched and risen. A few splits of bone lay among the feathers, gnawed pale. Droppings nearby, old and dry, full of feather.

The bed itself stood thick and silent around the kill spot, stretching a good thirty paces deep along the field's end, the water line running through it somewhere out of sight. The prints led off from the wallow in two directions — one set heading back into the reeds, one going along the ditch edge toward the river, both pointing away in the cool of what was left of the morning. Nothing in the grass moved. Whatever had fed here, the bed was not showing it yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t14.m28.d1.1","s":"the grey wolf of Marrowfen Fields","p":"has_wallow","o":"a feather-strewn wallow with hand-sized four-toed prints at the reed bed's near edge","since":{"turn":14,"minute":707},"until":… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t13.1","text":"The reed bed holds a wolf wallow strewn with goose feathers and gnawed bone; one set of prints runs back into the reeds, another along the ditch toward the river, both fresh in the … · time +10 (narration) · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":717,"text":"Marrowfen Fields, east of the river ford: {pc}: \"*i head toward the reed bed at the far end, watching the geese for when they panic*\"","who":["pc"],"about":… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1421,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford","atName":"Marrowfen Fields, east of the river ford","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford (Marrowfen Fields, east of the river ford < Ashbridge countryside) → loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford (Marrowfen Fields, east of the river ford < Ashbridge countryside); d0 11:47 → d0 11:57; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** *i follow the tracks into the reeds, slow and quiet, staff ready*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* track the wolf into the reed bed

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the tracks into the reeds"},"relation":"search","mark":null,"after":null,"guide":null,"alone":null,"manner":{"kind":"stealth","scope":"action"},"quote":"i follow the tracks into the reeds, slow and quiet, staff ready"}]]
**Engine lines to narrator:** 1. SEARCHES the tracks into the reeds for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 80) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The reeds took him in with a swish of stems against his sleeves and closed behind. Inside, the light went flat and greenish, and the ground gave under his boots with a spongy give that swallowed sound — good for quiet, bad for prints. The staff came up and stayed up, held two-handed at an angle, its end clearing a path through the thicker growth.

He went slow, following where the tracks should run. For the first few paces he found them, pressed into the black mud of a cattle path through the reeds, deep enough to fill slowly with water. Then the path crossed a patch of standing water three strides wide, and on the far side the mud was firmer, drier, and the prints simply stopped being there. He worked forward anyway, bending to peer at bent stems, a smear on a leaf, anything — and found only reeds, old stems broken seasons ago, a moorhen's crisscrossed traces, a discarded hare skull gone chalky under a tussock.

The reed bed went deeper than it had looked from the field. He gave it that much, moving more by compass of the water's smell than by any trail, and came at last to the channel itself: a dark run of water waist-wide and slow, edged with rotten ice-slick mud, threading the bed from one end to the other. On neither bank did it show him anything new. No second wallow, no bedded-down shape in the growth, no bones beyond what the kill spot had already given.

Wind ran through the reeds ahead of him, down the whole length of the bed, a long silver ripple, and nothing rose out of it. Beyond the reeds' far edge he could see open grass again, the hedge line, the geese still strung along it watching the bed they knew better than he did.

The morning was well past the middle of its light now, and the reeds had given him all they had: nothing this way.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the tracks into the reeds","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":80,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.ashbridge.umland.marrowfen_fields_east_of_t…
**World events:** time +30 (activity) · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":747,"text":"Marrowfen Fields, east of the river ford: {pc}: \"*i follow the tracks into the reeds, slow and quiet, staff ready*\"","who":["pc"],"about":[],"witnesses":["p… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1075,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford","atName":"Marrowfen Fields, east of the river ford","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford (Marrowfen Fields, east of the river ford < Ashbridge countryside) → loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford (Marrowfen Fields, east of the river ford < Ashbridge countryside); d0 11:57 → d0 12:27; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** *i backtrack out of the reeds and follow the tracks along the ditch toward the river*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* follow the second set of tracks

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the river, along the ditch tracks"},"quote":"i backtrack out of the reeds and follow the tracks along the ditch toward the river"}]]
**Engine lines to narrator:** 1. MOVES — to the river, along the ditch tracks, within Marrowfen Fields, east of the river ford: he stays at Marrowfen Fields, east of the river ford; no other place is reached by this step.

**Narrator:** Back out the way he had come, the reeds releasing him with one last rake of dry stems, and he crossed to the wallow's edge where the second set of prints ran off along the ditch. In the soft mud there they were plain enough, four toes and pad, strung out at a walking stride, and he set off along the bank with his staff still in hand and his eyes going from ground to reeds and back.

The tracks held for a long stretch, following the ditch as it ran straight and sluggish between the fields. Water sat shallow and brown in its bed, scummed with weed at the edges. Where the ground rose and firmed, the prints grew shallower, and by the time a line of old willows came in sight ahead, leaning out over the water, they had faded to dimples and then to nothing he could swear to.

The willows marked the river. Its sound reached him first, a broader, quicker water than the ditch, running low over gravel. Below the trees the ditch met it through a screen of sedge, and the joined banks made a little flat of sand and mud — and the story of the morning was written there plainly enough.

Drinking tracks. A wolf's prints everywhere on the flat, old and fresh overlaid, and at the water's edge a low place where a body had lain to drink more than once, mud polished smooth. A fish spine picked clean among the stones. The fresh prints came down from the ditch side, took water at the edge, and went off again the other way, along the riverbank downstream, toward the ford side, where the ground beyond rose into rougher country — scrub and gorse and scattered rock, wild ground rather than fields.

Upstream, the fields carried on tame and open toward the ford and the road. Downstream, the land roughened within a bowshot. The wolf's water was here; its lie, whatever the reeds had hidden or not held, likely lay that rougher way. The sun stood past midday. Nowhere, in field or reed or riverbank, had the wolf itself shown him so much as a hair.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t16.m32.d1.1","s":"the grey wolf of Marrowfen Fields","p":"drinks","o":"at the flat where the ditch meets the river, east of the ford","since":{"turn":16,"minute":747},"until":null,"visibility":"public",… · fact.asserted {"fact":{"id":"f.t16.m32.d2_2.1","s":"the grey wolf of Marrowfen Fields","p":"lies_likely","o":"in the rough scrub and gorse country downstream of the river ford","since":{"turn":16,"minute":747},"until":null,"visibility… · thread.set {"thread":{"id":"thread.t13.1","text":"Fresh wolf tracks come down the ditch to the river flat to drink, then lead off downstream toward the rough ground; the wolf itself is still unseen","kind":"sign","status":"open","s… · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":747,"text":"Marrowfen Fields, east of the river ford: {pc}: \"*i backtrack out of the reeds and follow the tracks along the ditch toward the river*\"","who":["pc"],"about… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1663,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford","atName":"Marrowfen Fields, east of the river ford","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford (Marrowfen Fields, east of the river ford < Ashbridge countryside) → loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford (Marrowfen Fields, east of the river ford < Ashbridge countryside); d0 12:27 → d0 12:27; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** *i head downstream along the riverbank toward the rough ground, following the fresh tracks, staff ready*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* track the wolf to its lie

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the rough ground downstream, following the fresh tracks"},"quote":"i head downstream along the riverbank toward the rough ground, following the fresh tracks, staff ready"}]]
**Engine lines to narrator:** 1. MOVES — to the rough ground downstream, following the fresh tracks, within Marrowfen Fields, east of the river ford: he stays at Marrowfen Fields, east of the river ford; no other place is reached by this step.

**Narrator:** Downstream the river ran quick and shallow over gravel bars, and the bank on his side narrowed to a sheep track worn into the slope. The fresh prints followed it faithfully, four toes and pad at a steady trot, and where the ground stayed soft enough to hold them they told him the animal had not hurried and had not long gone this way.

The fields fell behind. Gorse came first, low and dark green in clumps, its spikes catching at his sleeves, then scattered rock and scrub thorn, the ground lifting and breaking into hollows where the wind moved freely and smelled of dry grass and wild honey from some flower he could not see. His boots were quieter here, the earth harder, and twice he had to cast about where the track crossed stone and find the trail again on the far side — each time it was there, patient and plain, going on down along the water.

A quarter hour of that country and the river bent, and the bend made a pocket of cover: bramble thickets, a grey shelf of rock with a scrape-mark on it where some beast sharpened claws, and a mat of pressed grass on the shelf's lee side with fresh hair in it — wolf-grey, coarse, some of it still clinging warm-smelling. A lie, and lately used.

The wind held against his face, which was the reason, he guessed, that he saw the wolf before it would have smelled him.

It stood out on the gravel spit below the bend, thirty paces off, drinking. Gaunt was the right word — big through the shoulders and ribs showing under the grey, a coarse coat with a torn ear, head lowered to the water. As he shifted his weight on the shale a stone clicked, small but plain in the still air.

The wolf's head came up at once, water dripping from its muzzle, and it looked straight at him — not the stare of a startled beast, but a long, level measuring of him, its weight already shifted back onto its haunches.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.wolf_marrowfen gaunt grey wolf, big through the shoulde wolf_marr… · scene.entered {"id":"mon.wolf_marrowfen","band":null} · entity.updated {"id":"mon.wolf_marrowfen","set":{"habitat":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford","life_stage":"adult"}} · entity.updated {"id":"mon.wolf_marrowfen","set":{"anchor":"wolf","profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"na… · scene.position {"id":"mon.wolf_marrowfen","band":"LONG","cover":"none"} · scene.awareness {"id":"mon.wolf_marrowfen","level":"aware"} · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":747,"text":"Marrowfen Fields, east of the river ford: {pc}: \"*i head downstream along the riverbank toward the rough ground, following the fresh tracks, staff ready*\"",… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":1,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1336,"repaired":false,"deltas":5,"rejected":1}
**Turn end:** {"at":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford","atName":"Marrowfen Fields, east of the river ford","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford (Marrowfen Fields, east of the river ford < Ashbridge countryside) → loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford (Marrowfen Fields, east of the river ford < Ashbridge countryside); d0 12:27 → d0 12:27; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 0 lvl 1; present ["gaunt grey wolf, big through the shoulde*[mon.wolf_marrowfen]"]
**Player's next observation:** —

## Turn 18 (chat 35/36, reply: narrator)
**Player (via mixed):** *i raise my staff and start the fight before it can close in*
*HUD:* {"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:mage.flame_lance","ok":true},{"step":"aim:mon.wolf_marrowfen","ok":true}],"looks":null,"problem":null}
*intent:* burn the wolf at range

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.flame_lance","target":"mon.wolf_marrowfen","quote":"i raise my staff and start the fight before it can close in"}]]
**Engine lines to narrator:** 

**Narrator:** The staff came up and the word of the spell was in his mouth before the wolf had finished its first bound.

It came down the gravel like released weight, eating the thirty paces in long reaching strides, and the lance of flame left his staff and crossed the distance faster than the eye could follow it. Fire took the wolf broadside in the chest and shoulder as it ran. The smell of scorched coat reached him before the sound did — a crackle, then a yelp cut short — and the animal's legs went out from under it all at once. It slid on the gravel in a spray of small stones, rolled, and lay still where the water's edge wet its flank, one hind foot twitching twice and then not.

Steam rose off the burned fur. The river kept on over its gravel, indifferent, and the wind brought him the honey smell of the gorse again, mixed now with char.

He stood with the staff still raised, watching the shape by the water for a long count. Nothing in it moved. The torn ear lay flat against a skull that had stopped being anything but remains.

Somewhere upstream a goose called, and its sisters answered from the fields.

The pelt and fangs were his before he had thought about them — the magic pouch taking the trophies with its usual weightless patience — though the hide on the carcass itself showed an ugly burned rent where the lance had struck, and would show it however it was dressed.

The light was full afternoon, the wild ground lay quiet around him, and the wolf of Marrowfen Fields was dead at the water's edge.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t18","phase":"ACTIVE","round":2,"order":["mon.wolf_marrowfen","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed":{"level":1,"… · resource.changed {"id":"pc","resource":"mp","value":56} · entity.status {"id":"mon.wolf_marrowfen","status":"dead"} · xp.changed {"id":"pc","xp":60,"amount":60,"reason":"Combat XP (Grey Wolf A 60)"} · skill.progress {"id":"pc","skill":"mage.flame_lance","name":"Flame Lance","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":75,"why":"an attack on a foe in enc.t18","key":"fight:enc.t18:mage.flame_lance"} · encounter.ended {"id":"enc.t18","summary":{"defeated":["mon.wolf_marrowfen"],"escaped":[],"xp_awarded":60,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.flame_lance","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},… · object.created {"object":{"id":"obj.loot.grey_wolf.pelt.f","name":"F-Rank Grey Wolf Pelt","kind":"resource","stack":true,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":18,"how":"loot","encounte… · object.created {"object":{"id":"obj.loot.grey_wolf.fang.f","name":"F-Rank Grey Wolf Fang","kind":"resource","stack":true,"qty":3,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":18,"how":"loot","encounte… · quest.ready {"id":"quest.cull_a_lone_wolf_at_marrowfen_fields","note":"The gaunt grey wolf is dead at the water's …
**World events:** fact.asserted {"fact":{"id":"f.mon.wolf_marrowfen.status.t18","s":"mon.wolf_marrowfen","p":"status","o":"dead","since":{"turn":18,"minute":747},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine",… · knowledge.gained {"who":"pc","about":"f.mon.wolf_marrowfen.status.t18","stance":"knows","source":"witnessed","turn":18,"minute":747} · memory.recorded {"memory":{"id":"m.enc.t18","turn":18,"minute":747,"text":"Fight at Marrowfen Fields, east of the river ford: {pc} (Flame Lance) vs the gaunt grey wolf, big through the shoulde — killed.","who":["pc","mon.wolf_marrowfen"… · entity.updated {"id":"mon.wolf_marrowfen","set":{"looted":"enc.t18"}} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":926,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford","atName":"Marrowfen Fields, east of the river ford","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford (Marrowfen Fields, east of the river ford < Ashbridge countryside) → loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford (Marrowfen Fields, east of the river ford < Ashbridge countryside); d0 12:27 → d0 12:27; gold 30 hp 80 xp 0 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["gaunt grey wolf, big through the shoulde*[mon.wolf_marrowfen dead]"]
**Player's next observation:** —

## Turn 19 (chat 37/38, reply: narrator)
**Player (via text):** *i head back the way i came toward the ford and the road*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head back to the guild to turn in the job

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the ford and the road"},"quote":"i head back the way i came toward the ford and the road"}]]
**Engine lines to narrator:** 1. GOES — to the ford and the road, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He left the wolf where it lay and climbed back up through the gorse the way he had come, the ground falling away behind him toward the bend and the dead thing in the shallows.

The return went easier for knowing it. The scrub gave way to the sheep track, the track to the ditch-side path, and where the wallow's trampled reeds showed at the field's edge he did not go near them but kept along the firm ground, following his own earlier prints back the way they had been laid. The geese were scattered loose over the fields again, feeding, one or two of them watching him with the flat incurious look birds give a passing shape.

The sun had shifted well west by the time the ford came in sight. It was a plain crossing — gravel hard enough for cartwheels, a line of low stones marking the near edge, the road running up from it through the fields toward the smoke of Ashbridge beyond. A drover's cart stood at the roadside with the horse dozing between the shafts, and an old man sat on the tailboard mending a strap, his knife and awl moving in an unhurried rhythm.

He looked up as Alaric came down off the rough ground, took in the staff and the robes and the direction he had come from, and bent back to his strap without a word.

The road stretched ahead, dry and pale in the afternoon light, and the day's work was in his pouch and on his slip.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":56,"why":"travel","fraction":5400}
**World events:** place+ loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford.the_river_ford_and_the_road_toward_ashbridge (site, parent loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford) · moved → loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford.the_river_ford_and_the_road_toward_ashbridge · time +15 (travel) · REJECTED person.new:ambient  · entity+ mon.creaturegeesemarrowfen scattered loose over the fields feeding creature.g… · scene.entered {"id":"mon.creaturegeesemarrowfen","band":null} · entity.updated {"id":"mon.creaturegeesemarrowfen","set":{"habitat":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford","life_stage":"adult"}} · entity.updated {"id":"mon.creaturegeesemarrowfen","set":{"threat":false}} · entity.updated {"id":"mon.creaturegeesemarrowfen","set":{"profile":{"model":"creature","anchor":"deer","body_plan":"Deer / elk / light hoofed","level":1,"rank":"F","type":"normal","max_hp":27,"atk":7,"def":0,"mdef":0,"init":14,"attack"… · memory.recorded {"memory":{"id":"m.t19.m38.ep","turn":19,"minute":762,"text":"the river ford and the road toward Ashbridge: {pc}: \"*i head back the way i came toward the ford and the road*\"","who":["pc"],"about":["mon.creaturegeesemar… · pulse.outcome {"v":2,"turn":19,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":1,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-e…
**Turn end:** {"at":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford.the_river_ford_and_the_road_toward_ashbridge","atName":"the river ford and the road toward Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford (Marrowfen Fields, east of the river ford < Ashbridge countryside) → loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford.the_river_ford_and_the_road_toward_ashbridge (the river ford and the road toward Ashbridge < Marrowfen Fields, east of the river ford); d0 12:27 → d0 12:42; gold 30 hp 80 xp 60 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["scattered loose over the fields feeding*[mon.creaturegeesemarrowfen]"]
**Player's next observation:** —

## Turn 20 (chat 39/40, reply: narrator)
**Player (via text):** *i take the road up toward ashbridge, staff across my shoulders*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* head back to the guild to turn in

**Plan:** [[{"seq":1,"type":"go","to":"loc.ashbridge","quote":"i take the road up toward ashbridge"}]]
**Engine lines to narrator:** 1. GOES — to Ashbridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road took him up between hedgerows with the staff laid across his shoulders and his hands hooked over it, an easy way to carry a thing for an hour. The old man with the strap glanced up once as he passed, spat a thread of leather, and went back to work.

The land rose gently westward, the geese and the river flattening out behind him. Traffic thickened as he went: a boy driving two pigs ahead of him with a switch, a woman with eggs in a trussed basket who moved to the verge for the pigs and stayed there, watching him by with the flat appraisal country people give a stranger in robes. A loaded hay cart overtook him at a walk, and he shared the road with its dust for a quarter mile before the driver clicked the horse on ahead.

Smoke showed first, then the walls, grey stone patched where patching had been needed, a squat watchtower at the eastern gate with a spearhead or two glinting on its walk. The road ran under the gate arch, past a toll bowl that the gatekeeper tipped idly toward passers-by without looking up from his bench, and he was inside.

Ashbridge at midday was noise and shade and the smell of bread and horses. The main street ran downhill toward the river, stalls set out along its gutters, awnings throwing stripes of shadow across the cobbles. Down at the foot of the hill the bridge itself crossed the water, broad and stone-built, and even from this distance the blackened old beam set into its parapet made a dark bar against the pale stone.

Where the street forked, the long low front of the Adventurers' Guild hall stood open-doored on the left, a painted spear above its lintel, a couple of figures in the cool of the doorway. The counter inside ran back toward a desk where a clerk with spectacles and greying hair bent over a ledger.

The city went on around him, busy, unhurried, and his pouch held the wolf that had troubled Marrowfen Fields.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":60,"why":"travel","fraction":3000}
**World events:** entity.updated {"id":"mon.creaturegeesemarrowfen","set":{"left":{"at":"loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford.the_river_ford_and_the_road_toward_ashbridge","minute":762,"turn":20,"leg":false}}} · moved → loc.ashbridge · scene.entered {"id":"npc.clerk_grey","band":null} · entity.updated {"id":"npc.clerk_grey","set":{"at":"loc.ashbridge"}} · time +60 (travel) · memory.recorded {"memory":{"id":"m.t20.m40.ep","turn":20,"minute":822,"text":"Ashbridge: {pc}: \"*i take the road up toward ashbridge, staff across my shoulders*\"","who":["pc"],"about":["npc.clerk_grey"],"witnesses":["pc"],"seen":["pc"… · pulse.outcome {"v":2,"turn":20,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2248,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.ashbridge","atName":"Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.umland.marrowfen_fields_east_of_the_river_ford.the_river_ford_and_the_road_toward_ashbridge (the river ford and the road toward Ashbridge < Marrowfen Fields, east of the river ford) → loc.ashbridge (Ashbridge < Duskreach); d0 12:42 → d0 13:42; gold 30 hp 80 xp 60 lvl 1 → gold 30 hp 80 xp 60 lvl 1; present ["guild clerk[npc.clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 21 (chat 41/42, reply: narrator)
**Player (via text):** *i walk up to the counter and put the slip down* the wolfs dead at the rivers edge below the fields
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* turn in the wolf job

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the counter"},"quote":"i walk up to the counter"},{"seq":2,"type":"quest.turn_in","quest":"quest.cull_a_lone_wolf_at_marrowfen_fields","partial":null,"quote":"put the slip down the wolfs dead at the rivers edge below the fields"}]]
**Engine lines to narrator:** 1. MOVES — to the counter, within Ashbridge: he stays at Ashbridge; no other place is reached by this step. / 2. GOES — to Adventurers' Guild hall, Ashbridge: he arrives at Adventurers' Guild hall, Ashbridge (booked), then the steps there follow (step 3). Tell the way briefly; do not stop him before Adventurers' Guild hall, Ashbridge. / 3. TURNS IN — "Cull a Lone Wolf at Marrowfen Fields": the world has established the contract outcome; the Guild accepts the turn-in and pays 40 gold. Wallet 70 gold. The slip's READY seal is the proof: no trophies are handed over; his hunting loot stays his.

**Narrator:** The clerk looked up from her ledger, took the slip in two fingers, and held its seal toward the window light. The READY stamp had taken the ink well — anyone's would have — and she gave it no more than that look before setting it flat on the counter and reaching for a drawer.

"Down by the ford, you said." She was writing as she spoke, a line into the roll, unhurried. "Marrowfen Fields. The garrison's been wanting that one off the board since before the shearing."

A small wooden tray came out of the drawer and slid across the counter toward him, and the coins in it made the sound forty gold makes when it arrives all at once — heavier than it looks, and real.

"Count it if you like. Everyone counts it." She took the slip itself away, folded it once, and set it in a box of finished work behind her. "Pelt and such you keep, that's your luck and your knife. Contract's closed."

She took up her pen again and bent back toward the ledger, then paused with the nib above the page.

"First day's work, is it?" A glance at him over the spectacles, reading the staff, the robes, the newness in the way he stood at the counter. "Board's the same wall it was this morning. Nothing on it gets prettier by afternoon."

Behind him the hall carried on its own business: someone with a limp crossed toward the notice board, boots ringing on stone, and a second door somewhere back along the counter swung and thumped.

The tray of gold sat on the counter in front of him, waiting to be pocketed.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":61,"why":"travel","fraction":2400} · coin pc 40 · transaction.completed {"to":"pc","from":"guild","gold":40,"for":"Cull a Lone Wolf at Marrowfen Fields","quest":"quest.cull_a_lone_wolf_at_marrowfen_fields","at":"loc.ashbridge.guild_hall"} · xp.changed {"id":"pc","xp":175,"amount":115,"reason":"Quest XP: Cull a Lone Wolf at Marrowfen Fields","quest":"quest.cull_a_lone_wolf_at_marrowfen_fields"} · level.up {"id":"pc","level":2,"xp_after":75,"need":100,"free_points":5,"favored":[],"rank":"F"} · quest.status {"id":"quest.cull_a_lone_wolf_at_marrowfen_fields","from":"active","to":"completed","at":"loc.ashbridge.guild_hall","step":3}
**World events:** moved → loc.ashbridge.guild_hall · time +15 (travel) · fact.asserted {"fact":{"id":"f.pc.completed.quest.cull_a_lone_wolf_at_marrowfen_fields","s":"pc","p":"completed_contract","o":"Cull a Lone Wolf at Marrowfen Fields","since":{"turn":21,"minute":837},"until":null,"visibility":"public","… · REJECTED coin.gift:guild_payout  · REJECTED fact:engine_owned_fact  · scene.entered {"id":"npc.clerk_grey","band":null} · entity.updated {"id":"npc.clerk_grey","set":{"at":"loc.ashbridge.guild_hall"}} · scene.awareness {"id":"npc.clerk_grey","level":"aware"} · knowledge.gained {"who":"npc.clerk_grey","about":"f.pc.completed.quest.cull_a_lone_wolf_at_marrowfen_fields","stance":"knows","source":"witnessed","turn":21,"minute":837} · memory.recorded {"memory":{"id":"m.t21.m42.ep","turn":21,"minute":837,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i walk up to the counter and put the slip down* the wolfs dead at the rivers edge below the fields\"","who":["pc"… · pulse.outcome {"v":2,"turn":21,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3189,"repaired":false,"deltas":3,"rejected":2}
**Corrections:** ["The Guild pays a contract's reward only when Alaric turns it in at a Guild hall; no other payment by the Guild was booked."]
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge (Ashbridge < Duskreach) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 13:42 → d0 13:57; gold 30 hp 80 xp 60 lvl 1 → gold 70 hp 80 xp 75 lvl 2; present ["guild clerk[npc.clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** the old wolf quest still shows on the board next to the fresh ones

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
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 13:57 → d0 13:57; gold 70 hp 80 xp 75 lvl 2 → gold 70 hp 80 xp 75 lvl 2; present ["guild clerk[npc.clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** stat names are INT/WIL etc, mag was wrong

## Turn 23 (chat 45/46, reply: system)
**Player (via text):** #assign INT 3 WIL 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend stat points

**System panels:** [SYSTEM // ASSIGN]
INT +3 -> 9
WIL +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
INT +3 -> 9
WIL +2 -> 8
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"INT","amount":3} · stat.assigned {"id":"pc","stat":"WIL","amount":2}
**World events:** —
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 13:57 → d0 13:57; gold 70 hp 80 xp 75 lvl 2 → gold 70 hp 80 xp 75 lvl 2; present ["guild clerk[npc.clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 24 (chat 47/48, reply: narrator)
**Player (via mixed):** *i pocket the gold and look the board over* warrens one sounds like my level *i say and take the mossback contract*
*HUD:* {"steps":[{"step":"quest:quest.clear_mossback_warrens_level_1","ok":true}],"looks":null,"problem":null}
*intent:* take the warrens job

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the tray of gold"},"qty":null,"quote":"i pocket the gold"},{"seq":2,"type":"board.read","rank":null,"quote":"look the board over"},{"seq":3,"type":"quest.accept","quest":"quest.clear_mossback_warrens_level_1","quote":"i say and take the mossback contract"}]]
**Engine lines to narrator:** 1. TAKES — the tray of gold, if it is there (the story decides whether he gets it). / 2. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these are the notices posted earlier today, the same as before, nothing new: do not call them new, fresh or just posted, and do not claim, withdraw or remove any of them during this display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Boars Rooting the Mill Croft** (3) · counts: grown boar kind, level 1+, killed in his fights anywhere in Ashbridge countryside · 3 kills total · reported individuals L1–3 · kills are a tot…

**Narrator:** The gold weighed down his pouch with the pelt and the wolf's teeth before he crossed to the board on the side wall — a big board, spattered with notices in a dozen hands, and the Novice section the lowest and least crowded of it. He read through it once. Boars breaking a millwife's turnip strips, for pocket money. A rope-shed full of spiders up the quarry track, at pay that said plainly what it thought of the work. And a charcoal-burner's hut nobody had heard from since the storm, forty gold just to walk there and see.

The warrens were the middle of them, and the only one that took him somewhere with a roof over its trouble. The old goblin hill east of the quarry track — everyone in Ashbridge knew where that stood, even if the Guild kept its ledger.

The clerk was still at the counter when he brought the paper back. She took it, glanced at the rank line, and pulled the roll toward her without ceremony.

"Mossback, level one. Ninety when it's done." Her pen moved through the columns — name, rank, date — and she reached for the stamp. "Solo work, that hill, if you're set on it. Upper tunnels is scouts and spearmen mostly, but they don't come at you one at a time." Thump went the stamp. "The Guild doesn't pretend a matching rank means a safe day."

She slid the slip across the counter, its seal dark and fresh.

"Half a day east, off the quarry track. Ledger says the shaman's deeper down — that's level two, not your paper, and level one is what you're paid to clear." She was already reaching past him for the next hand in line. "Light's good till evening. Your choice what you do with it."

The slip went into his pouch beside the plate, and the hall's afternoon traffic parted around him on its way to the counter — a woman in mail, a boy carrying a basket of what looked like bundled claws.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** board.shown {"branch":"loc.ashbridge","rank":"Novice","listings":["quest.boars_rooting_the_mill_croft","quest.clear_web_lurkers_from_the_old_quarry_shed","quest.clear_mossback_warrens_level_1","quest.walk_to_the_burners_hut_after_th… · quest.status {"id":"quest.clear_mossback_warrens_level_1","from":"listed","to":"active","taker":"pc","at":"loc.ashbridge.guild_hall","step":3} · object.created {"object":{"id":"obj.slip.clear_mossback_warrens_level_1","name":"Guild contract slip: Clear Mossback Warrens, Level 1","kind":"document","stack":false,"qty":1,"unit":null,"holder":{"entity":"pc"},"marks":[],"for_quests"… · object.created {"object":{"id":"obj.t48.the_tray_of_gold","name":"the tray of gold","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":22,"how":"taken"}}}
**World events:** fact.asserted {"fact":{"id":"f.pc.accepted.quest.clear_mossback_warrens_level_1","s":"pc","p":"accepted_contract","o":"Clear Mossback Warrens, Level 1","since":{"turn":22,"minute":837},"until":null,"visibility":"public","importance":0… · knowledge.gained {"who":"npc.clerk_grey","about":"f.pc.accepted.quest.clear_mossback_warrens_level_1","stance":"knows","source":"witnessed","turn":22,"minute":837} · fact.asserted {"fact":{"id":"f.t22.m48.d4.1","s":"npc.clerk_grey","p":"manner","o":" brisk and matter-of-fact at the desk, warning plainly of risk without ceremony","since":{"turn":22,"minute":837},"until":null,"visibility":"public","… · memory.recorded {"memory":{"id":"m.t22.m48.ep","turn":22,"minute":837,"text":"Adventurers' Guild hall, Ashbridge: {pc}: \"*i pocket the gold and look the board over* warrens one sounds like my level *i say and take the mossback contract… · pulse.outcome {"v":2,"turn":22,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1450,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.guild_hall","atName":"Adventurers' Guild hall, Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge); d0 13:57 → d0 13:57; gold 70 hp 80 xp 75 lvl 2 → gold 70 hp 80 xp 75 lvl 2; present ["guild clerk[npc.clerk_grey home loc.ashbridge.guild_hall]"]
**Player's next observation:** —

## Turn 25 (chat 49/50, reply: narrator)
**Player (via text):** *i nod to the clerk* got it, half a day east *i say and head out toward the quarry track*
*HUD:* {"steps":[],"looks":[{"hud":["quest:quest.clear_mossback_warrens_level_1"],"steps":[{"step":"quest:quest.clear_mossback_warrens_level_1","ok":true}]}],"problem":null}
*intent:* set out for the mossback warrens

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the quarry track"},"quote":"i say and head out toward the quarry track"}]]
**Engine lines to narrator:** 1. GOES — to the quarry track, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The clerk took the nod and the words together and went back to her ledger, and then the door took him out into the bright again.

The quarry track left Ashbridge through its eastern edge, past a wainwright's yard and a fold of bleating sheep, and settled into a long straight haul between dry-stone walls. The afternoon heat came up off the road and off his shoulders carrying it. Traffic thinned the further east he walked — a stone cart rumbling the other way, its driver giving him the road's flat half-inch nod; later, a pair of hunters with a brace of hares hanging from a belt, who looked at his robes and then at the sky as if checking the light for him. Nobody stopped. Half a day meant half a day.

The walls gave way to gorse and rough grazing, and the ground began to rise in long grey swells. Somewhere behind him the city's horns faded into wind. Crows worked the field edges, unconcerned. Once, far off toward the south, something four-legged moved through a stand of trees and was gone before he could give it a shape; he kept walking, and it kept its distance, and that was all it was.

The quarry track announced itself by its scars — a hacked terrace on the hillside, old spoil heaps gone grass-grey, a rutted side road branching off toward the works. And past that branch, where the land folded into a wet green hollow, a hill stood up out of the grass like a worn-out loaves: low and round-topped, mossed thick on its northern face, its flanks broken by dark seams that ran too straight for badger or water.

Smoke rose thin from one of the seams, barely a thread against the wind.

The hill of the warrens stood half a field off the track, palisade stumps visible at its nearer side, and the light on it was still good.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":62,"why":"travel","fraction":4200}
**World events:** place+ loc.ashbridge.the_quarry_track (site, parent loc.ashbridge) · moved → loc.ashbridge.the_quarry_track · time +15 (travel) · place.updated {"id":"loc.mossback_warrens","set":{},"report":{"by":null,"how":"seen","where":"a low mossed hill half a field off the quarry track, flanks broken by straight dark seams, palisade stumps at its nearer side","turn":23,"mi… · thread.set {"thread":{"id":"thread.t23.1","text":"Thin smoke rises from one of the seams in the warrens hill — someone or something is inside","kind":"sign","status":"open","since":{"turn":23,"minute":852},"updated":{"turn":23,"min… · memory.recorded {"memory":{"id":"m.t23.m50.ep","turn":23,"minute":852,"text":"the quarry track: {pc}: \"*i nod to the clerk* got it, half a day east *i say and head out toward the quarry track*\"","who":["pc"],"about":[],"witnesses":["p… · pulse.outcome {"v":2,"turn":23,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2379,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.ashbridge.the_quarry_track","atName":"the quarry track","focus":null,"missed":[]}
**State:** loc.ashbridge.guild_hall (Adventurers' Guild hall < Ashbridge) → loc.ashbridge.the_quarry_track (the quarry track < Ashbridge); d0 13:57 → d0 14:12; gold 70 hp 80 xp 75 lvl 2 → gold 70 hp 80 xp 75 lvl 2; present []
**Player's next observation:** —

## Turn 26 (chat 51/52, reply: narrator)
**Player (via text):** *i take a last drink and check my mana before heading for the seams*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* approach the warrens entrance

**Plan:** [[{"seq":1,"type":"use","object":{"new":"a last drink"},"qty":1,"quote":"i take a last drink"},{"seq":2,"type":"go","to":"loc.mossback_warrens","quote":"heading for the seams"}]]
**Engine lines to narrator:** 2. GOES — to Mossback Warrens: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The water went down cool and the mana lay steady behind his ribs — a little over half a well, enough to throw and to keep throwing — and then he crossed the track and cut down through the wet grass toward the hill.

The hollow took him off the wind. Up close the seams showed as proper work: stone stacked and mortared with mud, chinked dark, the smoke-thread rising out of the largest one and folding flat along the moss. Old palisade stumps ringed the nearer flank, rotted to knee height, and a worn path through the gorse led in — used path, the stems yellowed and bent back at its edges. Raven calls drifted down from the quarry scars behind him. Nothing else answered the smoke.

The path bent around a shoulder of turf and opened onto the mouth itself: a lean of timber and earth filling the widest seam, a gate of lashed poles set in it, browned with weather and blackened at the bottom by fire. Bone was hung on the lintel — small skulls, unrecognizable past what the crows had left, and a strip of hide that might once have been dyed. The smell reached him a step before the dark did: peat smoke, wet fur, something older and ranker underneath.

Behind the gate the seam went down into the hill at a shallow slope, packed earth floor, the light failing a few paces in. Water dripped somewhere inside, unhurried, and under the drip — faint, but there — a scrape and shuffle that stopped when his boots stopped.

The afternoon held. The gate stood shut and neither barred nor latched from this side.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":67,"why":"travel","fraction":5400} · dungeon.booked {"id":"loc.mossback_warrens","to":912}
**World events:** dungeon.established {"dungeon":{"id":"loc.mossback_warrens","name":"Mossback Warrens","since":{"turn":24,"minute":852},"seed":"43003|loc.mossback_warrens","gate":{"names":["warren mouth","palisade gate","palisade","mossy hill"],"text":"the … · moved → loc.mossback_warrens · place.updated {"id":"loc.mossback_warrens","set":{"visited":{"turn":24,"minute":852}}} · place.updated {"id":"loc.mossback_warrens","set":{"known":"visited","visited":{"turn":24,"minute":852}}} · time +60 (travel) · REJECTED passage:dungeon_way  · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t23.1","text":"Thin smoke still rises from the largest seam; behind the shut but unbarred gate a faint scrape and shuffle stops when Alaric's boots stop — someone or something is inside the warren… · memory.recorded {"memory":{"id":"m.t24.m52.ep","turn":24,"minute":912,"text":"Mossback Warrens: {pc}: \"*i take a last drink and check my mana before heading for the seams*\"","who":["pc"],"about":[],"witnesses":["pc"],"seen":["pc"],"lo… · pulse.outcome {"v":2,"turn":24,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2444,"repaired":false,"deltas":3,"rejected":2}
**Turn end:** {"at":"loc.mossback_warrens","atName":"Mossback Warrens","focus":null,"missed":[]}
**State:** loc.ashbridge.the_quarry_track (the quarry track < Ashbridge) → loc.mossback_warrens (Mossback Warrens < Duskreach); d0 14:12 → d0 15:12; gold 70 hp 80 xp 75 lvl 2 → gold 70 hp 80 xp 75 lvl 2; present []
**Player's next observation:** the gate panel says ENTER DUNGEON but no enter key was listed in the hud

## Turn 27 (chat 53/54, reply: narrator)
**Player (via text):** *i push the gate open and head inside, listening for the shuffle*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* enter the warrens

**Plan:** [[{"seq":1,"type":"go","to":{"new":"inside the warrens, on"},"quote":"i push the gate open and head inside"}]]
**Engine lines to narrator:** 1. GOES — on into part 1 of level 1 of Mossback Warrens (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). Respect a stated stop outside. If he crosses, end the walk in this section. Leave the next movement and any answer to Alaric.

**Narrator:** The gate swung on its lashed hinges with a low wooden groan, and the dark of the seam took him in.

Slope first, then level. The tunnel was wide enough for two men shoulder to shoulder, packed earth floor swept of stones, the walls supported here and there by forked sticks holding roof-timbers. The peat smoke smell thickened. A few paces in, daylight failed and the dark took over, broken by what lay ahead: a dull orange glimmer around a bend, a fire burning in some chamber beyond it, and against that glow he could make out the shapes of things hung or stacked along the tunnel wall — bundles, a coil of rope, a rack of short spears, points up.

He stopped. Listened.

The drip kept its rhythm. And under it, to the left, the shuffle again — quick now, light feet on packed earth, followed by a thin hiss, then another hiss answering it from ahead, near the firelight. A dry chitter, a wordless exchange of sounds. Something scraped against the wall on his left, close, maybe fifteen feet, the sound of a body easing itself along the earth between him and whatever lay around the bend.

The glow ahead flickered once, dimmed, as if something large had passed between the fire and the tunnel mouth.

From the dark on his left came a sharp little bark — not a dog's bark, nothing like a dog's — and then two of them, ahead and left both, calling to each other over the sound of the drip, and the scrape turned to quick deliberate footsteps.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":69,"why":"travel","fraction":1200} · dungeon.booked {"id":"loc.mossback_warrens","to":927}
**World events:** place+ loc.mossback_warrens.l1_s1 (interior, parent loc.mossback_warrens) · moved → loc.mossback_warrens.l1_s1 · place.updated {"id":"loc.mossback_warrens.l1_s1","set":{"visited":{"turn":25,"minute":912}}} · time +15 (travel) · entity+ mon.mossback_warrens_c1_l1_e1_1 goblin lookouts signalling each other wi mossback_… · scene.entered {"id":"mon.mossback_warrens_c1_l1_e1_1","band":null} · entity+ mon.mossback_warrens_c1_l1_e1_2 goblin lookouts signalling each other wi mossback_… · scene.entered {"id":"mon.mossback_warrens_c1_l1_e1_2","band":null} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"habitat":"loc.mossback_warrens","life_stage":"adult"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"habitat":"loc.mossback_warrens","life_stage":"adult"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"group":"mossback_warrens_c1_l1_e1"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"group":"mossback_warrens_c1_l1_e1"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"level":2,"type":"normal","slot":{"dungeon":"loc.mossback_warrens","cycle":1,"floor":1,"id":"scouts","role":"minion","instance":"l1c1"}}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"level":3,"type":"normal","slot":{"dungeon":"loc.mossback_warrens","cycle":1,"floor":1,"id":"scouts","role":"minion","instance":"l1c1"}}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"profile":{"model":"creature","ancho…
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens (Mossback Warrens < Duskreach) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 15:12 → d0 15:27; gold 70 hp 80 xp 75 lvl 2 → gold 70 hp 80 xp 75 lvl 2; present ["goblin lookouts signalling each other wi*[mon.mossback_warrens_c1_l1_e1_1]","goblin lookouts signalling each other wi*[mon.mossback_warrens_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 28 (chat 55/56, reply: narrator)
**Player (via hud):** Arcane Bolt → Goblin Lookout A · 10 MP · vor ihm am Zug möglich: Goblin Lookout A, Goblin Lookout B
*HUD:* {"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:mage.arcane_bolt","ok":true},{"step":"aim:mon.mossback_warrens_c1_l1_e1_1","ok":true},{"step":"action-send","ok":true}],"looks":[{"hud":["open:combat-start","action:skill:mage.arcane_bolt","aim:mon.mossback_warrens_c1_l1_e1_1"],"steps":[{"step":"open:combat-start","ok":true,"note":"already open: not clicked"},{"step":"action:skill:mage.arcane_bolt","ok":true},{"step":"aim:mon.mossback_warren…
*intent:* open the fight with a bolt at the closer lookout

**Plan:** []
**Engine lines to narrator:** 

**Narrator:** The bolt left his staff with a crack of blue light that threw the whole tunnel into stark relief for half a heartbeat — the spear rack, the hanging bundles, and the goblin halfway along the left wall, frozen mid-step with its hand still on the earth.

The light found it and the bolt hit it in the shoulder. The creature went down onto one knee with a shriek that bounced off the packed walls, thin and furious, its crude spear clattering against the tunnel floor as it snatched the shaft back up. Somewhere behind it a second voice yelped an answer from the direction of the fire.

It came up out of its crouch already running — not away, at him. Fifteen feet of dark tunnel crossed in a couple of loping bounds, all knees and elbows, and the spear came up over its shoulder and drove down.

The point caught him across the ribs, a hot drag of iron and then a sting where it tore free. He felt the cloth of his robes give, the skin under it split, his own breath punch out of him. The goblin wrenched the spear back for another go, planting its feet, close enough now that its breath came quick and sour over the peat smoke.

It was a wretched thing up close — greenish grey, ribs showing through its hide, one ear crumpled from some old bite, eyes shining in the staff-glow with more hate than sense. Blood darkened its shoulder where the bolt had burned through, and it did not care, or did not notice, only its face twisting around the snarl it was making.

The second goblin stayed back near the firelit bend, a shape and a glint of knife, watching. It had not moved.

The wounded one's knuckles whitened on the spear shaft.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t26","phase":"ACTIVE","round":2,"order":["mon.mossback_warrens_c1_l1_e1_1","pc"],"turn_index":1,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side":"pc","model":"character","fixed"… · resource.changed {"id":"pc","resource":"hp","value":69} · resource.changed {"id":"pc","resource":"mp","value":59}
**World events:** scene.awareness {"id":"mon.mossback_warrens_c1_l1_e1_1","level":"aware"} · REJECTED position:world_rule  · scene.position {"id":"mon.mossback_warrens_c1_l1_e1_2","band":"MEDIUM","cover":"none"} · REJECTED person.new:ambient  · REJECTED person.new:ambient  · scene.awareness {"id":"mon.mossback_warrens_c1_l1_e1_2","level":"aware"} · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1901,"repaired":false,"deltas":5,"rejected":3}
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 15:27 → d0 15:27; gold 70 hp 80 xp 75 lvl 2 → gold 70 hp 69 xp 75 lvl 2; present ["goblin lookouts signalling each other wi*[mon.mossback_warrens_c1_l1_e1_1]","goblin lookouts signalling each other wi*[mon.mossback_warrens_c1_l1_e1_2]"]
**Player's next observation:** —

## Turn 29 (chat 57/58, reply: narrator)
**Player (via mixed):** *i finish the wounded one with an arcane bolt*
*HUD:* {"steps":[{"step":"select-skill:mage.arcane_bolt","ok":true},{"step":"select-target:mon.mossback_warrens_c1_l1_e1_1","ok":true},{"step":"action-send","ok":true}],"looks":null,"problem":null}
*intent:* kill lookout A

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.mossback_warrens_c1_l1_e1_1","quote":"i finish the wounded one with an arcane bolt"}]]
**Engine lines to narrator:** 

**Narrator:** The bolt took the wounded goblin in the chest as it raised the spear, blue light burning through hide and ribs, and it went over backward onto the packed earth without a sound. The spear rang off a roof-timber on the way down. Then it was just the drip, and the smell of scorched meat under the peat smoke, and the goblin's own blood spreading out slow and black in the dark.

The other one made a noise — a short bark that cracked in the middle, nothing like the signal-calls it had been exchanging before. It looked once at the body on the floor, once down the tunnel at him and the staff still glowing at its end, and then it turned and ran, bare feet slapping the earth around the bend and out of the firelight. Quick footfalls faded deeper into the hill — a shout, thin and high, answered by other voices further down — and then the warren swallowed the sound.

The fire around the bend still threw its dull glow along the walls. Somewhere below, muffled by earth, something was being told.

A faint warmth crept along his ribs where the spear had torn him, cloth sticking to the cut with every breath. The staff's glow died back to ember-dull. The dead lookout lay sprawled at his feet, one crumpled ear in the dirt, its broken spear little more than a charred shaft and a crooked head — nothing worth the carrying beyond a couple of coins, if that, already tucked away in his pouch somewhere by whatever habit of magic held his things.

Something thudded twice against earth below, like a door or a slab being dropped shut. Then the drip, and the fire, and him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":49} · entity.status {"id":"mon.mossback_warrens_c1_l1_e1_1","status":"dead"} · xp.changed {"id":"pc","xp":205,"amount":130,"reason":"Combat XP (Goblin Lookout A 130)"} · level.up {"id":"pc","level":3,"xp_after":5,"need":200,"free_points":5,"favored":[],"rank":"F"} · skill.progress {"id":"pc","skill":"mage.arcane_bolt","name":"Arcane Bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"prof":1,"pp":18},"need":50,"why":"an attack on a foe in enc.t26","key":"fight:enc.t26:mage.arcane_bolt"} · encounter.ended {"id":"enc.t26","summary":{"defeated":["mon.mossback_warrens_c1_l1_e1_1"],"escaped":[],"xp_awarded":130,"pc_dead":false,"pc_escaped":false,"pp":[{"skill":"mage.arcane_bolt","gained":18,"from":{"prof":1,"pp":0},"to":{"pro… · coin pc 2
**World events:** fact.asserted {"fact":{"id":"f.mon.mossback_warrens_c1_l1_e1_1.status.t27","s":"mon.mossback_warrens_c1_l1_e1_1","p":"status","o":"dead","since":{"turn":27,"minute":927},"until":null,"visibility":"public","importance":0.9,"hard":true,… · knowledge.gained {"who":"pc","about":"f.mon.mossback_warrens_c1_l1_e1_1.status.t27","stance":"knows","source":"witnessed","turn":27,"minute":927} · knowledge.gained {"who":"mon.mossback_warrens_c1_l1_e1_2","about":"f.mon.mossback_warrens_c1_l1_e1_1.status.t27","stance":"knows","source":"witnessed","turn":27,"minute":927} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"wary":{"turn":27,"minute":927,"encounter":"enc.t26"}}} · memory.recorded {"memory":{"id":"m.enc.t26","turn":27,"minute":927,"text":"Fight at Mossback Warrens › part 1 of level 1: {pc} (Arcane Bolt) vs the goblin lookouts signalling each other wi — killed.","who":["pc","mon.mossback_warrens_c1… · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_1","set":{"looted":"enc.t26"}} · scene.left {"id":"mon.mossback_warrens_c1_l1_e1_2"} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e1_2","set":{"left":{"at":"loc.mossback_warrens.l1_s1","minute":927,"turn":27,"leg":false}}} · thread.set {"thread":{"id":"thread.t27.1","text":"The surviving goblin lookout fled deeper into the warren, shouting; voices answered below and something was being told — the warren is now alerted to him","kind":"threat","status":"… · extract.applied {"version":"extract-6.0-exp-arch4","source"…
**Turn end:** {"at":"loc.mossback_warrens.l1_s1","atName":"part 1 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 15:27 → d0 15:27; gold 70 hp 69 xp 75 lvl 2 → gold 72 hp 69 xp 5 lvl 3; present ["goblin lookouts signalling each other wi*[mon.mossback_warrens_c1_l1_e1_1 dead]"]
**Player's next observation:** —

## Turn 30 (chat 59/60, reply: system)
**Player (via text):** #assign INT 3 WIL 2
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* spend level up points

**System panels:** [SYSTEM // ASSIGN]
INT +3 -> 12
WIL +2 -> 10
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // ASSIGN]
INT +3 -> 12
WIL +2 -> 10
Free Stat Points left: 0 (current HP/MP/STA are not refilled)
```

**Extraction:** null
**P events:** stat.assigned {"id":"pc","stat":"INT","amount":3} · stat.assigned {"id":"pc","stat":"WIL","amount":2}
**World events:** —
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens); d0 15:27 → d0 15:27; gold 72 hp 69 xp 5 lvl 3 → gold 72 hp 69 xp 5 lvl 3; present ["goblin lookouts signalling each other wi*[mon.mossback_warrens_c1_l1_e1_1 dead]"]
**Player's next observation:** —

## Turn 31 (chat 61/62, reply: narrator)
**Player (via text):** *i press a hand to my ribs and follow the fleeing lookout toward the firelit bend*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* press on after the goblin

**Plan:** [[{"seq":1,"type":"go","to":{"new":"on"},"quote":"follow the fleeing lookout toward the firelit bend"}]]
**Engine lines to narrator:** 1. GOES — on into part 2 of level 1 of Mossback Warrens (the engine's next part: the story names and shapes it; it tells no other room, passage, stair or level). Stop in this section. Leave the next movement and any answer to Alaric.

**Narrator:** He pressed his palm to the torn ribs and followed the glow around the bend.

The firelit chamber held little: a fire pit ringed with stones, a rack of dried peat beside it, the coals settling as the wind of the tunnel found them. A low hollow in the earthen wall still smelt of goblin — sour, wet, like a den. No one in it. Two flat woven mats, a gnawed bone, a string of grey-brown feathers. Whatever had been told below, the fire's keepers had gone to tell it.

Past the chamber the tunnel narrowed, then opened again, and the smoke smell gave way to something colder — a draft, moving air, from some deeper crack. His own breathing came loud off the walls. The cut along his ribs pulled with every step, a wet heat under his hand, and the cloth there had gone stiff and dark at the edge.

The passage bent twice. Then the floor dropped by a natural step into the next part of the level, and there the light changed again — not firelight this time, but a paler wash from some kind of moss or lichen grown thick along the left-hand wall, giving the whole stretch a grey-green gloom.

Two shapes stood in it, well ahead.

Goblins, taller than the lookout had been, and broader through the shoulders, each with a longshanked spear in its fist and a hide shield slung across its back. They stood a spear-cast apart from each other, and they were not talking. As his boots scuffed the step, both heads came around at once — slow, deliberate, the way of things that had already been told — and the nearer one set its spear butt down on the earth with a quiet, deliberate knock.

The other shifted its grip and did not move from its ground. Between them, the passage went on.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"mp","value":50,"why":"travel","fraction":5400} · dungeon.booked {"id":"loc.mossback_warrens","to":942}
**World events:** place+ loc.mossback_warrens.l1_s2 (interior, parent loc.mossback_warrens) · moved → loc.mossback_warrens.l1_s2 · place.updated {"id":"loc.mossback_warrens.l1_s2","set":{"visited":{"turn":28,"minute":927}}} · time +15 (travel) · REJECTED place.reported:dungeon_way  · entity+ mon.mossback_warrens_c1_l1_e2_1 taller and broader than the lookout, lon mossback_… · scene.entered {"id":"mon.mossback_warrens_c1_l1_e2_1","band":null} · entity+ mon.mossback_warrens_c1_l1_e2_2 taller and broader than the lookout, lon mossback_… · scene.entered {"id":"mon.mossback_warrens_c1_l1_e2_2","band":null} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e2_1","set":{"habitat":"loc.mossback_warrens","life_stage":"adult"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e2_2","set":{"habitat":"loc.mossback_warrens","life_stage":"adult"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e2_1","set":{"group":"mossback_warrens_c1_l1_e2"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e2_2","set":{"group":"mossback_warrens_c1_l1_e2"}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e2_1","set":{"level":4,"type":"normal","slot":{"dungeon":"loc.mossback_warrens","cycle":1,"floor":1,"id":"warband","role":"minion","instance":"l1c1"}}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e2_2","set":{"level":5,"type":"normal","slot":{"dungeon":"loc.mossback_warrens","cycle":1,"floor":1,"id":"warband","role":"minion","instance":"l1c1"}}} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e2_1","s…
**Turn end:** {"at":"loc.mossback_warrens.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s1 (part 1 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s2 (part 2 of level 1 < Mossback Warrens); d0 15:27 → d0 15:42; gold 72 hp 69 xp 5 lvl 3 → gold 72 hp 69 xp 5 lvl 3; present ["taller and broader than the lookout, lon*[mon.mossback_warrens_c1_l1_e2_1]","taller and broader than the lookout, lon*[mon.mossback_warrens_c1_l1_e2_2]"]
**Player's next observation:** —

## Turn 32 (chat 63/64, reply: narrator)
**Player (via mixed):** *i level my staff at the nearer one and send a lance of flame down the passage*
*HUD:* {"steps":[{"step":"action:skill:mage.flame_lance","ok":true},{"step":"aim:mon.mossback_warrens_c1_l1_e2_1","ok":true}],"looks":null,"problem":null}
*intent:* burn the nearer spearman

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.flame_lance","target":"mon.mossback_warrens_c1_l1_e2_1","quote":"*i level my staff at the nearer one and send a lance of flame down the passage*"}]]
**Engine lines to narrator:** 

**Narrator:** The lance of flame went howling down the passage, a whip of orange that lit the moss on the walls blood-red, and it took the nearer spearman full in the chest. He saw it stagger, the hide shield swinging wide, hide charring where the fire licked it — the thing folded around the burn but kept its feet, swaying, its breath coming ragged through gritted teeth.

Its shield came around off its back and up as it came on. Both of them came on.

The bigger one — unhurt, and moving like it — crossed the last of the distance in three strides and drove its crude knife at him. The blade found the meat of his side above his hip, punching through the robes, and dragged out with a wet heat. He felt his own weight tip and correct.

The burned one was on him a half-breath later, hacking at his forearm where it came up too slow to guard, opening a burning line across it. Both of them pressed in shoulder to shoulder now, no spear-length between them, the smell of char and goblin sweat thick in the moss-glow, and their knives already circling for the next opening.

The fire had done its work — the burned one swayed, one arm hanging low, knife shaking in its grip, a few blows from the earth — but its brother shoved it forward into him anyway, and the passage behind them held nothing but moss-light and the sound of their breathing.

His ribs and his side and his arm all screamed together. The two of them stood inside his reach, and inside theirs.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** encounter.started {"encounter":{"id":"enc.t29","phase":"ACTIVE","round":2,"order":["mon.mossback_warrens_c1_l1_e2_2","mon.mossback_warrens_c1_l1_e2_1","pc"],"turn_index":2,"current":"pc","combatants":{"pc":{"id":"pc","name":"Alaric","side… · resource.changed {"id":"pc","resource":"hp","value":36} · resource.changed {"id":"pc","resource":"mp","value":34}
**World events:** REJECTED position:world_rule  · REJECTED position:world_rule  · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1072,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"loc.mossback_warrens.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s2 (part 2 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s2 (part 2 of level 1 < Mossback Warrens); d0 15:42 → d0 15:42; gold 72 hp 69 xp 5 lvl 3 → gold 72 hp 36 xp 5 lvl 3; present ["taller and broader than the lookout, lon*[mon.mossback_warrens_c1_l1_e2_1]","taller and broader than the lookout, lon*[mon.mossback_warrens_c1_l1_e2_2]"]
**Player's next observation:** combat panel and skill list are in german while the rest is english

## Turn 33 (chat 65/66, reply: narrator)
**Player (via text):** *i finish the burned one with the bolt and shift back a step*
*HUD:* {"steps":[],"looks":[{"hud":["select-target:mon.mossback_warrens_c1_l1_e2_1","select-skill:mage.arcane_bolt"],"steps":[{"step":"select-target:mon.mossback_warrens_c1_l1_e2_1","ok":true},{"step":"select-skill:mage.arcane_bolt","ok":true}]}],"problem":null}
*intent:* kill wounded goblin, open range from the other

**Plan:** [[{"seq":1,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.mossback_warrens_c1_l1_e2_1","quote":"i finish the burned one with the bolt"},{"seq":2,"type":"move","dir":"away","target":null,"sprint":null,"quote":"shift back a step"}]]
**Engine lines to narrator:** 

**Narrator:** The bolt caught the burned one square in the throat as it came swaying in, blue light flaring off the wet moss on the walls, and it dropped where it stood — a dead weight, its knife ringing off stone.

He stepped back over the sprawled body, boots slipping on the turned earth, and put a spear-length of air between himself and the last one.

It crossed that length before he found his footing. The big one came in low, shoulder driving, and its crude knife punched into his side again — deep, under the earlier cut, and out — and the world went white at the edges. His legs nearly folded. He caught himself on nothing, swaying, robes heavy and dark at the hem now, blood running warm down into his boot.

The goblin stayed on him, close enough to smell the char on its shield, close enough that its breath hit his face. But it had felt something too — it favored one leg where he'd burned past it, and it took a half-second longer than it should have to reset its grip.

Down the passage behind it, the moss-light sat grey and still. No one else came.

Both of them stood bleeding inside each other's reach, and the next move would decide it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":16} · resource.changed {"id":"pc","resource":"mp","value":24} · entity.status {"id":"mon.mossback_warrens_c1_l1_e2_1","status":"dead"}
**World events:** fact.asserted {"fact":{"id":"f.mon.mossback_warrens_c1_l1_e2_1.status.t30","s":"mon.mossback_warrens_c1_l1_e2_1","p":"status","o":"dead","since":{"turn":30,"minute":942},"until":null,"visibility":"public","importance":0.9,"hard":true,… · knowledge.gained {"who":"pc","about":"f.mon.mossback_warrens_c1_l1_e2_1.status.t30","stance":"knows","source":"witnessed","turn":30,"minute":942} · knowledge.gained {"who":"mon.mossback_warrens_c1_l1_e2_2","about":"f.mon.mossback_warrens_c1_l1_e2_1.status.t30","stance":"knows","source":"witnessed","turn":30,"minute":942} · REJECTED position:world_rule  · fact.asserted {"fact":{"id":"f.t30.m66.d3_2.1","s":"mon.mossback_warrens_c1_l1_e2_2","p":"wounds","o":"limps on one burned leg and resets its grip slower","since":{"turn":30,"minute":942},"until":null,"visibility":"public","importance… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1382,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.mossback_warrens.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s2 (part 2 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s2 (part 2 of level 1 < Mossback Warrens); d0 15:42 → d0 15:42; gold 72 hp 36 xp 5 lvl 3 → gold 72 hp 16 xp 5 lvl 3; present ["taller and broader than the lookout, lon*[mon.mossback_warrens_c1_l1_e2_1 dead]","taller and broader than the lookout, lon*[mon.mossback_warrens_c1_l1_e2_2]"]
**Player's next observation:** combat panel is in german

## Turn 34 (chat 67/68, reply: narrator)
**Player (via text):** *i sidestep its knife and put an arcane bolt into its chest*
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* kill the last goblin before it kills me

**Plan:** [[{"seq":1,"type":"move","dir":"away","target":"mon.mossback_warrens_c1_l1_e2_2","sprint":null,"quote":"i sidestep its knife"},{"seq":2,"type":"use_skill","skill":"mage.arcane_bolt","target":"mon.mossback_warrens_c1_l1_e2_2","quote":"put an arcane bolt into its chest"}]]
**Engine lines to narrator:** 

**Narrator:** The sidestep bought him half a breath. The bolt left his staff point-blank, blue light smashing into the goblin's chest, and it rocked with the hit — a grunt, a stagger, the knife dropping low.

But it did not go down.

It came up off the stagger faster than anything that hurt that much had any right to, closed the little ground the sidestep had won, and its crude knife went in under his ribs one last time. Deep. Twisted on the draw.

His legs went out from under him. The moss-glow tilted sideways, the earthen wall coming up against his cheek, cold and damp, and the staff rang off the floor beside his hand — near enough to touch, and no order left in his fingers to close around it.

The goblin stood over him, chest blackened with the bolt's burn, one hand pressed to it, breathing like a bellows. It looked down at him a long moment. Then it spat, something short and guttural, and turned its head to the passage — and called out, two rough syllables down into the dark where the warren went deeper.

Voices answered. More than one.

The cold came up through his robes, and the moss-light greyed at the edges, and the last thing the warrens gave him was the sound of feet on packed earth, coming up from below.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** resource.changed {"id":"pc","resource":"hp","value":0} · resource.changed {"id":"pc","resource":"mp","value":14} · entity.status {"id":"pc","status":"dead"} · encounter.ended {"id":"enc.t29","summary":{"defeated":["mon.mossback_warrens_c1_l1_e2_1"],"escaped":[],"xp_awarded":0,"pc_dead":true,"pc_escaped":false}}
**World events:** fact.asserted {"fact":{"id":"f.pc.status.t31","s":"pc","p":"status","o":"dead","since":{"turn":31,"minute":942},"until":null,"visibility":"public","importance":0.9,"hard":true,"source":{"kind":"engine","encounter":"enc.t29"}}} · knowledge.gained {"who":"mon.mossback_warrens_c1_l1_e2_2","about":"f.pc.status.t31","stance":"knows","source":"witnessed","turn":31,"minute":942} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e2_2","set":{"profile":{"model":"creature","anchor":"goblin","body_plan":"Goblin-like","level":5,"rank":"F","type":"normal","max_hp":81,"atk":21,"def":3,"mdef":3,"init":10,"attack":{"nam… · scene.position {"id":"mon.mossback_warrens_c1_l1_e2_2","band":"ENGAGED","cover":"none"} · entity.updated {"id":"mon.mossback_warrens_c1_l1_e2_2","set":{"wary":{"turn":31,"minute":942,"encounter":"enc.t29"}}} · memory.recorded {"memory":{"id":"m.enc.t29","turn":31,"minute":942,"text":"Fight at Mossback Warrens › part 2 of level 1: {pc} (Flame Lance, Arcane Bolt) vs the taller and broader than the lookout, lon — killed; the taller and broader t… · REJECTED fact:engine_owned_fact  · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t27.1","text":"The surviving spearman calls two rough syllables down the passage toward the deeper warren, and more than one voice answers from below","kind":"threat","status":"open","since":{"tur… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1546,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"loc.mossback_warrens.l1_s2","atName":"part 2 of level 1","focus":null,"missed":[]}
**State:** loc.mossback_warrens.l1_s2 (part 2 of level 1 < Mossback Warrens) → loc.mossback_warrens.l1_s2 (part 2 of level 1 < Mossback Warrens); d0 15:42 → d0 15:42; gold 72 hp 16 xp 5 lvl 3 → gold 72 hp 0 xp 5 lvl 3; present ["taller and broader than the lookout, lon*[mon.mossback_warrens_c1_l1_e2_1 dead]","taller and broader than the lookout, lon*[mon.mossback_warrens_c1_l1_e2_2]"]
**Player's next observation:** —


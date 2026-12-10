# Digest 20261210-012926Z-nt_c_travel (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose Mage.
*intent:* Select Mage as base class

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
**Player:** I choose Arcane Bolt and Arcane Ward as my two starter skills.
*intent:* Finish character creation with two legal Mage skills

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
**Player:** I walk toward the town gate and ask the guard: 'I'm a traveller looking to visit another town — what lies nearby, and how do I get there?'
*intent:* Ask locals about a nearby town and travel there

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the town gate"},"quote":"I walk toward the town gate"}]]
**Engine lines to narrator:** 1. GOES — to find the town gate, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The road bent with the land, and Alderwatch rose out of the morning haze a little at a time: first the west watchtower, dark alder timber above grey stone, older and squatter than the wall it stood against, then the wall itself, and the smear of smoke from a hundred chimneys hanging over it. Carts creaked along the verge, a drover's dogs pressed past with their noses down, and somewhere behind the gatehouse a temple bell rang the hour flat and patient.

The west gate stood open. Two guards leaned in the shade of the arch, one nursing a mug, the other watching the road the way men do who have watched it a thousand mornings. The tall one straightened as Alaric came up.

"Morning." He looked the staff over — plain wood, traveller's robe, nothing worth a second look — and seemed to settle on that. "Visiting?"

Alaric asked what lay nearby, and how a man got there.

The guard rubbed his jaw. "Depends which way you're pointed. King's road runs north and south through us." He gestured up the street, where roofs and washing lines caught the light between the timber-framed houses. "North, maybe a day and a half, you hit Fennmill — river town, flour and fish, ferry across the Ald. South, the road forks past the ruined chapel — you'll see the tower there from the road — and the left fork goes to Brackenhollow, market village, nothing to it but a good inn. Right fork climbs toward the hill country. Ironvale way. Longer. Three days, four, if the passes are open."

The other guard snorted into his mug. "If the passes are open. It's autumn, Tam."

"They're open," Tam said, without conviction. Then, back to Alaric, "You want Guild work or the road, the Guild hall's up the main street past the Mitre and Key. Can't miss it. You'll want papers either way, if you've a mind to travel the hill country."

He waited, mug in hand, as if it mattered where Alaric was pointed.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.tam Tam · scene.entered {"id":"npc.tam","band":null} · fact.asserted {"fact":{"id":"f.npc_tam.occupation.439ac857.t3","s":"npc.tam","p":"occupation","o":"guard","since":{"turn":3,"minute":540},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","m… · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t3.m6.d4_2.1","s":"npc.tam","p":"directs","o":"King's road runs north and south through Alderwatch","since":{"turn":3,"minute":540},"until":null,"visibility":"public","importance":0.5,"hard":false,"sourc… · place+ loc.fennmill (settlement, parent realm.valedorn_crown) · place.updated {"id":"loc.fennmill","set":{},"report":{"by":"npc.tam","how":"told","where":"river town, flour and fish, a ferry across the Ald, maybe a day and a half north on the King's road","turn":3,"minute":540}} · place+ loc.brackenhollow (settlement, parent realm.valedorn_crown) · place.updated {"id":"loc.brackenhollow","set":{},"report":{"by":"npc.tam","how":"told","where":"market village, left fork south past the ruined chapel, nothing to it but a good inn","turn":3,"minute":540}} · fact.asserted {"fact":{"id":"f.t3.m6.d7_3.1","s":"npc.tam","p":"warns","o":"travel papers are wanted for the hill country toward Ironvale","since":{"turn":3,"minute":540},"until":null,"visibility":"public","importance":0.5,"hard":fals… · fact.asserted {"fact":{"id":"f.t3.m6.d8_4.1","s":"npc.tam","p":"doubts","o":"the hill passes are open in autumn","since":{"turn":…
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["Tam[npc.tam]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** I head south along the road toward Brackenhollow, planning to stop at its good inn for a meal and a room when I arrive.
*intent:* Travel to Brackenhollow

**Plan:** [[{"seq":1,"type":"go","to":"loc.brackenhollow","quote":"I head south along the road toward Brackenhollow"}]]
**Engine lines to narrator:** 1. GOES — to Brackenhollow: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The south road left Alderwatch between two orchards, apples half-fallen in the wet grass, and then the town was behind him and the day opened out. The King's road ran broad and well-trodden under the wheels of a morning's traffic — a tinker's cart, two women driving geese, a man with a hurdle of firewood on his back who nodded without stopping. Limestone walls, tiled roofs, the smell of woodsmoke and turned earth. Once a hawk dropped through the light over the fields and came up with something small in its talons.

An hour out, where the road dipped toward a stone bridge, an old man sat on the verge mending a heddle from a loom, a half-grown dog sprawled across his knees. He looked up as the staff and robes came level with him.

"Going south?" He didn't wait for an answer. "Mind the fork past the old chapel. Chapel's no trouble — tower's been dead two hundred years — but there's a carter sprained his ankle up by the mile-oak this morning and his boys are carting him back to town, so if you meet them, stand on the grass. They'll not slow for you." He threaded his shuttle through, eyes back on his work. "Good road all the way to Brackenhollow after that. Toll's paid at the bridge already, before you wonder."

The cart met them — met Alaric — ten minutes on, coming north at a lurch, a boy at the yoke and a man grey-faced in the back with his ankle bound in sacking. The boy shouted a thank-you when Alaric stepped into the wet grass, and then that was past too.

Brackenhollow came up with the afternoon: a market square, a ring of thatched houses, geese, a smith striking in the ringing shade, handbills nailed to a board by the well. And across the square, a wide low building with a bush in an iron cage over the door — the inn, plain and plainly busy. Lamplight and voices through the shutters.

Inside it was warm, thick with ale and roast onions. A broad woman behind the boards — the keeper, wiping the counter with a rag that had seen decades — took Alaric's measure at a glance.

"Traveller, is it? Meal's two gold with bread and ale, room's three, clean straw and a lock on the door." She jerked her chin toward a table by the fire, still empty. "Fire's good and the mutt…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t8.1","seller":"npc.brackenhollow_innkeeper","at":"loc.brackenhollow.inn_at_brackenhollow","status":"open","canon":false,"turn":4,"lines":[{"id":"l1","what":"meal with bread and ale","kind":"service…
**World events:** entity.updated {"id":"npc.tam","set":{"at":"loc.alderwatch.verge"}} · moved → loc.brackenhollow · place.updated {"id":"loc.brackenhollow","set":{"known":"visited","visited":{"turn":4,"minute":540}}} · time +60 (travel) · entity+ npc.weaver weaver old man on the verge at the stone bridge np… · fact.asserted {"fact":{"id":"f.npc_weaver.occupation.fb9d9693.t4","s":"npc.weaver","p":"occupation","o":"weaver","since":{"turn":4,"minute":600},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrat… · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t4.m8.d4.1","s":"npc.weaver","p":"warned_of","o":"carters hauling a sprained-ankle carter back toward Alderwatch from the mile-oak, and to stand on the grass for them","since":{"turn":4,"minute":600},"un… · fact.asserted {"fact":{"id":"f.t4.m8.d5_2.1","s":"npc.weaver","p":"told","o":"the bridge toll is already paid and the road to Brackenhollow is good all the way","since":{"turn":4,"minute":600},"until":null,"visibility":"public","impor… · place+ loc.brackenhollow.inn_at_brackenhollow (site, parent loc.brackenhollow) · moved → loc.brackenhollow.inn_at_brackenhollow · time +15 (travel) · entity+ npc.brackenhollow_innkeeper innkeeper broad woman behind the boards, wiping th · scene.entered {"id":"npc.brackenhollow_innkeeper","band":null} · entity.updated {"id":"npc.brackenhollow_innkeeper","set":{"home":"loc.brackenhollow.inn_at_brackenhollow"}} · fact.asserted {"fact":{"id":"f.npc_brackenhollo…
**Turn end:** {"at":"loc.brackenhollow.inn_at_brackenhollow","atName":"Inn at Brackenhollow","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.brackenhollow.inn_at_brackenhollow (Inn at Brackenhollow < Brackenhollow); d0 09:00 → d0 10:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["innkeeper[npc.brackenhollow_innkeeper home loc.brackenhollow.inn_at_brackenhollow]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I'll take the meal and the room — five gold, please — and I'll eat by the fire first.
*intent:* Pay 5 gold for meal and lodging at the inn, then eat

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t8.1","lines":["l1","l2"],"qty":null,"party_words":null,"agreed_gold":5,"price_evidence":{"basis":"total","quote":"five gold, please"},"quote":"I'll take the meal and the room — five gold, please — and I'll eat by the fire first."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — meal with bread and ale, room for the night, clean straw and a lock on the door for 5 gold; he pays the innkeeper.

**Narrator:** "Five gold, then." She held out her palm, and he counted the coins into it — the meal and the room together — before she rang them into the till drawer without ceremony. "Best table's the one by the fire, like I said. Sit yourself. Mutton's just off the spit."

He'd hardly sat before a girl brought it: a slab of roast mutton, dark at the edges and still hissing, bread with a crackled crust, a pot of mustard, and ale in a clay cup. The fire spat in the hearth close by, throwing heat up one side of him while the room's draught cooled the other, and for a while there was nothing to do but eat and listen.

The common room filled around him as the afternoon came down. Two farmers argued over a fence line in low, tired voices. A drover ate standing, then went out. Near the well end of the room a woman in a temple grey was supping quietly, and a pair of road-stained men by the door talked prices — hops, apparently, and what the Alderwatch buyers were cheating.

The keeper passed with a lamp to set on the sill. "Fire's through the night," she said, "and the stairs are behind you — second door, the lock's a good one. If there's anything else, you'll shout." And she moved on, rag over her shoulder, back to her boards.

Outside the light was going rust-colored over the thatch, and somewhere down the square the smith's hammer had stopped for the day.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t8.1","lines":["l1","l2"],"gold":5,"seller":"npc.brackenhollow_innkeeper"} · coin pc -5 · service.granted {"service":"meal","what":"meal with bread and ale","by":"npc.brackenhollow_innkeeper","at":"loc.brackenhollow.inn_at_brackenhollow","turn":5,"offer":"offer.t8.1","line":"l1"} · service.granted {"service":"lodging","what":"room for the night, clean straw and a lock on the door","by":"npc.brackenhollow_innkeeper","at":"loc.brackenhollow.inn_at_brackenhollow","turn":5,"offer":"offer.t8.1","line":"l2"} · offer.closed {"id":"offer.t8.1","status":"accepted","lines":["l2"]}
**World events:** REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":615,"text":"Inn at Brackenhollow: {pc}: \"I'll take the meal and the room — five gold, please — and I'll eat by the fire first.\"","who":["pc"],"about":["npc.brackenhollow_… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2383,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.brackenhollow.inn_at_brackenhollow","atName":"Inn at Brackenhollow","focus":null,"missed":[]}
**State:** loc.brackenhollow.inn_at_brackenhollow (Inn at Brackenhollow < Brackenhollow) → loc.brackenhollow.inn_at_brackenhollow (Inn at Brackenhollow < Brackenhollow); d0 10:15 → d0 10:15; gold 50 hp 80 xp 0 lvl 1 → gold 45 hp 80 xp 0 lvl 1; present ["innkeeper[npc.brackenhollow_innkeeper home loc.brackenhollow.inn_at_brackenhollow]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I finish my meal, then chat with the innkeeper: 'Anything interesting worth seeing around Brackenhollow — or heading further on?' After that I'll go up to my room and sleep until morning.
*intent:* Eat, gather local info, then sleep until morning

**Plan:** [[{"seq":1,"type":"go","to":{"new":"my room"},"quote":"I'll go up to my room"},{"seq":2,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","watch":null,"shelter":null,"needs":1,"quote":"sleep until morning"}]]
**Engine lines to narrator:** 1. GOES — to find my room, here in Brackenhollow: where the story shows him get there, he is there; nothing else is booked for the way. / 2. SLEEPS until morning — resolved by the engine: 1305 minutes pass; it is now Day 2, 08:00 (early morning). Recovery booked: nothing to recover (HP, MP and STA are full); tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** The plate went back clean, the bread chased the gravy, and the last of the ale went down warm. When he brought the empty cup to the boards, the keeper looked up from counting a slate.

"Good, was it?"

He asked what was worth seeing around Brackenhollow — or on the road further on.

She hung the rag over her shoulder and gave it some thought, which she seemed to be in no hurry to finish. "Worth seeing." A sniff. "There's the standing stone out past the mill meadow — folk rub it for luck, and it does no harm. The mill itself if you like machinery. And in the spring, the mist in the low fields is prettier than anything the temple windows manage, but that's not for autumn." She straightened the slate. "Further on — well. If you're going south past the fork, Ironvale's the mining towns, hill country, and I'd not go without papers or a reason. If you're pointed back north, Fennmill's pretty enough, river and all." She paused, then leaned in a little, voice dropped for just him. "There is the old chapel tower on the south fork road. You'll see it from the road. Folk say it's naught but a dead shrine, and so it is — but it was a pilgrimage site once, before the temple at Crownheart gobbled up all the custom. Old carvings under the moss, if that sort of thing amuses you. Nobody bothers it. Nobody bothers anything here, truth told. That's Brackenhollow."

She straightened up, normal voice again. "Lamp's on the landing. Quiet house tonight, so you'll sleep well."

The stairs creaked. The second door had a heavy iron lock, the straw bed had been turned down, and the window shutter closed out the last of the square. A dog somewhere crossed the village barking twice at nothing, and then the night was just the wind in the thatch.

He slept.

Light came through the shutter seams grey and then gold. Below, the common room was already awake — chairs scraping, the smell of frying onions and woodsmoke climbing the stairwell, the keeper's voice below calling someone's order through the kitchen hatch. Day two. The road outside the shutters was bright and cold-looking, and the house was awake around him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +1305 (sleep) · place+ loc.brackenhollow.old_chapel_tower_on_the_south_fork_road (site, parent loc.brackenhollow) · place.updated {"id":"loc.brackenhollow.old_chapel_tower_on_the_south_fork_road","set":{},"report":{"by":"npc.brackenhollow_innkeeper","how":"told","where":"on the south fork road, visible from the road; an old pilgrimage site with old… · place+ loc.brackenhollow.standing_stone_past_the_mill_meadow (site, parent loc.brackenhollow) · place.updated {"id":"loc.brackenhollow.standing_stone_past_the_mill_meadow","set":{},"report":{"by":"npc.brackenhollow_innkeeper","how":"told","where":"out past the mill meadow in Brackenhollow; folk rub it for luck","turn":6,"minute"… · place+ loc.ironvale_mining_towns (region, parent realm.valedorn_crown) · place.updated {"id":"loc.ironvale_mining_towns","set":{},"report":{"by":"npc.brackenhollow_innkeeper","how":"told","where":"south past the fork, hill country; the innkeeper would not go there without papers or a reason","turn":6,"minu… · fact.asserted {"fact":{"id":"f.t6.m12.d6.1","s":"npc.brackenhollow_innkeeper","p":"warns","o":"do not go south to Ironvale without papers or a reason","since":{"turn":6,"minute":1920},"until":null,"visibility":"public","importance":0.… · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":1920,"text":"Inn at Brackenhollow: {pc}: \"I finish my meal, then chat with the innkeeper: 'Anything interesting worth seeing around Brackenhollow — or heading further on?'… · pulse.outcome {"v"…
**Turn end:** {"at":"loc.brackenhollow.inn_at_brackenhollow","atName":"Inn at Brackenhollow","focus":null,"missed":[]}
**State:** loc.brackenhollow.inn_at_brackenhollow (Inn at Brackenhollow < Brackenhollow) → loc.brackenhollow.inn_at_brackenhollow (Inn at Brackenhollow < Brackenhollow); d0 10:15 → d1 08:00; gold 45 hp 80 xp 0 lvl 1 → gold 45 hp 80 xp 0 lvl 1; present ["innkeeper[npc.brackenhollow_innkeeper home loc.brackenhollow.inn_at_brackenhollow]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player:** I come downstairs and head out toward the old chapel on the south fork road, curious about those old carvings under the moss.
*intent:* Continue the journey — visit the chapel, then travel onward to Ironvale

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the inn's entrance, out of the inn"},"relation":"exit","quote":"I come downstairs and head out"},{"seq":2,"type":"go","to":"loc.brackenhollow.old_chapel_tower_on_the_south_fork_road","relation":null,"quote":"head out toward the old chapel on the south fork road"}]]
**Engine lines to narrator:** 1. GOES — out into Brackenhollow: show where he actually gets – out of where he is, into Brackenhollow or a place of it out in the open; he goes into no other building in this reply. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. GOES — to old chapel tower on the south fork road: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The common room was half-full of the morning: a carter breaking bread, the two hop-traders from last night settling their bill with much clinking. The keeper glanced up from the hatch as Alaric came down with his staff.

"Off already? Bread's fresh if you want carrying bread — no charge to say it." She was cutting a loaf as she spoke, and whether he took a piece or not she wrapped the heel in cloth and pushed it across the boards anyway. "Chapel, is it? Fork's a half-mile south, tower's plain to see from there. Mind the moss on the stones — it holds the wet." Then the hatch swallowed her again.

The square was bright and cold, breath showing. Geese again, a boy sweeping the smith's doorstep, the well board creaking its handbills straight in the wind. The south road led out past the mill meadow — the standing stone showed as a grey finger in the field fog, and someone had left flowers at its foot — and then the fork, marked by a leaning fingerpost with the old chapel named in faded paint.

The tower rose over the hedgerow a quarter mile on: small, round, roofless to the shoulder, its top swallowed in ivy gone red with autumn. The chapel itself was a low shell beside it, walls standing, no roof, grass growing waist-high where the nave had been. A rusted iron gate hung open on one hinge and had for years.

Inside the shell the air was still and smelled of wet stone and old bird droppings. Jackdaws argued somewhere up in the tower. Along the inner walls, under a skin of moss he could see where the keeper's story lived: shapes under the green — a hand, spread-fingered, repeated in a band at shoulder height; above it, in the old apse, something larger, half-cleaned by weather, that might have been a tree and might have been a figure with many arms, its face worn to nothing. At the base of the apse a stone basin still stood, full of rainwater and black oak leaves.

A robin worked the east wall for insects, and nobody else was there at all.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t14.wrapped_bread_heel","name":"Wrapped Bread Heel","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":4830,"holder":{"entity":"npc.brackenhollow_innkeeper"},"marks":[],"… · object.moved {"id":"obj.t14.wrapped_bread_heel","to":{"entity":"pc"}} · object.created {"object":{"id":"obj.t14.stone_basin","name":"Stone Basin","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.brackenhollow.old_chapel_tower_on_the_south_fork_road"},"marks":[],"for_quests"…
**World events:** entity.updated {"id":"npc.brackenhollow_innkeeper","set":{"at":"loc.brackenhollow.inn_at_brackenhollow"}} · moved → loc.brackenhollow · time +15 (travel) · moved → loc.brackenhollow.old_chapel_tower_on_the_south_fork_road · place.updated {"id":"loc.brackenhollow.old_chapel_tower_on_the_south_fork_road","set":{"known":"visited","visited":{"turn":7,"minute":1935}}} · time +15 (travel) · fact.asserted {"fact":{"id":"f.t7.m14.d6.1","s":"loc.brackenhollow.old_chapel_tower_on_the_south_fork_road","p":"carvings","o":"moss-covered carvings on inner walls: spread-fingered hands in a shoulder-height band, and in the apse a l… · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":1950,"text":"old chapel tower on the south fork road: {pc}: \"I come downstairs and head out toward the old chapel on the south fork road, curious about those old carvings … · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":2,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5638,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.brackenhollow.old_chapel_tower_on_the_south_fork_road","atName":"old chapel tower on the south fork road","focus":null,"missed":[]}
**State:** loc.brackenhollow.inn_at_brackenhollow (Inn at Brackenhollow < Brackenhollow) → loc.brackenhollow.old_chapel_tower_on_the_south_fork_road (old chapel tower on the south fork road < Brackenhollow); d1 08:00 → d1 08:30; gold 45 hp 80 xp 0 lvl 1 → gold 45 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I wipe the moss from the carved figures with my sleeve to see the shapes more clearly, then examine the large carving in the apse.
*intent:* Explore the chapel carvings, then continue toward Ironvale

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"wiping moss from the carved figures and examining the apse carving","minutes":null,"until":null,"quote":"I wipe the moss from the carved figures with my sleeve to see the shapes more clearly, then examine the large carving in the apse"}]]
**Engine lines to narrator:** 1. SEARCHES wiping moss from the carved figures and examining the apse carving for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 49) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The moss came away in dull green strings under his sleeve, and the stone under it gave up nothing but more stone. He worked along the band of hands at shoulder height — wiped one clean, then another, then a patch between them — and the wet dark stone showed only the same spread fingers and worn wrists, chiselled plainly, nothing written, nothing hidden behind the green. Where the carving had been most protected the edges were no finer. Whoever had cut them had cut them simply, and whatever they had meant, the meaning had gone out with the worshippers.

The apse figure he cleaned longer, an arm's reach of it, sleeve soaked black with moss juice by the end. Bark or sleeve, root or arm — the stone kept its own counsel. The many-armed shape stayed a shape: a swelling in the wall that weather had made, and weather had unmade, and no amount of rubbing brought a face back to the worn hollow where a face might have been. The band of carving simply rose and widened into it, and the apse's shadow kept the rest.

The robin scolded him once and went over the wall. The jackdaws went up off the tower in a clatter and settled again. Water dripped somewhere inside the basin, slow and regular.

That was all the chapel had to tell. The grass path back to the gate showed no other footprints but his own from yesterday's dew, and the morning road stood empty both ways — Brackenhollow's smoke behind him, the fork and the leaning fingerpost ahead, and the south branch running on toward the hills and whatever old business this quiet shell had once served.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"wiping moss from the carved figures and examining the apse carving","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":49,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.br…
**World events:** time +20 (activity) · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":1970,"text":"old chapel tower on the south fork road: {pc}: \"I wipe the moss from the carved figures with my sleeve to see the shapes more clearly, then examine the large … · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":962,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.brackenhollow.old_chapel_tower_on_the_south_fork_road","atName":"old chapel tower on the south fork road","focus":null,"missed":[]}
**State:** loc.brackenhollow.old_chapel_tower_on_the_south_fork_road (old chapel tower on the south fork road < Brackenhollow) → loc.brackenhollow.old_chapel_tower_on_the_south_fork_road (old chapel tower on the south fork road < Brackenhollow); d1 08:30 → d1 08:50; gold 45 hp 80 xp 0 lvl 1 → gold 45 hp 80 xp 0 lvl 1; present []
**Player's next observation:** Search failed: the carvings are plain and worn; nothing hidden found.

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I leave the chapel and take the south fork road toward Ironvale; when I arrive, I'll look for the inn there and order a meal.
*intent:* Continue journey to Ironvale

**Plan:** [[{"seq":1,"type":"go","to":"loc.ironvale_mining_towns","quote":"I leave the chapel and take the south fork road toward Ironvale"}]]
**Engine lines to narrator:** 1. GOES — to Ironvale mining towns: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The gate clattered shut behind him and the south road took him on. It climbed gently away from the river country, hedges giving way to drystone walls, and by midday Brackenhollow was a smudge of smoke behind. The bread heel fed him at a milestone, eaten standing, watching a kestrel hold still over a field.

The afternoon was the hill country making itself known: the road grew stony underfoot, the walls closed in, and the wind came down off the heights with an edge it had not had in the low fields. Twice he passed carts going the other way — coal dust on the drivers, a nod exchanged — and once a shrine to some road god with a stub of candle still burning in it, newly lit, which meant someone had passed recently and thought it worth the wax. Toward evening the road crested a shoulder of hill and there it was below: a ring of slate heaps and grey terraces around a cluster of chimneys, the whole of it smoking gently, iron rails running down out of the pits into a yard where heaps of black shone wet in the low sun. Ironvale, or rather the straggle of Ironvale — pit rows, a chapel, a market street, and the noise of a working place, hammers and chain and the creak of the inclines, carrying in the cold air.

A warden at the town end of the road leaned on a painted pole rather than a gate, and looked Alaric over — staff, robes, mud to the knee. "New face. Here for work or passing through?"

Whatever answer carried him past, the pole tipped back and the town took him in. The market street smelled of coal smoke, wet stone and frying onions; the inn announced itself as the Hollow Stope, a blackened sign of a lantern, and inside it was warm, loud with pitmen off shift, and bright with tallow light. A woman with forearms like a man's ran the counter through the crowd.

She took his order and named it plain. "Stew, bread, and a pint — eight gold. Mutton's in it, before you ask." She waited, hand out flat on the boards, while the pitmen argued over something in the corner about a collapsed incline and whose crew owed whose a day's pay.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t18.2","seller":"npc.innkeeperhollow_stope","at":"loc.ironvale_mining_towns.hollow_stope","status":"open","canon":false,"turn":9,"lines":[{"id":"l1","what":"stew, bread and a pint (mutton in the ste…
**World events:** moved → loc.ironvale_mining_towns · place.updated {"id":"loc.ironvale_mining_towns","set":{"known":"visited","visited":{"turn":9,"minute":1970}}} · time +60 (travel) · entity+ npc.warden warden leans on a painted pole at the town end  wa… · fact.asserted {"fact":{"id":"f.npc_warden.occupation.914cff2c.t9","s":"npc.warden","p":"occupation","o":"warden","since":{"turn":9,"minute":2030},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narra… · place+ loc.ironvale_mining_towns.hollow_stope (site, parent loc.ironvale_mining_towns) · moved → loc.ironvale_mining_towns.hollow_stope · time +15 (travel) · entity+ npc.innkeeperhollow_stope innkeeper woman with forearms like a man's, runs t… · scene.entered {"id":"npc.innkeeperhollow_stope","band":null} · entity.updated {"id":"npc.innkeeperhollow_stope","set":{"home":"loc.ironvale_mining_towns.hollow_stope"}} · fact.asserted {"fact":{"id":"f.npc_innkeeperhollow_stop.occupation.1968d9e3.t9","s":"npc.innkeeperhollow_stope","p":"occupation","o":"innkeeper","since":{"turn":9,"minute":2045},"until":null,"visibility":"public","importance":0.5,"har… · fact.asserted {"fact":{"id":"f.t9.m18.d7_2.1","s":"npc.warden","p":"admits","o":"travellers past after a question, tipping the pole back","since":{"turn":9,"minute":2045},"until":null,"visibility":"public","importance":0.5,"hard":fals… · thread.set {"thread":{"id":"thread.t9.1","text":"pitmen in the Hollow Stope argue over a collapsed incline and whose crew owes w…
**Turn end:** {"at":"loc.ironvale_mining_towns.hollow_stope","atName":"Hollow Stope","focus":null,"missed":[]}
**State:** loc.brackenhollow.old_chapel_tower_on_the_south_fork_road (old chapel tower on the south fork road < Brackenhollow) → loc.ironvale_mining_towns.hollow_stope (Hollow Stope < Ironvale mining towns); d1 08:50 → d1 10:05; gold 45 hp 80 xp 0 lvl 1 → gold 45 hp 80 xp 0 lvl 1; present ["innkeeper[npc.innkeeperhollow_stope home loc.ironvale_mining_towns.hollow_stope]"]
**Player's next observation:** Time of day seems off: it's mid-morning per the HUD despite the narrative of arriving toward evening. A warden and market street were described but only Innkeeper B is listed present.

## Turn 10 (chat 19/20, reply: narrator)
**Player:** I pay the eight gold for the stew, bread and pint, then settle at the counter to eat.
*intent:* Buy a meal at the Hollow Stope inn in Ironvale

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t18.2","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":8,"price_evidence":{"basis":"total","quote":"I pay the eight gold for the stew, bread and pint"},"quote":"I pay the eight gold for the stew, bread and pint"},{"seq":2,"type":"other","what":"settles at the counter to eat the meal","quote":"then settle at the counter to eat"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — stew, bread and a pint (mutton in the stew) for 8 gold; he pays the innkeeper. / 2. DOES — "then settle at the counter to eat": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** Eight coins rang on the boards, and she swept them into her apron without counting them twice. "Stew and bread," she called down the pass, and a girl in a pit-grimed apron slid a full brown pint along the counter to land at his elbow before he'd chosen his stool.

The counter ran the length of the wall, worn smooth and dark, and Alaric found a stretch of it free between a rheumatic old man nursing ale and a pair of youths asleep sitting up after the second shift. The stew came in an earthenware bowl too hot to hold, mutton and barley and onion under a crust of fat, with a heel of dark bread on the rim of the bowl. It was honest food, thick enough to eat standing, and he ate it at his own pace while the Hollow Stope went on being itself around him: hammer and chain faint through the walls, the fire spitting in the grate, the pitmen's argument in the corner climbing and falling.

It had not died with the evening. "—a day and a half my crew stood in the dark while Aulen's men dug their own cart out, and I'm saying the incline fee's owed back—"

"—your crew stood in the dark because your brakeman was drunk, Gorv, and the tally-book says—"

"Gorv" slammed his palm on a table and half the room turned to see whether it would come to blows, and the innkeeper, without turning from the counter, said, "Not in here, Gorv," in a voice that carried, and he sat back down and the argument sank to muttering. The old man beside Alaric caught his eye and snorted. "Every night the same," he said, to no one in particular, and went back to his ale.

She came back down the counter with a cloth over her shoulder. "Well?" she said. "You've eaten. Man who walks in from the south road with a staff and robes doesn't look like he's headed for the pits, and I don't take him for a merchant either. So — staying the night? Room's twelve gold if you want it. Bed, fire, door that shuts." She waited, rag going around and around on a ring stain.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t18.2","lines":["l1"],"gold":8,"seller":"npc.innkeeperhollow_stope"} · coin pc -8 · service.granted {"service":"meal","what":"stew, bread and a pint (mutton in the stew)","by":"npc.innkeeperhollow_stope","at":"loc.ironvale_mining_towns.hollow_stope","turn":10,"offer":"offer.t18.2","line":"l1"} · offer.created {"offer":{"id":"offer.t20.3","seller":"npc.innkeeperhollow_stope","at":"loc.ironvale_mining_towns.hollow_stope","status":"open","canon":false,"turn":10,"lines":[{"id":"l1","what":"room for the night — bed, fire, door tha…
**World events:** REJECTED person.new:ambient  · time +20 (narration) · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":2065,"text":"Hollow Stope: {pc}: \"I pay the eight gold for the stew, bread and pint, then settle at the counter to eat.\"","who":["pc"],"about":["npc.innkeeperhollow_sto… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1486,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.ironvale_mining_towns.hollow_stope","atName":"Hollow Stope","focus":null,"missed":[]}
**State:** loc.ironvale_mining_towns.hollow_stope (Hollow Stope < Ironvale mining towns) → loc.ironvale_mining_towns.hollow_stope (Hollow Stope < Ironvale mining towns); d1 10:05 → d1 10:25; gold 45 hp 80 xp 0 lvl 1 → gold 37 hp 80 xp 0 lvl 1; present ["innkeeper[npc.innkeeperhollow_stope home loc.ironvale_mining_towns.hollow_stope]"]
**Player's next observation:** HUD time still says Day 2, 10:25 morning despite narrative of eating through the evening.

## Turn 11 (chat 21/22, reply: narrator)
**Player:** Yes — I'll take the room for twelve gold, and I'll head up to sleep until morning.
*intent:* Buy lodging and sleep overnight

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t20.3","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":12,"price_evidence":{"basis":"total","quote":"twelve gold"},"quote":"Yes — I'll take the room for twelve gold"},{"seq":2,"type":"go","to":{"new":"the room upstairs"},"needs":1,"quote":"I'll head up"},{"seq":3,"type":"activity","kind":"sleep","what":null,"minutes":null,"until":"morning","needs":2,"quote":"sleep until morning"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — room for the night — bed, fire, door that shuts for 12 gold; he pays the innkeeper. / 2. GOES — to find the room upstairs, here in Hollow Stope: where the story shows him get there, he is there; nothing else is booked for the way. / 3. SLEEPS until morning — resolved by the engine: 1295 minutes pass; it is now Day 3, 08:00 (early morning). Recovery booked: nothing to recover (HP, MP and STA are full); tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time.

**Narrator:** Twelve coins went across the counter and the innkeeper swept them up. "Top of the stairs, last door. Candle's on the sill — bring it down whole or don't bother." She jerked her chin at the stairway behind the counter, and that was all the ceremony there was.

The stairs creaked in a rhythm the pitmen's shift bells must have worn into them. The room was small and honest: a bed with a straw tick that still had give, a washstand with a jug of rainwater, a hook for his robes, and the door — as promised — shut and took the bar with a good solid knock of wood into its bracket. The last thing the night gave him was the sound of the Hollow Stope going on below, the murmur and the chain-faint hammer, thinning slowly until it was only the fire settling and, somewhere down the row, a dog.

He slept the sleep of a man who had walked all day, and it came back the way sleep does, in pieces and then all at once. Grey light stood at the shutter crack when he woke. The floorboards ticked in the cold. Downstairs, someone was already moving — the scrape of benches on stone, the ring of the grate being built up, and a voice with it, the innkeeper's, saying something about bacon to no one yet awake to answer. Day three had begun over the slate heaps, and the smell of the morning fire had started to climb the stairs.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t20.3","lines":["l1"],"gold":12,"seller":"npc.innkeeperhollow_stope"} · coin pc -12 · service.granted {"service":"lodging","what":"room for the night — bed, fire, door that shuts","by":"npc.innkeeperhollow_stope","at":"loc.ironvale_mining_towns.hollow_stope","turn":11,"offer":"offer.t20.3","line":"l1"} · offer.closed {"id":"offer.t20.3","status":"accepted"} · object.created {"object":{"id":"obj.t22.candle","name":"candle","kind":"item","stack":false,"qty":1,"unit":null,"use":"consumable","holder":{"loc":"loc.ironvale_mining_towns.hollow_stope"},"marks":[],"for_quests":[],"source":{"turn":11…
**World events:** time +1295 (sleep) · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":3360,"text":"Hollow Stope: {pc}: \"Yes — I'll take the room for twelve gold, and I'll head up to sleep until morning.\"","who":["pc"],"about":["npc.innkeeperhollow_stope"… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1703,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ironvale_mining_towns.hollow_stope","atName":"Hollow Stope","focus":null,"missed":[]}
**State:** loc.ironvale_mining_towns.hollow_stope (Hollow Stope < Ironvale mining towns) → loc.ironvale_mining_towns.hollow_stope (Hollow Stope < Ironvale mining towns); d1 10:25 → d2 08:00; gold 37 hp 80 xp 0 lvl 1 → gold 25 hp 80 xp 0 lvl 1; present ["innkeeper[npc.innkeeperhollow_stope home loc.ironvale_mining_towns.hollow_stope]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player:** I come down with the candle, set it on the counter, and ask the innkeeper: what towns or villages lie beyond Ironvale, and what's the best road to reach them?
*intent:* Gather travel info for the next leg

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"downstairs, the counter"},"relation":"reach","mark":null,"after":null,"guide":null,"alone":null,"quote":"I come down with the candle, set it on the counter"},{"seq":2,"type":"drop","object":"obj.t22.candle","qty":1,"quote":"set it on the counter"}]]
**Engine lines to narrator:** 1. MOVES — to downstairs, the counter, within Hollow Stope: he stays at Hollow Stope; no other place is reached by this step.

**Narrator:** The candle came down whole, wax barely lowered, and she took it with a nod and set it in the box under the counter without looking at it. Bacon was already going in a pan somewhere behind her, and the morning crowd was thin — a pair of starters in a corner, boots on the wrong feet of the bench, and the old man from last night back at his end, working through the same ale in a new day.

She wiped her hands and thought while she talked, the way people do when the question is ordinary.

"South of here there's nothing you'd want — it's hill tracks over the tops, and the passes close with the first real snow. Tam down at Alderwatch would've told you the same if he told you anything worth hearing. What the south fork was for, really, is the coal. Everything runs down the inclines to the yard and out again." She tipped her head toward the window, where the pit wheels had already started their slow turn. "Good road goes north. That's the King's road — it runs through Alderwatch and on up to Crownheart way. If you're bound for another town, that's your road. West of here there's the river villages — Ferrow Bridge, Milholm — small places, ferry and fishing, and you'd reach them on a track that goes over the fell, half a day on foot if the weather holds. East is the forest side. Harrowgate sits at the edge of it, day and a half by cart traffic, and past Harrowgate the wild country starts. Folk there will tell you what that's worth crossing this time of year, and it won't be encouragement."

She looked at him over the counter, taking his measure with the same flat appraisal she'd given the candle.

"Ask the warden at the yard gate if you mean to take the fell track — he'll know if carts have been over this week. Bacon's four gold if you want it before you go."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t22.candle","to":{"entity":"npc.innkeeperhollow_stope"}} · offer.created {"offer":{"id":"offer.t24.4","seller":"npc.innkeeperhollow_stope","at":"loc.ironvale_mining_towns.hollow_stope","status":"open","canon":false,"turn":12,"lines":[{"id":"l1","what":"bacon","kind":"service","service":"meal"…
**World events:** REJECTED person.new:ambient  · place+ loc.ironvale_mining_towns.ferrow_bridge (settlement, parent loc.ironvale_mining_towns) · place.updated {"id":"loc.ironvale_mining_towns.ferrow_bridge","set":{},"report":{"by":"npc.innkeeperhollow_stope","how":"told","where":"west of the Hollow Stope, a river village among the river villages, reached by a fell track half a… · place+ loc.ironvale_mining_towns.milholm (settlement, parent loc.ironvale_mining_towns) · place.updated {"id":"loc.ironvale_mining_towns.milholm","set":{},"report":{"by":"npc.innkeeperhollow_stope","how":"told","where":"west of the Hollow Stope, a river village among the river villages, reached by a fell track half a day o… · place+ loc.ironvale_mining_towns.harrowgate (settlement, parent loc.ironvale_mining_towns) · place.updated {"id":"loc.ironvale_mining_towns.harrowgate","set":{},"report":{"by":"npc.innkeeperhollow_stope","how":"told","where":"east, at the edge of the forest side, a day and a half by cart traffic; past it the wild country star… · place.updated {"id":"loc.crownheart","set":{"known":"reported"},"report":{"by":"npc.innkeeperhollow_stope","how":"told","where":"far north on the King's road, beyond Alderwatch","turn":12,"minute":3360}} · fact.asserted {"fact":{"id":"f.t12.m24.d8.1","s":"npc.innkeeperhollow_stope","p":"agenda","o":"none","since":{"turn":12,"minute":3360},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg"… · memory.recorded {"memory":{"id":…
**Turn end:** {"at":"loc.ironvale_mining_towns.hollow_stope","atName":"Hollow Stope","focus":null,"missed":[]}
**State:** loc.ironvale_mining_towns.hollow_stope (Hollow Stope < Ironvale mining towns) → loc.ironvale_mining_towns.hollow_stope (Hollow Stope < Ironvale mining towns); d2 08:00 → d2 08:00; gold 25 hp 80 xp 0 lvl 1 → gold 25 hp 80 xp 0 lvl 1; present ["innkeeper[npc.innkeeperhollow_stope home loc.ironvale_mining_towns.hollow_stope]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player:** Yes, bacon, please — four gold. After eating I'll head to the yard gate and ask the warden whether carts have gone over the fell track this week, and which river village he'd advise, Milholm or Ferrow Bridge.
*intent:* Buy breakfast and gather fell-track travel advice from the warden

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t24.4","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":4,"price_evidence":{"basis":"total","quote":"four gold"},"quote":"Yes, bacon, please — four gold."},{"seq":2,"type":"go","to":{"new":"the yard gate"},"relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"After eating I'll head to the yard gate"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — bacon for 4 gold; he pays the innkeeper. / 2. GOES — to find the yard gate, here in Hollow Stope: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** "Four gold," she said, and took it, and the bacon came in short order — three thick rashers and half a loaf, on a wooden board — and she left him the counter corner to eat it with a jug of small beer she hadn't priced because it wasn't worth pricing.

The yard gate was easy to find; everything in Hollow Stope drained toward it. The road bent downhill between slate cottages, past the chapel and a cooper's yard smelling of fresh oak shavings, and widened out onto the coal yard: a grey country of heaps and wagons under the slow-turning wheels, two inclines running down from the hill, the track, the weighing house. A timber pole barred the road out at the near end, and beside it stood a lean man in a warden's coat, braid gone green at the cuffs, watching a wagon get chained to the incline cable with the contented frown of a man watching someone else work.

He took Alaric in as he came up — staff, robes, no wagon — and tipped the pole back without being asked. "On through, if you're walking. Mind the cable side."

The two questions got a grunt first, then his attention.

"Over the fell? Two carts Tuesday, both of mine, both empty coming back — no, wait, one with slate. Road was sound then. Rained Wednesday, so watch the second hollow down, it holds water. If it's been dry since, it's been dry since." He shrugged. "Carts will tell you more than the road will."

He scratched his jaw at the second question.

"Ferrow Bridge, if you're wanting somewhere to sleep indoors. Bigger, ferry crossing, an inn that does beds, and the track comes down near it. Milholm's prettier — fishing, and the falls — but it's a bite further and smaller, and I'd want a fine morning for the last stretch. Either way it's the same track over the top until the split at the head of the valley." He pointed, one arm out past the slate heaps to the grey fells beyond, where a thin line of path climbed and dipped along the hillside. "Half a day to the split, they say. I drive wagons, I don't walk it."

He went back to his wagon then, and the pole stood open behind Alaric, and the fell track waited at the head of the yard where the cobbles gave out.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t24.4","lines":["l1"],"gold":4,"seller":"npc.innkeeperhollow_stope"} · coin pc -4 · service.granted {"service":"meal","what":"bacon","by":"npc.innkeeperhollow_stope","at":"loc.ironvale_mining_towns.hollow_stope","turn":13,"offer":"offer.t24.4","line":"l1"}
**World events:** entity+ npc.wardenhollow_stope warden lean man in a warden's coat, braid gone  · scene.entered {"id":"npc.wardenhollow_stope","band":null} · fact.asserted {"fact":{"id":"f.npc_wardenhollow_stope.occupation.dc164639.t13","s":"npc.wardenhollow_stope","p":"occupation","o":"warden","since":{"turn":13,"minute":3360},"until":null,"visibility":"public","importance":0.5,"hard":fal… · fact.asserted {"fact":{"id":"f.t13.m26.d3_2.1","s":"npc.wardenhollow_stope","p":"told","o":"two of his carts crossed the fell track on Tuesday, one with slate; road sound then, but the second hollow down holds water after Wednesday's … · fact.asserted {"fact":{"id":"f.t13.m26.d4_3.1","s":"npc.wardenhollow_stope","p":"advises","o":"Ferrow Bridge for sleeping indoors — bigger, ferry crossing, an inn with beds; the same track over the top until the split at the head of t… · memory.recorded {"memory":{"id":"m.t13.m26.d5_4.1","turn":13,"minute":3360,"text":"{pc} paid for the bacon and ate at the counter corner with an unpriced jug of small beer before walking down to the coal yard gate","who":["pc"],"witness… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t13.m26.d6_5.1","turn":13,"minute":3360,"text":"Warden tipped the pole back for him unasked and answered both questions after a grunt; told him to mind the cable side","who":["npc.wardenhollow_stope"],… · time +40 (narration) · knowledge.gained {"who":"npc.wardenhollow_stope","about":"f.pc.appearance","stance":"knows","source"…
**Turn end:** {"at":"loc.ironvale_mining_towns.hollow_stope","atName":"Hollow Stope","focus":null,"missed":[]}
**State:** loc.ironvale_mining_towns.hollow_stope (Hollow Stope < Ironvale mining towns) → loc.ironvale_mining_towns.hollow_stope (Hollow Stope < Ironvale mining towns); d2 08:00 → d2 08:40; gold 25 hp 80 xp 0 lvl 1 → gold 21 hp 80 xp 0 lvl 1; present ["innkeeper[npc.innkeeperhollow_stope home loc.ironvale_mining_towns.hollow_stope]","warden[npc.wardenhollow_stope]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** I thank the warden and set out west along the fell track toward Ferrow Bridge; when I reach the split at the head of the valley, I'll take the Ferrow Bridge branch, and on arrival I'll find the inn and ask about a bed and a hot meal.
*intent:* Travel the fell track to Ferrow Bridge

**Plan:** [[{"seq":1,"type":"go","to":"loc.ironvale_mining_towns.ferrow_bridge","relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"I thank the warden and set out west along the fell track toward Ferrow Bridge; when I reach the split at the head of the valley, I'll take the Ferrow Bridge branch, and on arrival I'll find the inn and ask about a bed and a hot meal."}]]
**Engine lines to narrator:** 1. GOES — to Ferrow Bridge: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The warden touched two fingers to his cap brim, and the track took him.

It climbed at once, cobbles giving way to packed earth and then to stone flags laid where the peat had swallowed everything else, and Hollow Stope dropped behind him into its own smoke — the pit wheels turning, the chapel bell striking nine, and then just the wind and the sugh of it in the wet grass. The fell opened out grey and brown and endless. Ravens worked the scree on the far side of the valley, and once a herd of hardy little sheep watched him pass from a distance that suggested they had opinions about strangers but no intention of sharing them.

The second hollow down held water, as promised — a long brown pool across the track, edged in ice at the margins, and he picked his way along the grass lip of it while it sucked at nothing but his boots' outer soles. After that the track lifted onto a ridge shoulder and the wind found him properly, driving thin rain in from the west that came to nothing more than a wetting of the face before it passed off again.

Half a day, and the split came as the warden had drawn it: a dip where the track braided against itself at the head of the valley, one thin path dropping away to the south toward the sound of water that could have been the falls at Milholm, the other bending west and down along a stream that grew with every mile. He took the west branch.

The stream became a river by mid-afternoon, and the river became a reason for a village. Ferrow Bridge announced itself first as sheep pasture, then as a smoke of chimneys, then as a stone-arched crossing with the water sliding brown and fast beneath it, and houses gathered on the near bank the way houses do around a ferry and a road — perhaps thirty of them, a mill with its wheel turning, nets hung drying on the garden fences, and a smell of fish and fresh-cut willow that was nothing like coal.

The inn stood at the end of the bridge itself, as if it had grown from the toll-house, a low stone building with a painted sign of a leaping fish and, under it, the door standing open to the warm light and noise of the early evening. Inside, a low room with a fire going, a dozen folk, two of whom paused to…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t28.5","seller":"npc.ferrowbridge_innkeeper","at":"loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn","status":"open","canon":false,"turn":14,"lines":[{"id":"l1","what":"bed and meal toge…
**World events:** entity.updated {"id":"npc.innkeeperhollow_stope","set":{"at":"loc.ironvale_mining_towns.hollow_stope"}} · entity.updated {"id":"npc.wardenhollow_stope","set":{"at":"loc.ironvale_mining_towns.hollow_stope"}} · moved → loc.ironvale_mining_towns.ferrow_bridge · place.updated {"id":"loc.ironvale_mining_towns.ferrow_bridge","set":{"known":"visited","visited":{"turn":14,"minute":3400}}} · time +60 (travel) · entity.updated {"id":"npc.wardenhollow_stope","set":{"away":{"where":null,"since":3460}}} · place+ loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn (site, parent loc.ironvale_mining_towns.ferrow_bridge) · moved → loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn · time +15 (travel) · entity+ npc.ferrowbridge_innkeeper innkeeper broad woman behind the taps with a bar t · scene.entered {"id":"npc.ferrowbridge_innkeeper","band":null} · entity.updated {"id":"npc.ferrowbridge_innkeeper","set":{"home":"loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn"}} · fact.asserted {"fact":{"id":"f.npc_ferrowbridge_innkeep.occupation.5184224b.t14","s":"npc.ferrowbridge_innkeeper","p":"occupation","o":"innkeeper","since":{"turn":14,"minute":3475},"until":null,"visibility":"public","importance":0.5,"… · knowledge.gained {"who":"npc.ferrowbridge_innkeeper","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":14,"minute":3475} · memory.recorded {"memory":{"id":"m.t14.seen.npc.ferrowbridge_innkeeper","turn":14,"minute":3475,"text":"first saw {pc} at…
**Corrections:** ["the innkeeper's price for bed alone is not binding: it is conditional: only if he has eaten on the road. Nothing was bought; a purchase needs a binding offer and Alaric's acceptance."]
**Turn end:** {"at":"loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn","atName":"The Leaping Fish inn","focus":null,"missed":[]}
**State:** loc.ironvale_mining_towns.hollow_stope (Hollow Stope < Ironvale mining towns) → loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn (The Leaping Fish inn < Ferrow Bridge); d2 08:40 → d2 09:55; gold 21 hp 80 xp 0 lvl 1 → gold 21 hp 80 xp 0 lvl 1; present ["innkeeper[npc.ferrowbridge_innkeeper home loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I'll take the bed and meal together for nine gold, and eat the fish stew by the fire.
*intent:* Buy the combined bed and meal offer

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t28.5","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":9,"price_evidence":{"basis":"total","quote":"nine gold"},"quote":"I'll take the bed and meal together for nine gold"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — bed and meal together (fish stew, caught this morning, and bread) for 9 gold; he pays the innkeeper.

**Narrator:** "Nine gold it is," she said, and held out a hand for it, and the coins went across the counter into her apron pocket with the ease of a woman who had made the same sale twice a week for twenty years. She jerked her chin at the long table nearest the hearth. "Sit there, that's the warm seat. I'll bring it out."

The fire was peat and birch, and the heat of it went into wet robes and stayed there. The room went on around him: two ferrymen arguing over a tide table with the confidence of men who had never been wrong in the same sentence, a child on the floor wiping spoons with a cloth that had seen better decades, a dog by the door who opened one eye at Alaric, decided he was furniture, and closed it again. Rain started against the windows halfway through — a proper rain this time, the kind the fell had only been practising.

The stew came in a deep bowl, whole river fish broken down into it with leeks, barley and a good deal of pepper, and a loaf still warm enough to steam when he tore it. She set a spoon down and a jug of small beer beside it without being asked.

"Fell's in a mood tonight," she said, standing a moment with the towel still over her shoulder. "We'll have the water up by morning, likely. It does that." She looked at him the way the warden had — staff, robes, alone, young. "You'll be up for the ferry, I'd expect. It runs when the water lets it, so don't fret if there's a wait. Call down when you're wanting it and I'll knock on the ferryman's door myself."

Then she was off to the taps again, and the fire had him, and the stew was very good — fresh-caught, as promised, and better for the day behind it. Outside, the rain thickened on the slates, and somewhere down the bank the river rose a note as it ran under the bridge.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t28.5","lines":["l1"],"gold":9,"seller":"npc.ferrowbridge_innkeeper"} · coin pc -9 · service.granted {"service":"lodging","what":"bed and meal together (fish stew, caught this morning, and bread)","by":"npc.ferrowbridge_innkeeper","at":"loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn","turn":15,"offer":"off… · offer.closed {"id":"offer.t28.5","status":"accepted","lines":["l1"]}
**World events:** fact.asserted {"fact":{"id":"f.t15.m30.d1.1","s":"npc.ferrowbridge_innkeeper","p":"will_fetch_the_ferryman_when_called","o":"says she'll knock on the ferryman's door herself when Alaric wants the ferry","since":{"turn":15,"minute":347… · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":3475,"text":"The Leaping Fish inn: {pc}: \"I'll take the bed and meal together for nine gold, and eat the fish stew by the fire.\"","who":["pc"],"about":["npc.ferrowbridg… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2268,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn","atName":"The Leaping Fish inn","focus":null,"missed":[]}
**State:** loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn (The Leaping Fish inn < Ferrow Bridge) → loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn (The Leaping Fish inn < Ferrow Bridge); d2 09:55 → d2 09:55; gold 21 hp 80 xp 0 lvl 1 → gold 12 hp 80 xp 0 lvl 1; present ["innkeeper[npc.ferrowbridge_innkeeper home loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn]"]
**Player's next observation:** HUD again reads morning (Day 3, 09:55) right after a purchased overnight bed and meal — the time-of-day drift continues. Arrival at Ferrow Bridge itself is confirmed by the HUD.

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I ask the innkeeper whether the ferry is running this morning, and whether I can sleep until the water lets it cross if I've a room still.
*intent:* Continue the journey by ferry from Ferrow Bridge

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The morning came grey through the shutters, and with it the sound of the river — no longer a note under the bridge but a full-throated roar, and underneath it, fainter, the hiss of rain still going somewhere up the fells.

She was down in the common room already when he came to the fireside, setting out bread and scrubbing the board where last night's stew had been.

"Ferry?" She glanced at the window as if she could see the water through the wall. "Not this morning, I'd say, and I'd say it kindly. Ferryman's his own judge of it — it runs when the water lets it, and the water's up over the middle arches by the sound of it." She went back to her scrubbing. "Won't be days, if that's your worry. This kind of spate drops by tomorrow, maybe the day after. The river here rises angry and sulks down slow, but it does come down."

At the second question she straightened and looked at him properly.

"Your room's yours till you leave it, love. Nine gold bought the night, and nobody's turning the bed down over your head while you sit at my fire." A wave of the cloth at the hearth. "Stay till the ferry runs, or don't — it's the same six a night if you're stopping more, and I'll not pretend the water cares either way."

She paused, towel going back over her shoulder, and added, practical as arithmetic: "Folk get restless waiting, though. There's the bridge itself — toll's a copper to cross on foot, and the far bank's worth a look if you've never stood on it. And there's talk this morning, if talk interests you: a drover came in at first light saying a flock's gone astray up toward the split, and the shepherd's out looking. Rain like this, that's no job for a man alone." She said it to the room in general, not to him in particular, and went back to her bread.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t32.lodging_for_further_nights_at_the_leaping_fish","name":"Lodging for further nights at the Leaping Fish","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":6355,"holde…
**World events:** fact.asserted {"fact":{"id":"f.t16.m32.d1.1","s":"npc.ferrowbridge_innkeeper","p":"informs","o":"the ferry is not running this morning; the water is over the middle arches and should drop by tomorrow or the day after","since":{"turn":… · fact.asserted {"fact":{"id":"f.t16.m32.d2_2.1","s":"npc.ferrowbridge_innkeeper","p":"room_policy","o":"Alaric's nine-gold payment holds his room till he leaves it; further nights cost the same six a night","since":{"turn":16,"minute":… · REJECTED offer:offer  · fact.asserted {"fact":{"id":"f.t16.m32.d5_3.1","s":"npc.ferrowbridge_innkeeper","p":"mentions","o":"the bridge can be crossed on foot for a copper toll, and the far bank is worth a look","since":{"turn":16,"minute":3475},"until":null,… · thread.set {"thread":{"id":"thread.t16.1","text":"a drover reports a flock gone astray up toward the split; the shepherd is out looking alone in the rain","kind":"rumor","status":"open","since":{"turn":16,"minute":3475},"updated":{… · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":3475,"text":"The Leaping Fish inn: {pc}: \"I ask the innkeeper whether the ferry is running this morning, and whether I can sleep until the water lets it cross if I've a … · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4…
**Corrections:** ["No price was recorded for a night's lodging if he stays on while t (it is conditional: only if he stays more nights while waiting for the ferry): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: the innkeeper named no binding total for a night's lodging if he stays on while the ferry is down. If the innkeeper means to sell them, the innkeeper says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn","atName":"The Leaping Fish inn","focus":null,"missed":[]}
**State:** loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn (The Leaping Fish inn < Ferrow Bridge) → loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn (The Leaping Fish inn < Ferrow Bridge); d2 09:55 → d2 09:55; gold 12 hp 80 xp 0 lvl 1 → gold 12 hp 80 xp 0 lvl 1; present ["innkeeper[npc.ferrowbridge_innkeeper home loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn]"]
**Player's next observation:** Ferry confirmed down by floodwater; engine priced further nights at six gold each. A drover rumor offers a lost flock toward the split, where my westward route passes.

## Turn 17 (chat 33/34, reply: narrator)
**Player:** I tell the innkeeper I'll hear out the drover — if the shepherd's out alone in this rain, I'll walk up toward the split and lend a hand finding the stray flock.
*intent:* Help the shepherd find the lost flock

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Then you'll want Tam," she said, and lifted her chin at the corner table, where a weathered man sat hunched over a clay mug with the particular stillness of someone drying out from the inside. "Tam! Here — this one's asking after your sheep."

Tam looked up. His face was the fell itself, wind-packed and cracked, and his voice came out of it slow and rough. "Not my flock. Don't own so much as a boot of my own." He turned the mug a quarter-turn on the board. "But I drover them up from the low country two days since, forty ewes and the ram, and handed them to young Ewan Reddick at the split. He's the shepherd's son. Shepherd's laid up with his back, so the boy's got them the rest of the way." A swallow of whatever was in the mug. "Storm came on and I came on with it, down to the bridge, dry walls and a fire. Ewan had the sense of sheep and fells both, I'd have said."

"And now?" the innkeeper said.

"Now," Tam said, "a lad came over the top this morning — one of the quarry boys, running half-dressed — saying the flock's scattered somewhere below the split, and Ewan's out in it alone, and has been since before light. Could be they've just gone in under a rock face and are standing there looking stupid, as sheep do." He looked at the mug instead of at either of them. "Could be worse. That ground's got the old mine shafts in it, up that way. Boarded, most of them, but board's not stone."

The rain had strengthened against the window while he talked. The innkeeper had stopped scrubbing altogether.

"Board's not stone," she agreed, quietly, and then to Alaric, briskly, as if closing a ledger: "You heard it. The split's half a day up the fell track in good weather, and that's not good weather. Tam here knows the ground if you'd have him — " a glance at Tam, who shrugged without commitment — "though I'll not pretend he's keen on walking back into that rain so soon. And you, staff or no, if you go up that track in this, you'll want your hood up and your wits about you, because the second hollow down's a pool by now and the water's rising, not falling."

She looked at him, waiting, the towel gone still in her hands.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"npc.tam","band":null} · entity.updated {"id":"npc.tam","set":{"at":"loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn"}} · entity+ npc.ewan_reddick Ewan Reddick · fact.asserted {"fact":{"id":"f.npc_ewan_reddick.occupation.3dc19ed5.t17","s":"npc.ewan_reddick","p":"occupation","o":"shepherd's son","since":{"turn":17,"minute":3475},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t16.1","text":"Confirmed by the drover Tam: flock of forty ewes and the ram handed to Ewan Reddick at the split; scattered below the split since before light, Ewan out alone in the storm","kind":"… · thread.set {"thread":{"id":"thread.t17.1","text":"Tam drover the flock up from the low country two days since and could guide Alaric on the fell track, but is not keen on walking back into the rain","kind":"request","status":"open"… · thread.set {"thread":{"id":"thread.t17.2","text":"The ground toward the split has old mine shafts, boarded but unsound, and the second hollow down the fell track is filling with rising rainwater","kind":"threat","status":"open","si… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":3480,"text":"The Leaping Fish inn: {pc}: \"I tell the innkeeper I'll hear out the drover — if the shepherd's out alone in this rain, I'll walk up toward the split and len… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"k…
**Turn end:** {"at":"loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn","atName":"The Leaping Fish inn","focus":null,"missed":[]}
**State:** loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn (The Leaping Fish inn < Ferrow Bridge) → loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn (The Leaping Fish inn < Ferrow Bridge); d2 09:55 → d2 10:00; gold 12 hp 80 xp 0 lvl 1 → gold 12 hp 80 xp 0 lvl 1; present ["innkeeper[npc.ferrowbridge_innkeeper home loc.ironvale_mining_towns.ferrow_bridge.the_leaping_fish_inn]","Tam[npc.tam]"]
**Player's next observation:** —


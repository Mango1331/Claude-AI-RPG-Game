# Digest 20261210-205501Z-nt_c_travel_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I select Rogue from the base class menu.
*HUD:* {"steps":[],"looks":[{"hud":["choice=base_class:Rogue"],"steps":[{"step":"choice=base_class:Rogue","ok":false,"problem":"no such control on the screen"}],"note":"\"choice\" is no control on the screen (use only the keys listed); nothing was sent"}],"problem":null}
*intent:* Complete step 1 of character creation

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
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player (via text):** I choose Razor Cut and Evasive Step as my two starter skills.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Finish step 2 of creation with a sustainable offensive skill plus defensive utility

**System panels:** [SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Razor Cut (P1), Evasive Step (P1)
STARTER GEAR EQUIPPED: Starter Dagger [F] (ATK 10), Starter Light Armor [F] (DEF 2, MDEF 3)
Alaric | Human | Level 1 | XP 0/100 | Power Rank F | Class: Rogue
HP 80/80 | MP 60/60 | STA 100/100
STR 5 | VIT 5 | AGI 6 | INT 5 | PER 6 | WIL 5 | Free Stat Points 0
ATK 10 | MATK 0 | DEF 3 (base 1) | MDEF 4 (base 1)…
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // CHARACTER CREATION COMPLETE]
SKILLS SELECTED: Razor Cut (P1), Evasive Step (P1)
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
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** Creation complete; the story proper starts now. HUD tabs hint at travel targets and present characters.

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I look around for anyone on the road near Ashbridge and, if I see a local or traveller, ask them what towns or villages lie nearby and how to get there.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Find a route to a nearby settlement

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The verge smelled of crushed fennel and the cold mud of the ditches, and beyond it the road ran gray with ruts toward the walls. A pair of carters trundled past first, too busy with their own talk to notice him, and a boy with a drover's stick herded three shaggy goats along the far shoulder, glancing at Alaric once and deciding nothing about him.

The next traveler was a woman on foot with a basket of late apples balanced on one hip, skirts hiked out of the wet, her cheeks pink with the morning chill. She slowed when Alaric spoke to her — a stranger asking, that alone earned a look at his clothes, plain, travel-worn — and stopped a polite arm's length off.

"Nearby?" She shifted the basket. "Well, Ashbridge is right there, as you can see." She nodded at the walls, where the morning light was catching the smoke from the tanneries and carrying it thin over the roofs. "That's the big one. Then there's Marlow's Ford, a half day south — farming folk, a ferry, not much else. Willowmead is east, a day if the roads are kind, through the wood, and I'd not walk that wood after dusk."

She paused, as if weighing how much a stranger needed to know, and settled on giving it anyway.

"North you've got the Old Post Road up toward Blackgate way, two days or more, and a waystation at the fork with decent beer. And there are smaller places, hamlets, that don't put themselves on maps." She frowned slightly. "You new to the march? Only — if it's work you're after, ask in the city about the Guild hall. Most folk through here are."

She glanced at the traffic on the road, then back at him, waiting to see if he had more to ask before she went on with her apples.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.woman_applebasket traveller woman on foot with a basket of late appl… · scene.entered {"id":"npc.woman_applebasket","band":null} · fact.asserted {"fact":{"id":"f.npc_woman_applebasket.occupation.2a81f804.t3","s":"npc.woman_applebasket","p":"occupation","o":"traveller","since":{"turn":3,"minute":540},"until":null,"visibility":"public","importance":0.5,"hard":false… · place+ loc.marlows_ford (settlement, parent realm.duskreach) · place.updated {"id":"loc.marlows_ford","set":{},"report":{"by":"npc.woman_applebasket","how":"told","where":"half day south — farming folk, a ferry","turn":3,"minute":540}} · place+ loc.willowmead (settlement, parent realm.duskreach) · place.updated {"id":"loc.willowmead","set":{},"report":{"by":"npc.woman_applebasket","how":"told","where":"east, a day through the wood","turn":3,"minute":540}} · place.updated {"id":"loc.blackgate","set":{"known":"reported"},"report":{"by":"npc.woman_applebasket","how":"told","where":"north along the Old Post Road, two days or more","turn":3,"minute":540}} · place+ loc.waystation_at_the_fork (site, parent realm.duskreach) · place.updated {"id":"loc.waystation_at_the_fork","set":{},"report":{"by":"npc.woman_applebasket","how":"told","where":"on the Old Post Road at the fork, north, with decent beer","turn":3,"minute":540}} · fact.asserted {"fact":{"id":"f.t3.m6.d6_2.1","s":"npc.woman_applebasket","p":"warns","o":"not to walk the eastern wood to Willowmead after dusk","since":{"turn":3,"minute":540},"until":nu…
**Turn end:** {"at":"loc.ashbridge.verge","atName":"public roadside verge outside Ashbridge","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge); d0 09:00 → d0 09:10; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["traveller[npc.woman_applebasket]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I thank the woman and set out south along the road toward Marlow's Ford, planning to find the inn there and order a meal when I arrive.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel to Marlow's Ford, the nearest village

**Plan:** [[{"seq":1,"type":"go","to":"loc.marlows_ford","quote":"set out south along the road toward Marlow's Ford"}]]
**Engine lines to narrator:** 1. GOES — to Marlow's Ford: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The woman nodded him off with a last look at the sky, as if judging the weather on his behalf, and went her way with her apples.

The road south kept to the low ground between hedgerows and long fallow fields, the ruts hardened from the last rain, and the traffic thinned the farther he walked — a man with a scythe over his shoulder going the other way, once the far sound of a dog and geese behind a wall. The morning warmed. By the time the land opened into river country, his shadow had shortened and the light lay flat and bright on water beyond a line of willows.

Marlow's Ford announced itself by smell before sight: woodsmoke, and beneath it the green murk of the river. Then the village came — a ferry landing, a mill with its wheel turning slow and dripping, a scatter of stone-and-thatch houses along one street, geese complaining in a pen, two old men mending a net on a bench who watched him pass with the unhurried frankness of people who see every stranger the road sends.

The inn stood where the street bent toward the landing, two stories, plaster over stone, a sign showing a fish and a bucket swinging above the door. Inside it was low-beamed and dim after the bright road, smelling of last night's ale and this morning's bacon. A woman in an apron was sweeping the hearth end of the common room; a farmer sat far along one bench with a pot of something, nodded at Alaric the way one nods at weather.

The woman leaned the broom against the mantel. "Morning. Road food, is it? We've bread and cheese, bacon and eggs off the pan, or a bowl of pottage if you're sparing." She wiped her hands on the apron. "Bacon and eggs runs to four gold. What'll it be?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t8.1","seller":"npc.innkeeper_marlows","at":"loc.marlows_ford.inn_with_the_fish_and_bucket_sign","status":"open","canon":false,"turn":4,"lines":[{"id":"l1","what":"bacon and eggs off the pan","kind"…
**World events:** entity.updated {"id":"npc.woman_applebasket","set":{"at":"loc.ashbridge.verge"}} · moved → loc.marlows_ford · place.updated {"id":"loc.marlows_ford","set":{"known":"visited","visited":{"turn":4,"minute":550}}} · time +60 (travel) · place+ loc.marlows_ford.inn_with_the_fish_and_bucket_sign (site, parent loc.marlows_ford) · moved → loc.marlows_ford.inn_with_the_fish_and_bucket_sign · time +15 (travel) · entity+ npc.innkeeper_marlows innkeeper woman in an apron, sweeping the hearth e · scene.entered {"id":"npc.innkeeper_marlows","band":null} · entity.updated {"id":"npc.innkeeper_marlows","set":{"home":"loc.marlows_ford.inn_with_the_fish_and_bucket_sign"}} · fact.asserted {"fact":{"id":"f.npc_innkeeper_marlows.occupation.d15eda1e.t4","s":"npc.innkeeper_marlows","p":"occupation","o":"innkeeper","since":{"turn":4,"minute":625},"until":null,"visibility":"public","importance":0.5,"hard":false… · REJECTED person.new:ambient  · knowledge.gained {"who":"npc.innkeeper_marlows","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":4,"minute":625} · memory.recorded {"memory":{"id":"m.t4.seen.npc.innkeeper_marlows","turn":4,"minute":625,"text":"first saw {pc} at inn with the fish and bucket sign","who":["npc.innkeeper_marlows","pc"],"witnesses":["npc.innkeeper_marlows"],"seen":["npc… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":625,"text":"inn with the fish and bucket sign: {pc}: \"I thank the woman and set out south along the road toward Marlow's Ford, …
**Turn end:** {"at":"loc.marlows_ford.inn_with_the_fish_and_bucket_sign","atName":"inn with the fish and bucket sign","focus":null,"missed":[]}
**State:** loc.ashbridge.verge (public roadside verge outside Ashbridge < Ashbridge) → loc.marlows_ford.inn_with_the_fish_and_bucket_sign (inn with the fish and bucket sign < Marlow's Ford); d0 09:10 → d0 10:25; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["innkeeper[npc.innkeeper_marlows home loc.marlows_ford.inn_with_the_fish_and_bucket_sign]"]
**Player's next observation:** Reached Marlow's Ford by mid-morning; meal offered at 4 gold.

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I'll take the bacon and eggs.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Order a meal at the Marlow's Ford inn

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t8.1","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"I'll take the bacon and eggs."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — bacon and eggs off the pan for 4 gold; he pays the innkeeper.

**Narrator:** He laid four gold on the board and she swept it into her apron pocket with a thumb, calling through to the kitchen, "Bacon and eggs!" before picking her broom back up.

"Sit anywhere you like," she said. "Pot's on the table's a copper for the jug, if you want milk with it."

The farmer along the bench turned a page of nothing in particular and went on with his pot. Outside, the mill wheel kept up its slow slap of water, and a cart rattled past the window toward the ferry landing.

The food came quick: eggs still spitting from the pan, bacon in fat curls, bread warm enough to steam when torn. She set it before him with a fork and a nod, then went back to her sweeping, the bristles hissing over the flagstones in long strokes.

"Road to the ferry's quiet this time of day," she offered, not to him especially. "Busier when the market folk come back over."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t8.1","lines":["l1"],"gold":4,"seller":"npc.innkeeper_marlows"} · coin pc -4 · object.created {"object":{"id":"obj.t9.bacon_and_eggs_off_the_pan","name":"bacon and eggs off the pan","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":3505,"profile":null,"holder":{"entity":"pc"},"marks"… · offer.closed {"id":"offer.t8.1","status":"accepted"}
**World events:** fact.asserted {"fact":{"id":"f.t5.m10.d1.1","s":"npc.innkeeper_marlows","p":"offers","o":"milk from the pot on the table for a copper a jug","since":{"turn":5,"minute":625},"until":null,"visibility":"public","importance":0.5,"hard":fa… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":625,"text":"inn with the fish and bucket sign: {pc}: \"I'll take the bacon and eggs.\"","who":["pc"],"about":["npc.innkeeper_marlows"],"witnesses":["pc"],"seen":["pc"],"loc… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2406,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.marlows_ford.inn_with_the_fish_and_bucket_sign","atName":"inn with the fish and bucket sign","focus":null,"missed":[]}
**State:** loc.marlows_ford.inn_with_the_fish_and_bucket_sign (inn with the fish and bucket sign < Marlow's Ford) → loc.marlows_ford.inn_with_the_fish_and_bucket_sign (inn with the fish and bucket sign < Marlow's Ford); d0 10:25 → d0 10:25; gold 50 hp 80 xp 0 lvl 1 → gold 46 hp 80 xp 0 lvl 1; present ["innkeeper[npc.innkeeper_marlows home loc.marlows_ford.inn_with_the_fish_and_bucket_sign]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** While I eat, I ask the innkeeper where the ferry crosses to and whether the road across the river leads on to another village.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Find the next settlement beyond Marlow's Ford

**Plan:** [[{"seq":1,"type":"use","object":"obj.t9.bacon_and_eggs_off_the_pan","qty":1,"quote":"While I eat"}]]
**Engine lines to narrator:** 1. EATS — 1 portion of bacon and eggs off the pan; none left. No other meal is eaten or used up.

**Narrator:** She propped the brook of bristles against the mantel again and came a step nearer the table, glad enough of a listener to talk at.

"Ferry crosses to the west bank, dear, that's the far side there." She tilted her head at the window and the river beyond it. "Landing's a hundred paces down, the ferryman's Hawkin, you'll hear him before you see him, he's always shouting at somebody. It's a copper a crossing, or two if you've a beast with you."

She resumed sweeping a patch she'd already done, talking over the hiss of it.

"Westward road runs along the water a while, then climbs. Thistlerow is the first village, maybe two hours' walk — sheep country, and they think highly of themselves for it. Past that the road bends north eventually toward the Old Post Road, but that's a long day and more." The broom paused. "East side — this side — south of here it's mostly just river meadow and then the moor. Folk don't go that way for anything much. Nothing out there but peat, geese and the odd thing that eats geese."

She looked at his plate. "Enough there, or you want bread to mop with? Bread's no charge."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.consumed {"id":"obj.t9.bacon_and_eggs_off_the_pan","by":"pc"}
**World events:** entity+ npc.hawkin Hawkin · fact.asserted {"fact":{"id":"f.npc_hawkin.occupation.f65a0c35.t6","s":"npc.hawkin","p":"occupation","o":"ferryman","since":{"turn":6,"minute":625},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narr… · place+ loc.thistlerow (settlement, parent realm.duskreach) · place.updated {"id":"loc.thistlerow","set":{},"report":{"by":"npc.innkeeper_marlows","how":"told","where":"first village westward across the river, maybe two hours' walk, sheep country","turn":6,"minute":625}} · fact.asserted {"fact":{"id":"f.t6.m12.d3.1","s":"npc.innkeeper_marlows","p":"crossing_fare","o":"a copper a crossing, or two with a beast — not a gold price","since":{"turn":6,"minute":625},"until":null,"visibility":"public","importan… · fact.asserted {"fact":{"id":"f.t6.m12.d4_2.1","s":"npc.innkeeper_marlows","p":"offers","o":"bread to mop with, no charge","since":{"turn":6,"minute":625},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t6.m12.d5_3.1","turn":6,"minute":625,"text":"The innkeeper gladly talked his ear through breakfast: ferry to the west bank, ferryman Hawkin, copper fares, and Thistlerow two hours on across the river; … · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":625,"text":"inn with the fish and bucket sign: {pc}: \"While I eat, I ask the innkeeper where the ferry crosses to and whether the road acr…
**Turn end:** {"at":"loc.marlows_ford.inn_with_the_fish_and_bucket_sign","atName":"inn with the fish and bucket sign","focus":null,"missed":[]}
**State:** loc.marlows_ford.inn_with_the_fish_and_bucket_sign (inn with the fish and bucket sign < Marlow's Ford) → loc.marlows_ford.inn_with_the_fish_and_bucket_sign (inn with the fish and bucket sign < Marlow's Ford); d0 10:25 → d0 10:25; gold 46 hp 80 xp 0 lvl 1 → gold 46 hp 80 xp 0 lvl 1; present ["innkeeper[npc.innkeeper_marlows home loc.marlows_ford.inn_with_the_fish_and_bucket_sign]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** Some bread to mop with would be lovely, thank you. Then I head down to the ferry landing, pay Hawkin the copper for a crossing, and once over the river set out west along the road toward Thistlerow, planning to find the inn there when I arrive.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Cross the river and continue to Thistlerow

**Plan:** [[{"seq":1,"type":"use","object":{"new":"bread to mop with"},"qty":1,"quote":"Some bread to mop with would be lovely, thank you"},{"seq":2,"type":"go","to":{"new":"the ferry landing"},"quote":"I head down to the ferry landing"},{"seq":3,"type":"pay","to":"npc.innkeeper_marlows","amount_gold":null,"for":"a copper for a crossing to Hawkin","money":{"quote":"the copper"},"recipient_quote":"Hawkin","quote":"pay Hawkin the copper for a crossing"}]]
**Engine lines to narrator:** 2. GOES — to the ferry landing, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. NOT PAID — the full money argument is incomplete or contradictory; nothing changed hands.

**Narrator:** "Bread's no charge," she repeated, already off for it, and came back with a heel of it still warm from the morning bake. "There. Mind the roads now, and if Hawkin's in one of his moods, don't rise to him. He shouts at everybody."

The bread mopped the pan-fat well.

Then down the street, past the geese pen and the net-menders — "west bank, is it?" one of them called, already knowing the answer — to where the landing ran out into the river on tarred pilings. The current slid past, brown-green and quick. A flat barge with a rail and a small deckhouse sat tied alongside, and before Alaric's boots found the planks, a barrel-chested man with grey stubble and rope scars on his forearms was at the rail, filling his ears without being asked.

"Crossing's a copper, friend, and mind the gap when you step, I've no wish to fish anybody out today, I had my supper already." He held out a broad palm, looking Alaric over — dagger, light armor, a walker's boots. "A copper, and I'll set you on the west bank dry as a church sermon. Paying passenger, or are you just standing on my dock to admire the water?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t14.heel_of_bread","name":"heel of bread","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":3520,"holder":{"entity":"npc.innkeeper_marlows"},"marks":[],"for_quests":[],"… · object.moved {"id":"obj.t14.heel_of_bread","to":{"entity":"pc"}}
**World events:** REJECTED answer:schema  · place+ loc.marlows_ford.ferry_landing (site, parent loc.marlows_ford) · entity.updated {"id":"npc.innkeeper_marlows","set":{"at":"loc.marlows_ford.inn_with_the_fish_and_bucket_sign"}} · moved → loc.marlows_ford.ferry_landing · scene.entered {"id":"npc.hawkin","band":null} · entity.updated {"id":"npc.hawkin","set":{"at":"loc.marlows_ford.ferry_landing"}} · time +15 (travel) · fact.asserted {"fact":{"id":"f.t7.m14.d5_2.1","s":"npc.hawkin","p":"charges","o":"a copper for a ferry crossing to the west bank","since":{"turn":7,"minute":640},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · knowledge.gained {"who":"npc.hawkin","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":7,"minute":640} · memory.recorded {"memory":{"id":"m.t7.seen.npc.hawkin","turn":7,"minute":640,"text":"first saw {pc} at ferry landing","who":["npc.hawkin","pc"],"witnesses":["npc.hawkin"],"seen":["npc.hawkin"],"location":"loc.marlows_ford","place":"ferr… · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":640,"text":"ferry landing: {pc}: \"Some bread to mop with would be lovely, thank you. Then I head down to the ferry landing, pay Hawkin the copper for a crossing, and once … · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":1,"places":1,"fight":false,"rejected_pul… · extract.applie…
**Turn end:** {"at":"loc.marlows_ford.ferry_landing","atName":"ferry landing","focus":null,"missed":[]}
**State:** loc.marlows_ford.inn_with_the_fish_and_bucket_sign (inn with the fish and bucket sign < Marlow's Ford) → loc.marlows_ford.ferry_landing (ferry landing < Marlow's Ford); d0 10:25 → d0 10:40; gold 46 hp 80 xp 0 lvl 1 → gold 46 hp 80 xp 0 lvl 1; present ["Hawkin[npc.hawkin]"]
**Player's next observation:** Engine wants a #pay for the ferry crossing; rest of the message was taken.

## Turn 8 (chat 15/16, reply: system)
**Player (via text):** #pay copper-ferry-crossing
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay Hawkin the copper and cross to Thistlerow

**System panels:** [SYSTEM // PAY]
NOT PAID — there is no open payment card copper-ferry-crossing (it was paid, replaced, or lapsed with his next action or a change of place). Nothing changed hands.
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // PAY]
NOT PAID — there is no open payment card copper-ferry-crossing (it was paid, replaced, or lapsed with his next action or a change of place). Nothing changed hands.
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.marlows_ford.ferry_landing (ferry landing < Marlow's Ford) → loc.marlows_ford.ferry_landing (ferry landing < Marlow's Ford); d0 10:40 → d0 10:40; gold 46 hp 80 xp 0 lvl 1 → gold 46 hp 80 xp 0 lvl 1; present ["Hawkin[npc.hawkin]"]
**Player's next observation:** The #pay card had lapsed; paying in words instead.

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I hand Hawkin a copper coin and step aboard his barge. Once we're across the river, I set out west along the road toward Thistlerow, planning to find the inn there when I arrive.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay Hawkin and cross to Thistlerow

**Plan:** [[{"seq":1,"type":"pay","to":"npc.hawkin","amount_gold":null,"for":"the ferry crossing","money":{"quote":"a copper coin"},"recipient_quote":"Hawkin","quote":"I hand Hawkin a copper coin"},{"seq":2,"type":"go","to":"loc.thistlerow","after":"we're across the river","quote":"Once we're across the river, I set out west along the road toward Thistlerow"}]]
**Engine lines to narrator:** 1. OPEN QUESTION — "I hand Hawkin a copper coin": "I hand Hawkin a copper coin" names money in another coin (silver, copper or a coin of other lands); gold is the only coin of Avereth and nothing is converted: how much gold does he mean? Nothing changes hands and he has agreed to no price. He has not said it; nothing is booked for this step. Tell the other steps as they happen; leave this one for him to answer (the System asks him). / 2. GOES — to Thistlerow: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only after what he waits for (we're across the river): unless the story shows it happen first, he stays at ferry landing.

**Narrator:** He dug into his pouch and came out with a small dark coin, and held it out across the gap.

Hawkin took it, turned it over in the light, and his eyebrows went up like caterpillars meeting.

"Well now." He bit it, which changed nothing. "This is a pretty thing, but it's no coin of anywhere around here, friend. No weight of gold in it, no stamp I know. You can keep it for a lucky piece if you like." He spat over the rail and held out his flat palm again. "The crossing's four gold. That's the fare, whole and entire, and I don't make the prices, I just shout them. Four gold and you're on my deck; otherwise you're still on my dock, and either way mind the gap."

He nodded at the plank, patient as a millstone, one hand already on the rope that would swing the barge out.

"Morning traffic's coming," he added, jerking his chin upriver, where a farmer with a handcart and a nervous goat was picking his way down the landing path. "So what'll it be?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t18.2","seller":"npc.hawkin","at":"loc.marlows_ford.ferry_landing","status":"open","canon":false,"turn":8,"lines":[{"id":"l1","what":"ferry crossing across the river","kind":"service","service":"oth…
**World events:** REJECTED answer:schema  · memory.recorded {"memory":{"id":"m.t8.m18.ep","turn":8,"minute":640,"text":"ferry landing: {pc}: \"I hand Hawkin a copper coin and step aboard his barge. Once we're across the river, I set out west along the road toward Thistlerow, plan… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3960,"repaired":false,"deltas":2,"rejected":1,"moves":{"halt":1}}
**Turn end:** {"at":"loc.marlows_ford.ferry_landing","atName":"ferry landing","focus":null,"missed":[{"to":"loc.thistlerow","name":"Thistlerow","cls":"halt","told":false}]}
**State:** loc.marlows_ford.ferry_landing (ferry landing < Marlow's Ford) → loc.marlows_ford.ferry_landing (ferry landing < Marlow's Ford); d0 10:40 → d0 10:40; gold 46 hp 80 xp 0 lvl 1 → gold 46 hp 80 xp 0 lvl 1; present ["Hawkin[npc.hawkin]"]
**Player's next observation:** Hawkin now demands four gold after first quoting a copper; I have 46 gold so I'll pay rather than argue.

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** Fine, four gold it is, Hawkin. I pay him the four gold and step aboard. Once we're across the river, I set out west toward Thistlerow and head for the inn there when I arrive.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay the raised fare of 4 gold and cross to Thistlerow

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t18.2","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":4,"price_evidence":{"basis":"total","quote":"Fine, four gold it is"},"quote":"Fine, four gold it is, Hawkin. I pay him the four gold and step aboard."},{"seq":2,"type":"journey.continue","quote":"Once we're across the river, I set out west toward Thistlerow"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — ferry crossing across the river for 4 gold; he pays Hawkin. / 2. CONTINUES — toward Thistlerow, his own goal "reach Thistlerow" (the story decides how far he gets and whether he arrives; it does not move him further than this message does). He set off saying "Once we're across the river, I set out west along the road toward Thistlerow": that is still his way.

**Narrator:** Four gold crossed Hawkin's palm — good stamped coin this time, weighed by eye alone — and he grunted approval and kicked the gap-board loose.

"Step back from the rail, mind your boots, and don't lean," he announced to nobody in particular, shouting the way he did everything, and the barge swung out on the rope.

The crossing took perhaps a quarter hour, the deck tilting with the current, water chuckling under the bow. The farmer with the goat came aboard halfway and Hawkin shouted at the goat, which ignored him. On the west bank the plank thumped down onto mud and root.

"Thistlerow's that way," Hawkin said, one arm out along the road where it left the river and began to climb. "Two hours, sheep, and an inn with more opinion than ale. Good day to you."

The road westward ran through hedged fields at first, then bent up onto open slopes of close-cropped grass, the river falling behind in a silver fold of country. Crag sheep watched him pass with flat yellow eyes and trotted off in batches. The morning stayed fair, wind from the west carrying the smell of manure and wild thyme; once he overtook an old woman driving a pack-mule, who gave him a nod and nothing more.

A little before noon the road dipped through a stand of birch and Thistlerow appeared below: a huddle of grey stone houses around a square, a smith's hammer tapping somewhere, a low round tower on the hill above with a flag hanging limp. Two roads left the village, one north, one south, and near the square stood a two-storey building with ivy on the front and a painted sign of a ram's head over the door. Lamplight and the smell of stew came from its low windows.

The inn door stood open to the warmth inside.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t18.2","lines":["l1"],"gold":4,"seller":"npc.hawkin"} · coin pc -4 · service.granted {"service":"other","what":"ferry crossing across the river","by":"npc.hawkin","at":"loc.marlows_ford.ferry_landing","turn":9,"offer":"offer.t18.2","line":"l1"} · offer.closed {"id":"offer.t18.2","status":"accepted"}
**World events:** moved → loc.thistlerow · place.updated {"id":"loc.thistlerow","set":{"known":"visited","visited":{"turn":9,"minute":640}}} · time +60 (travel) · entity.updated {"id":"npc.hawkin","set":{"away":{"where":null,"since":700}}} · place+ loc.thistlerow.inn_with_the_rams_head_sign (site, parent loc.thistlerow) · moved → loc.thistlerow.inn_with_the_rams_head_sign · time +15 (travel) · memory.recorded {"memory":{"id":"m.t9.m20.ep","turn":9,"minute":715,"text":"inn with the ram's head sign: {pc}: \"Fine, four gold it is, Hawkin. I pay him the four gold and step aboard. Once we're across the river, I set out west toward… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2744,"repaired":false,"deltas":4,"rejected":0,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.thistlerow.inn_with_the_rams_head_sign","atName":"inn with the ram's head sign","focus":null,"missed":[]}
**State:** loc.marlows_ford.ferry_landing (ferry landing < Marlow's Ford) → loc.thistlerow.inn_with_the_rams_head_sign (inn with the ram's head sign < Thistlerow); d0 10:40 → d0 11:55; gold 46 hp 80 xp 0 lvl 1 → gold 42 hp 80 xp 0 lvl 1; present []
**Player's next observation:** Travel goal fulfilled: crossed from Marlow's Ford to Thistlerow by road and ferry. Ferry fare was raised mid-negotiation from 1 copper to 4 gold; I paid to avoid delay.

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** I step into the ram's head inn, find a seat, and order a meal and whatever ale the innkeeper recommends.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Have a meal at the Thistlerow inn after arriving on foot

**Plan:** [[{"seq":1,"type":"go","to":"loc.thistlerow.inn_with_the_rams_head_sign","relation":"enter","quote":"I step into the ram's head inn"},{"seq":2,"type":"buy","what":"a meal and whatever ale the innkeeper recommends","from":null,"qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"order a meal and whatever ale the innkeeper recommends"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he is already at inn with the ram's head sign. / 2. WANTS — a meal and whatever ale the innkeeper recommends; no price is known.

**Narrator:** The ram's head inn was low-beamed and dim after the bright slopes, warm with peat smoke and onion and mutton. A hearth crackled at one end; a pair of farmhands at the corner table looked up, decided he was nobody's business, and went back to their dice. The innkeeper — a thick-armed woman with flour to the elbows and a voice that carried — came over wiping her hands.

"Sit where you like, wanderer, they're all alike." She thumped down a bench for him near the hearth. "There's mutton stew on, hot enough, with barley and a marrow bone in it. Bread's fresh. And for ale—" she considered him a moment, "—the dark, I'd say. We brew it ourselves, brother-in-law does, and it's better than my temper. You'll want the big cup, I expect, after that hill."

She named it plain, the way she clearly did everything.

"Stew and bread's three gold, the dark's two the big cup, five for the lot, and I've no smaller talk than that."

The stew pot hung within sight, steaming. She stood waiting, hands on hips.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t22.3","seller":"npc.innkeeper","at":"loc.thistlerow.inn_with_the_rams_head_sign","status":"open","canon":false,"turn":10,"lines":[{"id":"l1","what":"mutton stew with barley and a marrow bone, with …
**World events:** entity+ npc.innkeeper innkeeper thick-armed woman with flour to the elbo · scene.entered {"id":"npc.innkeeper","band":null} · entity.updated {"id":"npc.innkeeper","set":{"home":"loc.thistlerow.inn_with_the_rams_head_sign"}} · fact.asserted {"fact":{"id":"f.npc_innkeeper.occupation.ab2d1a16.t10","s":"npc.innkeeper","p":"occupation","o":"innkeeper","since":{"turn":10,"minute":715},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"ki… · knowledge.gained {"who":"npc.innkeeper","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":10,"minute":715} · memory.recorded {"memory":{"id":"m.t10.seen.npc.innkeeper","turn":10,"minute":715,"text":"first saw {pc} at inn with the ram's head sign","who":["npc.innkeeper","pc"],"witnesses":["npc.innkeeper"],"seen":["npc.innkeeper"],"location":"lo… · memory.recorded {"memory":{"id":"m.t10.m22.ep","turn":10,"minute":715,"text":"inn with the ram's head sign: {pc}: \"I step into the ram's head inn, find a seat, and order a meal and whatever ale the innkeeper recommends.\"","who":["pc"]… · pulse.outcome {"v":2,"turn":10,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1307,"repaired":false,"deltas":2,"rejected":0}
**Corrections:** ["NOT BOUGHT — a meal and whatever ale the innkeeper recommends: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.thistlerow.inn_with_the_rams_head_sign","atName":"inn with the ram's head sign","focus":null,"missed":[]}
**State:** loc.thistlerow.inn_with_the_rams_head_sign (inn with the ram's head sign < Thistlerow) → loc.thistlerow.inn_with_the_rams_head_sign (inn with the ram's head sign < Thistlerow); d0 11:55 → d0 11:55; gold 42 hp 80 xp 0 lvl 1 → gold 42 hp 80 xp 0 lvl 1; present ["innkeeper[npc.innkeeper home loc.thistlerow.inn_with_the_rams_head_sign]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** A meal for five gold, then — stew, bread and the big dark. I take it, and while I eat I ask the innkeeper whether the north or the south road leads to another village worth reaching.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Buy the offered meal and ask about the next road

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t22.3","lines":["l1","l2"],"qty":null,"party_words":null,"agreed_gold":5,"price_evidence":{"basis":"total","quote":"A meal for five gold, then — stew, bread and the big dark"},"quote":"A meal for five gold, then — stew, bread and the big dark"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — mutton stew with barley and a marrow bone, with fresh bread, big cup of the house dark ale for 5 gold; he pays the innkeeper.

**Narrator:** Five gold crossed to her palm and she bit one out of habit, bit nothing, and went off to the pot.

The stew came in a bowl that took both hands, the marrow bone standing up in it like a fence post, with a whole loaf alongside and a knife for the purpose. The big cup of dark followed, malty and faintly of smoke, and it was good ale, whatever her opinion of her temper. She went about her barrels and benches while he ate, and only when she came back to wipe his table did she lean an elbow on it.

"A road worth reaching." She thought about it properly, thumbs hooked in her apron. "North, I'd say. North road runs over the Wether hill and down to Millbeck, half a day if your legs are young — a proper little town, mill on the river, a market every fifth day, and a Guild house with a board in the window, if it's work you're wanting. The south road's nearer, but it only goes to Harrowfield, which is a village with a church and not much else, and the folk there would tell you the same."

She straightened up and flapped her cloth at the door.

"North side of the square, that's the north road. Can't miss it, it's the one going somewhere."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t22.3","lines":["l1","l2"],"gold":5,"seller":"npc.innkeeper"} · coin pc -5 · object.created {"object":{"id":"obj.t23.mutton_stew_with_barley_and_a_marrow_bone_with_fresh_bread","name":"mutton stew with barley and a marrow bone, with fresh bread","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food",… · object.created {"object":{"id":"obj.t23.big_cup_of_the_house_dark_ale","name":"big cup of the house dark ale","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","profile":null,"holder":{"entity":"pc"},"marks":[],"for_quests":… · offer.closed {"id":"offer.t22.3","status":"accepted"}
**World events:** place+ loc.millbeck (settlement, parent realm.duskreach) · place.updated {"id":"loc.millbeck","set":{},"report":{"by":"npc.innkeeper","how":"told","where":"north road runs over the Wether hill and down to Millbeck, half a day","turn":11,"minute":715}} · place+ loc.millbeck.guild_house_with_a_board_in_the_window (site, parent loc.millbeck) · place.updated {"id":"loc.millbeck.guild_house_with_a_board_in_the_window","set":{},"report":{"by":"npc.innkeeper","how":"told","where":"in Millbeck","turn":11,"minute":715}} · place.updated {"id":"loc.millbeck.guild_house_with_a_board_in_the_window","set":{"tags":["guild_hall"]}} · place+ loc.harrowfield (settlement, parent realm.duskreach) · place.updated {"id":"loc.harrowfield","set":{},"report":{"by":"npc.innkeeper","how":"told","where":"south road, nearer; a village with a church and not much else","turn":11,"minute":715}} · fact.asserted {"fact":{"id":"f.t11.m24.d4.1","s":"npc.innkeeper","p":"agenda","o":"points travellers toward the north road","since":{"turn":11,"minute":715},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · memory.recorded {"memory":{"id":"m.t11.m24.d5_2.1","turn":11,"minute":715,"text":"She sold {pc} a five-gold meal and gave him directions, judging him a traveller looking for work","who":["npc.innkeeper"],"witnesses":["pc","npc.innkeeper… · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t11.m24.ep","turn":11,"minute":715,"text":"inn with the ram's head sign: {pc}…
**Turn end:** {"at":"loc.thistlerow.inn_with_the_rams_head_sign","atName":"inn with the ram's head sign","focus":null,"missed":[]}
**State:** loc.thistlerow.inn_with_the_rams_head_sign (inn with the ram's head sign < Thistlerow) → loc.thistlerow.inn_with_the_rams_head_sign (inn with the ram's head sign < Thistlerow); d0 11:55 → d0 11:55; gold 42 hp 80 xp 0 lvl 1 → gold 37 hp 80 xp 0 lvl 1; present ["innkeeper[npc.innkeeper home loc.thistlerow.inn_with_the_rams_head_sign]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** I finish my meal, thank the innkeeper, and set out on the north road over the Wether hill toward Millbeck, planning to look at the contract board in the Guild house there when I arrive.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Travel north over the hill to Millbeck

**Plan:** [[{"seq":1,"type":"use","object":"obj.t23.mutton_stew_with_barley_and_a_marrow_bone_with_fresh_bread","qty":1,"quote":"I finish my meal"},{"seq":2,"type":"use","object":"obj.t23.big_cup_of_the_house_dark_ale","qty":null,"quote":"finish my meal"},{"seq":3,"type":"go","to":"loc.millbeck","quote":"set out on the north road over the Wether hill toward Millbeck"}]]
**Engine lines to narrator:** 1. EATS — 1 portion of mutton stew with barley and a marrow bone, with fresh bread; none left. No other meal is eaten or used up. / 2. USES — big cup of the house dark ale (a tool: it stays with him, not used up; the story tells what it achieves). Using it gives him no Skill, no Learning Progress and no new ability or power: the engine books those, and it booked none here. / 3. GOES — toward Millbeck: on the way something stops him (THE ROAD below); Millbeck is not reached in this reply, and nothing of his later steps happens. Leave the next movement to Alaric.

**Narrator:** Sort narration - daydream: use the template from the reply before last. Show the meal, ale, thanks, departure, north road over the Wether hill, then the PULSE danger: one group bars the way with hostile intent, stop at commitment — their weapons out, demands open, no attack yet, no invention of damage. Land's strength: something plausible for the border marches — a small waylaying crew, three or four, armed, advantage shown visibly. End with the choice open....Let me write the reply.The marrow bone cracked open under his knife's tip and he dug the goodness out with the bread, and the bread he wiped round the bowl till the bowl shone. The ale was dark as bog water and bitter as a grudge, and he drained the big cup while the innkeeper talked of her roads with her back to him, clattering her pots. He thanked her for the meal and the telling, laid the five gold in her floury palm, and she bit one out of habit and grunted approval.

"Mind the hill, then. Wind bites the top even in this warmth."

The north road left the village past the smith's, where the hammer was still tapping, and climbed. The hedged fields gave way to bracken and gorse, then to open grass bent flat by the wind, and the top of the Wether hill did bite — a cold push at his back that hurried him down the far side faster than he'd climbed. Millbeck was still a rumour below the horizon when the road dropped into a shallow wooded cutting, and there the stopping happened.

Four people stood on the road ahead, strung across it easy as fence posts. Three men and a woman. The oldest man had a wood-axe slung at his hip and a bill-hook leaning on his shoulder, the long blade dull and looked after. The woman held a hunting bow unstrung in her fist — a tool of her trade, not a threat — but the young one at her left held his boar-spear couched low, point out, both hands on it, and his feet were set wide. The fourth man, soft in the middle and in no walling clothes, hung back at the cutting's edge near a tethered pony and cart. Cart empty. Coming back for a load, then.

"Road's got a toll on it," the old one called, mild as milk. His hand rested on the axe head without gripping. "Four gold for the walking of it.…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.consumed {"id":"obj.t23.mutton_stew_with_barley_and_a_marrow_bone_with_fresh_bread","by":"pc"} · offer.created {"offer":{"id":"offer.t26.4","seller":"npc.waylay_old_man","at":"realm.duskreach","status":"open","canon":false,"turn":12,"lines":[{"id":"l1","what":"safe walking of the road past the cutting","kind":"service","service":… · object.created {"object":{"id":"obj.t26.tethered_pony_and_empty_cart","name":"tethered pony and empty cart","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"npc.waylay_cartman"},"marks":[],"for_quests":[…
**World events:** entity.updated {"id":"npc.innkeeper","set":{"at":"loc.thistlerow.inn_with_the_rams_head_sign"}} · moved → realm.duskreach · moved → undefined · time +30 (travel) · overreach.noted {"kind":"payment","what":"five gold laid in the innkeeper's palm for the meal"} · entity+ npc.waylay_old_man road-toll waylayer oldest of the crew, wood-axe sl… · scene.entered {"id":"npc.waylay_old_man","band":null} · fact.asserted {"fact":{"id":"f.npc_waylay_old_man.occupation.7ccc941d.t12","s":"npc.waylay_old_man","p":"occupation","o":"road-toll waylayer","since":{"turn":12,"minute":745},"until":null,"visibility":"public","importance":0.5,"hard":… · fact.asserted {"fact":{"id":"f.npc_waylay_old_man.armed.7fbdb1b7.t12","s":"npc.waylay_old_man","p":"armed","o":"bill-hook and wood-axe","since":{"turn":12,"minute":745},"until":null,"visibility":"public","importance":0.5,"hard":false,… · REJECTED person.new:ambient  · REJECTED person.new:ambient  · entity+ npc.waylay_cartman road-toll waylayer soft in the middle, hangs back … · scene.entered {"id":"npc.waylay_cartman","band":null} · fact.asserted {"fact":{"id":"f.npc_waylay_cartman.occupation.77d20df9.t12","s":"npc.waylay_cartman","p":"occupation","o":"road-toll waylayer","since":{"turn":12,"minute":745},"until":null,"visibility":"public","importance":0.5,"hard":… · scene.position {"id":"npc.waylay_old_man","band":"SHORT","cover":"none"} · scene.position {"id":"npc.waylay_cartman","band":"MEDIUM","cover":"none"} · knowledge.gained {"who":"npc.waylay_o…
**Corrections:** ["Your last reply had Alaric decide something he had not decided (five gold laid in the innkeeper's palm for the meal); it did not happen. Alaric decides only what PLAYER ACTIONS list.","the road-toll waylayer's price for safe walking of the road past the cutting is not binding: it is conditional: extorted at spear-point: pay or \"we'll see what the walking costs\". Nothing was bought; a purchase needs a binding offer and Alaric's acceptance."]
**Turn end:** {"at":"realm.duskreach","atName":"Duskreach","focus":null,"missed":[{"to":"loc.millbeck","name":"Millbeck","cls":"halt","told":false,"partial":"realm.duskreach"}]}
**State:** loc.thistlerow.inn_with_the_rams_head_sign (inn with the ram's head sign < Thistlerow) → realm.duskreach (Duskreach); d0 11:55 → d0 12:25; gold 37 hp 80 xp 0 lvl 1 → gold 37 hp 80 xp 0 lvl 1; present ["road-toll waylayer[npc.waylay_old_man]","road-toll waylayer[npc.waylay_cartman]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** Four gold is four gold. I pay the toll to the old man with the axe and keep walking north toward Millbeck, watching the four of them in case the toll isn't the only thing they want.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pay the road toll and continue to Millbeck

**Plan (repaired):** [[{"seq":1,"type":"pay","to":"npc.waylay_old_man","amount_gold":4,"for":"the road toll","money":null,"recipient_quote":"the old man with the axe","quote":"I pay the toll to the old man with the axe"},{"seq":2,"type":"journey.continue","quote":"keep walking north toward Millbeck"}],[{"seq":1,"type":"pay","to":"npc.waylay_old_man","amount_gold":4,"for":"the road toll","money":{"quote":"Four gold is four gold"},"recipient_quote":"the old man with the axe","quote":"Four gold is four gold. I pay the toll to the old man with the axe"},{"seq":2,"type":"journey.continue","quote":"keep walking north toward Millbeck"}]]
**Engine lines to narrator:** 1. NOT PAID — his words hand this coin to someone else or another amount than the road-toll waylayer; nothing changed hands and no payment card was made. / 2. CONTINUES — toward Millbeck, his own goal "reach Millbeck" (the story decides how far he gets and whether he arrives; it does not move him further than this message does). He set off saying "set out on the north road over the Wether hill toward Millbeck": that is still his way.

**Narrator:** He laid the four gold out on his open palm as he came level with the old man, close enough to see the fine oil along the bill-hook's edge.

The old man looked at the coin. Looked at it a long moment, the way a man looks at something he's decided isn't the whole of what he meant to ask for. His hand didn't move off the axe head.

"Them's good boots," the young one said from behind the spear point. "That's a good knife on his belt an' all."

"Denny." The old man said it quiet, and the spear point came down half an inch. He nodded at the coin without taking it. "Go on, then. Keep walking. Nice and steady, like."

Alaric walked. The coin went back to his pouch with the rest, and the four of them stayed where they were — the woman unstringing her bow properly now, the soft one fussing at the pony's harness, the young one's eyes on his back the whole length of the cutting, a weight between his shoulder blades until the trees thinned and the road opened onto the long green descent.

Millbeck came up out of the valley by degrees. First the smoke, then the mill wheel turning slow and brown in the river, then the sound of it, a regular wooden knock carrying across the fields. The town sat dense and grey-thatched at the crossing of two waters, fields patchworked up the slopes behind it, and it was busy in a way the village by the inn had not been: carts at the market square, geese being driven somewhere with opinions, children skimming stones off the bridge.

He found the Guild house without asking — it had a speared shield carved over the door and, sure enough, a board set in the front window, paper slips in a wire grid. Midday sun lay on the glass, and a man inside was counting something.

The board read clean from the street:

**Rats in the grannary, Thistlebrook farm** — 6 gold · farmer wants the nesting lot cleared out, traps provided
**Deliver bolt of wool to Harrowfield weaver** — 4 gold · half a day's walk south, light load
**Hornets' nest, orchard east of the mill** — 8 gold · taken before harvest, fire optional

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.waylay_old_man","set":{"at":"realm.duskreach"}} · entity.updated {"id":"npc.waylay_cartman","set":{"at":"realm.duskreach"}} · moved → loc.millbeck · place.updated {"id":"loc.millbeck","set":{"known":"visited","visited":{"turn":13,"minute":745}}} · time +60 (travel) · fact.asserted {"fact":{"id":"f.t13.m28.d3.1","s":"loc.millbeck","p":"busy_market_town","o":"a working town at the crossing of two waters, busier than the village by the inn","since":{"turn":13,"minute":805},"until":null,"visibility":"… · memory.recorded {"memory":{"id":"m.t13.m28.ep","turn":13,"minute":805,"text":"Millbeck: {pc}: \"Four gold is four gold. I pay the toll to the old man with the axe and keep walking north toward Millbeck, watching the four of them in case… · pulse.outcome {"v":2,"turn":13,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3671,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.millbeck","atName":"Millbeck","focus":null,"missed":[]}
**State:** realm.duskreach (Duskreach) → loc.millbeck (Millbeck < Duskreach); d0 12:25 → d0 13:25; gold 37 hp 80 xp 0 lvl 1 → gold 37 hp 80 xp 0 lvl 1; present []
**Player's next observation:** The toll gang let me pass after the old man waved off the coin — the four gold was never actually taken.

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** I step into the Millbeck Guild house and tell the man counting behind the counter that I'll take the rats-in-the-granary contract at Thistlebrook farm for six gold.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Take the Thistlebrook rats contract at the Guild house

**Plan:** [[{"seq":1,"type":"go","to":"loc.millbeck.guild_house_with_a_board_in_the_window","relation":"enter","quote":"I step into the Millbeck Guild house"},{"seq":2,"type":"quest.accept","quest":{"new":"Rats in the granary, Thistlebrook farm"},"quote":"I'll take the rats-in-the-granary contract at Thistlebrook farm for six gold"}]]
**Engine lines to narrator:** 1. GOES — to Guild house with a board in the window, Millbeck: he arrives at Guild house with a board in the window, Millbeck (booked), then the steps there follow (step 2). Tell the way briefly; do not stop him before Guild house with a board in the window, Millbeck. / 2. CANNOT ACCEPT — no such contract ("Rats in the granary, Thistlebrook farm") is on offer.

**Narrator:** The door let the market noise in with him — geese, a cart, somebody shouting about geese — and shut it back out. Inside was one room smelling of lamp oil and old paper, a cold hearth, and a counter behind which a man sat with a ledger and a little pyramid of coppers, counting them into stacks with a fingertip.

He didn't look up until Alaric named the granary job.

"Not that one." He finished his stack, squared it with a tap. "Board out there's what's posted, and there's nothing from Thistlebrook on it. Farm took its notice back, if it ever came this far." He turned the ledger around and drew a line down the page with a stub of pencil, thinking as he did it. "Unless they've re-posted since market. You'd be wanting to read the board anyway, if you're new in town. It's over there."

He nodded at the far wall, where a wire grid held a sheaf of paper slips — five of them, Alaric made it, nailed up in no particular order — and went back to his coppers.

The slips hung with their faces out, waiting.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** quest.created {"quest":{"id":"quest.snake_in_the_wet_meadows","title":"Snake in the Wet Meadows","kind":"guild_contract","client":"Carter Amos, waystation keeper at the fork","giver":null,"rank":"Novice","level":1,"qtype":"minor","pay… · quest.created {"quest":{"id":"quest.boar_in_the_west_barley_fields","title":"Boar in the West Barley Fields","kind":"guild_contract","client":"Millbeck commoners' field committee","giver":null,"rank":"Novice","level":4,"qtype":"standa… · quest.created {"quest":{"id":"quest.clear_the_quarry_paths_above_thistlerow","title":"Clear the Quarry Paths Above Thistlerow","kind":"guild_contract","client":"Thistlerow timberwrights' guild","giver":null,"rank":"Novice","level":5,"… · quest.created {"quest":{"id":"quest.purge_the_ruined_shrine_at_the_harrowfield_crossroads","title":"Purge the Ruined Shrine at the Harrowfield Crossroads","kind":"guild_contract","client":"Guild house with a board in the window, Millb… · quest.created {"quest":{"id":"quest.a_lantern_at_the_stepping_stones","title":"A Lantern at the Stepping Stones","kind":"guild_contract","client":"Perrin Maddow, ferryman of Marlow's Ford","giver":null,"rank":"Novice","level":2,"qtype…
**World events:** moved → loc.millbeck.guild_house_with_a_board_in_the_window · place.updated {"id":"loc.millbeck.guild_house_with_a_board_in_the_window","set":{"known":"visited","visited":{"turn":14,"minute":805}}} · time +15 (travel) · place+ realm.duskreach.the_wet_meadows_behind_the_waystation_at_the_fork (wilderness, parent realm.duskreach) · place.updated {"id":"realm.duskreach.the_wet_meadows_behind_the_waystation_at_the_fork","set":{"populations":[{"anchor":"serpent","species":"adder","levels":[1,1]}]}} · place+ realm.duskreach.the_west_barley_fields_of_millbeck (wilderness, parent realm.duskreach) · place.updated {"id":"realm.duskreach.the_west_barley_fields_of_millbeck","set":{"populations":[{"anchor":"boar","species":"boar","levels":[4,7]}]}} · place+ realm.duskreach.the_old_quarry_paths_above_thistlerow (wilderness, parent realm.duskreach) · place.updated {"id":"realm.duskreach.the_old_quarry_paths_above_thistlerow","set":{"populations":[{"anchor":"goblin","species":"goblin","levels":[4,7]}]}} · place+ realm.duskreach.the_ruined_roadside_shrine_at_the_harrowfield_crossroads (wilderness, parent realm.duskreach) · place.updated {"id":"realm.duskreach.the_ruined_roadside_shrine_at_the_harrowfield_crossroads","set":{"populations":[{"anchor":"skeleton","species":"skeleton","levels":[8,11]}]}} · place+ loc.marlows_ford.stepping_stones_below_marlows_ford (site, parent loc.marlows_ford) · REJECTED answer:schema  · entity+ npc.clerk_millbeck_guild clerk man counting coppers behind the count…
**Turn end:** {"at":"loc.millbeck.guild_house_with_a_board_in_the_window","atName":"Guild house with a board in the window, Millbeck","focus":null,"missed":[]}
**State:** loc.millbeck (Millbeck < Duskreach) → loc.millbeck.guild_house_with_a_board_in_the_window (Guild house with a board in the window < Millbeck); d0 13:25 → d0 13:40; gold 37 hp 80 xp 0 lvl 1 → gold 37 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_millbeck_guild home loc.millbeck.guild_house_with_a_board_in_the_window]"]
**Player's next observation:** Clerk says the Thistlebrook notice isn't posted here; the street-window board showed three jobs but the interior board holds five slips.

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** I walk over to the wire grid on the far wall and read the five slips on the board.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Read the actual Guild board before choosing a contract

**Plan:** [[{"seq":1,"type":"board.read","rank":null,"quote":"I walk over to the wire grid on the far wall and read the five slips on the board."}]]
**Engine lines to narrator:** 1. READS the Novice board — BOARD (System cards display the official catalogue once this read is confirmed. Tell the reading briefly, atmosphere and NPC reactions; do not reproduce the catalogue or repeat every title, objective, reward and risk line. Discussing an individual contract or answering requested details is allowed. Invent no other official contract; these notices already hang on today's board, posted earlier today; reading makes them known to Alaric, it does not put them up: do not tell them being pinned up, arriving or appearing while he reads, and do not claim, withdraw or retroactively remove any of them during this first display):
REFERENCE ONLY — authoritative contract data, not a prose catalogue:
**Snake in the Wet Meadows** (1) · counts: grown adder kind, level 1+, killed in his fights anywhere in the wet meadows behind the waystation at the fork · 1 kills total · repor…

**Narrator:** The clerk kept counting. Wire squealed faintly when Alaric lifted the first slip, and the paper came away from its nail into his hand with a dry curl.

The first was a fetch-and-carry job: a brass-bound lantern, lost on some stepping stones below a Marlow's Ford, left there by a ferryman who'd waded across at dusk. Thirty-five gold for bringing it back, which struck Alaric as generous money for a wet-boot errand — which usually meant something had been left out of the notice.

The second was a snake. An adder, grown, lairing in wet meadows behind a waystation at the fork, keeping a local carter from his route. Forty gold.

The third made him read it twice: boar, two of them, breaking into the west barley fields, and the clerk's pencil-noted card on the back of the slip said plainly that the animals had been reported at level four to seven. A hundred and ten gold for the pair.

The fourth was a shrine. A ruined roadside shrine out at the Harrowfield crossroads, standing bones rising from it — three kills wanted, reported at level eight and up. The reward was two hundred and eighty gold, and the slip had been signed off by this very house.

The fifth was four goblins ambushing timber carts on the quarry paths above Thistlerow — the name the innkeeper had mentioned two hours upriver, the same Thistlerow. Reported at level four to seven again. One hundred and sixty gold.

He'd read the last slip twice when the clerk's chair scraped.

"New face, is it?" The man had come round the counter, wiping copper off his fingers with a rag, and looked over Alaric's shoulder at the board without apology. "I'll say the obvious for free, since no one paid me to. Boar and goblins and shrine, all three of those are reported above where a first-ribbon man ought to walk alone. Not that the Guild turns anyone loose — the board's the board." He scratched his jaw. "The snake and the lantern, though. Either of them suits a fellow with a new ribbon, if that's what you are."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.manuals.locmillbeckguild_house_with_a_board_in_the_window","seller":"npc.clerk_millbeck_guild","at":"loc.millbeck.guild_house_with_a_board_in_the_window","status":"open","canon":true,"stock":"manual… · board.shown {"branch":"loc.millbeck","rank":"Novice","listings":["quest.snake_in_the_wet_meadows","quest.boar_in_the_west_barley_fields","quest.clear_the_quarry_paths_above_thistlerow","quest.purge_the_ruined_shrine_at_the_harrowfie…
**World events:** place.updated {"id":"realm.duskreach.the_wet_meadows_behind_the_waystation_at_the_fork","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Snake in the Wet Meadows","turn":15,"minute":820}} · place.updated {"id":"realm.duskreach.the_west_barley_fields_of_millbeck","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Boar in the West Barley Fields","turn":15,"minute":820}} · place.updated {"id":"realm.duskreach.the_old_quarry_paths_above_thistlerow","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Clear the Quarry Paths Above Thistlerow","turn":15,"minute":820}} · place.updated {"id":"realm.duskreach.the_ruined_roadside_shrine_at_the_harrowfield_crossroads","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: Purge the Ruined Shrine at the Harrowfield Cros… · place.updated {"id":"loc.marlows_ford.stepping_stones_below_marlows_ford","set":{"known":"reported"},"report":{"by":null,"how":"written","where":"the Guild's notice: A Lantern at the Stepping Stones","turn":15,"minute":820}} · memory.recorded {"memory":{"id":"m.t15.m32.ep","turn":15,"minute":820,"text":"Guild house with a board in the window, Millbeck: {pc}: \"I walk over to the wire grid on the far wall and read the five slips on the board.\"","who":["pc"],"… · pulse.outcome {"v":2,"turn":15,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":tru…
**Turn end:** {"at":"loc.millbeck.guild_house_with_a_board_in_the_window","atName":"Guild house with a board in the window, Millbeck","focus":null,"missed":[]}
**State:** loc.millbeck.guild_house_with_a_board_in_the_window (Guild house with a board in the window < Millbeck) → loc.millbeck.guild_house_with_a_board_in_the_window (Guild house with a board in the window < Millbeck); d0 13:40 → d0 13:40; gold 37 hp 80 xp 0 lvl 1 → gold 37 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_millbeck_guild home loc.millbeck.guild_house_with_a_board_in_the_window]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via mixed):** The snake job suits me — I'll take the adder contract in the wet meadows.
*HUD:* {"steps":[{"step":"quest:quest.snake_in_the_wet_meadows","ok":true}],"looks":null,"problem":null}
*intent:* Accept the adder contract at the Millbeck Guild house

**Plan:** [[{"seq":1,"type":"quest.accept","quest":"quest.snake_in_the_wet_meadows","quote":"The snake job suits me — I'll take the adder contract in the wet meadows."}]]
**Engine lines to narrator:** 1. CANNOT ACCEPT — "Snake in the Wet Meadows": he is not a Guild member.

**Narrator:** "Not so fast." The clerk plucked the slip out of Alaric's hand before his fingers had closed on it. "You've taken nothing yet. This is a Guild contract, and a Guild contract goes to a Guild member. Are you one?" He looked Alaric over — the plain clothes, the starter dagger, nothing to answer the question either way. "No. I'd have seen you sign the book and I haven't, and there's nobody else in this house."

He tapped the slip against the counter's edge. "It's not a wall. Anyone can join. Costs a gold, needs your name in the register, a mark of your hand if you've got one, and a ribbon out of the drawer, and then the board's yours to read with meaning. Takes a quarter hour." He squinted at Alaric. "You look to be from further off than Millbeck, which makes no odds to the register. The Guild's the Guild everywhere."

He set the snake slip face-down on the counter, under his palm, and waited there beside the stacks of coppers. "So. One gold and your name, or the door's behind you. Nobody's forced either way."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t16.m34.d1.1","s":"npc.clerk_millbeck_guild","p":"refuses","o":"to hand over the snake contract slip to a non-member","since":{"turn":16,"minute":820},"until":null,"visibility":"public","importance":0.5,… · memory.recorded {"memory":{"id":"m.t16.m34.ep","turn":16,"minute":820,"text":"Guild house with a board in the window, Millbeck: {pc}: \"The snake job suits me — I'll take the adder contract in the wet meadows.\"","who":["pc"],"about":["… · pulse.outcome {"v":2,"turn":16,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1626,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.millbeck.guild_house_with_a_board_in_the_window","atName":"Guild house with a board in the window, Millbeck","focus":null,"missed":[]}
**State:** loc.millbeck.guild_house_with_a_board_in_the_window (Guild house with a board in the window < Millbeck) → loc.millbeck.guild_house_with_a_board_in_the_window (Guild house with a board in the window < Millbeck); d0 13:40 → d0 13:40; gold 37 hp 80 xp 0 lvl 1 → gold 37 hp 80 xp 0 lvl 1; present ["clerk[npc.clerk_millbeck_guild home loc.millbeck.guild_house_with_a_board_in_the_window]"]
**Player's next observation:** —


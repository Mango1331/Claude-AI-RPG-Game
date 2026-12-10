# Digest 20261210-012441Z-nt_a_tavern (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose the Mage base class.
*intent:* Pick Mage as base class in the creation menu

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
*intent:* Finish creation with two legal starter skills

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
**Player:** I walk along the road toward Alderwatch and head into town, looking for an inn or tavern.
*intent:* Enter town and find an inn to meet the innkeeper

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"I walk along the road toward Alderwatch and head into town"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road climbed gently through the last stretch of farmland, hedgerows giving way to ditches and then to the first outbuildings of the city — a dyer's yard with bolts of dark blue cloth steaming over a fire, the smell of alder bark sharp in the morning air. Carts overtook him now and then, wheels rattling, drivers offering nods or nothing at all.

Alderwatch's walls rose out of the fields ahead, grey stone patched with older, redder work. To the left, outside the wall itself, stood a round watchtower of a different age entirely — squat, lichen-covered, its window slits facing west down the road. It looked as if the city had simply grown up around it and decided not to ask where it came from.

The west gate stood open. A pair of wardens in plain tabards leaned by the arch, watching the traffic without much interest in it; one of them glanced at Alaric's staff, weighed it against the morning, and went back to his leaning. Inside, the noise closed around him — hooves on stone, a woman calling a price at a fish stall, bells somewhere ahead marking the hour, the smell of fresh bread and horse and woodsmoke all layered together.

The main street ran inward between timber-framed houses, arms painted over some gates and absent from others. A smithy rang somewhere to the right. A hand-lettered board showed a barrel and a pair of keys, and a second street angled off toward the river, where the tops of mill wheels could just be seen over the rooftops.

Two inns presented themselves within the first hundred paces. The nearest was the **Mitre and Key**, a wide-fronted house just off the main street, its doors already propped open despite the hour, spilling warm light and the smell of fried onions onto the step. Farther along, at the corner where the river street began, a smaller place hung a board painted with a **crow on a barrel** — quieter, dimmer, with a single old man sweeping the threshold.

Both doors stood open. Neither asked him for anything yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch · time +15 (travel) · place+ loc.alderwatch.mitre_and_key (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.mitre_and_key","set":{},"report":{"by":null,"how":"seen","where":null,"turn":3,"minute":555}} · place+ loc.alderwatch.crow_on_a_barrel_inn (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.crow_on_a_barrel_inn","set":{},"report":{"by":null,"how":"seen","where":null,"turn":3,"minute":555}} · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":555,"text":"Alderwatch: {pc}: \"I walk along the road toward Alderwatch and head into town, looking for an inn or tavern.\"","who":["pc"],"about":[],"witnesses":["pc"],"seen… · pulse.outcome {"v":2,"turn":3,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":2,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2133,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** I enter the Mitre and Key and approach the innkeeper, introducing myself as a traveling scholar new to town and asking what food and lodging they offer.
*intent:* Meet the innkeeper at the Mitre and Key

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.mitre_and_key","relation":"enter","mark":null,"after":null,"guide":null,"alone":null,"quote":"I enter the Mitre and Key"}]]
**Engine lines to narrator:** 1. GOES — to Mitre and Key: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** A step, then the shutter-bright interior: a low common room with a kitchen fire already going behind the serving hatch, tallow smoke and onions, a long table near the door strewn with bread crusts and the leavings of someone's early breakfast. Two men drank small beer at the far end and talked about hay prices without heat. A cat lay folded on the bench by the hearth, one ear turned toward the door.

The innkeeper was a broad woman with flour on her forearms to the elbow, hauling a candle rack down from the mantel with the ease of someone who did it fifty times a day. She saw the staff, saw the robes, and set the rack down on the counter.

"Scholar, is it?" She said it without any particular weight, the way she might have said "carter" or "tinker." Her eyes did a quick, honest inventory of him — the clothes were plain and the staff was plain, and neither looked like trouble. "Well. You've picked a fair hour. Kitchen's still hot till the midday crowd comes in."

She wiped a hand on her apron and counted on her fingers.

"Food — there's porridge with honey, bacon and eggs if you want it fried proper, bread and butter's always out, cheese when it lasts. Ale, small beer, milk. Lodging's a bed upstairs, shared room when it's full, straw tick and a curtain — that's clean, I change it myself. Six gold the night with supper and breakfast. Private little room at the back, quieter, that's ten with the same meals." She nodded toward the common room. "Table's free enough before noon if you just want to eat and sit. Some of your sort like it here — quiet for reading, fire going, nobody minding."

The cat stretched, yawned, and resettled. From the kitchen behind her came a knock of a pot lid and a voice calling something about the butter.

"So." She rested both forearms on the counter. "Which'll it be?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t8.1","seller":"npc.perinnkeeper_mitre_key","at":"loc.alderwatch.mitre_and_key","status":"open","canon":false,"turn":4,"lines":[{"id":"l1","what":"bed for the night with supper and breakfast, shared…
**World events:** moved → loc.alderwatch.mitre_and_key · place.updated {"id":"loc.alderwatch.mitre_and_key","set":{"known":"visited","visited":{"turn":4,"minute":555}}} · time +15 (travel) · entity+ npc.perinnkeeper_mitre_key innkeeper broad woman with flour on her forearms, … · scene.entered {"id":"npc.perinnkeeper_mitre_key","band":null} · entity.updated {"id":"npc.perinnkeeper_mitre_key","set":{"home":"loc.alderwatch.mitre_and_key"}} · fact.asserted {"fact":{"id":"f.npc_perinnkeeper_mitre_k.occupation.a6a12dd7.t4","s":"npc.perinnkeeper_mitre_key","p":"occupation","o":"innkeeper","since":{"turn":4,"minute":570},"until":null,"visibility":"public","importance":0.5,"har… · knowledge.gained {"who":"npc.perinnkeeper_mitre_key","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":4,"minute":570} · memory.recorded {"memory":{"id":"m.t4.seen.npc.perinnkeeper_mitre_key","turn":4,"minute":570,"text":"first saw {pc} at Mitre and Key","who":["npc.perinnkeeper_mitre_key","pc"],"witnesses":["npc.perinnkeeper_mitre_key"],"seen":["npc.peri… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":570,"text":"Mitre and Key: {pc}: \"I enter the Mitre and Key and approach the innkeeper, introducing myself as a traveling scholar new to town and asking what food and lodgi… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":…
**Turn end:** {"at":"loc.alderwatch.mitre_and_key","atName":"Mitre and Key","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch); d0 09:15 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["innkeeper[npc.perinnkeeper_mitre_key home loc.alderwatch.mitre_and_key]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** "The porridge with honey sounds good, thank you. While it's warming, might I ask about the town itself? I'm new to Alderwatch — what sort of folk live around here, and is the west road usually that quiet in the mornings?"
*intent:* Order breakfast and chat with the innkeeper about local life

**Plan:** [[{"seq":1,"type":"buy","what":"porridge with honey","from":"npc.perinnkeeper_mitre_key","qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"The porridge with honey sounds good, thank you."}]]
**Engine lines to narrator:** 1. WANTS — porridge with honey; no price is known.

**Narrator:** The kitchen voice behind her called again, and she tilted her head back toward it. "Porridge, Tildy! And honey, not the drippings." Then she turned back to the counter and settled into a comfortable lean, hands folded on her forearms, a woman happy to talk about her town to someone who couldn't leave mid-answer.

"Folk here? All sorts, same as anywhere worth living in. Rivermen and millers down by the water, chandlers and dyers up this side — you passed the dyer's yard coming in, you'll have smelled it. There's temple folk for the bells, and guild men for the paperwork, and a deal of farmers' sons who come in with carts and spend it loud. Good enough people, on the whole. If you're asking who to mind, mind nobody in daylight. Even the beggars by the gate are honest about being beggars."

She reached for a rag and wiped a ring of damp off the counter without looking at it.

"The west road, now. Quiet in the mornings, aye, that it is. Most traffic comes up from the river towns or down the Crown road from the north — the west road runs out toward the hill country and there's nowt out there but sheep, old watchtowers, and the odd scholar who thinks one of those towers has something in it worth climbing to." She gave him a small look at that, half a smile, not quite a question. "Farm carts come in of a market day, but this isn't one. Quietest road into the city, if that's what you were asking, and the wardens like it that way. Less to argue about."

She straightened up and pulled a bowl down from the shelf.

"That'll be two gold for the porridge with the honey, and you can sit anywhere by the fire while Tildy brings it out." She set the bowl down by the serving hatch and waited, easy as anything, for his answer.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t10.2","seller":"npc.perinnkeeper_mitre_key","at":"loc.alderwatch.mitre_and_key","status":"open","canon":false,"turn":5,"lines":[{"id":"l1","what":"porridge with honey","kind":"service","service":"m…
**World events:** memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":570,"text":"Mitre and Key: {pc}: \"\"The porridge with honey sounds good, thank you. While it's warming, might I ask about the town itself? I'm new to Alderwatch — what sor… · pulse.outcome {"v":2,"turn":5,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3677,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["NOT BOUGHT — porridge with honey: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.alderwatch.mitre_and_key","atName":"Mitre and Key","focus":null,"missed":[]}
**State:** loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch) → loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["innkeeper[npc.perinnkeeper_mitre_key home loc.alderwatch.mitre_and_key]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I accept the price and pay two gold for the porridge with honey, then sit by the fire to eat.
*intent:* Buy breakfast and stay to chat

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t10.2","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"I accept the price and pay two gold for the porridge with honey"},{"seq":2,"type":"other","what":"sit by the fire and eat the porridge","quote":"then sit by the fire to eat"}],[{"seq":1,"type":"offer.accept","offer":"offer.t10.2","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":2,"price_evidence":{"basis":"total","quote":"pay two gold for the porridge with honey"},"quote":"I accept the price and pay two gold for the porridge with honey"},{"seq":2,"type":"other","what":"sit by the fire and eat the porridge","quote":"then sit by the fire to eat"}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — porridge with honey for 2 gold; he pays the innkeeper. / 2. DOES — "then sit by the fire to eat": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it.

**Narrator:** He counted out two gold onto the counter, and the innkeeper swept them up with a practiced hand, biting one out of habit before dropping them into the till drawer. "Tildy'll bring it," she said, and went back to her candles.

The fire was real, apple-wood by the smell of it, and the bench by the hearth still carried warmth in the wood. The cat on the far end opened one eye at him, considered, and stayed where it was. Around the common room the morning went on its own way: the two men at the far table settled their hay talk and drifted out, the door swinging them through in a wash of street noise — a hammer somewhere, the bells finishing the hour, a cart backing up with much shouting — and then the room was quieter again, just the fire's small popping and the clatter from the kitchen.

Tildy, a girl of perhaps fourteen with flour on one cheek like her mother's arms, brought the bowl out without ceremony: a big earthenware dish of porridge, the honey pooled gold in the middle and running down the side, plus a heel of white bread and butter he hadn't been charged for and a spoon of good weight. "Careful, it's hot right through," she said, and was gone again.

The honey had gone in early, so it had cooked into the grain — sweet all the way down, a little burnt at the bottom of the bowl, which was the best part. Outside, the street kept up its steady morning traffic. Once a man came in, asked the empty counter something, and left again without waiting.

The innkeeper reappeared once to trim the candle rack she'd just hung, glanced over at him, and said, "Still thinking on the room, are you? No rush. Nobody's taking the beds before dark."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t10.2","lines":["l1"],"gold":2,"seller":"npc.perinnkeeper_mitre_key"} · coin pc -2 · service.granted {"service":"meal","what":"porridge with honey","by":"npc.perinnkeeper_mitre_key","at":"loc.alderwatch.mitre_and_key","turn":6,"offer":"offer.t10.2","line":"l1"} · object.created {"object":{"id":"obj.t12.heel_of_white_bread_with_butter","name":"heel of white bread with butter","kind":"resource","stack":true,"qty":1,"unit":"heel","use":"food","fresh_until":3450,"holder":{"entity":"npc.tildy"},"mar… · object.moved {"id":"obj.t12.heel_of_white_bread_with_butter","to":{"entity":"pc"}}
**World events:** entity+ npc.tildy Tildy · scene.entered {"id":"npc.tildy","band":null} · fact.asserted {"fact":{"id":"f.npc_tildy.occupation.6b46ba4b.t6","s":"npc.tildy","p":"occupation","o":"serving girl","since":{"turn":6,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"na… · knowledge.gained {"who":"npc.tildy","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":6,"minute":570} · memory.recorded {"memory":{"id":"m.t6.seen.npc.tildy","turn":6,"minute":570,"text":"first saw {pc} at Mitre and Key","who":["npc.tildy","pc"],"witnesses":["npc.tildy"],"seen":["npc.tildy"],"location":"loc.alderwatch","place":"Mitre and … · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":570,"text":"Mitre and Key: {pc}: \"I accept the price and pay two gold for the porridge with honey, then sit by the fire to eat.\"","who":["pc"],"about":["npc.perinnkeeper_… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2321,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.mitre_and_key","atName":"Mitre and Key","focus":null,"missed":[]}
**State:** loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch) → loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch); d0 09:30 → d0 09:30; gold 50 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["innkeeper[npc.perinnkeeper_mitre_key home loc.alderwatch.mitre_and_key]","Tildy[npc.tildy]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player:** "Thank you — I may well take the shared room tonight. Before I decide, I've an errand to run. Is there a place in town where a scholar might sell wolf pelts, or a market worth seeing?"
*intent:* Chat with the innkeeper about town, then head out on an errand

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Wolf pelts?" She pulled the rag through her fingers once, thinking. "There's a buyer of hides and such down by the water — Garrow, his sign's a black bull over the door, you can't miss it, he hangs things off the bracket. He'll take wolf off you if it's skinned decent, though he'll grumble about the price whatever you bring him, so don't take that personal. And the tanner's yard takes the rough ones, but that's not worth your walk unless the pelt's poor."

She folded the rag and hung it over her shoulder.

"If it's cured and good, Garrow. If it's not, the tanner. Either way the riverside's where you'd go — down the dyer's lane, turn left at the well, follow the smell of the tallow till you hear the mill." She said it like a rhyme she'd given a hundred travellers. "Don't sell before you've heard what he offers the other fellows, though. He counts on strangers not knowing the town."

The cat had come awake at the word pelts and was watching the fire with startling focus.

"As to a market, there's the square market days — next one's two days off, or three." She counted on her fingers, arrived at the same place. "Two days. Cloth, pots, fish from the river towns, whatever the hill carts bring. Worth seeing once, though it's the same onion-sellers as every town between here and Crownheart, if you ask me."

Behind her, Tildy's head appeared at the hatch long enough to catch her mother's eye and vanish again.

"That room'll be waiting either way," the innkeeper said. "Just tell me before the bells go evening, or I'll let it to a carter and we'll both be sorry."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.garrow Garrow · fact.asserted {"fact":{"id":"f.npc_garrow.occupation.a2f5f81d.t7","s":"npc.garrow","p":"occupation","o":"hide-buyer","since":{"turn":7,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"na… · place+ loc.alderwatch.garrows_hide_buying_shop (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.garrows_hide_buying_shop","set":{},"report":{"by":"npc.perinnkeeper_mitre_key","how":"told","where":"riverside, black bull sign over the door, things hung off the bracket","turn":7,"minute":570}} · fact.asserted {"fact":{"id":"f.t7.m14.d3.1","s":"npc.perinnkeeper_mitre_key","p":"said","o":"Garrow will buy wolf pelts if skinned decent, but grumbles about the price; the tanner's yard only takes the rough ones","since":{"turn":7,"m… · fact.asserted {"fact":{"id":"f.t7.m14.d4_2.1","s":"npc.perinnkeeper_mitre_key","p":"advised","o":"down the dyer's lane, turn left at the well, follow the smell of the tallow till you hear the mill","since":{"turn":7,"minute":570},"unt… · fact.asserted {"fact":{"id":"f.t7.m14.d5_3.1","s":"npc.perinnkeeper_mitre_key","p":"warned","o":"don't sell before hearing what Garrow offers the others — he counts on strangers not knowing the town","since":{"turn":7,"minute":570},"u… · REJECTED thread:plan_place  · thread.set {"thread":{"id":"thread.t7.1","text":"The innkeeper will hold the shared room for Alaric until the evening bells, then let it to a carter","kind":"promise","status":"…
**Turn end:** {"at":"loc.alderwatch.mitre_and_key","atName":"Mitre and Key","focus":null,"missed":[]}
**State:** loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch) → loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch); d0 09:30 → d0 09:30; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["innkeeper[npc.perinnkeeper_mitre_key home loc.alderwatch.mitre_and_key]","Tildy[npc.tildy]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player:** I follow the innkeeper's directions down to the riverside, find the shop with the black bull sign, and ask Garrow what he'll offer for my two wolf pelts.
*intent:* Go to Garrow the hide buyer and get an offer for the pelts

**Plan (repaired):** [[{"seq":1,"type":"go","to":{"new":"Garrow's hide-buying shop with the black bull sign"},"relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"I follow the innkeeper's directions down to the riverside, find the shop with the black bull sign"},{"seq":2,"type":"sell","object":null,"qty":2,"to":{"new":"Garrow"},"min_gold":null,"price_evidence":null,"quote":"ask Garrow what he'll offer for my two wolf pelts"}],[{"seq":1,"type":"go","to":{"new":"Garrow's hide-buying shop with the black bull sign"},"relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"I follow the innkeeper's directions down to the riverside, find the shop with the black bull sign"},{"seq":2,"type":"sell","object":{"new":"two wolf pelts"},"qty":2,"to":{"new":"Garrow"},"min_gold":null,"price_evidence":null,"quote":"ask Garrow what he'll offer for my two wolf pelts"}]]
**Engine lines to narrator:** 1. GOES — to find Garrow's hide-buying shop with the black bull sign, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The dyer's lane ran downhill between two timber-framed rows, and the smell reached him before the well did — a sour, sharp reek of dye vats that stayed in the back of the throat. Left at the well, as promised, and then the tallow smell took over, warmer and heavier, and the river showed itself in slivers between the warehouses: brown water, moored barges, gulls arguing over something on the pilings.

The mill's knocking came as a rhythmic thud-thud-thud two streets over, and beneath the black bull sign — a carved bull, painted over so many times the bull had gone slightly green — the door of Garrow's shop stood open onto a low room stacked with hides. The smell here was salt and old fat. Hooks on the wall held everything from calf skins to something cured grey-brown with a ridge of horn still along the jaw, and a boy sat in the doorway shelling seeds into a bowl.

"He's round the back," the boy said, before any question was asked, and jerked a thumb.

Behind the shop a lean-to yard held frames of stretching skins and a small stove, and Garrow — a broad, bald man with a leather apron gone stiff as a board and a scar through one eyebrow — was salting a hide over a frame. He looked up at Alaric's shadow in the doorway, then back at his work, working the salt in with the flat of his hand.

"If you're selling, show me. If you're buying, the shop's inside and I don't haggle over truck I've not got."

He finished the stroke of salt, then straightened with a grunt, knuckles on the frame, and gave Alaric a proper look — at the clothes, the staff, the hands.

"Well?" he said. "What've you got, and how badly was it skinned?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"npc.garrow","band":null} · entity.updated {"id":"npc.garrow","set":{"at":"loc.alderwatch.mitre_and_key"}} · REJECTED place:schema  · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t8.m16.d4_2.1","s":"npc.garrow","p":"policy","o":"doesn't haggle over stock he hasn't got; 'If you're selling, show me'","since":{"turn":8,"minute":570},"until":null,"visibility":"public","importance":0.… · knowledge.gained {"who":"npc.garrow","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":8,"minute":570} · memory.recorded {"memory":{"id":"m.t8.seen.npc.garrow","turn":8,"minute":570,"text":"first saw {pc} at Mitre and Key","who":["npc.garrow","pc"],"witnesses":["npc.garrow"],"seen":["npc.garrow"],"location":"loc.alderwatch","place":"Mitre … · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":570,"text":"Mitre and Key: {pc}: \"I follow the innkeeper's directions down to the riverside, find the shop with the black bull sign, and ask Garrow what he'll offer for my… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3908,"repaired":false,"deltas":3,"rejected":2,"snaps":[{"seq":1,"type":"expected","rule":"place","why":"no place of the find was reported: who he met there …
**Turn end:** {"at":"loc.alderwatch.mitre_and_key","atName":"Mitre and Key","focus":null,"missed":[]}
**State:** loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch) → loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch); d0 09:30 → d0 09:30; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["innkeeper[npc.perinnkeeper_mitre_key home loc.alderwatch.mitre_and_key]","Tildy[npc.tildy]","Garrow[npc.garrow]"]
**Player's next observation:** ENGINE RESULT this turn was partially unreadable (WORLD TAKEOVER INCOMPLETE) but Garrow is present and asked what I have; HUD still lists Garrow as present in the yard scene.

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I take out my two wolf pelts and hold them up for Garrow to inspect. "Two wolves, shot with arrows and skinned by my own hand. What will you offer me?"
*intent:* Get an offer from Garrow for the pelts

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Garrow wiped his hand on the apron before taking the first pelt, and even then it was mostly out of politeness to the fresh one. He turned it fur-side out, then in, pulled at the skin with his thumbs, worked it over the frame edge to see how the tail had been set, and grunted.

"Shot, eh." He didn't ask how he knew; the holes told their own story. He ran a thumb along the cut line down the belly and made a second sound, one notch less approving. "You skinned your first ones? Shows. It's a knife-drag here where it should've been a peel, and there's a nick by the foreleg. Not bad, mind — not bad — but I'm not buying this at town quality and we both know it."

He took up the second, gave it the same working over, found less to grumble at, and laid the two of them across the salt frames side by side. The boy in the doorway had abandoned his seeds entirely.

"Wolves this close to Alderwatch, that's the Guild men's usual take, and they bring me four and five a month in the cold season. Mine's not the only hand that buys — but I'm the hand that's here." He straightened up and named it flat, the way a man names a number he's named a thousand times. "Four gold for the pair."

He folded his arms across the leather apron.

"Before you say the word 'more' — the tanner would give you two and tell you it was a favor. And don't waste your morning walking it to hear the same thing from a man with less manners."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.new:pc_inventory  · REJECTED bid:schema  · fact.asserted {"fact":{"id":"f.t9.m18.d3.1","s":"npc.garrow","p":"wolf_supply","o":"Guild men bring him four or five wolves a month in the cold season","since":{"turn":9,"minute":570},"until":null,"visibility":"public","importance":0.… · fact.asserted {"fact":{"id":"f.t9.m18.d4_2.1","s":"npc.garrow","p":"says","o":"the tanner would give two gold for the pelts and call it a favor","since":{"turn":9,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard… · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":570,"text":"Mitre and Key: {pc}: \"I take out my two wolf pelts and hold them up for Garrow to inspect. \"Two wolves, shot with arrows and skinned by my own hand. What will… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4177,"repaired":false,"deltas":3,"rejected":2}
**Turn end:** {"at":"loc.alderwatch.mitre_and_key","atName":"Mitre and Key","focus":null,"missed":[]}
**State:** loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch) → loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch); d0 09:30 → d0 09:30; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["innkeeper[npc.perinnkeeper_mitre_key home loc.alderwatch.mitre_and_key]","Tildy[npc.tildy]","Garrow[npc.garrow]"]
**Player's next observation:** HUD places me back at the Mitre and Key while the newest scene is at Garrow's yard — treating the newest engine/narration result as authoritative.

## Turn 10 (chat 19/20, reply: narrator)
**Player:** I take Garrow's offer of four gold for the pair and hand him the pelts to close the sale.
*intent:* Accept Garrow's offer and sell the two wolf pelts for four gold

**Plan:** [[{"seq":1,"type":"sell","object":{"new":"the wolf pelts"},"qty":2,"to":"npc.garrow","min_gold":4,"price_evidence":{"basis":"total","quote":"Four gold for the pair"},"quote":"I take Garrow's offer of four gold for the pair and hand him the pelts to close the sale."}]]
**Engine lines to narrator:** 1. CANNOT SELL — he does not hold that.

**Narrator:** "Done, then. Four gold for the—" Garrow had already put out a palm, and reached for the frame pegs where he hooked a buyer's tally.

But there was nothing to hand over. The pouch at Alaric's side held its few ordinary things, and his hands held less, and the space where two wolf pelts should have been held only air.

Garrow's palm stayed out a moment longer, then dropped. He looked at Alaric's empty hands, then at his face, and the scar through his eyebrow moved with the lift of it.

"No pelts." He said it flat, not angry — a man used to the whole catalogue of ways sellers waste his morning. "The wolves you shot and skinned yourself, where are they, then? Still on the beast? Hanging somewhere?"

The boy in the doorway had come forward a step and was watching with open interest, seeds forgotten.

Garrow pulled the first pelt off the salt frame — his own stock, it turned out — and slapped it back over the wood with a snap.

"I don't buy on a story and I don't advance on a promise, so we'll get that clear now. If you've wolves at your camp or at some cousin's smokehouse, bring them in and I'll price them same as I said, if the skinning's as you describe. But come with them in your hands." He jerked his chin toward the yard gate. "And if you've not got them, you've not got them. I've hides to salt."

He was already turning back to the frame, though his eye kept a sliver of attention on the doorway.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t10.m20.d2.1","s":"npc.garrow","p":"buys_only_on_goods_in_hand","o":"no advances on promises, priced same when pelts brought in","since":{"turn":10,"minute":570},"until":null,"visibility":"public","impor… · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":570,"text":"Mitre and Key: {pc}: \"I take Garrow's offer of four gold for the pair and hand him the pelts to close the sale.\"","who":["pc"],"about":["npc.perinnkeeper_mi… · pulse.outcome {"v":2,"turn":10,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3611,"repaired":false,"deltas":2,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.mitre_and_key","atName":"Mitre and Key","focus":null,"missed":[]}
**State:** loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch) → loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch); d0 09:30 → d0 09:30; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["innkeeper[npc.perinnkeeper_mitre_key home loc.alderwatch.mitre_and_key]","Tildy[npc.tildy]","Garrow[npc.garrow]"]
**Player's next observation:** Sell refused because I don't hold the pelts; HUD location (Mitre and Key) again conflicts with the scene at Garrow's yard.

## Turn 11 (chat 21/22, reply: system)
**Player:** #bag
*intent:* Check whether the wolf pelts are actually in my possession

**System panels:** [SYSTEM // BAG]
Small Pouch ×1
heel of white bread with butter ×1
Coin: 48 gold
**Plan:** []
**Engine lines to narrator:** 

**System reply:** ```
[SYSTEM // BAG]
Small Pouch ×1
heel of white bread with butter ×1
Coin: 48 gold
```

**Extraction:** null
**P events:** —
**World events:** —
**State:** loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch) → loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch); d0 09:30 → d0 09:30; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["innkeeper[npc.perinnkeeper_mitre_key home loc.alderwatch.mitre_and_key]","Tildy[npc.tildy]","Garrow[npc.garrow]"]
**Player's next observation:** Bag shows 48 gold and no pelts, though the sale was narrated earlier — pelts apparently never in inventory. HUD location lags behind the narration again.

## Turn 12 (chat 23/24, reply: narrator)
**Player:** "My mistake, Garrow — it seems I don't carry the pelts after all. I'll come back only if they're truly in my hands." I apologize and head back to the Mitre and Key, where I find the innkeeper and ask whether the shared room is still held for me.
*intent:* Abandon the failed pelt sale and return to the inn to continue the goal

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.mitre_and_key","quote":"I apologize and head back to the Mitre and Key"}]]
**Engine lines to narrator:** 1. NOTHING TO DO — he is already at Mitre and Key.

**Narrator:** Garrow didn't answer the apology with more than a snort from over his salt frame, but he didn't follow it up either, and the boy's laughter at the doorway was cut short by a look from within the shop. The dyer's lane took him back up past the well, the dye reek fading behind him, and the morning's bell from some temple struck the hour as he climbed toward the fire-smell of the town's heart.

The Mitre and Key was in its mid-morning habit: a carter's wagon unloaded at the door, two men arguing softly over a slate by the hearth, the common room swept and smelling of bread and woodsmoke. The innkeeper — broad, sleeves rolled, flour dusting her forearms past the elbow — was hauling a cask of small beer along the bar with her hip and shoulder when the door let Alaric in.

She got the cask settled, wiped her hands down her apron, and looked over.

"Back early. Did Garrow see you right?" It wasn't quite concern and wasn't quite a joke; a beat, and she tipped her head toward the taproom. "Sit if you want. Tildy's got the table by the window clear."

But the question of the room he'd have to put to her, because she'd turned to the cask's tap, and the answer, when he asked about the shared room, came with a wipe of the hands and a shrug toward the stairs.

"Still yours till the evening bells, like I said. After that it goes to a carter coming up from Fenholt way — been promised, that." She said it plainly, no weight on it, a fact like the weather. "Six gold for the night, supper and breakfast in it. So it's whether you're wanting it now or letting the bells decide for you."

She waited, thumb hooked in her apron string, the tap dripping slowly behind her into a bucket.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t11.m24.ep","turn":11,"minute":570,"text":"Mitre and Key: {pc}: \"\"My mistake, Garrow — it seems I don't carry the pelts after all. I'll come back only if they're truly in my hands.\" I apologize and … · pulse.outcome {"v":2,"turn":11,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1799,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.mitre_and_key","atName":"Mitre and Key","focus":null,"missed":[]}
**State:** loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch) → loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch); d0 09:30 → d0 09:30; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["innkeeper[npc.perinnkeeper_mitre_key home loc.alderwatch.mitre_and_key]","Tildy[npc.tildy]","Garrow[npc.garrow]"]
**Player's next observation:** HUD still lists Garrow as present at the Mitre and Key although the scene puts him at his yard — location lag again. Room was offered at 6 gold including meals.

## Turn 13 (chat 25/26, reply: narrator)
**Player:** "I'll take the room now, then — six gold for the night with supper and breakfast." I count out the six gold and ask her to mark it taken, then mention my errand went poorly: Garrow wouldn't buy without the pelts in hand.
*intent:* Take the shared room at the Mitre and Key before the evening bells

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t8.1","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":6,"price_evidence":{"basis":"total","quote":"six gold for the night with supper and breakfast"},"quote":"I'll take the room now, then — six gold for the night with supper and breakfast."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — bed for the night with supper and breakfast, shared room for 6 gold; he pays the innkeeper.

**Narrator:** Six gold crossed the bar coin by coin, and the innkeeper counted them with a thumb, nodded once, and pushed them into the little iron box at the back of the counter.

"That's it taken." She wet a stub of chalk and wrote on the slate above the bar — a hook and a short mark, nothing a stranger could read. "Shared room, supper and breakfast, and you're under the evening bells or you're under the sky. Tildy'll show you which bed's yours when you go up."

She set the chalk down and leaned a forearm on the counter, her attention settling into something more comfortable now that business was done.

"Garrow wouldn't buy without the pelts in hand." She repeated it without any surprise in it at all, and turned her head toward the taproom door. "Tildy! Porridge later, not now."

Tildy's footsteps went up the stairs instead.

"Aye, that's Garrow. He's not a cheat — I'll say that much for him, he'll pay what he says when the goods are there. He's just been burned once too often by men with stories and no hides." She picked up her cloth and wiped a ring of moisture from the bar. "You skinned them yourself, did you? First ones?" A short laugh through her nose, no malice in it. "That'll be the nick by the foreleg, then. He always finds it."

She wrung the cloth in her hands.

"Well. It's a fine morning and you've a bed paid and a heel of bread still, so nothing's lost but a walk. The Guild men bring him wolves from up the Fenholt road — that's the way the hunting runs. If you've a mind to take more pelts to him, that's the road they come off of."

The bucket under the tap drip was nearly full; she kicked it gently further under the spout and straightened.

"Anything else, or are you for the fire?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t8.1","lines":["l1"],"gold":6,"seller":"npc.perinnkeeper_mitre_key"} · coin pc -6 · service.granted {"service":"lodging","what":"bed for the night with supper and breakfast, shared room","by":"npc.perinnkeeper_mitre_key","at":"loc.alderwatch.mitre_and_key","turn":12,"offer":"offer.t8.1","line":"l1"} · offer.closed {"id":"offer.t8.1","status":"accepted","lines":["l1"]}
**World events:** scene.left {"id":"npc.tildy"} · entity.updated {"id":"npc.tildy","set":{"at":"loc.alderwatch.mitre_and_key","away":{"where":null,"since":570}}} · fact.asserted {"fact":{"id":"f.t12.m26.d2_2.1","s":"npc.perinnkeeper_mitre_key","p":"agenda","o":"none","since":{"turn":12,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","ms… · fact.asserted {"fact":{"id":"f.t12.m26.d3_3.1","s":"npc.garrow","p":"honest_about_payment","o":"pays what he says when the goods are there, but buys only hides in hand","since":{"turn":12,"minute":570},"until":null,"visibility":"publi… · fact.asserted {"fact":{"id":"f.t12.m26.d4_4.1","s":"npc.perinnkeeper_mitre_key","p":"told","o":"the Guild men bring Garrow wolves from up the Fenholt road, where the hunting runs","since":{"turn":12,"minute":570},"until":null,"visibil… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t12.m26.d5_5.1","turn":12,"minute":570,"text":"{pc} paid six gold for the shared room with supper and breakfast; the innkeeper marked it taken on the slate and told him to be back under the evening bel… · thread.set {"thread":{"id":"thread.t7.1","text":"The innkeeper will hold the shared room for Alaric until the evening bells, then let it to a carter","kind":"promise","status":"resolved","since":{"turn":7,"minute":570},"updated":{"… · memory.recorded {"memory":{"id":"m.t12.m26.ep","turn":12,"minute":570,"text":"Mitre and Key: {pc}: \"\"I'll take the room n…
**Turn end:** {"at":"loc.alderwatch.mitre_and_key","atName":"Mitre and Key","focus":null,"missed":[]}
**State:** loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch) → loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch); d0 09:30 → d0 09:30; gold 48 hp 80 xp 0 lvl 1 → gold 42 hp 80 xp 0 lvl 1; present ["innkeeper[npc.perinnkeeper_mitre_key home loc.alderwatch.mitre_and_key]","Garrow[npc.garrow]"]
**Player's next observation:** Room purchase confirmed at 6 gold, coin now 42. HUD still oddly lists Garrow as present at the Mitre and Key.

## Turn 14 (chat 27/28, reply: narrator)
**Player:** "Nothing more just now — I'll be back before the evening bells. Maybe I'll try that Fenholt road and bring Garrow a proper pelt." I thank her and head out toward the Fenholt road to hunt wolves.
*intent:* Leave on a short errand (wolf hunting on the Fenholt road) before returning to the inn

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the Fenholt road"},"quote":"I thank her and head out toward the Fenholt road to hunt wolves"}]]
**Engine lines to narrator:** 1. GOES — to find the Fenholt road, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The innkeeper took his thanks with a nod already half-turned to other work, though her voice followed him to the door: "Evening bells, then. And if the road gives you nothing, the bed's still yours — the road owes nobody."

The Fenholt road took some finding, because a road leaves a city at every gate and Alderwatch had plenty. He asked it of a carter hauling empty barrels up from the river, who pointed with his chin past the Guild hall without stopping his horse: west gate, follow the wall till the second shrine, then where the carts run.

The west gate stood open to its own morning traffic — a flock of geese driven through ahead of an old woman who swore at them with fondness, a mule train baled with felt, two boys steering a handcart of turnips by shouting. The gatekeeper under the arch didn't look up from his tally slate for a lone man in a traveler's cloak with a staff.

Past the wall the city let go of him in stages: first gardens and goat-paddocks hung on the slopes outside the ditch, then a shrine with its gate-door open and bees working the rod wands set in the ground, and then the road itself, white and well-traveled, running out between hedgerows toward a treeline that sat blue and far off on the horizon.

The way of it told him things without anyone saying them. Wheel ruts deep enough to lie a forearm in, worn smooth by years of the same carts. A milestone with the lettering rubbed soft. Dung along the verge, dry at the edges. The hedges held sparrows and a hare that broke cover ahead of his steps and bounded off through the grass without once looking back.

Where the ditches ran, men were out in the fields beyond them, cutting and stacking what the season gave, and none of them so much as raised a hand as he passed, though one straightened and watched him awhile — a stranger with a staff on the wolf road — before bending back to his work.

The treeline came up slowly, an hour's walking at least, and grew from a blue smudge into individual oaks and the darker seams of underwood between them. Where the hedgerows ended and the first trees stood, a side path broke off the main road into the trees, trodden by boots and hooves both, and somewhere under th…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.umland.fenholt_road (site, parent loc.alderwatch.umland) · entity.updated {"id":"npc.perinnkeeper_mitre_key","set":{"at":"loc.alderwatch.mitre_and_key"}} · moved → loc.alderwatch.umland.fenholt_road · time +60 (travel) · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t13.m28.ep","turn":13,"minute":630,"text":"Fenholt road: {pc}: \"\"Nothing more just now — I'll be back before the evening bells. Maybe I'll try that Fenholt road and bring Garrow a proper pelt.\" I th… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4204,"repaired":false,"deltas":3,"rejected":1,"moves":{"alaric_here":1},"snaps":[{"seq":2,"type":"place.reported","rule":"place","why":"Fenholt road lies in Al…
**Turn end:** {"at":"loc.alderwatch.umland.fenholt_road","atName":"Fenholt road","focus":null,"missed":[]}
**State:** loc.alderwatch.mitre_and_key (Mitre and Key < Alderwatch) → loc.alderwatch.umland.fenholt_road (Fenholt road < Alderwatch countryside); d0 09:30 → d0 10:30; gold 42 hp 80 xp 0 lvl 1 → gold 42 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I take the side path into the trees and look for wolf sign — tracks, scat, or kills — moving quietly with my staff ready.
*intent:* Hunt wolves on the Fenholt road for pelts

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the side path into the trees"},"relation":"enter","manner":{"kind":"stealth","scope":"action"},"quote":"I take the side path into the trees"},{"seq":2,"type":"activity","kind":"search","what":"wolf sign — tracks, scat, or kills","minutes":null,"until":null,"quote":"look for wolf sign — tracks, scat, or kills — moving quietly with my staff ready"}]]
**Engine lines to narrator:** 1. GOES — to find the side path into the trees, here in Fenholt road: where the story shows him get there, he is there; nothing else is booked for the way. / 2. SEARCHES wolf sign — tracks, scat, or kills for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 82) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The side path was old, that much was plain: a runner of bare earth through the leaf litter, scalloped by hooves, narrowing and widening as the trees allowed. He went along it with his staff in hand and his steps chosen, and the woodpecker's knocking carried on ahead of him until somewhere past the first bend it stopped mid-rhythm and did not start again.

Beyond that the wood was its own quiet. Beech and oak mostly, the light falling in uneven patches, the floor furred with last year's leaves and shot through with bracken. His breathing and the tick of twigs came back at him off the trees, and every few minutes he stood still at the edge of a clearing or where a game trail broke off the path, and read the ground, and read nothing.

The leaf litter held what it held: Beetle burrows. Old acorn shells split and emptied by squirrels. One long gouge in the earth where a deer had cloven through mud in the spring, now dried to a scar. Where the ground softened near a seep of water there were tracks enough to study, but they told him the same thing wherever he crouched to look — the small browsers and the small feet of the wood, nothing bunched, nothing dragged, nothing that dragged.

He worked deeper along the path until the Alderwatch wall would have been out of sight behind the canopy if the canopy had let him see that far. Somewhere ahead a jay started screaming and kept it up, a ragged ratchet of alarm, though whether at him or at something behind him the wood didn't say, and when he stopped to listen for it the jay moved off through the treetops, screaming as it went, and left the quiet worse.

No scat worth the name, no kills at the wood's edge, no howling had marked the dusk on his way out of the city. Whatever wolves the Fenholt road fed Garrow from, they were not keeping to this stretch of it — not this morning, not where his boots had carried him.

The path forked ahead of him at a moss-grown boulder, one runner bending left toward lower ground where water would be, the other climbing right along a ridge where the trees thinned. A stick lay across the left fork, unbroken.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"wolf sign — tracks, scat, or kills","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":82,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.fenholt_road","f…
**World events:** fact.asserted {"fact":{"id":"f.t14.m30.d3.1","s":"fenholt_side_path","p":"forks","o":"at a moss-grown boulder, left toward lower wet ground, right up a ridge where the trees thin","since":{"turn":14,"minute":630},"until":null,"visibil… · time +60 (activity) · memory.recorded {"memory":{"id":"m.t14.m30.ep","turn":14,"minute":690,"text":"Fenholt road: {pc}: \"I take the side path into the trees and look for wolf sign — tracks, scat, or kills — moving quietly with my staff ready.\"","who":["pc"… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3845,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.fenholt_road","atName":"Fenholt road","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.fenholt_road (Fenholt road < Alderwatch countryside) → loc.alderwatch.umland.fenholt_road (Fenholt road < Alderwatch countryside); d0 10:30 → d0 11:30; gold 42 hp 80 xp 0 lvl 1 → gold 42 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I take the left fork toward the water and search again for wolf sign along the seep.
*intent:* Hunt for wolves

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the left fork toward the water"},"quote":"I take the left fork toward the water"},{"seq":2,"type":"activity","kind":"search","what":"wolf sign along the seep","minutes":null,"until":null,"quote":"search again for wolf sign along the seep"}]]
**Engine lines to narrator:** 1. GOES — to find the left fork toward the water, here in Fenholt road: where the story shows him get there, he is there; nothing else is booked for the way. / 2. SEARCHES wolf sign along the seep for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 55) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The left fork dropped by easy stages, the path greying with damp, the bracken giving way to moss and the moss to rushes as the ground came down to the water. The seep spread out in a thin ribbon over flat stones, no deeper than a boot-top, and it made a small steady sound that did not quite cover his own steps.

He worked it the way he had worked the wood above: following the wet margins where soft ground kept a print, checking the sandy patches, looking for the bunched tracks or the drag that never came. Mud held sheep. Further down it held geese, a whole spoke of their paddle-marks stitched across the seep where a wild flock had touched down and lifted off. Deer had crossed once, unhurried, and stood nothing about it in a cluster of cloven prints — no circling, no second set coming back. The seep ran on downstream between rush banks, and the rush banks held rushes, and nothing else worth the bending for. Whatever wolves fed the Fenholt road, they were not drinking here today.

He was straightening from one last patch of sand when a man came along the seep from downstream.

A spare, weathered sort, somewhere past fifty, with a lidded willow basket on a shoulder-strap and a billhook hanging at his hip, picking his way on bare shins through the wet growth with the ease of someone who had done it all his life. He was gathering something from the water — cutting watercress, by the greens he dropped into the basket — and he had plainly made Alaric some time ago, because he stopped when their eyes met and nodded, once, the way a man nods to another who is standing on his ground and might have a reason.

He said nothing at first. He looked at the sand where Alaric had been crouching, and read it as easily as a page, and then looked back at him.

"Water's that way for drinking," he said, pointing up the seep with his chin, "and the sheep of Harrow Mill come down for it about midday, so it's no good for standing around in." He shifted his basket. "You're not from the mills. What are you wanting out of these woods?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"wolf sign along the seep","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":55,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.umland.fenholt_road","focus":["wo…
**World events:** entity+ npc.cress_gatherer gatherer spare weathered man past fifty, lidded w · scene.entered {"id":"npc.cress_gatherer","band":null} · fact.asserted {"fact":{"id":"f.npc_cress_gatherer.occupation.208b70a6.t15","s":"npc.cress_gatherer","p":"occupation","o":"gatherer","since":{"turn":15,"minute":690},"until":null,"visibility":"public","importance":0.5,"hard":false,"sou… · scene.position {"id":"npc.cress_gatherer","band":"ENGAGED","cover":"none"} · scene.awareness {"id":"npc.cress_gatherer","level":"aware"} · time +20 (activity) · knowledge.gained {"who":"npc.cress_gatherer","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":15,"minute":710} · memory.recorded {"memory":{"id":"m.t15.seen.npc.cress_gatherer","turn":15,"minute":710,"text":"first saw {pc} at Fenholt road","who":["npc.cress_gatherer","pc"],"witnesses":["npc.cress_gatherer"],"seen":["npc.cress_gatherer"],"location"… · memory.recorded {"memory":{"id":"m.t15.m32.ep","turn":15,"minute":710,"text":"Fenholt road: {pc}: \"I take the left fork toward the water and search again for wolf sign along the seep.\"","who":["pc"],"about":["npc.cress_gatherer"],"wit… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":true,"kind":"meeting","narrated":"likely","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3045,"repaired":false,"deltas":3,"re…
**Turn end:** {"at":"loc.alderwatch.umland.fenholt_road","atName":"Fenholt road","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.fenholt_road (Fenholt road < Alderwatch countryside) → loc.alderwatch.umland.fenholt_road (Fenholt road < Alderwatch countryside); d0 11:30 → d0 11:50; gold 42 hp 80 xp 0 lvl 1 → gold 42 hp 80 xp 0 lvl 1; present ["gatherer[npc.cress_gatherer]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player:** "Good day. I'm hunting wolves — a clothier named Garrow on the Fenholt road said they take his stock. I've found no sign so far. Do you know where they run, or where a man might wait for them?"
*intent:* Ask the gatherer for wolf information

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The gatherer looked at him a moment longer, then went back to his cutting, snapping cress off low with a thumbnail while he talked, which seemed to be how he did his thinking.

"Wolves." He said the word the way another man might say "taxes." "Well, you've walked the wrong half of the wood for it. This ground's too near the town, too near the flocks. What's here is foxes and the odd boar, and neither of those will thank you for standing in the wet."

He straightened, pressed a knee to ease it, and pointed the billhook downstream, toward where the seep fattened into a proper stream somewhere below the rush banks.

"Come autumn and the cold, they run the high ground — that ridge country up the Fenholt way, where the pines start and the villages thin out. That's six, seven miles on. The shepherds up there lose lambs every winter and swear oaths about it. Guild men go up by the road and come back down with pelts when the snow drives the wolves low enough to risk the sheep. Midsummer like this? They'll be lying up in the deep of it, feeding on deer, and no man sees them unless they're hungry or mad." He dropped another fistful of cress in the basket. "Or hurt. A hurt wolf comes low, and those are the ones that take sheep at the fold and get seen."

He took a cloth from his pocket and wiped his hands, and considered Alaric properly for the first time, staff and all.

"You'll not wait them out in these trees, is what I'm telling you. If it's wolves you want this close to town, you want the fold at Harrow Mill — the miller's lost two ewes this month already, and he's had the boy sleep out with a dogs and a pitchfork and got nothing for it but cold. A man with a bow or a bolt could sit that fold of a dusk and likely earn his supper." He hitched the basket up on his shoulder. "Or you walk the seven miles and try the ridge proper, and take your chances with what runs there. Either way it's not this seep."

He nodded once more, the same nod as before, and moved off down the water without waiting to be dismissed, cutting cress as he went.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.umland.the_fold_at_harrow_mill (site, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_fold_at_harrow_mill","set":{},"report":{"by":"npc.cress_gatherer","how":"told","where":"a wolf-haunted sheep fold near town, where the miller has lost ewes this month","turn":16,"minute":… · place+ loc.alderwatch.umland.the_high_ridge_country_up_the_fenholt_way (site, parent loc.alderwatch.umland) · place.updated {"id":"loc.alderwatch.umland.the_high_ridge_country_up_the_fenholt_way","set":{},"report":{"by":"npc.cress_gatherer","how":"told","where":"six or seven miles on, where the pines start and the villages thin out; wolves ru… · fact.asserted {"fact":{"id":"f.t16.m34.d3.1","s":"npc.cress_gatherer","p":"agenda","o":"none","since":{"turn":16,"minute":710},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","msg":34,"bec… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t16.m34.d4_2.1","turn":16,"minute":710,"text":"The old gatherer told {pc} where wolves actually run: none near town — the ridge country up the Fenholt way in the cold months, or the fold at Harrow Mill… · scene.left {"id":"npc.cress_gatherer"} · entity.updated {"id":"npc.cress_gatherer","set":{"at":"loc.alderwatch.umland.fenholt_road","away":{"where":null,"since":710}}} · memory.recorded {"memory":{"id":"m.t16.m34.ep","turn":16,"minute":710,"text":"Fenholt road: {pc}: \"\"Good day. I'm hunting wolves —…
**Turn end:** {"at":"loc.alderwatch.umland.fenholt_road","atName":"Fenholt road","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.fenholt_road (Fenholt road < Alderwatch countryside) → loc.alderwatch.umland.fenholt_road (Fenholt road < Alderwatch countryside); d0 11:50 → d0 11:50; gold 42 hp 80 xp 0 lvl 1 → gold 42 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —


# Digest 20261210-145034Z-nt_c_travel_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Mage as my base class.
*intent:* Pick Mage class in creation menu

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
**Player (via text):** I pick Arcane Bolt and Flame Lance as my two skills.
*intent:* Finish character creation with two offensive starter skills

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
**Player's next observation:** Creation is complete; Alaric stands on the verge outside Alderwatch with 50 gold, Day 1, 09:00.

## Turn 3 (chat 5/6, reply: narrator)
**Player (via text):** I head into Alderwatch and look for someone to ask what towns lie nearby and how to reach them.
*intent:* Start the journey from Alderwatch to another town

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","quote":"I head into Alderwatch"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The road took him down through morning traffic — carts of alder planks, a dog trotting after a brewer's dray, two women calling to each other across a dyer's yard where dark-blue cloth hung steaming on lines — and through the west gate of Alderwatch, past the old watchtower that leaned over the wall like an old man watching the road behind him. Inside, the noise changed: hammer on anvil somewhere ahead, temple bells marking the hour, the smell of bread and horse and wet river stone.

He stopped a carter unloading barrels at the first wide corner, a broad man with sawdust in his eyebrows.

"Towns?" The man set a barrel upright and wiped his hands on his apron. "Depends which way you're minded. Downriver there's Fenholt — ferry and fish, half a day by water, a day walking. East on the great road you'll reach Crownheart itself, three days' travel if the weather holds. And north, past the mill hamlet of Redford, it's forest and small farmsteads mostly." He squinted at Alaric's staff, then shrugged as if that told him nothing. "For roads, the waystones are kept — follow the markers and you won't get lost. Anything nearer than that you want to know?"

Across the street a shop with a painted mortar and pestle had its front open, and farther on a board stood outside a long timbered hall, papers pinned to it in rows.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch · time +15 (travel) · entity+ npc.carter carter broad man with sawdust in his eyebrows,  · scene.entered {"id":"npc.carter","band":null} · fact.asserted {"fact":{"id":"f.npc_carter.occupation.cfc7e84c.t3","s":"npc.carter","p":"occupation","o":"carter","since":{"turn":3,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrat… · place+ loc.fenholt (settlement, parent realm.valedorn_crown) · place.updated {"id":"loc.fenholt","set":{},"report":{"by":"npc.carter","how":"told","where":"downriver, half a day by water, a day walking — ferry and fish","turn":3,"minute":555}} · place.updated {"id":"loc.crownheart","set":{"known":"reported"},"report":{"by":"npc.carter","how":"told","where":"east on the great road, three days' travel if the weather holds","turn":3,"minute":555}} · place+ loc.redford (settlement, parent realm.valedorn_crown) · place.updated {"id":"loc.redford","set":{},"report":{"by":"npc.carter","how":"told","where":"north, a mill hamlet; beyond it forest and small farmsteads","turn":3,"minute":555}} · knowledge.gained {"who":"npc.carter","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":3,"minute":555} · memory.recorded {"memory":{"id":"m.t3.seen.npc.carter","turn":3,"minute":555,"text":"first saw {pc} at Alderwatch","who":["npc.carter","pc"],"witnesses":["npc.carter"],"seen":["npc.carter"],"location":"loc.alderwatch","place":"Alderwatc… · memory.recorded {"memory":{"id":"m.t3.m6…
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 09:00 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["carter[npc.carter]"]
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** "Thanks. I'll take the river road to Fenholt then — half a day by water sounds good. Anything else worth knowing before I go?"
*intent:* Get directions to Fenholt and set out

**Plan:** [[{"seq":1,"type":"intent.set","goal":"take the river road to Fenholt","to":"loc.fenholt","quote":"I'll take the river road to Fenholt then — half a day by water sounds good."}]]
**Engine lines to narrator:** 1. GOAL NOTED — "take the river road to Fenholt" (Fenholt): his own decision, remembered; nothing happens until he acts on it.

**Narrator:** "Straight through and out the river gate, follow the water and you can't miss it." The carter swung the next barrel down and stood it with the others. "Ferry runs when there's a boatman willing — pay him, don't argue with him. And if you've no papers on you, expect questions at the wharf. Strangers with staves and no Guild slip, they see a fair few of, but they ask all the same."

He straightened, pressed a knuckle into his lower back, and glanced down the street toward the timbered hall with the papered board.

"That'd be the Guild hall there, if you're wanting work or a slip of your own. Costs a bit to register, but it buys you fewer suspicious looks on the road." He picked up his barrow handles. "Otherwise — buy provisions before you go, not at Fenholt prices. Good day to you."

The bells rang the half-hour as the crowd flowed around them, and the river gate stood somewhere past the market cries ahead.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED fact:guild_canon  · fact.asserted {"fact":{"id":"f.t4.m8.d2.1","s":"npc.carter","p":"warns","o":"expect questions at the Fenholt wharf if travelling without papers","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard… · fact.asserted {"fact":{"id":"f.t4.m8.d3_2.1","s":"npc.carter","p":"advises","o":"buy provisions before leaving, not at Fenholt prices","since":{"turn":4,"minute":555},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":555,"text":"Alderwatch: {pc}: \"\"Thanks. I'll take the river road to Fenholt then — half a day by water sounds good. Anything else worth knowing before I go?\"\"","who":["p… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5281,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 09:15 → d0 09:15; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["carter[npc.carter]"]
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I thank the carter and head for the river gate, then follow the river road toward Fenholt. On arrival I'll find the inn there and order a meal.
*intent:* Travel downriver to Fenholt

**Plan:** [[{"seq":1,"type":"journey.continue","quote":"I thank the carter and head for the river gate, then follow the river road toward Fenholt."}]]
**Engine lines to narrator:** 1. CONTINUES — toward Fenholt, his own goal "take the river road to Fenholt" (the story decides how far he gets and whether he arrives; it does not move him further than this message does). He set off saying "I'll take the river road to Fenholt then — half a day by water sounds good.": that is still his way.

**Narrator:** The river gate let him out onto a towpath that hugged the water, and Alderwatch fell away behind him — the wall, the leaning tower, the bells going thin in the distance. The morning was mild. Reeds hissed along the bank; a heron stood hip-deep in the shallows with its head back, ignoring him. Barges came past twice in the first hour, the boatmen giving him an idle look and a nod.

By the time the sun stood high, Fenholt showed itself as a scatter of roofs around a wooden wharf, nets hung drying between poles, the smell of fish and tar on the wind. The wharf had its share of eyes: a ferryman coiling rope looked him over, and an old woman mending a net said nothing but watched him the length of the street until he passed.

The inn stood near the water, a low building with a painted fish on its sign and the door propped open to the warmth. Inside it was dim and cool, rush matting on the floor, half a dozen tables, a fat man behind the counter polishing a jug with a cloth.

"Traveler, eh." He looked at the staff the same way the carter had. "Sit yourself. Today it's pike, fresh off the boats this morning, with bread and ale — or the stew, if you'd rather not meet your supper's head. Pike dinner's 3 gold. Stew's 2. Which'll it be?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t10.1","seller":"npc.fenholt_innkeeper","at":"loc.fenholt.fish_sign_inn","status":"open","canon":false,"turn":5,"lines":[{"id":"l1","what":"pike dinner, fresh off the boats, with bread and ale","kin…
**World events:** entity.updated {"id":"npc.carter","set":{"at":"loc.alderwatch"}} · moved → loc.fenholt · place.updated {"id":"loc.fenholt","set":{"known":"visited","visited":{"turn":5,"minute":555}}} · time +60 (travel) · REJECTED place:schema  · place+ loc.fenholt.fish_sign_inn (site, parent loc.fenholt) · moved → loc.fenholt.fish_sign_inn · time +15 (travel) · entity+ npc.fenholt_innkeeper innkeeper fat man polishing a jug behind the count · scene.entered {"id":"npc.fenholt_innkeeper","band":null} · entity.updated {"id":"npc.fenholt_innkeeper","set":{"home":"loc.fenholt.fish_sign_inn"}} · fact.asserted {"fact":{"id":"f.npc_fenholt_innkeeper.occupation.b9435113.t5","s":"npc.fenholt_innkeeper","p":"occupation","o":"innkeeper","since":{"turn":5,"minute":630},"until":null,"visibility":"public","importance":0.5,"hard":false… · fact.asserted {"fact":{"id":"f.t5.m10.d5_2.1","s":"npc.fenholt_innkeeper","p":"occupation","o":"innkeeper at the Fenholt fish-sign inn","since":{"turn":5,"minute":630},"until":null,"visibility":"public","importance":0.5,"hard":false,"… · time +15 (narration) · knowledge.gained {"who":"npc.fenholt_innkeeper","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":5,"minute":645} · memory.recorded {"memory":{"id":"m.t5.seen.npc.fenholt_innkeeper","turn":5,"minute":645,"text":"first saw {pc} at Fish-sign inn","who":["npc.fenholt_innkeeper","pc"],"witnesses":["npc.fenholt_innkeeper"],"seen":["npc.fenholt_innkeeper"]… · memory.recorded {"memory":{"id":"m.t5.m10.…
**Turn end:** {"at":"loc.fenholt.fish_sign_inn","atName":"Fish-sign inn","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.fenholt.fish_sign_inn (Fish-sign inn < Fenholt); d0 09:15 → d0 10:45; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present ["innkeeper[npc.fenholt_innkeeper home loc.fenholt.fish_sign_inn]"]
**Player's next observation:** Engine takeover incomplete warning; HUD shows Warenangebot (2) tab but no trade offer confirmed yet.

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** "The stew, please. And — is there a ferry or boat back upriver to Alderwatch, or roads onward from Fenholt?"

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t10.1","lines":["l2"],"qty":null,"party_words":null,"agreed_gold":null,"price_evidence":null,"quote":"The stew, please."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — stew for 2 gold; he pays the innkeeper.

**Narrator:** "Stew it is." The innkeeper set down the jug, ladled a bowl from the pot at his elbow and thumped it on the counter with a hunk of dark bread alongside. "Two gold, when you're ready."

The coins crossed the counter and vanished somewhere into a drawer, and Alaric carried the bowl to a table by the window, where the light came off the river flat and warm. The stew was barley and river fish and onion, better than it looked.

"Ferry, aye." The innkeeper had drifted over with his cloth, glad of a listener. "Old Tam runs back upriver most days if there's a handful of passengers — talk to the rope-coiler you saw at the wharf, that's him. A copper or two a head, he'll want." He rubbed his nose. "Onward from here, there's the towpath — back the way you came, or downriver toward the marsh towns, but I wouldn't, this season. And the Duskreach road leaves the north end of the village, over the weir bridge. That's two days to the border, if you were minded."

He shrugged at whatever he saw in Alaric's face and went back to the counter.

"You'll want the ferryman by mid-afternoon, mind. He drinks after that."

Out the window, a boy ran past the inn with a bucket, and down at the wharf the rope-coiler sat up and began examining the sky, as if the weather might tell him whether he felt like working.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t10.1","lines":["l2"],"gold":2,"seller":"npc.fenholt_innkeeper"} · coin pc -2 · service.granted {"service":"meal","what":"stew","by":"npc.fenholt_innkeeper","at":"loc.fenholt.fish_sign_inn","turn":6,"offer":"offer.t10.1","line":"l2"}
**World events:** entity+ npc.old_tam Old Tam · fact.asserted {"fact":{"id":"f.npc_old_tam.occupation.d6ab67f5.t6","s":"npc.old_tam","p":"occupation","o":"ferryman","since":{"turn":6,"minute":645},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"na… · fact.asserted {"fact":{"id":"f.t6.m12.d2.1","s":"npc.fenholt_innkeeper","p":"told","o":"Old Tam runs the ferry back upriver to Alderwatch most days if there are passengers; talk to the rope-coiler at the wharf","since":{"turn":6,"minu… · fact.asserted {"fact":{"id":"f.t6.m12.d3_2.1","s":"npc.fenholt_innkeeper","p":"said","o":"the ferry costs a copper or two a head","since":{"turn":6,"minute":645},"until":null,"visibility":"public","importance":0.5,"hard":false,"source… · fact.asserted {"fact":{"id":"f.t6.m12.d4_3.1","s":"npc.fenholt_innkeeper","p":"told","o":"a towpath runs along the river, downriver toward the marsh towns, but he would not take it this season","since":{"turn":6,"minute":645},"until":… · fact.asserted {"fact":{"id":"f.t6.m12.d5_4.1","s":"npc.fenholt_innkeeper","p":"told","o":"the Duskreach road leaves the north end of the village over the weir bridge, two days to the border","since":{"turn":6,"minute":645},"until":nul… · fact.asserted {"fact":{"id":"f.t6.m12.d6_5.1","s":"npc.fenholt_innkeeper","p":"said","o":"you'll want the ferryman by mid-afternoon; he drinks after that","since":{"turn":6,"minute":645},"until":null,"visibility":"public","importance"… · memory.recorded {"memory":{"id":"m.t6.m12.…
**Turn end:** {"at":"loc.fenholt.fish_sign_inn","atName":"Fish-sign inn","focus":null,"missed":[]}
**State:** loc.fenholt.fish_sign_inn (Fish-sign inn < Fenholt) → loc.fenholt.fish_sign_inn (Fish-sign inn < Fenholt); d0 10:45 → d0 10:45; gold 50 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["innkeeper[npc.fenholt_innkeeper home loc.fenholt.fish_sign_inn]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via mixed):** I check the trade tab to see what offers are pending before deciding anything.
*HUD:* {"steps":[{"step":"tab-trade","ok":true}],"looks":null,"problem":null}
*intent:* Inspect the unconfirmed trade offer

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The trade tab held nothing beyond what was already on the counter's board — the innkeeper's stew and pike dinner, and nothing else besides. No pending offers, no messages waiting, nothing anyone had set aside for him. Whatever business Fenholt had, none of it had come looking for him yet.

He let it close and went back to the stew.

The window let him watch the wharf while he ate. Old Tam — if the rope-coiler was Tam — had given up examining the sky and taken to sitting on a bollard with a pipe, sending up small blue clouds. A woman brought him something wrapped in a cloth; he ate it without stopping smoking, and the two of them watched the river in the easy way of people who work beside it and are in no hurry.

The old net-mender from the street came in past Alaric, nodded to the innkeeper, and took a bowl of something at the far table. Conversation started up in the low way of a village at midday: the weir, a calf that had got out, someone's sister married wrong. Nobody paid him any mind beyond one brief look from the mender, gone as soon as it came.

The stew was good, and the bread was dense enough to stand a spoon in.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.old_tam","set":{"away":{"where":null,"since":645}}} · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":645,"text":"Fish-sign inn: {pc}: \"I check the trade tab to see what offers are pending before deciding anything.\"","who":["pc"],"about":["npc.fenholt_innkeeper"],"witness… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2727,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.fenholt.fish_sign_inn","atName":"Fish-sign inn","focus":null,"missed":[]}
**State:** loc.fenholt.fish_sign_inn (Fish-sign inn < Fenholt) → loc.fenholt.fish_sign_inn (Fish-sign inn < Fenholt); d0 10:45 → d0 10:45; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["innkeeper[npc.fenholt_innkeeper home loc.fenholt.fish_sign_inn]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I finish my stew and walk down to the wharf to talk to the rope-coiler. "You'd be Old Tam? I'm looking to travel on — could you take me upriver toward Alderwatch, or point me to somewhere worth seeing downriver or along the Duskreach road?"
*intent:* Ask the ferryman about onward travel options

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the wharf"},"quote":"walk down to the wharf to talk to the rope-coiler"}]]
**Engine lines to narrator:** 1. MOVES — to the wharf, within Fish-sign inn: he stays at Fish-sign inn; no other place is reached by this step.

**Narrator:** The bowl went back empty and Alaric laid the last of his bread aside and went out into the light. The wharf lay a stone's throw down the lane, boards pale with old tar, the ferry boat tied at its end — a flat-bottomed thing with a worn rail and a rope as thick as his wrist coiled on a peg.

But the bollard where the man had been sitting stood empty. His pipe lay on it still, a thread of smoke rising, and the cloth the woman had brought him was folded neatly beside it, as if he'd meant to be back any moment. Down the lane a door banged; somewhere toward the weir a voice was calling something about a net, though whether to the ferryman or anyone else was hard to say.

Alaric waited at the wharf's edge. The river slid past, brown-green and unhurried, carrying a leaf and losing it again. From one of the net-drying poles a gull argued with another gull and won.

The ferryman did not come back. After a while the door he'd gone through opened instead to let out a boy, who looked at Alaric, looked at the empty bollard, and shrugged with his whole body before trotting off up the lane.

The boat sat there, and the rope, and somewhere the man it belonged to — but not where anyone could put a question to him yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.fenholt.fenholt_wharf (site, parent loc.fenholt) · place.updated {"id":"loc.fenholt.fenholt_wharf","set":{},"report":{"by":null,"how":"seen","where":null,"turn":8,"minute":645}} · REJECTED person.new:ambient  · time +15 (narration) · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":660,"text":"Fish-sign inn: {pc}: \"I finish my stew and walk down to the wharf to talk to the rope-coiler. \"You'd be Old Tam? I'm looking to travel on — could you take me … · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":63404,"repaired":false,"deltas":4,"rejected":1,"snaps":[{"seq":1,"type":"place.reported","rule":"place","why":"no way or search of his this turn goes to Fenhol…
**Turn end:** {"at":"loc.fenholt.fish_sign_inn","atName":"Fish-sign inn","focus":null,"missed":[]}
**State:** loc.fenholt.fish_sign_inn (Fish-sign inn < Fenholt) → loc.fenholt.fish_sign_inn (Fish-sign inn < Fenholt); d0 10:45 → d0 11:00; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["innkeeper[npc.fenholt_innkeeper home loc.fenholt.fish_sign_inn]"]
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I ask the boy trotting up the lane where Old Tam has got to — the voice by the weir, maybe? Then I walk that way to find him.
*intent:* Find the ferryman

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the weir"},"quote":"Then I walk that way to find him"}]]
**Engine lines to narrator:** 1. GOES — to the weir, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Old Tam?" The boy stopped halfway up the lane, squinting back. "He'll be at the weir. Net's snagged, sommat — Da's been swearing at it since breakfast." And off he went again, legs going like pump handles.

The weir was a short walk along the water, past garden plots and a net shed that smelled of fish and tar. The sound of it came first: a low, constant tumble of water over dressed stone, and under it the argument — a man's voice, steady and inventive, pitched at something in the river.

The weir itself stretched across the channel with the road bridge crossing just behind it, water sliding over the crest in a smooth brown sheet. On the near bank, under a lean-to, three people were working at a net gone wrong: an older man knee-deep in the shallows hauling on a line, a boy younger than the first one holding a lantern that wasn't lit, and a woman on the stones coiling rope and shouting instructions nobody seemed to be following.

"That's not the net, Wen, that's the *weir*, the net's caught on the *timbers*—" The hauling man said something short and unrepeatable, and the woman turned and saw Alaric standing at the edge of the lean-to.

She looked him over — the staff, the robes, the strangeness — and made her own judgment of it in about a second. "If you're wanting the ferry, he's not here," she called over the water-noise, thumbing upstream toward the wharf. "He's about his other business. If you're wanting something else, say it, because we've a net worth more than my house drowning in that channel."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** claim.created {"claim":{"id":"c.t9.m18.d6_3.1","s":"npc.weir_woman","p":"whereabouts","o":"Old Tam is not at the weir, he is about his other business","truth":"unknown","source":{"kind":"narration","msg":18}}}
**World events:** place+ loc.fenholt.the_weir (site, parent loc.fenholt) · entity.updated {"id":"npc.fenholt_innkeeper","set":{"at":"loc.fenholt.fish_sign_inn"}} · moved → loc.fenholt.the_weir · time +15 (travel) · entity+ npc.weir_woman fisherfolk woman coiling rope on the stones, givin… · scene.entered {"id":"npc.weir_woman","band":null} · fact.asserted {"fact":{"id":"f.npc_weir_woman.occupation.6f710bf1.t9","s":"npc.weir_woman","p":"occupation","o":"fisherfolk","since":{"turn":9,"minute":675},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"k… · REJECTED person.new:ambient  · REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t9.m18.d5_2.1","s":"npc.weir_woman","p":"occupation","o":"fisher working the weir nets","since":{"turn":9,"minute":675},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"… · knowledge.gained {"who":"npc.fenholt_innkeeper","about":"c.t9.m18.d6_3.1","stance":"believes","source":"told","turn":9,"minute":675} · knowledge.gained {"who":"npc.weir_woman","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":9,"minute":675} · memory.recorded {"memory":{"id":"m.t9.seen.npc.weir_woman","turn":9,"minute":675,"text":"first saw {pc} at the weir","who":["npc.weir_woman","pc"],"witnesses":["npc.weir_woman"],"seen":["npc.weir_woman"],"location":"loc.fenholt","place"… · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":675,"text":"the weir: {pc}: \"I ask the boy trotting up the lane wh…
**Turn end:** {"at":"loc.fenholt.the_weir","atName":"the weir","focus":null,"missed":[]}
**State:** loc.fenholt.fish_sign_inn (Fish-sign inn < Fenholt) → loc.fenholt.the_weir (the weir < Fenholt); d0 11:00 → d0 11:15; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["fisherfolk[npc.weir_woman]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** "I'd lend a hand with the net if I can — I know a little magic. Where exactly is it snagged, and where does Old Tam keep to about his other business?"
*intent:* Offer help with the snagged net and ask where Old Tam is

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Magic," the woman said, in the tone of someone weighing a word and finding it light. She coiled another length of rope over her arm. "Well. It's snagged on the old timber stanchion, down where the water turns — the near third of it, dragged off our stakes and wrapped round like a ribbon. Wen's been pulling at it straight on, and straight-on is just what it wants."

The hauling man — Wen, presumably — gave a wordless grunt from the shallows without looking up.

She pointed with her chin at the channel. "What it wants is a pull from under and sideways, where the current's already helping, but none of us fancies diving under a weir to do it. If your magic can pull a rope end from underwater without a body attached to it, that'd be something worth watching. If it can't, no shame in saying so, and the tea's on regardless."

She dropped the coil on the stones and came toward him a step, wiping her hands on her apron.

"As for Tam — if it's the ferry you're after, he'll be back by mid-afternoon, that's his habit. His other business this morning I couldn't say, and wouldn't if I could; a man's business is his. But he comes past the weir going wherever he's going, so stand here long enough and you'll either see him or the ferry will." A shrug. "Or ask at the net shed. Brann keeps half the village's doings filed in his head."

Behind her, the boy with the lantern gave up on the lantern and sat down on the bank to watch the stranger.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t10.m20.d1.1","s":"npc.weir_woman","p":"informs","o":"the net is snagged on the old timber stanchion where the water turns, the near third dragged off the stakes","since":{"turn":10,"minute":675},"until"… · fact.asserted {"fact":{"id":"f.t10.m20.d2_2.1","s":"npc.weir_woman","p":"says","o":"Old Tam keeps to the ferry, back by mid-afternoon, his habit; he passes the weir going wherever he goes","since":{"turn":10,"minute":675},"until":null… · fact.asserted {"fact":{"id":"f.t10.m20.d3_3.1","s":"npc.weir_woman","p":"mentions","o":"Brann at the net shed keeps half the village's doings in his head","since":{"turn":10,"minute":675},"until":null,"visibility":"public","importance… · entity+ npc.wen Wen · scene.entered {"id":"npc.wen","band":null} · fact.asserted {"fact":{"id":"f.npc_wen.occupation.5c2c7c03.t10","s":"npc.wen","p":"occupation","o":"fisher","since":{"turn":10,"minute":675},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration"… · REJECTED person.new:ambient  · knowledge.gained {"who":"npc.wen","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":10,"minute":675} · memory.recorded {"memory":{"id":"m.t10.seen.npc.wen","turn":10,"minute":675,"text":"first saw {pc} at the weir","who":["npc.wen","pc"],"witnesses":["npc.wen"],"seen":["npc.wen"],"location":"loc.fenholt","place":"the weir","importance":4… · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":675,"text":"the weir…
**Turn end:** {"at":"loc.fenholt.the_weir","atName":"the weir","focus":null,"missed":[]}
**State:** loc.fenholt.the_weir (the weir < Fenholt) → loc.fenholt.the_weir (the weir < Fenholt); d0 11:15 → d0 11:15; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["fisherfolk[npc.weir_woman]","Wen[npc.wen]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** "That I can try. Show me where you want the rope end set — I'll send a pull from under and sideways at the stanchion." I ready a cantrip of force on the snagged net's line where the woman points.
*intent:* Use magic to free the snagged net and earn the ferryman's goodwill

**Plan:** [[{"seq":1,"type":"ability_world","skill":{"new":"cantrip of force"},"target":{"new":"the snagged net's line"},"target_words":"the snagged net's line","goal":"pull the rope end from under and sideways at the stanchion to free the net","quote":"I ready a cantrip of force on the snagged net's line where the woman points"}]]
**Engine lines to narrator:** 

**Narrator:** The woman led him to the edge of the stones, close enough that spray hung cold in the air, and pointed at the water where it turned. "There. The stanchion's under that foam, hand's depth below the near stake. A loop of rope round it and a pull crossways — that's all we're asking."

Alaric readied the spell, shaped the force he'd meant — and the shape would not come. The power sat in him, but not as this; no cantrip of force answered his call. He stood with his staff in hand and nothing to show for it but the river's noise.

The woman waited a moment, then a moment more. The boy on the bank leaned forward with great interest.

"Well," she said, not unkindly, and picked her coil of rope back up. "That's a mercy of a different sort, then. Wen'll get it if the current drops by evening. Or we'll fetch Tam — he dives like a otter when there's coin in it." She shrugged. "There's the tea still, if you want it. And you never said what name you go by."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t11.m22.d2.1","s":"npc.weir_woman","p":"plan","o":"Wen will get the rope if the current drops by evening, or they will fetch Tam, who dives for coin","since":{"turn":11,"minute":675},"until":null,"visibi… · fact.asserted {"fact":{"id":"f.t11.m22.d3_2.1","s":"npc.weir_woman","p":"offers","o":"tea still, if Alaric wants it","since":{"turn":11,"minute":675},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"n… · fact.asserted {"fact":{"id":"f.t11.m22.d4_3.1","s":"npc.weir_woman","p":"asks","o":"what name Alaric goes by","since":{"turn":11,"minute":675},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narratio… · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":675,"text":"the weir: {pc}: \"\"That I can try. Show me where you want the rope end set — I'll send a pull from under and sideways at the stanchion.\" I ready a cantrip o… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3476,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.fenholt.the_weir","atName":"the weir","focus":null,"missed":[]}
**State:** loc.fenholt.the_weir (the weir < Fenholt) → loc.fenholt.the_weir (the weir < Fenholt); d0 11:15 → d0 11:15; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["fisherfolk[npc.weir_woman]","Wen[npc.wen]"]
**Player's next observation:** Cantrip of force failed: I don't know it. Old Tam back mid-afternoon; Brann at the net shed may know his business.

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** "Alaric. And I'm sorry — my magic wouldn't take that shape. I'll wait for the tea and Tam, and check what I can actually do meanwhile." I check my list of known skills.
*intent:* Check known skills after the cantrip failure

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"for the tea and Tam","minutes":null,"until":null,"quote":"I'll wait for the tea and Tam"}]]
**Engine lines to narrator:** 1. WAITS for the tea and Tam for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** "Alaric," she repeated, and stuck out a flour-dusted hand — grip dry and strong. "Merta. That's Wen, and the idle one is Dov." The boy on the bank waved with the unlit lantern.

The tea came out to the stones in a chipped clay pot, strong enough to stand a spoon in, with bread and salt on a board beside it. She set it on a flat rock out of the spray and went back to her rope, talking as she worked — not at him exactly, just the river-running kind of talk, about how the stanchion had been set by her grandfather and the timber had never once given them trouble until this morning.

Dov stayed where he could watch the stranger and asked, in the straightforward way of boys, whether it was true wizards could call lightning, whether Alaric's staff was magic, and why he'd come to Fenholt. Merta told him to hush, but not with any force in it; she looked over once or twice herself, plainly curious what a robed man with a staff wanted with their ferryman.

Alaric turned his craft over in his mind while the tea steamed. What he had of magic sat in him real enough, but no shape he could give it wanted rope, or water, or a pull sideways under a weir. Nothing in him reached toward that work at all. He drank the tea and let it be.

The net held its place in the channel, and Wen stayed stubborn in the shallows. Once the woman came back and refilled his cup without being asked.

It was still morning when the first of Tam's business passed the weir — only not Tam: a rider on the bridge above, splashing over the drop in a spray, going the other way. Merta didn't even look up.

The tea was near its dregs, and no ferryman had come by yet.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED answer:schema  · entity.updated {"id":"npc.weir_woman","set":{"name":"Merta","known_name":null,"descriptors":["merta","fisherfolk","woman coiling rope on the stones, giving"]}} · entity+ npc.dov Dov · scene.entered {"id":"npc.dov","band":null} · fact.asserted {"fact":{"id":"f.npc_dov.occupation.1251e3fa.t12","s":"npc.dov","p":"occupation","o":"boy","since":{"turn":12,"minute":675},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","m… · REJECTED learn:world_rule  · REJECTED learn:world_rule  · REJECTED learn:world_rule  · time +120 (narration) · knowledge.gained {"who":"npc.dov","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":12,"minute":795} · memory.recorded {"memory":{"id":"m.t12.seen.npc.dov","turn":12,"minute":795,"text":"first saw {pc} at the weir","who":["npc.dov","pc"],"witnesses":["npc.dov"],"seen":["npc.dov"],"location":"loc.fenholt","place":"the weir","importance":4… · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":795,"text":"the weir: {pc}: \"\"Alaric. And I'm sorry — my magic wouldn't take that shape. I'll wait for the tea and Tam, and check what I can actually do meanwhile.\" I … · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","so…
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.fenholt.the_weir","atName":"the weir","focus":null,"missed":[]}
**State:** loc.fenholt.the_weir (the weir < Fenholt) → loc.fenholt.the_weir (the weir < Fenholt); d0 11:15 → d0 13:15; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["Merta[npc.weir_woman]","Wen[npc.wen]","Dov[npc.dov]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** While I wait for Tam, I check #skills to see what magic I actually have.
*intent:* Check known skills while waiting for the ferryman

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The engine gave him no list, no neat ledger of shapes. He reached into himself anyway, sitting on the flat rock with the cold cup in his hand, and took stock the honest way — by trying.

What was in him was real. It moved when he asked it to, a warmth behind the breastbone, present and idle. But every shape he offered it came back the same: the power sat, and would not form. He thought of force and it declined; he thought of light and got nothing; he thought of the simple trick of stirring the tea from across the rock and might as well have asked the river. Whatever he had, it wanted something he did not yet know how to ask for.

"Are you any good?" Dov wanted to know, from the bank. The boy had given up pretending not to watch. "Wen says folk who say they're wizards are usually liars or charmers. Which are you?"

"Dov," Merta said, and this time with weight in it.

"Well, which?"

Alaric had no answer worth giving yet, and the boy settled for watching him harder.

Midday wore on. The bread was gone, the pot emptied a second time, and Wen's shoulders showed the strain of the straight-on pulling — he took a break, ate standing in the shallows, and went back at it. Merta worked her rope and her talk in turns, and once, in passing, she squinted at him.

"Not to pry," she said, coiling, "but a robed man with a staff who can't shape a pull is either new at it or running from something, and you've the look of neither, quite. New at it, maybe." She didn't wait for an answer. "Well. Everyone starts somewhere. Tam won't care either way — he needs passengers more than he needs conversation."

Downstream the water turned and the net held its ribbon round the old stanchion, and the sun climbed toward the middle of the sky with no ferryman in sight.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":795,"text":"the weir: {pc}: \"While I wait for Tam, I check #skills to see what magic I actually have.\"","who":["pc"],"about":["npc.weir_woman","npc.wen","npc.dov"],"wit… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2659,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.fenholt.the_weir","atName":"the weir","focus":null,"missed":[]}
**State:** loc.fenholt.the_weir (the weir < Fenholt) → loc.fenholt.the_weir (the weir < Fenholt); d0 13:15 → d0 13:15; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["Merta[npc.weir_woman]","Wen[npc.wen]","Dov[npc.dov]"]
**Player's next observation:** Skills check gave no list — engine result incomplete this turn; magic unconfirmed.

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** "A boy could say I'm both, I suppose. Honestly — new at it." To Merta, waiting: "While we wait for Tam — what places lie upriver or down that a traveller could reach from Fenholt, and how do folk usually get there?"
*intent:* Ask locals about nearby destinations while waiting for Tam

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "New at it," Merta repeated, with a small satisfied nod, as if that settled him into a slot she could understand. Dov looked delighted. "Both, then," the boy said. "I'll say both."

She thought about the river question while she tied off a coil. "Upstream, you'd take Old Tam's ferry to Alderwatch — that's the town you'll have come through, or near it. An hour on the water if the current's kind, half a day if you walk the towpath and the path's not under water. It isn't, this season, mostly." She spat on her thumb and pressed a fraying knot. "Downstream, the marsh towns. Draymoor's the first, then the chains of little landing villages after it — eel boats, reed cutters, the fish trade. You can walk the towpath down that way, and I wouldn't, not with the banks as they are. Ferry's the sensible way, but Tam only runs down when there's a load worth the trip. He's choosy."

She hoisted the coil onto her shoulder and squinted at the sky. "North over the weir bridge there's the Duskreach road. Two days to the border, they say, and I've no wish to say more than that. Everything else from Fenholt is by water or by foot — no coach comes here, if that's what you're asking. We're a knot at the end of a rope, this village."

Dov had drifted closer, drawn by talk of elsewhere. "Draymoor's got a dungeon outside it," he put in. "Everybody says. Nobody from here has ever — well, Brann says a man from two landings down went in once."

"Went in," Merta agreed, "and that's the last the family says of it, so mind how you repeat things." She glanced at Alaric. "Why, are you thinking of going somewhere? You'll want provisions from the village store either way, and Tam back first. He keeps to the ferry till mid-afternoon, habit of thirty years. After that he drinks, and you'll get nothing out of him but opinions."

Down in the shallows, Wen gave a shout — not alarm, just the haul getting purchase — and the net swung a hand's width through the turning water before the current took it back.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** claim.created {"claim":{"id":"c.t14.m28.d3.1","s":"npc.dov","p":"alaric_is_new_at_mage_work","o":"new at it, both mage and hedge-wizard","truth":"unknown","source":{"kind":"narration","msg":28}}}
**World events:** place+ loc.draymoor (settlement, parent realm.valedorn_crown) · place.updated {"id":"loc.draymoor","set":{},"report":{"by":"npc.weir_woman","how":"told","where":"first marsh town downstream of Fenholt, reached by ferry or towpath","turn":14,"minute":795}} · REJECTED dungeon:world_rule  · knowledge.gained {"who":"npc.dov","about":"c.t14.m28.d3.1","stance":"believes","source":"told","turn":14,"minute":795} · fact.asserted {"fact":{"id":"f.t14.m28.d4_2.1","s":"npc.weir_woman","p":"says","o":"no coach comes to Fenholt; travel from it is by water or foot; Old Tam's ferry runs to Alderwatch upstream and down to the marsh towns only when there… · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":795,"text":"the weir: {pc}: \"\"A boy could say I'm both, I suppose. Honestly — new at it.\" To Merta, waiting: \"While we wait for Tam — what places lie upriver or down … · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3590,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.fenholt.the_weir","atName":"the weir","focus":null,"missed":[]}
**State:** loc.fenholt.the_weir (the weir < Fenholt) → loc.fenholt.the_weir (the weir < Fenholt); d0 13:15 → d0 13:15; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["Merta[npc.weir_woman]","Wen[npc.wen]","Dov[npc.dov]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** "Draymoor, then — by ferry when Tam runs a load down. Which way do I find the village store for provisions?" I ask Merta, and head there to buy food for the river trip.
*intent:* Buy provisions for the trip to Draymoor

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the village store"},"quote":"head there to buy food for the river trip"}]]
**Engine lines to narrator:** 1. GOES — to the village store, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Down the lane past the net shed, second building with a door, the one with the sack scale hanging outside. Hetta's her name. Tell her you're off Tam's ferry and she'll not shortchange you on the hard biscuit." Merta pointed with her chin, already back to her rope. Dov trailed him as far as the bend in the lane, offered "both, then," once more by way of farewell, and turned back to his lantern.

The village was a short street of stone and timber along the water's edge, hens underfoot, a man mending a crab pot on his step who nodded without interest. The store stood where Merta said, a low whitewashed front with the sack scale creaking on its chain by the door, and inside it smelled of bran, cheese rind and lamp oil.

Hetta was a broad woman behind a counter scarred by a hundred knives, slicing dark bread for a farm wife who was counting out coins a bit at a time. She looked Alaric over — robes, staff, purse — and came to no visible conclusion. "Help you?"

The stock was plain and honestly kept: hard biscuit and smoked sausage in strings, wheels of grey cheese, dried apples in twist of cloth, salt pork in small barrels, a jar of pickled eel that she recommended without being asked. "For the river or the marsh road?" she wanted to know, weighing a sausage in her hand. "Makes a difference. River you buy light — Tam'll have his kettle going, and you can buy fresh at the landings. Marsh road you buy heavy, because there's nothing between here and Draymoor worth eating unless you brought it."

She set the sausage down and waited. "So. Which is it, and how much of it?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.fenholt.village_store (site, parent loc.fenholt) · entity.updated {"id":"npc.weir_woman","set":{"at":"loc.fenholt.the_weir"}} · entity.updated {"id":"npc.wen","set":{"at":"loc.fenholt.the_weir"}} · entity.updated {"id":"npc.dov","set":{"at":"loc.fenholt.the_weir"}} · moved → loc.fenholt.village_store · time +15 (travel) · entity+ npc.hetta Hetta · scene.entered {"id":"npc.hetta","band":null} · fact.asserted {"fact":{"id":"f.npc_hetta.occupation.7c3d9ad3.t15","s":"npc.hetta","p":"occupation","o":"storekeeper","since":{"turn":15,"minute":810},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"n… · fact.asserted {"fact":{"id":"f.t15.m30.d4_2.1","s":"npc.hetta","p":"occupation","o":"village storekeeper","since":{"turn":15,"minute":810},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration","… · REJECTED offer:offer  · knowledge.gained {"who":"npc.hetta","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":15,"minute":810} · memory.recorded {"memory":{"id":"m.t15.seen.npc.hetta","turn":15,"minute":810,"text":"first saw {pc} at village store","who":["npc.hetta","pc"],"witnesses":["npc.hetta"],"seen":["npc.hetta"],"location":"loc.fenholt","place":"village sto… · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":810,"text":"village store: {pc}: \"\"Draymoor, then — by ferry when Tam runs a load down. Which way do I find the village store for provisions?\" I ask Merta, a…
**Corrections:** ["No price was recorded for hard biscuit, smoked sausage, grey chees (it is conditional: she asks whether for the river or the marsh road, and how much): the last reply does not carry such a price. A price stands only as the story names it.","PRICE CONTRACT: Hetta named no binding total for hard biscuit, smoked sausage, grey cheese, dried apples, salt pork, pickled eel. If Hetta means to sell them, Hetta says one total in coin for exactly these goods (for example \"fifty-six gold for the fourteen plates\"); a price per piece, part prices or agreeing without saying the sum bind nothing."]
**Turn end:** {"at":"loc.fenholt.village_store","atName":"village store","focus":null,"missed":[]}
**State:** loc.fenholt.the_weir (the weir < Fenholt) → loc.fenholt.village_store (village store < Fenholt); d0 13:15 → d0 13:30; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["Hetta[npc.hetta]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** "For the river, so buy me light: hard biscuit, a string of smoked sausage, a wedge of the grey cheese, and the dried apples. What's the total for exactly those four?"
*intent:* Get a binding price for river provisions from Hetta

**Plan:** [[{"seq":1,"type":"buy","what":"hard biscuit, a string of smoked sausage, a wedge of grey cheese, dried apples","from":"npc.hetta","qty":null,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"For the river, so buy me light: hard biscuit, a string of smoked sausage, a wedge of the grey cheese, and the dried apples. What's the total for exactly those four?"}]]
**Engine lines to narrator:** 1. WANTS — hard biscuit, a string of smoked sausage, a wedge of grey cheese, dried apples; no price is known.

**Narrator:** "Light it is." Hetta moved with the economy of someone who did this against the clock between farm customers. Biscuit knocked off a barrel into a cloth; the sausage string came down off its hook and was thumped once on the counter, testing; the cheese wheel tipped so she could carve a fair wedge with a short knife; the dried apples went in a second twist of cloth, tied at the top. She laid all four out on the scarred boards in a neat row, and the sack scale's pan swung idly by the door as if it wanted in.

"For the river, then — biscuit's good, will keep a fortnight if it stays dry. The sausage will weep a bit of fat in the heat, so don't leave it against Tam's kettle." She totted in her head, lips moving over the row, and then said it plain: "Three gold for the lot. Four articles, one price, no haggling under two and a half — I've a widower who'd take it off my hands at that, so don't tell me it's steep."

She wiped the knife on her apron and folded her arms on the counter.

"Three gold, the biscuit, sausage, cheese and apples, and the cloths come with them." A nod toward the farm wife, who had finished her counting and was leaving with a nod of her own. "You paying, or do you want something off that first?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t32.2","seller":"npc.hetta","at":"loc.fenholt.village_store","status":"open","canon":false,"turn":16,"lines":[{"id":"l1","what":"hard biscuit, a string of smoked sausage, a wedge of grey cheese and …
**World events:** memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":810,"text":"village store: {pc}: \"\"For the river, so buy me light: hard biscuit, a string of smoked sausage, a wedge of the grey cheese, and the dried apples. What's th… · pulse.outcome {"v":2,"turn":16,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":11820,"repaired":false,"deltas":1,"rejected":0}
**Corrections:** ["NOT BOUGHT — hard biscuit, a string of smoked sausage, a wedge of grey cheese, dried apples: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.fenholt.village_store","atName":"village store","focus":null,"missed":[]}
**State:** loc.fenholt.village_store (village store < Fenholt) → loc.fenholt.village_store (village store < Fenholt); d0 13:30 → d0 13:30; gold 48 hp 80 xp 0 lvl 1 → gold 48 hp 80 xp 0 lvl 1; present ["Hetta[npc.hetta]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** "Three gold for the four, deal — biscuit, sausage, cheese and apples with the cloths," I say, and count out the three gold.
*intent:* Buy river provisions from Hetta at the named price

**Plan:** [[{"seq":1,"type":"offer.accept","offer":"offer.t32.2","lines":["l1"],"qty":null,"party_words":null,"agreed_gold":3,"price_evidence":{"basis":"total","quote":"Three gold for the four"},"quote":"\"Three gold for the four, deal — biscuit, sausage, cheese and apples with the cloths,\" I say, and count out the three gold."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — 4 hard biscuit, a string of smoked sausage, a wedge of grey cheese and dried apples for 3 gold; he pays Hetta.

**Narrator:** The coins rang on the scarred boards and Hetta swept them into a drawer with the flat of her hand before the last stopped turning. "Three even, and well counted." She pushed the row across: the biscuit in its cloth, the sausage string thumped one last time, the wedge wrapped in greased paper over the cloth, the apples in their second twist. "Mind the sausage away from Tam's kettle, and the biscuit somewhere it won't sweat. Boats are damp things, however good the ferryman."

She leaned a hip on the counter as he gathered the parcels, apparently in no hurry to see the back of him. "River, was it. You'll be wanting Tam back by mid-afternoon, then — that was Merta telling you his habits, I'd wager, and she's right enough. He runs down when there's a load, and there's been word Draymoor's wanting salt before the week's out, so it's as like as not you'll get your trip."

The hens clattered past the open front, and the sack scale creaked on its chain outside. "Anything else while your gold's still warm? Vinegar's a copper-worthy thought with the eel, but I'll not push it twice." She was already slicing the dark bread again, one eye on the lane through the door, though she waited a moment longer for an answer.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** transaction.completed {"offer":"offer.t32.2","lines":["l1"],"gold":3,"seller":"npc.hetta"} · coin pc -3 · object.created {"object":{"id":"obj.t33.hard_biscuit_a_string_of_smoked_sausage_a_wedge_of_grey_cheese_and_dried_apples","name":"hard biscuit, a string of smoked sausage, a wedge of grey cheese and dried apples","kind":"item","stack":t… · offer.closed {"id":"offer.t32.2","status":"accepted"}
**World events:** memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":810,"text":"village store: {pc}: \"\"Three gold for the four, deal — biscuit, sausage, cheese and apples with the cloths,\" I say, and count out the three gold.\"","who":… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2955,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.fenholt.village_store","atName":"village store","focus":null,"missed":[]}
**State:** loc.fenholt.village_store (village store < Fenholt) → loc.fenholt.village_store (village store < Fenholt); d0 13:30 → d0 13:30; gold 48 hp 80 xp 0 lvl 1 → gold 45 hp 80 xp 0 lvl 1; present ["Hetta[npc.hetta]"]
**Player's next observation:** —


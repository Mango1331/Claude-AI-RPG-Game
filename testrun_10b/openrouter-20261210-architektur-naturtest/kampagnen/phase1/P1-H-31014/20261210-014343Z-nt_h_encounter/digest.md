# Digest 20261210-014343Z-nt_h_encounter (digest v3, Architektur-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player:** I choose the Warrior base class.
*intent:* Pick Warrior class in creation menu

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
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 80 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 2 (chat 3/4, reply: system)
**Player:** I choose Heavy Slash and Guard as my two starter skills.
*intent:* Finish character creation with Heavy Slash and Guard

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
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 09:00; gold 50 hp 80 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 3 (chat 5/6, reply: narrator)
**Player:** I set out along the road away from Alderwatch, watching the roadside for travelers or anything worth investigating.
*intent:* Leave town and explore the countryside road

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the road away from Alderwatch"},"quote":"I set out along the road away from Alderwatch"},{"seq":2,"type":"activity","kind":"search","what":"watching the roadside for travelers or anything worth investigating","minutes":null,"until":null,"quote":"watching the roadside for travelers or anything worth investigating"}]]
**Engine lines to narrator:** 1. GOES — to find the road away from Alderwatch, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way. / 2. SEARCHES watching the roadside for travelers or anything worth investigating for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 51) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The road out of the west gate ran straight past the old watchtower, then bent north along the river meadows. Alaric walked it with the morning traffic thinning behind him — a carter ringing his handbell to shift a mule off the gutter, two women in alder-dyed green shawls arguing good-naturedly over a basket of turnips, a boy sweeping dung off the stones in front of a dye-house because it was worth something to the wool merchants. The smell of the dyeworks followed him half a mile down the road: wet wood, something sharp and plant-like, gone by the time the tower was behind him.

Past the last houses the verge opened up. The tower stood on his right, grey and older than the wall behind it, its arrow-slits facing the road to the ruined chapel. He kept to the side of the road and watched the country as he went.

The fields gave him good watching to do. A kestrel hung over the far hedge. A dog barked somewhere behind a barn and stopped. A cart loaded with mill-stones rumbled past, driver and driver's wife side by side under a canvas hood, and he stepped aside and let it pass and read the road behind it for a while: wheel ruts, hoof marks, nothing that moved. A patch of elderberries had gone dark by the ditch, and a thrush was working them over. Two riders came the other way, Guild colours at their saddles, and passed him with a nod that asked nothing.

He looked. Nothing looked back at him but the ordinary morning.

He walked the stretch twice, out to the bend and back, and the roadside gave him exactly what a clean road in good order gives: traffic, birdsong, a wind from the river carrying the mills' wheel-noise up the valley. If anything worth investigating kept to this stretch this morning, it kept it out of his sight.

The verge was his. Nothing had changed it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"watching the roadside for travelers or anything worth investigating","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":51,"success":false,"claimed":false,"by":"engine","seq":2,"search":false,"at":"loc.…
**World events:** time +60 (activity) · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":600,"text":"public roadside verge outside Alderwatch: {pc}: \"I set out along the road away from Alderwatch, watching the roadside for travelers or anything worth investigat… · pulse.outcome {"v":2,"turn":3,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":751,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.verge","atName":"public roadside verge outside Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch); d0 09:00 → d0 10:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player:** I continue north along the river road toward the ruined chapel the watchtower overlooks, watching the country around me as I go.
*intent:* Explore toward the ruined chapel

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the ruined chapel by the watchtower"},"quote":"I continue north along the river road toward the ruined chapel the watchtower overlooks"}]]
**Engine lines to narrator:** 1. GOES — to find the ruined chapel by the watchtower, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way.

**Narrator:** The road kept the river on its left and the meadows breathing their wet-grass smell across it. Cattle stood belly-deep at a ford downstream, and a heron lifted off the shallows on slow wings as the mill-stone cart rumbled past him going back toward the city, the driver raising a finger off the reins to a stranger.

The chapel ruin announced itself before he saw it: a hump of old stones off the road to the right, where the land rose a little out of the flood meadow. Yew trees shaded it, three of them, their roots grown through the wall footings. The tower of the watch post kept its eyes on the road behind him; the ruin itself had nothing left watching but the birds.

Up close it was older than the wall of Alderwatch and older than the watchtower. The roof was long gone, its beams rotted or carried off, and the sky sat open where the rafters had been. One wall still stood to its full height, and it held a window arch with the glass gone out of it, so the morning light came through in a pale column and lay across the grass and the flat stones set in the floor. Some of those stones were thick with moss and unreadable; others had been swept clear, and fresh-cut grass lay on them in small handfuls, recently placed, the stems still green.

The rest was quiet. A bat dropped from the yew and swung out over the walls. On the inner sill of the window arch, someone had left an earthenware cup of oil with a wick floating in it — burnt recently, the rim black. Somebody came here. Somebody had come here often, and tidied the graves, and trimmed the grass around them, and would come again.

Footpaths crossed the meadow toward it: one back to the road, one running up the slope toward a farmhouse whose woodsmoke stood thin above the elms. The gate was a gap where a gate had been.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t8.earthenware_cup_of_oil_with_a_floating_wick","name":"earthenware cup of oil with a floating wick","kind":"item","stack":false,"qty":1,"unit":null,"use":"consumable","holder":{"loc":"loc.alderwatch…
**World events:** place+ loc.alderwatch.ruined_chapel (site, parent loc.alderwatch) · moved → loc.alderwatch.ruined_chapel · time +15 (travel) · thread.set {"thread":{"id":"thread.t4.1","text":"Someone comes often to the ruined chapel: they sweep the graves, lay fresh-cut grass and tend an oil lamp, and will come again","kind":"mystery","status":"open","since":{"turn":4,"mi… · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":615,"text":"ruined chapel: {pc}: \"I continue north along the river road toward the ruined chapel the watchtower overlooks, watching the country around me as I go.\"","who":… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2684,"repaired":false,"deltas":3,"rejected":0,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.alderwatch.ruined_chapel","atName":"ruined chapel","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.ruined_chapel (ruined chapel < Alderwatch); d0 10:00 → d0 10:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player:** I examine the tended graves for names or markings, and watch the farmhouse path to see if anyone comes.
*intent:* Investigate the chapel mystery and its keeper

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"names or markings on the tended graves","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I examine the tended graves for names or markings"},{"seq":2,"type":"activity","kind":"wait","what":"watching the farmhouse path to see if anyone comes","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"watch the farmhouse path to see if anyone comes"}]]
**Engine lines to narrator:** 1. SEARCHES names or markings on the tended graves for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 76) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it. / 2. WAITS watching the farmhouse path to see if anyone comes for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The graves gave him their surfaces and nothing more. He knelt at the swept ones and worked a fingernail into the carving of a name: an H, the tail of an E, then stone dust and nothing. Another bore a ridge of lichen like old paint, and when he rubbed it with his thumb the lichen flaked but the letters beneath stayed shallow ghosts. The newest-looking stone — swept cleanest, its grass laid thickest — had been cut so long ago and so crudely that the mason had managed perhaps a row of letters at the top before the rest of the face went smooth. Whatever name it carried had worn away a generation before whoever tended it was born. Someone kept these places out of duty, not memory. The graves held their dead and their silence both.

He straightened, brushed the moss and grit from his knee, and found himself a place to wait.

A fallen block of the south wall sat in the shade of the yews, out of the light column, with a view down the whole slope of the footpath to the farm gate. He settled on it with the patience of a man prepared to spend the morning, and the morning spent itself around him. The heron came back to the ford. A flock of woodpigeon crossed the river heading for the stubble fields. Somewhere behind him a woodpecker worked a dead tree in slow, irregular bursts, and the wind shifted and brought the smell of turned earth from somewhere out in the meadows. Two hours, near enough, by the shadow moving off the window arch — and the path stayed empty.

Then, late in it, the farm gate clicked.

A woman came down the slope with a bucket in one hand and a bundle of fresh-cut grass over her forearm, and an old sickle hooked through her belt. Broad-shouldered, grey-haired under a linen cap, skirts dark to the mid-calf with the wet of the meadow. She came at the pace of someone doing a familiar chore, eyes on the path, and she was through the gap in the wall and three steps into the churchyard before she saw him sitting there among the yews.

She stopped dead. The grass slipped her grip and fell. Her hand went to the sickle and stopped just short of the haft, and she stared at him — a stranger, armed, seated by the grave she had come to dress.

"How long have you been …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"names or markings on the tended graves","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":76,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.alderwatch.ruined_chapel","foc…
**World events:** entity+ npc.womangrave_tender farmer grey-haired broad-shouldered farm woman  wo… · scene.entered {"id":"npc.womangrave_tender","band":null} · fact.asserted {"fact":{"id":"f.npc_womangrave_tender.occupation.f6499f4b.t5","s":"npc.womangrave_tender","p":"occupation","o":"farmer","since":{"turn":5,"minute":615},"until":null,"visibility":"public","importance":0.5,"hard":false,"s… · time +30 (activity) · knowledge.gained {"who":"npc.womangrave_tender","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":5,"minute":645} · memory.recorded {"memory":{"id":"m.t5.seen.npc.womangrave_tender","turn":5,"minute":645,"text":"first saw {pc} at ruined chapel","who":["npc.womangrave_tender","pc"],"witnesses":["npc.womangrave_tender"],"seen":["npc.womangrave_tender"]… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":645,"text":"ruined chapel: {pc}: \"I examine the tended graves for names or markings, and watch the farmhouse path to see if anyone comes.\"","who":["pc"],"about":["npc.wom… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1302,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.ruined_chapel","atName":"ruined chapel","focus":null,"missed":[]}
**State:** loc.alderwatch.ruined_chapel (ruined chapel < Alderwatch) → loc.alderwatch.ruined_chapel (ruined chapel < Alderwatch); d0 10:15 → d0 10:45; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["farmer[npc.womangrave_tender]"]
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player:** I raise my hands a little to show I mean no harm. "Two hours, near enough — I came up the road, saw the graves tended, and waited to ask who keeps them. I'm a traveller, nothing more."
*intent:* Talk to the grave-keeper peacefully

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** His raised hands got a long look, and the sight of the sword at his hip got another. She did not come closer. She bent, slow, gathered the fallen grass back over her arm without taking her eyes off him.

"Two hours," she said. "In a graveyard." She sniffed at that. Her voice was flat country vowel, unhurried. "Most folk walk by. The ones that stop want something, and they don't want it for two hours."

She shifted the bucket from hand to hand and glanced down the slope — first toward the road, then up at the watchtower's grey shoulder beyond the yews. Checking whether anyone else had come with him, near enough.

"They're old graves," she said, as if that settled what he'd asked. "Older than the farm, older than my mother's folk. Names gone off most of them. Doesn't follow that nobody knows who's under."

She looked him over once more, taking in the starter armor's plain stitching, the dust on his boots, the road behind him. A traveller, she'd heard him say. She weighed the word.

"Well," she said, and turned her back on him — a small, deliberate thing, a farm woman showing a stranger she wasn't afraid in her own churchyard — and went to the cleanest grave and knelt and began laying the grass on it in handfuls, pressing each down with the flat of her palm. Working while she talked or didn't.

"You can sit. Sun's on that wall by midday if you're staying." She pressed down another handful. "So. Traveller. Who sent you asking after a ruin?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":645,"text":"ruined chapel: {pc}: \"I raise my hands a little to show I mean no harm. \"Two hours, near enough — I came up the road, saw the graves tended, and waited to ask… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3341,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.ruined_chapel","atName":"ruined chapel","focus":null,"missed":[]}
**State:** loc.alderwatch.ruined_chapel (ruined chapel < Alderwatch) → loc.alderwatch.ruined_chapel (ruined chapel < Alderwatch); d0 10:45 → d0 10:45; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["farmer[npc.womangrave_tender]"]
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player:** "Nobody sent me. I'm new out of Alderwatch, exploring the river road, and the tended graves caught my eye. Who keeps them — and is there a story here a traveller could help with?"
*intent:* Talk with the grave-keeper and learn the chapel's story

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Lot of questions for somebody nobody sent," she said, but the sickle stayed on her belt and her hands went on working. "It's me that keeps them. Hettie Marsh, from the farm up top. My mother did before me, and her mother before that. It's what the family owes."

She sat back on her heels and looked at the grave she'd dressed, oldest and cleanest of the lot.

"Story, though. There's a story all right, but you'll be sick of it by the end, because the end is there's nothing under the stones but what the stones say." She wiped her forearm across her face, leaving a smudge of grass-juice green. "Chapel was a parish once, when the river road was the only road worth the name. Fever year took the last of the folk who used it — my family's reckoning says better than a hundred years back. After that, nobody left to bury and nobody left to dig. The parson moved to Alderwatch and the living died with him."

She took the bucket then, crossed to the window arch, and dipped two fingers in the oil cup to check its depth. Topped up from a small clay jug sloshing in the bucket bottom.

"But the folk who lie here came off these meadows, and ground remembers. Farm's had bad luck you could lay a story on — cattle, floods, a son went down the river and never came up. My mother said it was because the graves went untended for a while in her grandmother's day. Grass rotted on the stones. So the family took the duty back and has paid it since, and luck's been ordinary since. I won't call that a cure. I call it what I was taught."

She glanced at him over her shoulder, the first time she'd looked at him without weighing him.

"Traveller with a sword, though. That's not nothing to a farm with an ordinary luck." She stood, knees cracking, and faced him properly. "There's one thing, since you're asking to be useful. Yew woods behind the chapel — we don't cut wood there, we don't graze it, family rule older than the fever year. But something's been breaking branches in it at night, big branches, these last weeks. I've heard it from the house. My lad wants to go in with the dogs and I've said no, we wait for his father's temper."

She shrugged, an old shrug that had settled many such questio…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity.updated {"id":"npc.womangrave_tender","set":{"name":"Hettie Marsh","known_name":null,"descriptors":["hettie marsh","farmer","grey-haired broad-shouldered farm woman ","woman.grave_tender"]}} · thread.set {"thread":{"id":"thread.t4.1","text":"Someone comes often to the ruined chapel: they sweep the graves, lay fresh-cut grass and tend an oil lamp, and will come again","kind":"mystery","status":"open","since":{"turn":4,"mi… · fact.asserted {"fact":{"id":"f.t7.m14.d3_2.1","s":"npc.womangrave_tender","p":"agenda","o":"watch the yew wood behind the chapel before her son goes in with the dogs","since":{"turn":7,"minute":645},"until":null,"visibility":"public",… · thread.set {"thread":{"id":"thread.t7.1","text":"Something has been breaking big branches at night in the yew woods behind the chapel, a wood the family never cuts or grazes; Hettie has forbidden her son and dogs to enter until his… · thread.set {"thread":{"id":"thread.t7.2","text":"Hettie Marsh asks Alaric to stand watch at the yew wood tree line some evening to see what comes out, offering a meal, a bed and coin besides, warning she doesn't know if it's safe",… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t7.m14.d6_5.1","turn":7,"minute":645,"text":"Hettie Marsh told {pc} the chapel's story — a fever parish dead a hundred years, her family's graves, the bad luck of untended stones, and the trouble now i… · time +15 (narration) · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn"…
**Turn end:** {"at":"loc.alderwatch.ruined_chapel","atName":"ruined chapel","focus":null,"missed":[]}
**State:** loc.alderwatch.ruined_chapel (ruined chapel < Alderwatch) → loc.alderwatch.ruined_chapel (ruined chapel < Alderwatch); d0 10:45 → d0 11:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hettie Marsh[npc.womangrave_tender]"]
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player:** "I'll take that watch, Hettie — a sword's more use to you standing at the tree line than on the road. Say when I should come, and where I can sleep tonight."
*intent:* Accept Hettie's watch request and arrange details

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** "Tonight, then," Hettie said, like he'd agreed to fetch a stray calf. "Best before full dark. Whatever it is does its work at night, and I'd as soon you saw it coming."

She hoisted the bucket and considered him across it.

"Farm's up the slope, thatch and a red door. Come an hour before dusk — you'll eat with us first, and you'll meet my lad Tom before you're standing in the dark with him near, or he'll loose the dogs on you by accident. He's seventeen and sure of himself, so mind that." A grunt that might have been a laugh. "My husband Osric's been gone a fortnight to Crownheart on business. He'll be back when he's back, and I'll hear about it when he does. That's my look-out, not yours."

She started up the path, bucket swinging, then stopped and turned half around.

"Sleep — there's the loft over the milk shed. Clean straw, and the cows keep it warm. Better than it sounds." She shifted the grass bundle higher on her arm. "And the watch itself, the tree line runs along the chapel's north side, where the yews thin out. There's a stile there from when folk still cut through to the ford. You'll want a place with your back to stone, I'd think, if you've done this kind of thing before. Have you?"

She looked at his sword again, plainly wondering, but didn't wait on the answer.

"Dusk, then. Red door." She went up the slope with the sure, slow tread of a woman who had walked it ten thousand times, and the churchyard settled back into its quiet around him — the heron at the ford, the wind in the yews, and somewhere behind the wood, if he listened, nothing at all.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope","set":{},"report":{"by":"npc.womangrave_tender","how":"told","where":"Farm's up the slope, thatch and a red door","turn":8,"minute":660}} · entity+ npc.tom Tom · fact.asserted {"fact":{"id":"f.npc_tom.occupation.cd405129.t8","s":"npc.tom","p":"occupation","o":"farmer's son","since":{"turn":8,"minute":660},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narrat… · entity+ npc.osric Osric · fact.asserted {"fact":{"id":"f.npc_osric.occupation.3f099be5.t8","s":"npc.osric","p":"occupation","o":"farmer","since":{"turn":8,"minute":660},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narratio… · scene.left {"id":"npc.womangrave_tender"} · entity.updated {"id":"npc.womangrave_tender","set":{"at":"loc.alderwatch.ruined_chapel","away":{"where":null,"since":660}}} · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t7.2","text":"Hettie Marsh asks Alaric to stand watch at the yew wood tree line some evening to see what comes out, offering a meal, a bed and coin besides, warning she doesn't know if it's safe",… · fact.asserted {"fact":{"id":"f.t8.m16.d6_3.1","s":"npc.osric","p":"away_in","o":"Crownheart on business, gone a fortnight","since":{"turn":8,"minute":660},"until":null,"visibility":"public","importance":0…
**Turn end:** {"at":"loc.alderwatch.ruined_chapel","atName":"ruined chapel","focus":null,"missed":[]}
**State:** loc.alderwatch.ruined_chapel (ruined chapel < Alderwatch) → loc.alderwatch.ruined_chapel (ruined chapel < Alderwatch); d0 11:00 → d0 11:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player:** I take the earthenware cup of oil from the window arch, then set out up the slope to find the red door and arrive an hour before dusk as agreed.
*intent:* Accept Hettie's watch offer and prepare for tonight's stakeout

**Plan:** [[{"seq":1,"type":"take","object":"obj.t8.earthenware_cup_of_oil_with_a_floating_wick","qty":1,"quote":"I take the earthenware cup of oil from the window arch"},{"seq":2,"type":"go","to":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope","relation":null,"mark":null,"after":null,"guide":null,"alone":true,"quote":"then set out up the slope to find the red door"}]]
**Engine lines to narrator:** 1. TAKES — earthenware cup of oil with a floating wick along. / 2. GOES — to Hettie Marsh's farm (thatch, red door up the slope): he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The cup of oil rode light in his hand, wick floating in its little pool, and the way up the slope was nothing — a cart track through two fields of barley, a stile, the river falling away behind him until the chapel's tower was just a grey tooth among yews. Far off across the meadows a heron stood in the ford shallows like a folded umbrella. Nobody passed him but a woman driving geese, who looked at the sword and the cup both and said nothing.

The farm showed itself before the half-hour was out: a long low house of thatch, the red door plain to see, a barn with its door thrown open and the smell of cow and new milk rolling out of the yard. Chickens scattered ahead of him at the gate. Two dogs came around the corner of the barn at a trot and stopped dead, one barking once and then falling quiet, both of them sitting down in the mud to stare at him with the deep patience of animals told to stay.

"Who's there?" A voice from inside the barn — young, wary. "Rusk sees you. He doesn't miss."

Tom came out a moment later with a pitchfork still in hand, seventeen and built like his mother's shoulders, red-faced and blinking in the daylight. His eyes went from the dogs to the sword to the cup of oil, and something in his face shifted from alarm to a kind of grudging arithmetic.

"You're the one Mum went down for." He planted the fork butt in the mud. "She said dusk. You're early by the whole day." A short, ungracious pause, then a jerk of his chin toward the house. "Well, you can't stand out in the yard till then. Rusk — stay." The older dog stayed exactly where it was, watching. Tom led the way to the red door, half-turned to talk as he walked.

"Wood's not been touched since last night, I checked the edge this morning. Broken green, mind, not windfall — that's what nobody at the house believes but me. If you'd rather hear it from the field first, I can show you the near edge before dinner. Mum won't like it, she said wait." He shrugged, badly. "Dogs will tell you if I'm right, anyway. They won't go past the stile. Won't go near it, and they've never feared a thing living in their lives."

He stopped at the red door and knocked the frame twice with his knuckle, a househ…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t8.earthenware_cup_of_oil_with_a_floating_wick","to":{"entity":"pc"}}
**World events:** moved → loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope · place.updated {"id":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope","set":{"known":"visited","visited":{"turn":9,"minute":660}}} · scene.entered {"id":"npc.tom","band":null} · entity.updated {"id":"npc.tom","set":{"at":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope"}} · time +15 (travel) · entity+ mon.crgrusk_dogs_1 rusk the older dog and another, told to  crg.rusk_… · scene.entered {"id":"mon.crgrusk_dogs_1","band":null} · entity+ mon.crgrusk_dogs_2 rusk the older dog and another, told to  crg.rusk_… · scene.entered {"id":"mon.crgrusk_dogs_2","band":null} · entity.updated {"id":"mon.crgrusk_dogs_1","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.crgrusk_dogs_2","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.crgrusk_dogs_1","set":{"group":"crg.rusk_dogs"}} · entity.updated {"id":"mon.crgrusk_dogs_2","set":{"group":"crg.rusk_dogs"}} · entity.updated {"id":"mon.crgrusk_dogs_1","set":{"threat":false}} · entity.updated {"id":"mon.crgrusk_dogs_2","set":{"threat":false}} · entity.updated {"id":"mon.crgrusk_dogs_1","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","dama… · entity.updated {"id":"mon.crgrusk_dogs_2","set":{"profile":{"model":"creature","anc…
**Turn end:** {"at":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope","atName":"Hettie Marsh's farm (thatch, red door up the slope)","focus":null,"missed":[]}
**State:** loc.alderwatch.ruined_chapel (ruined chapel < Alderwatch) → loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope (Hettie Marsh's farm (thatch, red door up the slope) < Alderwatch); d0 11:00 → d0 11:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Tom[npc.tom]","rusk the older dog and another, told to *[mon.crgrusk_dogs_1]","rusk the older dog and another, told to *[mon.crgrusk_dogs_2]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player:** "I'll see the near edge with you before dinner, Tom — fresh signs are best read early. Lead on, and I'll mind your mother's waiting for anything past the stile."
*intent:* Inspect the yew wood edge with Tom

**Plan (repaired):** [[{"seq":1,"type":"go","to":{"new":"the near edge of the wood"},"relation":null,"mark":null,"after":null,"guide":"npc.tom","alone":false,"quote":"Lead on, and I'll see the near edge with you before dinner, Tom"}],[{"seq":1,"type":"go","to":{"new":"the near edge of the wood"},"relation":null,"mark":null,"after":null,"guide":"npc.tom","alone":false,"quote":"Lead on"}]]
**Engine lines to narrator:** 1. GOES — to find the near edge of the wood, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way. Only with Tom leading him: if Tom does not go with him in this reply, he stays at Hettie Marsh's farm (thatch, red door up the slope).

**Narrator:** Tom went to fetch a hazel stick from behind the barn — "for the nettles, not for fighting" — and they cut across the home field together, past the dogs, who watched Rusk-style and did not stir. The boy talked the whole way, the way talkers do when they want to be believed more than they want to be liked.

"First break was three weeks back, or thereabouts. Dad thought deer. But deer don't snap a branch thicker than my wrist clean off and leave the leaves on it. And they don't come into yew — no beast eats yew, it kills them." He flicked at a thistle head with the stick. "And the breaks got bigger every week. Week one, off-cuts. Last night — you'll see."

The yews showed themselves before the fields ended, a dark blocky wall of them on rising ground, older than any hedge, with the chapel tower's grey cap just visible through them to the south. Between the last barley and the tree line lay a strip of rough grass, and in it the stile — three worn planks over the fence, silver with age.

The dogs had come along the fence line on the far side, Alaric noticed, and stopped perhaps twenty paces from the stile. Sitting. Not wandering, not sniffing. Sitting and watching the wood.

Tom knelt at the near edge and pulled back a screen of bramble.

"There."

Branches hung snapped off the lower yew — good green wood, pale and wet-looking at the break, the wounds a fortnight old and newer. He moved along, pointing. Higher up, one of the thick horizontal limbs, thicker than a man's arm, was splintered back from the trunk, and a heap of broken lengths lay beneath it like kindling somebody had stacked carelessly. Fresh sap still shone on the newest break, gummy under his finger when he touched it.

"Smell it," Tom said, not looking up. "That's sap. That broke last night or this morning, and nobody's been here between."

Down the river road below, small with distance, a line of figures in dark clothes was walking slowly toward the ford — a funeral, by the pace of it, the bell of some Alderwatch church not audible this far. Tom glanced at it, then not again.

"And the dogs," he said, standing, and this time he didn't hide how much it pleased him to be right. "Rusk pulled a bull calf …

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":2,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED quest.progress:schema  · REJECTED thread:schema  · time +25 (narration) · fact.asserted {"fact":{"id":"f.t10.m20.d4.1","s":"yew_wood_edge","p":"breaks","o":"lower branches snapped off a fortnight old; a thick horizontal limb splintered back from the trunk, fresh sap still gummy, broken lengths heaped beneat… · fact.asserted {"fact":{"id":"f.t10.m20.d5_2.1","s":"npc.tom","p":"reports","o":"breaks began about three weeks ago and grew bigger each week — off-cuts first, wrist-thick wood snapped clean with leaves left on; no beast eats yew","sin… · thread.set {"thread":{"id":"thread.t7.1","text":"The yew-wood breaks escalate weekly; the newest break is from last night or this morning and nobody has been here between — something strong snaps green yew wood and no one comes to … · thread.set {"thread":{"id":"thread.t10.1","text":"Rusk and the other dog stop twenty paces from the stile, sit and watch the wood without wandering or sniffing; Rusk makes one low sound deep in his chest — the dogs will not go near… · fact.asserted {"fact":{"id":"f.t10.m20.d9_5.1","s":"npc.tom","p":"agenda","o":"to be right about the wood","since":{"turn":10,"minute":700},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narration",… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t10.m20.d10_6.1","turn":10,"minute":700,"text":"Tom showing {pc} the splintered yew limb with fresh sap on it, pleased to be proven right","who":["npc.tom"]…
**Turn end:** {"at":"loc.alderwatch.near_edge_of_the_yew_wood","atName":"near edge of the yew wood","focus":null,"missed":[]}
**State:** loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope (Hettie Marsh's farm (thatch, red door up the slope) < Alderwatch) → loc.alderwatch.near_edge_of_the_yew_wood (near edge of the yew wood < Alderwatch); d0 11:15 → d0 11:40; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** A WORLD TAKEOVER warning appeared on the last result — some lines may have been missed; the visible scene still read cleanly.

## Turn 11 (chat 21/22, reply: narrator)
**Player:** "Good reading, Tom — snapped green wood, bigger every week. I'll tell your mother exactly that over dinner. Show me one more thing first: where do the breaks sit nearest the stile, so I know where to watch from tonight?"
*intent:* Learn the watch spot details from Tom before dinner

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** Tom wiped his hand on his trousers and led him along the fence line, the dogs rising to follow on the far side, parallel and patient.

"Nearest break's here." Forty paces short of the stile, a lower limb hung snapped, its pale end pointing down into the grass like a broken finger. "Then none till the stile itself — see the top rail? Split lengthwise, and that was two nights back. Dad stood on it the week before going to the ford, so it wasn't him." He scratched the back of his neck. "Everything past the stile is older growth, thick and dark, and the path beyond it runs up to the chapel side. That's where it'd come out, if it comes out. Whatever it is."

From the stile the view back was good and bad at once: the whole rough strip of grass between fence and wood lay open, the barley behind it, the farm buildings a clutter of grey roofs up the slope. But the yews stood right on the fence's far side, their shadow deep and cold underfoot even at midday, and the ground beneath them vanished into darkness an arm's length in.

"If it were me," Tom said, and then caught himself, "— not that Mum'd let me. But I'd stand at the stile, back to the planks, facing the wood. You get the whole edge in view from there, and nothing behind you but the field." He glanced up at the sun, measuring it against the yews. "Two bells to dinner. Mum'll have the pot on already, and she'll ask if we kept to the near side." A grin, quick and crooked. "We did keep to the near side."

Rusk had come as far along the fence as the broken limb, no nearer, and stood looking up into the dark under the yews, his hackles flat but his whole body stiff, the way a dog stands when it has made up its mind about something and is waiting for the thing to prove him wrong.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":1,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED quest.detail:schema  · scene.entered {"id":"npc.tom","band":null} · entity.updated {"id":"npc.tom","set":{"at":"loc.alderwatch.near_edge_of_the_yew_wood"}} · fact.asserted {"fact":{"id":"f.t11.m22.d2_2.1","s":"npc.tom","p":"shows","o":"the nearest yew-wood breaks: a snapped lower limb forty paces short of the stile and the stile's top rail split two nights back","since":{"turn":11,"minute"… · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":700,"text":"near edge of the yew wood: {pc}: \"\"Good reading, Tom — snapped green wood, bigger every week. I'll tell your mother exactly that over dinner. Show me one mo… · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":1,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2047,"repaired":false,"deltas":2,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.near_edge_of_the_yew_wood","atName":"near edge of the yew wood","focus":null,"missed":[]}
**State:** loc.alderwatch.near_edge_of_the_yew_wood (near edge of the yew wood < Alderwatch) → loc.alderwatch.near_edge_of_the_yew_wood (near edge of the yew wood < Alderwatch); d0 11:40 → d0 11:40; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Tom[npc.tom]"]
**Player's next observation:** Two WORLD TAKEOVER warnings in a row; engine results still stand and scenes read consistent.

## Turn 12 (chat 23/24, reply: narrator)
**Player:** Thanks, Tom — that's enough for now. Let's head back before your mother finds us past the line, and I'll tell her what we saw over dinner.
*intent:* Return with Tom before dinner and report to Hettie

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope","quote":"Let's head back before your mother finds us past the line"}]]
**Engine lines to narrator:** 1. GOES — to Hettie Marsh's farm (thatch, red door up the slope): he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** "Sensible," Tom said, and meant it, and turned back along the fence with the relief of a boy who had been sure of his welcome right up until the moment of testing it. The dogs fell in on the far side, Rusk walking backward the first few steps so as not to give the wood the satisfaction of being watched away from.

The way back down took less than the way up. Tom kept talking, but quieter now, with the house in sight — about the byre calf, about his father working a contract at the stone quarries two days west, about how the breaks had been too big to be a boar, though his dad had said boar before he left. A wren scolded them from the fence and the whole small world of the farm came back into itself: hens, mud, milk-smell, the thump of a churn somewhere inside.

The door opened before Tom reached it.

Hettie Marsh stood in the frame with flour to her elbows and her eyes going first to the dogs, then to Alaric, then to her son, and the look she gave him was long and unhurried.

"You went to the near edge." Not a question. She stood aside to let them in all the same, and the warmth of the kitchen came out with the smell of onions and barley. "Don't look at me like that, Tom, I could tell it by the way you're walking. Proud as a cock pheasant."

"He read it right, Mum." Tom hung the hazel stick on its peg, filling the doorway with importance. "The big limb's gone, the one off the south side. Sap on the break. Last night, maybe this morning. Nobody's been between."

Hettie's hands went still on the flour.

"Well," she said, after a moment, and the word came out flatter than she meant it. She wiped her arms with a cloth and looked at Alaric properly — the sword, the cup of oil still in his hand, the whole of him — as if taking measurements for a garment the family would need soon. "You'll have that dinner you were promised, then. And after, the watch, and the stile, and I'll not say a word against it now."

She stepped back from the doorway, into the smell of the pot.

"Wash at the bucket, the pair of you. Then you can tell me plain what the dogs told you, because they'll not say it themselves and neither will Tom, not in words."

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope · time +15 (travel) · scene.entered {"id":"npc.womangrave_tender","band":null} · entity.updated {"id":"npc.womangrave_tender","set":{"at":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope"}} · fact.asserted {"fact":{"id":"f.t12.m24.d3_2.1","s":"npc.tom","p":"father","o":"works a contract at the stone quarries two days west","since":{"turn":12,"minute":715},"until":null,"visibility":"public","importance":0.5,"hard":false,"so… · thread.set {"thread":{"id":"thread.t9.1","text":"Tom offers to show Alaric the near edge of the yew wood before dinner, though his mother said wait","kind":"request","status":"resolved","since":{"turn":9,"minute":675},"updated":{"t… · thread.set {"thread":{"id":"thread.t7.1","text":"The yew-wood breaks escalate weekly; the newest is a big south-side limb gone, sap still fresh on the break, last night or this morning, with nobody seen between — too big for a boar… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t7.2","text":"Hettie Marsh asks Alaric to stand watch at the yew wood tree line some evening to see what comes out, offering a meal, a bed and coin besides, warning she doesn't know if it's safe",… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t12.m24.d7_6.1","turn":12,"minute":715,"text":"Hettie sizes {pc} up in the doorway — sword, cup of oil, the whole of him — as if taking measurements for a garment…
**Turn end:** {"at":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope","atName":"Hettie Marsh's farm (thatch, red door up the slope)","focus":null,"missed":[]}
**State:** loc.alderwatch.near_edge_of_the_yew_wood (near edge of the yew wood < Alderwatch) → loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope (Hettie Marsh's farm (thatch, red door up the slope) < Alderwatch); d0 11:40 → d0 11:55; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hettie Marsh[npc.womangrave_tender]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player:** I wash at the bucket, then sit to dinner and tell Hettie plainly what the dogs showed: they stop twenty paces from the stile and watch the wood, Rusk made one low sound, and the newest break is too big for a boar.
*intent:* Report at dinner and prepare for the evening watch

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The water in the bucket had the chill of the well in it, and the flour came off Hettie's arms and off his hands together at the drain by the door. Inside, the table was laid for three, one bowl set down for the dogs by the hearth, and the barley and onions had gone into something with a ham bone that filled the whole low room with its smell.

Tom's chair had a schoolroom look about it — he sat straighter than he had all morning once his mother was in the room. Hettie ladled the pot into bowls, sat, folded her hands, and looked at Alaric across the steam.

"Plain, you said you'd tell it. So tell it."

He told it plain: the dogs stopped twenty paces from the stile and sat, no wandering, no sniffing at the ground. Rusk made one low sound, not a bark. The newest break was a limb thick as a man's arm, splintered back from the trunk, sap still wet on it — last night's work or this morning's, with nobody between.

"The south limb." Hettie said it to her bowl. She stirred the barley once, twice, and did not eat. "That limb was my husband's shade. He sat under it in the haymaking, forty years, him and his father before him."

"Mum," Tom began.

"Eat." She ate herself, a few slow spoonfuls, watching Alaric rather than the food. "Boar's what Will said before he went. Will's Tom's father. I said nothing, because Will wants a boar to be the trouble, and a boar's a thing a man can fix." A pause. "But Rusk pulled a calf out of the byre fire once, that dog. He's not a coward of anything with feet."

The fire ticked. Outside, a cart went by on the river road, and a dog — the other dog, not Rusk — got up and came round the table to lean its whole warm weight against Alaric's knee, sat down on his foot, and stayed there, looking up at him with an expression that asked nothing and was not going to leave.

Hettie watched that too, and something in her shoulders let go, a little.

"So." She pushed her bowl aside half-eaten. "The watch. The stile, after dark. You'll have the lantern, the good one, oil's fresh. And you'll have the gate-bar, and the loft over the milk shed for sleeping, whenever your watch is done — that's yours the night, no questions. And—" she named a number, "—gold.…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.entered {"id":"npc.tom","band":null} · entity.updated {"id":"npc.tom","set":{"at":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope"}} · entity+ npc.will Will · fact.asserted {"fact":{"id":"f.npc_will.occupation.b85e3c03.t13","s":"npc.will","p":"occupation","o":"farmer","since":{"turn":13,"minute":715},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{"kind":"narratio… · fact.asserted {"fact":{"id":"f.t13.m26.d3_2.1","s":"npc.womangrave_tender","p":"reports","o":"Will blames a boar for the breaks; she doubts it, the south limb was her husband's shade","since":{"turn":13,"minute":715},"until":null,"vis… · entity+ mon.otherdog the second dog came round the table, lea other.dog · scene.entered {"id":"mon.otherdog","band":null} · entity.updated {"id":"mon.otherdog","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.otherdog","set":{"threat":false}} · entity.updated {"id":"mon.otherdog","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":{"name":"Bite","damage_typ… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t13.m26.d5_4.1","turn":13,"minute":715,"text":"At dinner the second dog chose {pc} outright, leaning its weight on his knee, and Hettie watching it let something in her shoulders go","who":["npc.womang… · REJECTED thread.change:thread_chan…
**Turn end:** {"at":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope","atName":"Hettie Marsh's farm (thatch, red door up the slope)","focus":null,"missed":[]}
**State:** loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope (Hettie Marsh's farm (thatch, red door up the slope) < Alderwatch) → loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope (Hettie Marsh's farm (thatch, red door up the slope) < Alderwatch); d0 11:55 → d0 11:55; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hettie Marsh[npc.womangrave_tender]","Tom[npc.tom]","the second dog came round the table, lea*[mon.otherdog]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player:** "Agreed — I'll stand the watch at the stile after dark and tell you true what I see, kill nothing on your fence. I'll take the loft for a rest until the light goes."
*intent:* Accept the watch terms and rest until dusk

**Plan (repaired):** [[{"seq":1,"type":"go","to":{"new":"the loft over the milk shed","place":{"kind":"place","name":"the loft over the milk shed","here":true}},"quote":"I'll take the loft for a rest"},{"seq":2,"type":"activity","kind":"rest","what":"in the loft","minutes":null,"until":"evening","quote":"until the light goes"}],[{"seq":1,"type":"go","to":{"new":"the loft over the milk shed"},"quote":"I'll take the loft for a rest"},{"seq":2,"type":"activity","kind":"rest","what":"in the loft","minutes":null,"until":"evening","quote":"until the light goes"}]]
**Engine lines to narrator:** 1. GOES — to find the loft over the milk shed, here in Alderwatch: where the story shows him get there, he is there; nothing else is booked for the way. / 2. NOT DONE — "until the light goes": the earlier journey has not arrived yet. Perform this action after confirmed arrival; no local check, payment or activity time was booked.

**Narrator:** Hettie nodded once, the nod of a woman closing a bargain she had already half-signed in her head.

"Then it's done." She rose and began stacking bowls. "Tom, milk for the calf. Not past the byre door."

The afternoon passed the way farms pass it — the dog that had chosen Alaric's knee followed him to the door and was called back with a low word from Hettie, and it went, but stood at the threshold watching him across the yard until the slope took him from its sight.

The milk shed stood apart from the house, low and stone-hipped, with a loft over it reached by a ladder under the eaves. The hay up there was sweet and deep, and the dark under the roof smelled of milk and dust and old ropes. Someone had slept in the loft before him — a worn patch in the hay, a coil of twine on a peg, a horseshoe nailed over the small window that looked east.

From that window the whole view of what he had come for lay open: the fenced field, the stile, the yew wood's black line, and past it, pale against the trees, the little ruined chapel with its tended graves. Behind him the house went on with its afternoon — the churn's thump, a hen somewhere, Tom's voice at the byre in an argument with a calf. The sun stood still a long while over the west hills, and began, very slowly, to move.

The good lantern hung on a nail by the loft window, where the story of it had come up the ladder before him: Hettie had set it there on her way past, oil fresh, wick trimmed, a striker tucked in its base. She had not said a word when she did it, only looked at the loft and gone on to her buckets.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t28.good_lantern_with_striker","name":"good lantern with striker","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_th…
**World events:** fact.asserted {"fact":{"id":"f.t14.m28.d4.1","s":"npc.womangrave_tender","p":"agenda","o":"wants the yew-wood watch kept and the truth of it reported","since":{"turn":14,"minute":715},"until":null,"visibility":"public","importance":0.… · REJECTED memory.regard:regard_evidence  · memory.recorded {"memory":{"id":"m.t14.m28.d5_2.1","turn":14,"minute":715,"text":"Hettie closed the watch bargain with a single nod — 'Then it's done.' — and set the lantern in the loft without a word","who":["npc.womangrave_tender"],"w… · REJECTED thread:promise_evidence  · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":715,"text":"Hettie Marsh's farm (thatch, red door up the slope): {pc}: \"\"Agreed — I'll stand the watch at the stile after dark and tell you true what I see, kill nothin… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":7610,"repaired":false,"deltas":6,"rejected":3}
**Turn end:** {"at":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope","atName":"Hettie Marsh's farm (thatch, red door up the slope)","focus":null,"missed":[]}
**State:** loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope (Hettie Marsh's farm (thatch, red door up the slope) < Alderwatch) → loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope (Hettie Marsh's farm (thatch, red door up the slope) < Alderwatch); d0 11:55 → d0 11:55; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hettie Marsh[npc.womangrave_tender]","Tom[npc.tom]","the second dog came round the table, lea*[mon.otherdog]"]
**Player's next observation:** Engine refused 'until the light goes' as an activity, but narration shows the afternoon passing and the lantern waiting — I'll explicitly rest then take the watch at dusk.

## Turn 15 (chat 29/30, reply: narrator)
**Player:** I take the good lantern and striker from the nail, rest in the loft until dusk, then go out and take up my watch at the stile.
*intent:* Rest until dark, then begin the promised watch at the stile

**Plan:** [[{"seq":1,"type":"take","object":"obj.t28.good_lantern_with_striker","qty":1,"quote":"I take the good lantern and striker from the nail"},{"seq":2,"type":"activity","kind":"rest","what":null,"minutes":null,"until":"evening","watch":null,"shelter":null,"quote":"rest in the loft until dusk"},{"seq":3,"type":"go","to":null,"mark":"thread.t10.1","after":null,"guide":null,"alone":null,"quote":"then go out and take up my watch at the stile"},{"seq":4,"type":"activity","kind":"wait","what":"watch at the stile","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"take up my watch at the stile"}]]
**Engine lines to narrator:** 1. TAKES — good lantern with striker along. / 2. RESTS until evening — resolved by the engine: 365 minutes pass; it is now Day 1, 18:00 (evening). Recovery booked: nothing to recover (HP, MP and STA are full); tell what came back as it came back, never that it did not. Narrate it as done, at that length; do not cut it short or add time. / 3. MOVES — to Rusk and the other dog stop twenty paces from the stile, sit and watch the wood without wandering or sniffing; Rusk make, within Hettie Marsh's farm (thatch, red door up the slope): he stays at Hettie Marsh's farm (thatch, red door up the slope); no other place is reached by this step. / 4. WAITS watch at the stile for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The hay took him gladly. It was warm from the day, and the loft's small sounds — settling timber, the milk shed's ticks, Tom's voice rising and falling at the byre — worked on him like the churn's thump worked on milk. Once, partway through the long afternoon, a cart went by on the river road and the second dog barked at it twice and was called off. Once he woke to the sound of Hettie's sickle in the grass, a slow rhythmic whisper, and slept again. When he woke properly the light through the horseshoe was the orange of late evening, and the kitchen below had gone quiet.

He came down the ladder into a yard gone grey and pink. Hettie was at the trough, arms bare, and she looked up as he crossed with the lantern in hand.

"Dusk in an hour," was all she said. "Tom's abed or pretending to be. The gate-bar's on the wall there." It was — a length of black oak, heavier than it looked. She took her hands from the water, dried them slowly, and gave him one more look over, the same measuring look. "Twenty paces short, mind. The dogs stop there and I'll thank you to stop there too."

The field was dew-heavy going down. The dogs came with him as far as the bottom gate — Rusk and the other dog both, and at twenty paces from the stile they stopped, exactly as the morning had gone, sat down side by side in the wet grass, and put their eyes on the black line of the yews.

The light went out of the sky a shade at a time. Behind him the house lamp showed one square of the kitchen window, then the loft's small one went dark too. The chapel's pale bulk took the last of the light and held it longer than the fields did. The wood became a solid darkness, shaped like a wood, without detail, and the silence of it was different from the silence of the rest of the night — no owl, no rustle, nothing.

He lit the lantern with the striker, hooded it to a coin of glow, and stood the watch. An hour. Somewhere out in the dark a river-boat horn sounded, far off, going down to Alderwatch. The dew soaked his boots.

Then, with the sky fully dark and the stars out hard and close — the wood answered.

A crack. Deep in the yews, one sharp sound of splitting timber, loud in the stillness. Then another…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t28.good_lantern_with_striker","to":{"entity":"pc"}} · object.created {"object":{"id":"obj.t30.black_oak_gate_bar","name":"black oak gate-bar","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope"},"mar…
**World events:** time +365 (rest) · thread.set {"thread":{"id":"thread.t10.1","text":"The dogs again stop exactly twenty paces from the stile in the wet grass and stare fixedly at the yew wood as dark falls","kind":"sign","status":"open","since":{"turn":10,"minute":7… · REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t7.1","text":"Deep in the yews the wood is heard splitting: a sharp crack, then a long tearing grind and a slow groaning push like something very large shifting its weight, moving nearer the stile… · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":1080,"text":"Hettie Marsh's farm (thatch, red door up the slope): {pc}: \"I take the good lantern and striker from the nail, rest in the loft until dusk, then go out and … · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5353,"repaired":false,"deltas":5,"rejected":2}
**Turn end:** {"at":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope","atName":"Hettie Marsh's farm (thatch, red door up the slope)","focus":null,"missed":[]}
**State:** loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope (Hettie Marsh's farm (thatch, red door up the slope) < Alderwatch) → loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope (Hettie Marsh's farm (thatch, red door up the slope) < Alderwatch); d0 11:55 → d0 18:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hettie Marsh[npc.womangrave_tender]","Tom[npc.tom]","the second dog came round the table, lea*[mon.otherdog]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player:** I hold the watch twenty paces from the stile, hooding the lantern down to a faint glow, and listen to see what comes to the tree line.
*intent:* Observe the yew wood at night

**Plan:** [[{"seq":1,"type":"activity","kind":"wait","what":"holding the watch from the stile, hooding the lantern low and listening to the tree line","minutes":null,"until":null,"watch":true,"shelter":null,"quote":"I hold the watch twenty paces from the stile, hooding the lantern down to a faint glow, and listen to see what comes to the tree line"}]]
**Engine lines to narrator:** 1. WAITS holding the watch from the stile, hooding the lantern low and listening to the tree line for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** The coin of glow sank to a grain. He cupped his hand around it without thinking, and the night closed in until the lantern was a warmth in his palm more than a light.

The wood kept talking. Not the wind's talk — no leaves moved — but wood under strain: the long grind again, closer along the tree line, then a pause, then the crack of something giving up entirely. Between the sounds there was the other noise, the one that was harder to name: a slow breathing weight, a push and settle, like an ox turning in its stall but scaled past any ox. Once, distinctly, came a wet, fibrous chewing — the sound of something stripping bark, or worse, from a living tree. The yews were old and their limbs went reluctantly.

The dogs stood it as long as they could. Rusk held for perhaps a quarter hour, rigid, and then lay down flat on his belly in the wet grass, chin on his paws, still staring — not retreat, but the posture of a dog making itself small. The other dog leaned against Rusk and made one thin sound through its nose.

Then the noise stopped.

The silence after was worse. It went on long enough that the dew reformed on everything, that his shoulders ached from standing still, that the stars had shifted a hand's width. The wood became what it had been — a black shape, listening back.

And then, without a sound at all, the wood was no longer empty.

At the tree line, where a gap in the yews showed the faint grey of the path inside, something stood in the gap. He had not seen it arrive. It was there the way the lantern flame was there — suddenly, completely. It filled the gap from side to side and from ground to a height above the lowest branches, and it made no noise whatsoever: no footfall, no breath, no smell of beast on the night air. What shape it had was more suggested than seen — massive, rounded in the wrong places, still in the way that nothing living is still — and from it came a single sensation that reached him across the twenty paces and the dark: the feeling, wordless, of being looked at.

The lantern grain of light trembled once in his hand. The dogs did not growl. That was the thing about the moment he would remember after: nothing anywhere growled, or barked…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t7.1","text":"From the watch at the stile the wood's grinding and splitting is heard closer along the tree line, ending in a crack of something giving up entirely, then a scaled, ox-like breathing… · thread.set {"thread":{"id":"thread.t16.1","text":"At the yew gap in the tree line a massive, soundless shape stands filling it, no footfall, breath or smell, motionless as nothing living, with a wordless sensation of being looked a… · memory.recorded {"memory":{"id":"m.t16.m32.d4_3.1","turn":16,"minute":1080,"text":"The whole field held its breath before the soundless shape in the yew gap: nothing growled, no dog barked, and the lantern grain of light trembled in his… · time +75 (activity) · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":1155,"text":"Hettie Marsh's farm (thatch, red door up the slope): {pc}: \"I hold the watch twenty paces from the stile, hooding the lantern down to a faint glow, and list… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4029,"repaired":false,"deltas":3,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope","atName":"Hettie Marsh's farm (thatch, red door up the slope)","focus":null,"missed":[]}
**State:** loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope (Hettie Marsh's farm (thatch, red door up the slope) < Alderwatch) → loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope (Hettie Marsh's farm (thatch, red door up the slope) < Alderwatch); d0 18:00 → d0 19:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hettie Marsh[npc.womangrave_tender]","Tom[npc.tom]","the second dog came round the table, lea*[mon.otherdog]"]
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player:** I speak low and steady toward the shape: "I see you. I mean no harm to you or the wood — I keep my watch and my hands off this field."
*intent:* Address the silent shape calmly before any flight or fight

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The words went out of him low and even, and the field took them the way water takes a stone — one small ripple, then nothing.

The shape did not answer. It did not move, did not shift, did not make the groan or the grinding again. But the quality of the silence changed. The feeling of being looked at, which had rested on him like weather, settled — concentrated, the way a gaze will when someone turns from a crowd and finds the one face they were told to find.

Rusk's ears came up. The old dog rose from his flattened crouch and stood, not at the wood, but with his head half-turned toward Alaric, as if the dog had heard the words as a thing done — something completed between the man and the dark.

Then the shape moved.

Not toward him. It turned — a slow, vast reorientation, wood groaning somewhere inside it or against it, the sound arriving with no wind and no footfall — and it leaned out of the gap. One limb, or the suggestion of a limb, thick as a gatepost, came down into the grey of the path and did something at the ground there, deliberate, unhurried. A second time. A third. The sound of it was softer than the splitting had been, a working, careful sound, like a hand turning earth.

Then it straightened, drew back out of the gap into the dark of the path, and was gone as it had come — there, and then simply not there, the gap empty again, holding nothing but the faint grey of the track.

The silence afterward was only silence. An owl called out over the river, far away, the first owl of the night. Rusk turned his head and looked at Alaric, full in the face, then at the wood, then back.

At the gap, where the thing had stood and leaned, the night was too dark to see what it had done at the ground. The split rail creaked. The kitchen window's light across the field still held, a small steady yellow square, and behind it, faintly, someone moved — Hettie, up and about past her usual hour, a shadow crossing twice.

The dogs had not left their twenty paces. Neither, quite, had the wood.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED creature.new:group_unclear  · fact.asserted {"fact":{"id":"f.t17.m34.d2.1","s":"massive shape at yew gap","p":"departed","o":"it leaned out of the gap, worked the ground with a gatepost-thick limb, drew back and was gone","since":{"turn":17,"minute":1155},"until":… · thread.set {"thread":{"id":"thread.t16.1","text":"At the yew gap in the tree line a massive, soundless shape stands filling it, no footfall, breath or smell, motionless as nothing living, with a wordless sensation of being looked a… · thread.set {"thread":{"id":"thread.t7.2","text":"Hettie Marsh asks Alaric to stand watch at the yew wood tree line some evening to see what comes out, offering a meal, a bed and coin besides, warning she doesn't know if it's safe",… · fact.asserted {"fact":{"id":"f.t17.m34.d5_4.1","s":"shape at yew gap","p":"worked_ground","o":"it did something deliberate at the ground on the path by the gap, too dark to see what","since":{"turn":17,"minute":1155},"until":null,"vis… · REJECTED time:time_authority  · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":1155,"text":"Hettie Marsh's farm (thatch, red door up the slope): {pc}: \"I speak low and steady toward the shape: \"I see you. I mean no harm to you or the wood — I keep… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extra…
**Corrections:** ["The engine holds Farm Dog A here; the farm dog of the last reply was not added: it could not tell whether they are those already here or others. If others came, the story shows them arriving; if not, it names those here."]
**Turn end:** {"at":"loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope","atName":"Hettie Marsh's farm (thatch, red door up the slope)","focus":null,"missed":[]}
**State:** loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope (Hettie Marsh's farm (thatch, red door up the slope) < Alderwatch) → loc.alderwatch.hettie_marshs_farm_thatch_red_door_up_the_slope (Hettie Marsh's farm (thatch, red door up the slope) < Alderwatch); d0 19:15 → d0 19:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["Hettie Marsh[npc.womangrave_tender]","Tom[npc.tom]","the second dog came round the table, lea*[mon.otherdog]"]
**Player's next observation:** —


# Digest 20261210-211458Z-nt_h_encounter_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose Warrior as my base class.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Pick warrior class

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
**Player (via text):** I pick Heavy Slash and Guard as my two starting skills.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Complete character creation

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
**Player (via text):** I set out from Alderwatch on the open road heading into the countryside, keeping an eye on my surroundings as I walk.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Leave town and explore the countryside

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.umland","quote":"I set out from Alderwatch on the open road heading into the countryside"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch countryside: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The east gate let him out past the tollhouse, where a woman with a basket of late onions argued a half-minister over nothing, and then Alderwatch fell behind. The road ran straight for a while between low stone walls, worn smooth by cartwheels, and the noise of the city thinned to the ring of a smithy somewhere behind him and the gulls that hung over the market roofs.

Morning was warming up. Dew still sat in the shade of the hedgerows, and the ditches ran with last night's rain, a small brown chatter under the culverts. A carter overtook him at a walk, boards creaking under corded firewood, and gave him the usual once-over — sword, armor, a stranger's face — before touching his hat brim and rolling on. Two children drove geese through a gap in the wall further on, shrieking at them for no reason the geese accepted.

Past the third milestone the walls gave out. Fields of barley took over on the south side, lumpy and green, and to the north the ground lifted into rough pasture with patches of gorse and a scatter of sheep that watched him pass with a mild, chewing attention. Somewhere over a rise a dog barked twice, then thought better of it.

By the time the sun had burned off the last of the mist in the hollows, the city was a grey line behind him, its temple bells striking the hour faint and cracked across the fields. The road forked ahead at a leaning signpost whose paint had long given up: the left arm ran on flat and busy toward a smudge of smoke that might have been a village, the right climbed gently into country where the hedgerows grew wild and the only tracks in the mud were hoofprints, dog prints and one broad, three-toed stride crossing the road not fifty paces on, pressed deep and fresh into the soft ground before it vanished into the barley.

The footprints were worth no alarm yet. They were simply there, pointing whichever way he meant to go.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch.umland · time +60 (travel) · thread.set {"thread":{"id":"thread.t3.1","text":"Fresh, deep three-toed tracks crossing the road into the barley past the fork near the third milestone","kind":"sign","status":"open","since":{"turn":3,"minute":600},"updated":{"turn… · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":600,"text":"Alderwatch countryside: {pc}: \"I set out from Alderwatch on the open road heading into the countryside, keeping an eye on my surroundings as I walk.\"","who":["… · pulse.outcome {"v":2,"turn":3,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4130,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d0 09:00 → d0 10:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I follow the fresh three-toed tracks into the barley, sword loose at my side, staying alert.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Investigate the strange tracks in the barley

**Plan:** [[{"seq":1,"type":"go","to":null,"relation":"search","mark":"thread.t3.1","after":null,"guide":null,"alone":true,"quote":"I follow the fresh three-toed tracks into the barley, sword loose at my side, staying alert."}]]
**Engine lines to narrator:** 1. SEARCHES for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 51) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The barley took him in to the chest. It was mid-spring green, thick-stalked, still soft with rain, and walking through it soaked him to the knees in half a dozen strides. He kept the sword loose at his side and worked his way along the line the tracks had shown, watching the ground where the plants thinned at the base.

The tracks themselves gave out quickly. Inside the field the mud ended and the ground was root-wrapped and dry under the barley's shade, and the broad three-toed stride had pressed nothing into it that he could read. He circled back to the edge twice, found the last print again, tried the line once more — and it simply stopped meaning anything.

He widened it. Twenty paces along the field edge, into a drainage ditch, through a stand of gorse at the pasture fence where a few wool fibers hung snagged on nothing he could prove mattered. A pheasant exploded out of the barley at one point, close enough to be startling, and its clatter died away into the ordinary noise of wind in the crop.

After a while the sun stood higher and the sweat ran under the armor, and he had walked the barley's full width and a fair stretch of its length without a sound that wasn't bird, wind or the distant complaint of the geese back by the road. Whatever had crossed the road had done it and gone; the field kept its secret, or had nothing in it to keep.

He stood at the south edge of the barley with the stalks rattling behind him. The land beyond ran open to rough hill country, sheep-dotted, with a tree line far off along a stream, and to the west the flat road still ran on toward that smudge of village smoke.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"search the area","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":51,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"loc.alderwatch.umland","focus":["follow","fresh","three",…
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t3.1","text":"The three-toed trail ends inside the barley: dry root-wrapped ground past the field edge holds no prints, and the field shows nothing that made them — whatever crossed the road went … · REJECTED time:time_authority  · time +40 (activity) · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":640,"text":"Alderwatch countryside: {pc}: \"I follow the fresh three-toed tracks into the barley, sword loose at my side, staying alert.\"","who":["pc"],"about":[],"witnesse… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1918,"repaired":false,"deltas":2,"rejected":2}
**Turn end:** {"at":"loc.alderwatch.umland","atName":"Alderwatch countryside","focus":null,"missed":[]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown); d0 10:00 → d0 10:40; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I strike out toward the tree line along the distant stream, keeping watch on the rough hill country as I go.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Explore the countryside toward the stream and tree line

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the tree line along the stream"},"relation":null,"mark":null,"after":null,"guide":null,"alone":true,"quote":"I strike out toward the tree line along the distant stream"}]]
**Engine lines to narrator:** 1. GOES — to the tree line along the stream: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The hill country stayed quiet on his left as he went. He kept it in the corner of his eye the way a man watches a stranger across an inn — the gorse patches, the folded green hollows, the sheep drifting upslope — and nothing in it moved that wasn't sheep or wind. Once a dark shape slid low over the rise and turned out to be a crow, and that was all.

The barley thinned into stubble strips and then into rough grazing, and the ground began to fall gently toward the sound of water. He heard the stream before he saw it, a low争执 of shallows over stones, and then the trees came up out of the land ahead — alder and willow mostly, leaning out over the water, with a mat of last year's leaves at their roots and the first flatweed of spring coming up through it.

The stream ran clear over a bed of gravel, maybe two spans across, slow enough that the sun showed every stone. Dragonflies worked the margins. On the near bank a heron stood in the shallows with the patience of something that owned the place, and when it saw him it rose with two slow wingbeats and flapped off downstream, folding itself away among the trees.

Under the trees the air changed — cooler, damp, smelling of mud and crushed green. Cattle had grazed here before him sometime; the ground was poached in places, and the bank showed a long stretch of flattened silt where something bigger than a dog had come down to drink, days old and dried at the edges.

Beyond the stream the trees carried on up the far slope, thickening toward standier timber — oak and beech by the look of the crowns — with a faint sheep-track of a path threading into them along the water's course. The stream itself ran on both ways: back toward the settled country he'd come from, and ahead, wilder, into the hills.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.umland.the_tree_line_along_the_stream (site, parent loc.alderwatch.umland) · moved → loc.alderwatch.umland.the_tree_line_along_the_stream · time +15 (travel) · fact.asserted {"fact":{"id":"f.t5.m10.d2.1","s":"loc.alderwatch.umland","p":"sign","o":"long stretch of flattened silt on the stream bank where something bigger than a dog came down to drink, days old","since":{"turn":5,"minute":655},… · memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":655,"text":"the tree line along the stream: {pc}: \"I strike out toward the tree line along the distant stream, keeping watch on the rough hill country as I go.\"","who":["… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4466,"repaired":false,"deltas":1,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.the_tree_line_along_the_stream","atName":"the tree line along the stream","focus":null,"missed":[]}
**State:** loc.alderwatch.umland (Alderwatch countryside < Valedorn Crown) → loc.alderwatch.umland.the_tree_line_along_the_stream (the tree line along the stream < Alderwatch countryside); d0 10:40 → d0 10:55; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I cross the stream and follow the sheep-track into the trees, moving quietly and watching for anything ahead.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Explore the wilder woods along the stream

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the sheep-track into the trees beyond the stream"},"relation":"enter","after":null,"guide":null,"alone":true,"manner":{"kind":"stealth","scope":"action"},"quote":"I cross the stream and follow the sheep-track into the trees, moving quietly and watching for anything ahead."}]]
**Engine lines to narrator:** 1. GOES — to the sheep-track into the trees beyond the stream, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The stream came to mid-thigh where the track met it, cold enough to bite through the boot leather, and the gravel held underfoot. On the far bank he shook the worst of the water off and stood a moment listening. Water over stones, wind beginning to work the higher crowns, a woodpecker somewhere off to the left knocking its steady count into a dead limb. Nothing answered the sound of his crossing.

The track was a sheep-track in truth — a hoof-bitten groove of bare earth threading between the trees, worn by generations of animals coming down to drink. He kept to it, placing his feet on the stones and packed dirt where the ground allowed, and the wet leaf-mat under the alders let him pass with no more than a soft shifting sound.

The trees thickened as the ground rose. Alder gave way to hazel and young oak, and the light came down green and broken, in moving coins on the floor. Old sign showed here and there along the way: a sapling stripped of bark at hip height, antler-rubbed; a scatter of droppings gone grey and crumbling by a thornbush; the track itself, kept open by the passage of more than sheep in places — the stride of it wider, the prints pressed deeper, though none fresh enough to raise the hair on his neck.

The ground climbed steadily, the stream falling away behind until its noise was only a whisper under the wind. Then the trees opened without warning onto a small clearing on the shoulder of the hill, and the track ran into it and stopped being one thing.

The clearing held a shepherd's hut. Low, dry-stone, turf-roofed, long cold by the look of the smoke-blackened lintel. A lean-to pen stood against its side with the gate sagging open, and beyond it the land fell away west in long folds of green toward the distant road, the barley fields and the grey line of Alderwatch, small now and a morning's walk behind him.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.umland.shepherds_hut_clearing_on_the_hill_shoulder (site, parent loc.alderwatch.umland) · moved → loc.alderwatch.umland.shepherds_hut_clearing_on_the_hill_shoulder · time +15 (travel) · time +25 (narration) · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":695,"text":"shepherd's hut clearing on the hill shoulder: {pc}: \"I cross the stream and follow the sheep-track into the trees, moving quietly and watching for anything ahe… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2991,"repaired":false,"deltas":2,"rejected":0,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.alderwatch.umland.shepherds_hut_clearing_on_the_hill_shoulder","atName":"shepherd's hut clearing on the hill shoulder","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.the_tree_line_along_the_stream (the tree line along the stream < Alderwatch countryside) → loc.alderwatch.umland.shepherds_hut_clearing_on_the_hill_shoulder (shepherd's hut clearing on the hill shoulder < Alderwatch countryside); d0 10:55 → d0 11:35; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I approach the cold shepherd's hut and look it over, checking whether anything is inside or worth searching.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Explore the abandoned hut

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the cold shepherd's hut"},"relation":null,"mark":null,"after":null,"guide":null,"alone":null,"quote":"I approach the cold shepherd's hut"},{"seq":2,"type":"activity","kind":"search","what":"the shepherd's hut, for anything inside or worth taking","minutes":null,"until":null,"quote":"look it over, checking whether anything is inside or worth searching"}]]
**Engine lines to narrator:** 1. MOVES — to the cold shepherd's hut, within shepherd's hut clearing on the hill shoulder: he stays at shepherd's hut clearing on the hill shoulder; no other place is reached by this step. / 2. SEARCHES the shepherd's hut, for anything inside or worth taking for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 76) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The hut came up at him slowly, giving him time to see the work of it: dry-stone walls laid without mortar, turf roof gone to weeds, a door of rough planks hanging on leather hinges, stiff with weather. The lintel was smoke-black. Whatever hearth had smoked here was cold long since.

He set his shoulder to the door and it opened with a groan of swollen wood onto a single room, dim through the smoke-hole, floored with old rush and sheep dung gone to dust. A hearthstone with the ash long rained-out and greyed. A sheepcot against one wall, empty, its straw moldy and flat. A three-legged stool that leaned and gave when he pressed it, and a crook hanging on a peg, its wood polished dark by somebody's hand over years.

He went through it all with a careful eye. Under the cot, along the hearth, behind the door, in the crook of the roof beam where a man might hide something from himself — nothing. The floorboards, where there were any, had been lifted and laid again so often by weather and animals that he couldn't have read a hidden seam out of them, and nothing in the room answered his looking: no cache, no coin, no scrap of cloth worth the carrying. If the shepherd had left anything behind, the seasons had it now, or someone else had come before him.

The one window slit showed the clearing and the pen with its sagging gate. Beyond it the hill dropped away, quiet, and the wind worked the long grass.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the shepherd's hut, for anything inside or worth taking","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":76,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.um…
**World events:** time +15 (activity) · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":710,"text":"shepherd's hut clearing on the hill shoulder: {pc}: \"I approach the cold shepherd's hut and look it over, checking whether anything is inside or worth searchin… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":798,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.shepherds_hut_clearing_on_the_hill_shoulder","atName":"shepherd's hut clearing on the hill shoulder","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.shepherds_hut_clearing_on_the_hill_shoulder (shepherd's hut clearing on the hill shoulder < Alderwatch countryside) → loc.alderwatch.umland.shepherds_hut_clearing_on_the_hill_shoulder (shepherd's hut clearing on the hill shoulder < Alderwatch countryside); d0 11:35 → d0 11:50; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** Search failed (PER roll); nothing found in hut.

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I take the polished crook from its peg, then step back outside and check the sagging gate of the pen before continuing on toward the wilder hills beyond the clearing.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Continue exploring into the hills

**Plan:** [[{"seq":1,"type":"take","object":{"new":"the polished crook"},"qty":null,"quote":"I take the polished crook from its peg"},{"seq":2,"type":"go","to":{"new":"outside the hut"},"relation":"exit","quote":"step back outside"},{"seq":3,"type":"other","what":"check the sagging gate of the pen","quote":"check the sagging gate of the pen"},{"seq":4,"type":"go","to":{"new":"the wilder hills beyond the clearing"},"quote":"continuing on toward the wilder hills beyond the clearing"}]]
**Engine lines to narrator:** 1. TAKES — the polished crook, if it is there (the story decides whether he gets it). / 2. GOES — to outside the hut, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 3. DOES — "check the sagging gate of the pen": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 4. GOES — to the wilder hills beyond the clearing, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply u…

**Narrator:** The crook came off its peg with a lightness that said the leather tie holding the hook had rotted to nothing — the head shifted in the shaft, worn loose, but the wood held, and it balanced well in the hand, worn smooth where a man's thumb had ridden it. A shepherd's tool, plain and honest, good for leaning, climbing scree, or reaching something out of a bush's reach. He took it and the darkened peg showed where it had hung for years.

The door groaned shut behind him — it would not close clean, swollen wood against a swollen frame — and he crossed to the pen. The gate hung off its lower hinge, dragged down by rain and its own weight, and where it sagged to the ground it had gouged a slow arc in the dirt over some weeks. He looked it over the way a man checks a trap he's been warned of: the post it hung from, the fence ends, the wire woven through palings that had sprung in two places wide enough for a big cat to pass. The ground inside the pen and the mud of the few yards around it held nothing newer than old sheep sign and the pale husks of last year's grass. Whatever had opened it — weather, wind, or something that never needed to trouble with a latch — had left no print for the seasons to keep.

He left it sagging and went on.

Past the clearing the ground climbed away from the stream and the trees thinned instead of thickening, giving over to open hill — long brown-green slopes of grass and gorse and grey rock standing up out of the turf like teeth. The wind came steadier up here and colder, and it carried nothing but the smell of crushed grass and far rain. Sheep dotted the lower folds. The higher ones held only kestrels working the wind, hanging still and then dropping sideways toward some unseen thing in the tussocks.

The day tipped past noon while he walked, sun warm on his back when the cloud let it, and the land rose into country with no roads in it at all. Toward mid-afternoon the hill he'd been climbing crested, and he came to the top of the shoulder and saw what lay beyond: a broad upland valley sinking away between two ridgelines, a tarn of dark water at its floor fed by a ring of rush and bog, the wild country rolling out past it toward a blue-bl…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t16.polished_crook","name":"polished crook","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"entity":"pc"},"marks":[],"for_quests":[],"source":{"turn":8,"how":"taken"}}}
**World events:** place+ loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (site, parent loc.alderwatch.umland) · moved → loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder · time +15 (travel) · fact.asserted {"fact":{"id":"f.loc_alderwatch_umland_up.background_fauna.0c2d6e68.t8","s":"loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder","p":"background_fauna","o":"6 sheep","since":{"turn":8,"minute":725},"until":null… · REJECTED creature.new:world_rule  · REJECTED creature.new:world_rule  · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":725,"text":"upland valley beyond the hill shoulder: {pc}: \"I take the polished crook from its peg, then step back outside and check the sagging gate of the pen before cont… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":6307,"repaired":false,"deltas":4,"rejected":2,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder","atName":"upland valley beyond the hill shoulder","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.shepherds_hut_clearing_on_the_hill_shoulder (shepherd's hut clearing on the hill shoulder < Alderwatch countryside) → loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside); d0 11:50 → d0 12:05; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I crouch low behind a gorse outcrop and watch the two grey-tan animals among the sheep from a distance, not moving yet.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Observe the unknown animals from cover

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the gorse outcrop"},"quote":"I crouch low behind a gorse outcrop"}]]
**Engine lines to narrator:** 1. MOVES — to the gorse outcrop, within upland valley beyond the hill shoulder: he stays at upland valley beyond the hill shoulder; no other place is reached by this step.

**Narrator:** The gorse took him in with a smell of coconut and old flowers, and its spines pricked through the weave of his sleeve wherever he leaned wrong. He made himself still and let the wind do its work with him — it came up the slope from behind the tarn, so his smell and his shape went downwind, away from the animals below.

The distance made small work of them even with the light good. The flock drifted and grazed, careless, and the two grey-tan animals lay apart from it by a dozen lengths, on a patch of short-cropped turf where the sun struck through.

Watched long enough, they resolved. Not dogs. Not wolves either, not with those legs: long in the body, deep through the chest, with a tawny ruff of hair rising along the spine of the neck like a scrubbing-brush gone wrong. One of them slept on its side, flank rising and falling. The other lay with its head up, and the head was the thing to see — broad-muzzled, ears small and rounded, and it did not scan the way a sheepdog or a prowling fox scans, all motion and checking. It watched the tarn. It had watched the tarn when he first caught sight of them from the crest, and minutes on, it was watching the tarn still.

Presently a shadow crossed the water — the thread of ducks, climbing — and the animal's head tracked them the whole way over, smooth as a weathervane, until they slid behind the far rushes. Then it settled its chin onto the turf again.

The flock moved around them and paid them nothing. Once a lamb wandered close and the sleeping one opened one eye, yellow, and closed it.

They had the look of things that were used to this place, and the flock of a flock that was not used to anything — nervous at wing-shadows, a few of them lifting white faces toward the crest of the hill, though the wind and the distance kept him only another shape among shapes.

A shepherd's dog of the uplands would be black-and-white or rough-coated and would never lie down among sheep like a lord among tenants. Whatever these two were, the wild country bred them and the flock had made its peace with them, and neither of those facts told him what they would make of a man with a sword on the hill behind them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ mon.crlupland_broadmuzzled_predators_1 long in the body, deep through the chest crl.uplan… · scene.entered {"id":"mon.crlupland_broadmuzzled_predators_1","band":null} · entity+ mon.crlupland_broadmuzzled_predators_2 long in the body, deep through the chest crl.uplan… · scene.entered {"id":"mon.crlupland_broadmuzzled_predators_2","band":null} · entity.updated {"id":"mon.crlupland_broadmuzzled_predators_1","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.crlupland_broadmuzzled_predators_2","set":{"habitat":"loc.alderwatch.umland","life_stage":"adult"}} · entity.updated {"id":"mon.crlupland_broadmuzzled_predators_1","set":{"group":"crl.upland_broadmuzzled_predators"}} · entity.updated {"id":"mon.crlupland_broadmuzzled_predators_2","set":{"group":"crl.upland_broadmuzzled_predators"}} · entity.updated {"id":"mon.crlupland_broadmuzzled_predators_1","set":{"threat":false}} · entity.updated {"id":"mon.crlupland_broadmuzzled_predators_2","set":{"threat":false}} · entity.updated {"id":"mon.crlupland_broadmuzzled_predators_1","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":… · entity.updated {"id":"mon.crlupland_broadmuzzled_predators_2","set":{"profile":{"model":"creature","anchor":"wolf","body_plan":"Wolf / canid","level":1,"rank":"F","type":"normal","max_hp":23,"atk":9,"def":0,"mdef":0,"init":12,"attack":… · me…
**Turn end:** {"at":"loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder","atName":"upland valley beyond the hill shoulder","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside) → loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside); d0 12:05 → d0 12:05; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_1]","long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_2]"]
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** I rise slowly from cover and walk down toward the flock at a steady, unhurried pace, watching the two grey-tan animals for how they react.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Approach the strange animals carefully

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the flock"},"quote":"I rise slowly from cover and walk down toward the flock at a steady, unhurried pace"}]]
**Engine lines to narrator:** 1. MOVES — to the flock, within upland valley beyond the hill shoulder: he stays at upland valley beyond the hill shoulder; no other place is reached by this step.

**Narrator:** The gorse let him go with a last rake at his sleeve, and he came down the slope the way a man walks into a farmyard — open, unhurried, sword staying sheathed, the crook loose in one hand as a walking thing and not a weapon. Grass gave way to shorter turf, and the turf to ground the sheep had nibbled like a lawn.

The flock noticed him long before the two grey-tan shapes did. First one white face, then five, then the whole drift of them folding away from his line of approach with the practiced ease of animals that had moved for dogs all their lives — except they bunched toward the two predators instead of away from them, herding themselves into the shelter of the bigger animals' nearness. By the time he was a hundred paces out, half the flock stood pressed flank to flank behind the sleeping one, staring at him over each other's backs.

The sleeping one woke like a torch being lit. It came up on its chest with no middle stage at all, and its yellow eyes found him and stayed.

The other one rose the same moment, both of them now, standing with their heads low and their small round ears pinned forward, and the size of them read truer standing: big dogs built on the lines of something that ran things down, taller at the shoulder than a mastiff and longer, the tawny ruff standing up along both necks. Neither growled. Neither came on. They stepped sideways together, a slow flanking shuffle that put the flock behind them and their two bodies between him and it, and the watching one — the one that had studied the tarn — studied him instead, head tipping once, hard to the left, the way a dog looks at a thing it can't put a name to.

The crook in his hand, maybe. Or the sword. Or simply that no shepherd ever walked in from the wild side of the hill alone.

He stopped when the ground under his boots said to stop, twenty paces of short turf between them, and the wind carried the smell of them down to him at last — warm animal, milk-and-musk, sheep-smell gone through them like dye through cloth. They smelled of the flock. They smelled of nothing else he could name.

Behind the nearer one a lamb bleated once, thin and silly, and a big paw shifted, and that was all the sound th…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** scene.position {"id":"mon.crlupland_broadmuzzled_predators_1","band":"MEDIUM","cover":"none"} · scene.position {"id":"mon.crlupland_broadmuzzled_predators_2","band":"MEDIUM","cover":"none"} · scene.awareness {"id":"mon.crlupland_broadmuzzled_predators_1","level":"aware"} · scene.awareness {"id":"mon.crlupland_broadmuzzled_predators_2","level":"aware"} · fact.asserted {"fact":{"id":"f.t10.m20.d5_5.1","s":"mon.crlupland_broadmuzzled_predators_1","p":"guards","o":"the flock of sheep beside its companion","since":{"turn":10,"minute":725},"until":null,"visibility":"public","importance":0.… · fact.asserted {"fact":{"id":"f.t10.m20.d6_6.1","s":"mon.crlupland_broadmuzzled_predators_2","p":"guards","o":"the flock of sheep beside its companion","since":{"turn":10,"minute":725},"until":null,"visibility":"public","importance":0.… · fact.asserted {"fact":{"id":"f.t10.m20.d7_7.1","s":"crl.upland_broadmuzzled_predators","p":"herd","o":"a flock of sheep that bunches toward them for safety","since":{"turn":10,"minute":725},"until":null,"visibility":"public","importan… · time +5 (narration) · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":730,"text":"upland valley beyond the hill shoulder: {pc}: \"I rise slowly from cover and walk down toward the flock at a steady, unhurried pace, watching the two grey-tan… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":true,"kind":"meeting","narrated":"none","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"cre…
**Turn end:** {"at":"loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder","atName":"upland valley beyond the hill shoulder","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside) → loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside); d0 12:05 → d0 12:10; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_1]","long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_2]"]
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** I hold my ground twenty paces off and speak to the two animals in a low, even voice: 'Easy, now. No harm to you or your flock.' I make no move toward the sword, crook loose in my hand.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Talk calmly to the guarding animals

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The words came out level and low, pitched the way a man talks to a horse that hasn't decided about him yet, and the wind took them and did what it liked.

The watching one heard him. That was plain — its ears caught at the sound and held there, both cupped toward him, and for a long moment nothing on the hill moved but the grass. Then it did something no wild thing had done to him yet in this country: it sat. Not retreat and not surrender, but the composed, unhurried sit of an animal that had assessed a thing and filed it, hindquarters folding under it neat as a courtier taking a chair, the tawny ruff settling along its neck. It kept its yellow eyes on him while it did it, and after it had done it.

The second one — the sleeper, the broader through the head — did not sit. It stood a breath longer, nose working, reading the air where his voice had been, and then it made its own judgment, which was different: it walked a slow half-circle, unhurried, putting itself a few lengths nearer him and downhill of the flock both at once, and there it stopped and lay down with its chin on its forepaws. Guarding, still. But resting on the job.

The flock read all of it and took his measure from theirs. The bunched whites of them loosened, one or two drifting back to grazing with their heads low and one eye up, and a singleton that had been pressed at the back wandered out to the side and began clipping the turf as if nothing on two legs had ever come down that hill.

Twenty paces stayed twenty paces. Neither of the big ones came closer, and neither got up again. The sitting one regarded him across the turf with the patience of something that had watched the tarn all morning and could watch him all afternoon, and at length — a minute, maybe more — its head tipped hard to the right, then hard left, the same examining jerk it had given him before, and its eyes went briefly past his shoulder to the crest of the hill he'd come over.

Where nothing was. Nothing he could see, at any rate.

It looked back to him, then to the hill behind him once more, quick, and settled its chin on its paws the way its companion had — two big grey-tan watchers now lying in the sun with their flock ar…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** fact.asserted {"fact":{"id":"f.t11.m22.d1.1","s":"mon.crlupland_broadmuzzled_predators_1","p":"settled","o":"sat down and then lay down watching Alaric, no attack","since":{"turn":11,"minute":730},"until":null,"visibility":"public","i… · fact.asserted {"fact":{"id":"f.t11.m22.d2_2.1","s":"mon.crlupland_broadmuzzled_predators_2","p":"settled","o":"moved a few lengths nearer downhill of the flock and lay down with chin on forepaws, guarding but resting","since":{"turn":… · fact.asserted {"fact":{"id":"f.t11.m22.d3_3.1","s":"mon.crlupland_broadmuzzled_predators_1","p":"glanced_at","o":"the hill crest behind Alaric twice, where nothing was visible","since":{"turn":11,"minute":730},"until":null,"visibility… · fact.asserted {"fact":{"id":"f.t11.m22.d4_4.1","s":"the flock","p":"relaxed","o":"resumed grazing loosely around the two watchers","since":{"turn":11,"minute":730},"until":null,"visibility":"public","importance":0.5,"hard":false,"sour… · scene.awareness {"id":"mon.crlupland_broadmuzzled_predators_1","level":"aware"} · scene.awareness {"id":"mon.crlupland_broadmuzzled_predators_2","level":"aware"} · thread.set {"thread":{"id":"thread.t3.1","text":"The sitting predator twice looked sharply past Alaric's shoulder at the hill crest behind him, where he saw nothing — a sign something may be there","kind":"sign","status":"open","si… · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":730,"text":"upland valley beyond the hill shoulder: {pc}: \"I hold my ground twenty…
**Turn end:** {"at":"loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder","atName":"upland valley beyond the hill shoulder","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside) → loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside); d0 12:10 → d0 12:10; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_1]","long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_2]"]
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** Something behind me has caught their attention — I turn slowly, keeping the animals in view, and scan the hill crest I came over.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Investigate the possible hidden thing on the hill crest

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the hill crest he came over, for whatever caught the animals' attention","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"I turn slowly, keeping the animals in view, and scan the hill crest I came over"}]]
**Engine lines to narrator:** 1. SEARCHES the hill crest he came over, for whatever caught the animals' attention for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 58) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** He turned the way a man turns in a farmyard with dogs around him — slow, weight quiet on the turf, his eyes going back to the two big ones between shifts of the glance to make sure the turn itself wasn't read wrong. Neither of them moved. The sitting one was watching him do it, if anything with a flicker of something like approval, and the other lay chin-down with its eyes already fixed past his hip, uphill, unblinking.

The crest gave him what the crest gave the animals: grass, sky, wind.

He gave it more than they could. The slope he'd come over ran up in long strokes of tussock and rock, and he read it strip by strip the way he'd learned to read any piece of country — gorse patches for shape and shadow, the shoulder-stone for a line that didn't belong, the sky behind it for a suggestion of wings or a rising dust of sheep-or-man. The wind came steadily upslope at his back, which meant whatever the animals had marked had wind in its face or wind behind it, depending on where it stood. He worked the whole crest left to right, then the sky over it, then the saddle beyond where the land dipped out of sight.

Nothing. No shape on the sky, no dark thing against the rocks, no bird flushing where something had pushed it up. The gorse stood the way gorse stands. The hill held its ordinary morning face and looked back at him with all of it.

Twice more, while he searched, the sitting one's head moved — a small, precise snap of the muzzle to a point on the crest left of where he'd come over, hold, return. Not at random. It had a bearing, and it gave him the same one every time. But its body stayed settled, and its companion never even lifted its chin, and the flock went on grazing, and none of those three things was the manner of animals that had a wolf on the ridge.

He found nothing the hill would show a man, and the hill stood behind him all the same, hiding whatever it hid, and the two big ones lay watching it with the patience of things that could watch all day.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the hill crest he came over, for whatever caught the animals' attention","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":58,"success":false,"claimed":false,"by":"engine","seq":1,"search":true,"at":"l…
**World events:** REJECTED thread.change:thread_change  · thread.set {"thread":{"id":"thread.t3.1","text":"The sitting predator repeatedly gave a fixed bearing: a precise snap of the muzzle to a point on the crest left of where Alaric came over, held and returned, while staying settled an… · time +20 (activity) · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":750,"text":"upland valley beyond the hill shoulder: {pc}: \"Something behind me has caught their attention — I turn slowly, keeping the animals in view, and scan the hill… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2390,"repaired":false,"deltas":1,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder","atName":"upland valley beyond the hill shoulder","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside) → loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside); d0 12:10 → d0 12:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_1]","long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_2]"]
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** I nod toward the sitting one and say, 'Show me, then,' and walk slowly and unhurriedly toward the point left of the crest where its muzzle keeps snapping, watching the animals as I go.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Follow the predator's repeated bearing up the slope

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the point left of the crest where its muzzle keeps snapping"},"quote":"walk slowly and unhurriedly toward the point left of the crest where its muzzle keeps snapping, watching the animals as I go"}]]
**Engine lines to narrator:** 1. MOVES — to the point left of the crest where its muzzle keeps snapping, within upland valley beyond the hill shoulder: he stays at upland valley beyond the hill shoulder; no other place is reached by this step.

**Narrator:** The sitting one read the nod the way a drover reads a hand — or maybe it simply read the walking, because the moment he moved off at that easy farmyard pace, angling left along the slope, it rose, shook itself once from ears to tail, and fell in.

Not near him. Parallel, maybe ten paces out, up-slope of his line, matching his pace step for step with the easy long-strided walk of an animal that could have lapped him twice if it cared to. Its companion stayed with the flock. The flock stayed with the companion. And the big grey-tan shape kept station beside him all the way up the hill like a hired guide who had not been paid but had made up its mind anyway.

Twice, as they climbed, its muzzle snapped left to the same bearing — correcting him, near enough. He was drifting a little south of the line it had been showing. When he curved to match it, the head stayed forward, satisfied.

The ground underfoot changed before the crest did. First the tussock gave way to short bent grass, then the grass to a patch where the bent stems stood pale and stiff, and then he was close enough to see it and his next step landed on frost.

Frost. In high summer, on a south-facing shoulder that had been baking since morning — a rough oval of it maybe six paces across, rim to rim, silvering the grass and the stones and smoking faintly where the sun hit it, the cold of it rolling off the ground and up his shins like a cellar door left open. The grass inside the oval hadn't died. It stood green under the white, which was the wrong part, somehow, more wrong than the ice.

And at the middle of it, half-sunk in the turf, a stone. Waist-high, tilted, its face grown over with lichen — and as he came onto the frost's edge the lichen-skin seemed to thin, just at the crack of it, and a seam of the rock underneath showed through, grey-blue and wet-looking, humming. Not sound. He felt it in his back teeth, faint and steady, the way a forge carries through a floor.

His guide stopped at the frost line. Would not cross it. Sat down neatly at the rim, ruff stirring in the wind, and looked at the stone, and then at him, with what looked uncommonly like a report being delivered.

Behind them both the h…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t26.humming_lichen_covered_stone","name":"humming lichen-covered stone","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.umland.upland_valley_beyond_the_hi…
**World events:** scene.position {"id":"mon.crlupland_broadmuzzled_predators_1","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t13.m26.d5_2.1","s":"mon.crlupland_broadmuzzled_predators_1","p":"behaviour","o":"refuses to cross the frost ring around the humming stone; sat down neatly at its rim","since":{"turn":13,"minute":750},"u… · thread.set {"thread":{"id":"thread.t3.1","text":"The sitting predator repeatedly gave a fixed bearing: a precise snap of the muzzle to a point on the crest left of where Alaric came over, held and returned, while staying settled an… · time +15 (narration) · memory.recorded {"memory":{"id":"m.t13.m26.ep","turn":13,"minute":765,"text":"upland valley beyond the hill shoulder: {pc}: \"I nod toward the sitting one and say, 'Show me, then,' and walk slowly and unhurriedly toward the point left o… · pulse.outcome {"v":2,"turn":13,"rolled":true,"open":true,"kind":"strange","narrated":"likely","heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":0,"fight":false,"rej… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3057,"repaired":false,"deltas":7,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder","atName":"upland valley beyond the hill shoulder","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside) → loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside); d0 12:30 → d0 12:45; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_1]","long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_2]"]
**Player's next observation:** Predator B acts like a guide; frost ring is uncrossable for it, stone hums with felt vibration.

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** I crouch at the frost's edge and examine the humming stone closely without stepping inside the ring, turning the lichen-crusted face to the light where the grey-blue seam shows through.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Investigate the strange frost-ringed stone

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The crouch cost him. The cold came up through his knees first, biting through cloth the way a stream bites through boot leather, and by the time he'd settled onto his heels the frost had found every part of him that touched the ground and one or two that didn't. His breath showed faintly in front of his face. Midsummer. On a south shoulder.

He leaned in and let the light work on the stone.

The lichen was old — older than anything else on the hill, by the look of it, grey-green and cracked into tiny plates like dried mud, grown down every side and into every crevice. Where it thinned at the seam, the rock underneath told a different story. The grey-blue of it wasn't stone-grey at all up close; it had depth, like the tarn had depth, a hue that sat a little below the surface, and wet-looking though his eyes swore nothing glistened on it. The hum lived in that seam. He put his palm flat on the ground a hand-span from it and felt it better — not a sound in the ears now but a steady tremor in the bone of his hand, even and patient as a heartbeat that belonged to something sleeping rather than something working.

Around the seam, where the lichen peeled back, the stone's surface showed faint chisel-work. Deliberate. A band of short angled marks worn shallow by more seasons than he could guess at, running around the flank of the rock like a seam of stitching — old, half-swallowed by the lichen, but made by hands. And at the bottom edge, where the stone met the sunken turf, the ground itself had settled in a shallow bowl, as if the thing had come down onto this spot out of the sky rather than up out of it.

He turned his head along the frost ring at that. The oval wasn't quite regular. It followed the stone's tilt, wider downhill, and the grass inside it stood green and unbent under its silver coat — not frost-killed, just frost-kept, as if the cold came out of the ground around the stone rather than down from any sky.

His guide sat ten paces off at the rim, chin lifted, watching him work with an air of a foreman observing a hired hand justify his wage. Behind them both the wind shifted, brief and warm, and the frost smoked where it touched the sun, and the seam humme…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t14.m28.d2.1","s":"obj.t26.humming_lichen_covered_stone","p":"has","o":"old chisel-work, a band of short angled marks half-swallowed by ancient lichen","since":{"turn":14,"minute":765},"until":null,"visi… · fact.asserted {"fact":{"id":"f.t14.m28.d3_2.1","s":"obj.t26.humming_lichen_covered_stone","p":"is","o":"hollowed under by the hum in its grey-blue seam, the ground sunken in a bowl as if it came down from the sky","since":{"turn":14,"… · fact.asserted {"fact":{"id":"f.t14.m28.d4_3.1","s":"obj.t26.humming_lichen_covered_stone","p":"keeps","o":"a frost ring that follows the stone's tilt, cold coming from the ground, grass inside green and unbent","since":{"turn":14,"min… · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":765,"text":"upland valley beyond the hill shoulder: {pc}: \"I crouch at the frost's edge and examine the humming stone closely without stepping inside the ring, turning t… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5609,"repaired":false,"deltas":4,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder","atName":"upland valley beyond the hill shoulder","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside) → loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside); d0 12:45 → d0 12:45; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_1]","long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_2]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** I reach carefully onto the stone and take it, then step back outside the frost ring to see what happens.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Take the humming stone and observe the result

**Plan:** [[{"seq":1,"type":"take","object":"obj.t26.humming_lichen_covered_stone","qty":null,"quote":"I reach carefully onto the stone and take it"},{"seq":2,"type":"go","to":{"scene":"outside the frost ring"},"relation":"approach","quote":"then step back outside the frost ring to see what happens"}]]
**Engine lines to narrator:** 1. TAKES — humming lichen-covered stone along. / 2. MOVES — to outside the frost ring, within upland valley beyond the hill shoulder: he stays at upland valley beyond the hill shoulder; no other place is reached by this step.

**Narrator:** His hands were numb before his fingers finished closing on it.

Not from the ring — he'd braced for that, the cellar-cold of the ground — but from the stone itself, which had a cold all its own, deeper and drier, like iron left in a north wind all winter. The lichen came away from the turf with a reluctant tearing sound, roots and all, and where it had gripped the rock showed the grey-blue seam running clean around the underside, humming up through his wrists and into his elbows, steady as something patient. It was heavier than its size promised. Not absurdly — but the way a full anvil is heavier than a ploughshare of the same reach, weight with a settled quality to it, as if it were content to be lifted because it knew where it was going.

He stepped back. One stride, two, out over the frost line, and the cold quit his boots the way a door closing on a well.

Behind him the ring changed. Not all at once — the frost held for the space of ten heartbeats, silvered and smoking, and then it began to let go. Not melting upward, not running to water. It faded, from the rim inward, like a fire dying down to its coals, and where it had been the grass stood green and unbent and ordinary, unmarked, as if the ice had never been anything but a trick of the light. The sunken bowl stayed. The ground still held the memory of something that had come down hard, sometime long ago.

The stone hummed on in his hands, softer now — or perhaps his arms had simply stopped being bone enough to carry the feel of it, and it lived only in the palms.

His guide had come up off its haunches. It stood watching the fading ring with its ruff up, not hackles-lit exactly, but interested in a way it had not let itself be before, and it looked from the vanished frost to the stone in his arms, and then a long way up the hill — along the same old bearing, out past the crest, toward whatever sat farther along that line — and back to him.

Its companion came up the slope at an easy canter, breasted the rise, and stopped. Two broad heads, one silence, both fixed on the thing he carried, and neither of them made a sound about it.

The stone sat in his arms, heavy as its own decision, and hummed.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t26.humming_lichen_covered_stone","to":{"entity":"pc"}}
**World events:** REJECTED object.move:engine_booked  · fact.asserted {"fact":{"id":"f.t15.m30.d2.1","s":"loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder","p":"frost_ring_faded","o":"the frost ring faded from the rim inward after the stone was taken, leaving green unmarked gra… · scene.position {"id":"mon.crlupland_broadmuzzled_predators_2","band":"SHORT","cover":"none"} · fact.asserted {"fact":{"id":"f.t15.m30.d4_3.1","s":"mon.crlupland_broadmuzzled_predators_1","p":"interest","o":"ruff up, watching the vanished frost and the carried stone with a new interest, silent","since":{"turn":15,"minute":765},"… · thread.set {"thread":{"id":"thread.t15.1","text":"the guide predator looked a long way up the hill along the same old bearing, past the crest, toward whatever sits farther along that line","kind":"mystery","status":"open","since":{… · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":765,"text":"upland valley beyond the hill shoulder: {pc}: \"I reach carefully onto the stone and take it, then step back outside the frost ring to see what happens.\"","w… · pulse.outcome {"v":2,"turn":15,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2846,"repaired":false,"deltas":5,"rejected":1}
**Turn end:** {"at":"loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder","atName":"upland valley beyond the hill shoulder","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside) → loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside); d0 12:45 → d0 12:45; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_1]","long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_2]"]
**Player's next observation:** Stone lifted from ring ended the frost; guide now looks farther up the same bearing, hinting at another thing along the line.

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** I carry the stone along the bearing the guide has been showing, past the crest toward whatever lies farther along that line, letting the two predators lead.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Follow the guide's bearing beyond the crest with the humming stone

**Plan:** [[{"seq":1,"type":"go","to":{"new":"whatever lies farther along that bearing, beyond the crest"},"guide":"mon.crlupland_broadmuzzled_predators_1","quote":"I carry the stone along the bearing the guide has been showing, past the crest toward whatever lies farther along that line, letting the two predators lead"}]]
**Engine lines to narrator:** 1. GOES — to whatever lies farther along that bearing, beyond the crest, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. Only with the long in the body, deep through the chest leading him: if the long in the body, deep through the chest does not go with him in this reply, he stays at upland valley beyond the hill shoulder.

**Narrator:** The two of them took the point like it was a job they'd been waiting to be offered. The first one — the one that had led him up the slope — swung out ahead, nose low at first, then lifted, reading the wind over the crest. The second ranged wide to his off side, and behind them the flock stayed where it was, bunched and grazing, none of them following, none of them seeming to expect to.

The stone rode heavy in his arms. Not unmanageable — but it wanted a certain walk, a slow deliberate pace, and its hum had changed in the hour since he lifted it. Softer. Or warmer. He couldn't have said which, only that the tremor in his palms no longer felt like sleeping. It felt like turning over.

Over the crest the land fell away into a shallow upland bowl, greener than the hill behind, with a thin stream threading it and old lichen-spattered rocks shouldering out of the turf in a rough line — too regular for rocks, he saw as the pitch carried him down, and then close enough to see why. The chisel-work again. Short angled marks worn shallow, running round each one. Half a dozen of them, tilted, lichen-grown, spaced down the line like a fence of very patient teeth — each one older looking than his arms could guess, and every one of them silent.

But not dead. When he was three stone-lengths from the first, its lichen seam showed the same grey-blue underneath, and the ground at its foot held a ring of dead summer grass — a ghost of the frost oval, burned brown and crisp where the cold had once sat around it for years before letting go.

The predators stopped at the head of the line. Sat, both of them, flanking the first stone, and looked back at him and then at the last rock in the line — a bare patch of ground beyond it where the turf was torn and shivered and a hollow gaped in the earth, dark and fresh, as if something had recently risen out of it, or climbed down in.

The stream ran quiet. The line of stones hummed, faintly, in sequence — the nearest, then the next, so faint it was more in the teeth than the ears.

The hollow breathed. A slow, faint inward draw of air, the way a door pulls when something large is coming up from below.

The stone in his arms hummed back at i…

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.umland.upland_bowl_with_the_line_of_standing_stones (site, parent loc.alderwatch.umland) · entity.updated {"id":"mon.crlupland_broadmuzzled_predators_1","set":{"left":{"at":"loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder","minute":765,"turn":16,"leg":false}}} · entity.updated {"id":"mon.crlupland_broadmuzzled_predators_2","set":{"left":{"at":"loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder","minute":765,"turn":16,"leg":false}}} · moved → loc.alderwatch.umland.upland_bowl_with_the_line_of_standing_stones · time +15 (travel) · fact.asserted {"fact":{"id":"f.t16.m32.d4.1","s":"obj.t26.humming_lichen_covered_stone","p":"hums","o":"answered the hollow distinctly once, like a word","since":{"turn":16,"minute":780},"until":null,"visibility":"public","importance"… · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":780,"text":"upland bowl with the line of standing stones: {pc}: \"I carry the stone along the bearing the guide has been showing, past the crest toward whatever lies fart… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":1,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2221,"repaired":false,"deltas":4,"rejected":0,"moves":{"alaric_here":1},"snaps":[{"seq":2,"type":"fact","rule":"entity_fact","w…
**Turn end:** {"at":"loc.alderwatch.umland.upland_bowl_with_the_line_of_standing_stones","atName":"upland bowl with the line of standing stones","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.upland_valley_beyond_the_hill_shoulder (upland valley beyond the hill shoulder < Alderwatch countryside) → loc.alderwatch.umland.upland_bowl_with_the_line_of_standing_stones (upland bowl with the line of standing stones < Alderwatch countryside); d0 12:45 → d0 13:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** I set the humming stone down at the head of the line beside the two predators, then stand back and watch the hollow and the stones to see what the stones do with it.
*HUD:* {"steps":[],"looks":null,"problem":null}
*intent:* Place the stone with its line and observe

**Plan:** [[{"seq":1,"type":"drop","object":"obj.t26.humming_lichen_covered_stone","qty":1,"quote":"I set the humming stone down at the head of the line beside the two predators"},{"seq":2,"type":"activity","kind":"wait","what":"watching the hollow and the stones to see what they do with it","minutes":null,"until":null,"watch":null,"shelter":null,"quote":"then stand back and watch the hollow and the stones to see what the stones do with it"}]]
**Engine lines to narrator:** 1. DROPS — humming lichen-covered stone; it stays here, not his gear until he takes it again. / 2. WAITS watching the hollow and the stones to see what they do with it for a while (at most 120 minutes; the story decides how long it takes and what it yields).

**Narrator:** He set it down on the turf at the head of the line, between the two seated watchers, and the weight left his arms with an almost audible relief — his, not the stone's. The hum did not change. It lay in the grass like it had always meant to lie there.

Then the line woke.

Not the one he'd carried. That one settled, its seam dimming from grey-blue to a dull iron grey, going quiet the way a bell goes quiet — done ringing. But the nearest of the standing stones took the sound up. Its lichen seam flushed faintly blue, and the hum moved down the line, stone to stone, each one answering as the one before it stilled, patient as footsteps, until it reached the last rock at the torn hollow. The hum stopped there. The hollow did not.

The draw of air reversed. What had been breathing in began, slowly, to breathe out, and warm air came up out of the dark — animal-warm, mineral-sour, carrying a smell like wet caves and old copper. The turf at the rim shifted, bulged, subsided. Something down there moved without showing itself, and the ground told the size of it: the tremor of it reached his boot soles, slow and vast and unhurried, the pace of a thing that had waited a long while and saw no reason to stop waiting now.

Around the nearest standing stones, one after the other, frost rings bloomed — faint at first, then silver and sure, spreading out over the dead brown ghosts of the old ovals, laying new cold down over the burn marks like fresh snow over old scars. The line of them glimmered in the sun, six pale ovals strung down the bowl, and the green stream ran through the middle of them untouched.

The two predators stood up. Neither growled, neither gave ground. The first planted itself between the hollow and the flock bunched at the bowl's rim; the second sat again at the head of the line, beside the quiet stone, and fixed its eyes on the dark breathing hole and stayed there like a door-post.

The ground at the hollow's lip cracked once — a clean split in the turf, a hand's width wide, running outward — and then everything stopped moving, and waited.

The hollow breathed. The stones held their cold. And nothing yet came up.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.moved {"id":"obj.t26.humming_lichen_covered_stone","to":{"loc":"loc.alderwatch.umland.upland_bowl_with_the_line_of_standing_stones"},"delivery_origin":"obj.t26.humming_lichen_covered_stone","delivery_capacity":1}
**World events:** scene.entered {"id":"mon.crlupland_broadmuzzled_predators_1","band":"MEDIUM"} · scene.entered {"id":"mon.crlupland_broadmuzzled_predators_2","band":"MEDIUM"} · fact.asserted {"fact":{"id":"f.t17.m34.d4.1","s":"loc.alderwatch.umland.upland_bowl_with_the_line_of_standing_stones","p":"stones_answer","o":"the standing stones took up the hum stone to stone and bloomed frost rings over the old ova… · fact.asserted {"fact":{"id":"f.t17.m34.d5_2.1","s":"feat.1","p":"changed","o":"its draw reversed: it breathes out warm, mineral-sour air and the turf at its lip cracked a hand's width wide","since":{"turn":17,"minute":780},"until":nul… · memory.recorded {"memory":{"id":"m.t17.m34.d6_3.1","turn":17,"minute":780,"text":"the humming stone, laid at the head of the line, quieted while the standing stones carried the hum down to the torn hollow — which then breathed out warm … · time +60 (activity) · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":840,"text":"upland bowl with the line of standing stones: {pc}: \"I set the humming stone down at the head of the line beside the two predators, then stand back and watch… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3389,"repaired":false,"deltas":5,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.umland.upland_bowl_with_the_line_of_standing_stones","atName":"upland bowl with the line of standing stones","focus":null,"missed":[]}
**State:** loc.alderwatch.umland.upland_bowl_with_the_line_of_standing_stones (upland bowl with the line of standing stones < Alderwatch countryside) → loc.alderwatch.umland.upland_bowl_with_the_line_of_standing_stones (upland bowl with the line of standing stones < Alderwatch countryside); d0 13:00 → d0 14:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_1]","long in the body, deep through the chest*[mon.crlupland_broadmuzzled_predators_2]"]
**Player's next observation:** —


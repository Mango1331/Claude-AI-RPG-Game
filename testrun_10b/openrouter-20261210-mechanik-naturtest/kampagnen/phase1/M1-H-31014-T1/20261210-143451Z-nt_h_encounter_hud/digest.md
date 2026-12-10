# Digest 20261210-143451Z-nt_h_encounter_hud (digest v4, Mechanik-Naturtest)

## Turn 1 (chat 1/2, reply: system)
**Player (via text):** I choose the Warrior class.
*intent:* Pick Warrior as base class in creation step 1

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
**Player (via text):** I pick Heavy Slash and Guard.
*intent:* Finish creation with two legal Warrior skills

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
**Player (via text):** I shoulder my pack and set out from Alderwatch on the east road, keeping an eye out for other travellers.
*intent:* Leave town and explore the countryside

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the east road"},"quote":"I shoulder my pack and set out from Alderwatch on the east road, keeping an eye out for other travellers."}]]
**Engine lines to narrator:** 1. GOES — to the east road, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The gate wardens at the east post gave his pack a bored glance and waved him through, and then Alderwatch was at his back: the clatter of the morning market thinning behind the walls, the smell of alder-bark dye and bread smoke giving way to the green smell of the verge.

The east road ran broad and well-trodden, wheel ruts baked hard by recent sun. On his left the city ditch trailed off into hedgerows; on his right, past a crumbling stone drain, a farmer's boy was driving two grey geese along the grass, hurling clods of dirt when they strayed. Somewhere beyond the fields a woodpecker hammered, regular as a temple bell.

Traffic was thin but real. A carter overtook him within the first mile, plodding oxen and a load of split alder timber, and offered a nod but no words. Later, two women walking the other way with market baskets argued quietly about somebody named Breth; the younger one glanced at his sword and fell silent until they'd passed. Then a lone rider at a trot, dust on his coat, gone again in a moment.

The sun climbed. His shadow shortened at his heel. Ahead the road ran straight through open farmland toward a line of woods on the far horizon, blue-green and slow to come nearer. A waystone at the second mile read the old letters nearly worn smooth — some name, and the number of leagues beneath it too rubbed to read.

A crow worked a fence post for grubs a few paces off, paying him no mind. Nothing on the road had stopped him, and nothing yet had met him. The morning stayed with the road.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.the_east_road (site, parent loc.alderwatch) · moved → loc.alderwatch.the_east_road · time +15 (travel) · memory.recorded {"memory":{"id":"m.t3.m6.ep","turn":3,"minute":555,"text":"the east road: {pc}: \"I shoulder my pack and set out from Alderwatch on the east road, keeping an eye out for other travellers.\"","who":["pc"],"about":[],"witn… · pulse.outcome {"v":2,"turn":3,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4886,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.the_east_road","atName":"the east road","focus":null,"missed":[]}
**State:** loc.alderwatch.verge (public roadside verge outside Alderwatch < Alderwatch) → loc.alderwatch.the_east_road (the east road < Alderwatch); d0 09:00 → d0 09:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 4 (chat 7/8, reply: narrator)
**Player (via text):** I keep walking east along the road toward the distant treeline, watching the verges for anything of interest.
*intent:* Continue exploring the east road

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the treeline east along the road"},"quote":"I keep walking east along the road toward the distant treeline"},{"seq":2,"type":"activity","kind":"search","what":"the verges for anything of interest","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"watching the verges for anything of interest"}]]
**Engine lines to narrator:** 1. GOES — to the treeline east along the road, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the verges for anything of interest for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 51) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The farmed land held on for another mile or so, then gave out. The fields narrowed to a half-tended strip, then to rough pasture gone to thistle, and the hedges wandered off toward a stone sheepfold with no sheep in it. After that the road belonged to the land, and the land to the woods.

He watched the verges as he went. Grass, tall and flattened in places by some heavier passage — but the dews of two nights had blurred whatever had pressed it, and by mid-morning even the shape of the压 was gone. A hawk crossed the field with something small and dark in its talons and dropped nothing on the way. At the third mile a cart-track branched off south toward a distant chimney-smoke, and the verge near the junction showed hoofprints, old, rain-crusted, and nothing else worth a second look. If the road held anything of interest, the road kept it.

The trees came up slowly, then all at once. Oak and beech mostly, with the light failing to reach the ground beneath them, and the air changed as he drew level with the treeline — cooler, damper, full of the smell of leaf-rot and something faintly fungal. The sound of the morning shifted too: no birdsong near the roadside, just a distant wood pigeon and the whisper of the canopy.

Here at the edge the road continued straight into the trees, wide enough for a cart, the ruts still visible in the leaf litter. A few paces in, a hunter's old blaze marked a trunk — a scar of pale sapwood, long weathered grey. Off to the left, the undergrowth stood thicker.

He'd found nothing on the way in, and the treeline itself offered nothing more than shade and the wood beyond it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the verges for anything of interest","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":51,"success":false,"claimed":false,"by":"engine","seq":2,"search":false,"at":"loc.alderwatch.the_east_road","focus…
**World events:** place+ loc.alderwatch.treeline_east_of_alderwatch (site, parent loc.alderwatch) · moved → loc.alderwatch.treeline_east_of_alderwatch · time +15 (travel) · fact.asserted {"fact":{"id":"f.t4.m8.d4.1","s":"road","p":"runs","o":"straight into the woods east, wide enough for a cart with visible ruts","since":{"turn":4,"minute":570},"until":null,"visibility":"public","importance":0.5,"hard":f… · fact.asserted {"fact":{"id":"f.t4.m8.d5_2.1","s":"road","p":"has_branch","o":"a cart-track branching south toward distant chimney-smoke at the third mile","since":{"turn":4,"minute":570},"until":null,"visibility":"public","importance"… · time +30 (activity) · memory.recorded {"memory":{"id":"m.t4.m8.ep","turn":4,"minute":600,"text":"Treeline east of Alderwatch: {pc}: \"I keep walking east along the road toward the distant treeline, watching the verges for anything of interest.\"","who":["pc"… · pulse.outcome {"v":2,"turn":4,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":50679,"repaired":false,"deltas":3,"rejected":0,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.alderwatch.treeline_east_of_alderwatch","atName":"Treeline east of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.the_east_road (the east road < Alderwatch) → loc.alderwatch.treeline_east_of_alderwatch (Treeline east of Alderwatch < Alderwatch); d0 09:15 → d0 10:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 5 (chat 9/10, reply: narrator)
**Player (via text):** I walk into the woods along the cart-wide track, watching ahead and listening as I go.
*intent:* Explore the woods beyond the treeline

**Plan:** [[{"seq":1,"type":"go","to":{"scene":"the cart-wide track into the trees"},"quote":"I walk into the woods along the cart-wide track, watching ahead and listening as I go"}]]
**Engine lines to narrator:** 1. MOVES — to the cart-wide track into the trees, within Treeline east of Alderwatch: he stays at Treeline east of Alderwatch; no other place is reached by this step.

**Narrator:** The trees took the road as if they'd been waiting for it. Ten paces in, the daylight went green and dappled, and the noise of the open fields — wind, insects, the far creak of a fence — dropped away to almost nothing. His boots on the packed ruts sounded loud to him for the first dozen steps, so he slowed and let the rhythm ease.

The track ran straight for a while, then bent gently around a stand of beech with hanging, papery leaves. Here and there old cut-marks showed on the oaks: woodsmen's work, years past, the stumps of removed limbs healed into knuckles. A cart had come this way not long ago — the ruts held a clean edge and the odd fresh hoofprint lay over the older mess — but nothing passed while he walked, and nothing crossed.

He listened as he went. Wood pigeon again, further off now. Something small working through the leaf litter to his right, quick and gone. A branch cracking somewhere out of sight, heavy enough to be a deer or a man, then silence, then no second sound. The light under the canopy shivered once when a wind moved through high up, and the smell of rot and damp came stronger with it.

The wood thickened around the track as he went deeper. Undergrowth crowded closer on both sides, ferns and bramble, and the sun on the path came in patches. A quarter mile or so in, the ground rose slightly toward a knuckle of rock where the track forked — a lesser path breaking off downhill to the left, barely more than a deer trail, and the main track holding on east.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** memory.recorded {"memory":{"id":"m.t5.m10.ep","turn":5,"minute":600,"text":"Treeline east of Alderwatch: {pc}: \"I walk into the woods along the cart-wide track, watching ahead and listening as I go.\"","who":["pc"],"about":[],"witnesse… · pulse.outcome {"v":2,"turn":5,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1188,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.treeline_east_of_alderwatch","atName":"Treeline east of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.treeline_east_of_alderwatch (Treeline east of Alderwatch < Alderwatch) → loc.alderwatch.treeline_east_of_alderwatch (Treeline east of Alderwatch < Alderwatch); d0 10:00 → d0 10:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** A branch cracked heavily off to the right earlier and then went silent — could be an animal or a person. The cart ruts and fresh hoofprints suggest someone uses this track regularly.

## Turn 6 (chat 11/12, reply: narrator)
**Player (via text):** I take the main track east where it forks, keeping watch on the undergrowth as I go.
*intent:* Continue exploring the wooded track

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the main track east"},"relation":"continue","quote":"I take the main track east where it forks"}]]
**Engine lines to narrator:** 1. GOES — to the main track east, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The fork fell behind him, the lesser path slipping down into shadow between the ferns, and the main track held on east the way a road does when it has been a road for longer than the trees around it. The ruts deepened where the ground softened, then firmed again as the track climbed over a shelf of pale stone. Wheel-grooves had worn the rock smooth and shiny there, like a throat polished by centuries of carts.

He kept watch on the undergrowth as he went. The ferns stood thick and mostly still. Once, a quarter hour along, a patch of bramble shivered in the middle of its own weight with no wind to move it — something the size of a hare, or a cat, going about its business — and went still again before he'd finished looking at it. Further on, a rotten log across the track showed fresh claw-scars at both ends where some animal had been using it as a scratching post. The shavings and scuffs on the wood were a day old, maybe two, and the creature that made them had not troubled to come back while he was standing there.

The wood changed character as it deepened. Beech gave way to older oak, thicker through the body, and the canopy closed so far overhead that the light beneath came grey-green and even, without real shadows. Moss took the north faces of every trunk. Somebody had worked this wood once — he passed a decaying cairn of trimmed branches where a woodman had left his leavings, and, a little beyond, the old iron head of an axe, eaten to a flake of rust, driven deep into a trunk and forgotten.

No birds sang anywhere near the track itself. The wood pigeon called off to the south, always the same distance away, as if it walked with him.

The track began a long, gradual descent. Ahead, downslope, the trees thinned toward a brighter gap in the canopy — daylight, and under it a suggestion of open ground, with something built or grown dark at its far side.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** place+ loc.alderwatch.the_main_track_east (site, parent loc.alderwatch) · moved → loc.alderwatch.the_main_track_east · time +15 (travel) · memory.recorded {"memory":{"id":"m.t6.m12.ep","turn":6,"minute":615,"text":"the main track east: {pc}: \"I take the main track east where it forks, keeping watch on the undergrowth as I go.\"","who":["pc"],"about":[],"witnesses":["pc"],… · pulse.outcome {"v":2,"turn":6,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2481,"repaired":false,"deltas":0,"rejected":0}
**Corrections:** ["Your last reply left open what happened to: action 1; the engine treats it as not done."]
**Turn end:** {"at":"loc.alderwatch.the_main_track_east","atName":"the main track east","focus":null,"missed":[]}
**State:** loc.alderwatch.treeline_east_of_alderwatch (Treeline east of Alderwatch < Alderwatch) → loc.alderwatch.the_main_track_east (the main track east < Alderwatch); d0 10:00 → d0 10:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 7 (chat 13/14, reply: narrator)
**Player (via text):** I walk on toward the brighter gap in the trees, watching the dark shape at its far side as I approach.
*intent:* Explore toward the clearing ahead

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the brighter gap in the trees"},"relation":"reach","quote":"I walk on toward the brighter gap in the trees, watching the dark shape at its far side as I approach"}]]
**Engine lines to narrator:** 1. GOES — to the brighter gap in the trees, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The descent steepened, and the moss went from a covering to a carpet underfoot, thick enough to hush his steps. The dark shape at the gap's far side grew as he came down: at first a shadow among trunks, then a low wall, then a wall with corners, man-made, the stones pale where lichen had not yet taken them.

The trees opened without ceremony. The track ran out of the wood and into daylight — a rough meadow of coarse grass and scrub, maybe fifty paces across, brighter than it had any right to be after so long under the canopy. The sun stood high enough now that its light fell flat into the clearing, warming the air, and the smell changed too: crushed grass and warm stone instead of leaf-rot.

The wall stood at the clearing's far side. Old masonry, chest-high in places, fallen to knee-high in others, running maybe thirty paces from one fallen corner to the other. Beyond it the wood began again, darker and closer than it had been. A doorway-gap faced the track, and a strip of paving ran from that gap out into the grass, its stones settling unevenly into the turf.

Near the wall, the grass grew thicker and darker where a roof had once been. A single stone kerb lay tumbled on the paving strip, and the kerb's edge held carved letters, worn to a sliver by weather, too old to read.

 Kerb with worn lettering, old wall, empty clearing. The ruins stood quiet in the sun, and the quiet, after the wood, was loud.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** object.created {"object":{"id":"obj.t14.tumbled_kerb_with_worn_lettering","name":"tumbled kerb with worn lettering","kind":"item","stack":false,"qty":1,"unit":null,"use":"tool","holder":{"loc":"loc.alderwatch.ruin_clearing_east_of_alde…
**World events:** place+ loc.alderwatch.ruin_clearing_east_of_alderwatch (site, parent loc.alderwatch) · moved → loc.alderwatch.ruin_clearing_east_of_alderwatch · time +15 (travel) · memory.recorded {"memory":{"id":"m.t7.m14.ep","turn":7,"minute":630,"text":"ruin clearing east of Alderwatch: {pc}: \"I walk on toward the brighter gap in the trees, watching the dark shape at its far side as I approach.\"","who":["pc"]… · pulse.outcome {"v":2,"turn":7,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":1,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2541,"repaired":false,"deltas":2,"rejected":0,"moves":{"alaric_here":1}}
**Turn end:** {"at":"loc.alderwatch.ruin_clearing_east_of_alderwatch","atName":"ruin clearing east of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.the_main_track_east (the main track east < Alderwatch) → loc.alderwatch.ruin_clearing_east_of_alderwatch (ruin clearing east of Alderwatch < Alderwatch); d0 10:15 → d0 10:30; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 8 (chat 15/16, reply: narrator)
**Player (via text):** I walk to the tumbled kerb and examine the worn lettering, then look over the ruin's doorway-gap for anything of interest.
*intent:* Explore the ruin and the carved kerb

**Plan (repaired):** [[{"seq":1,"type":"go","to":{"new":"the tumbled kerb"},"relation":"reach","quote":"I walk to the tumbled kerb"},{"seq":2,"type":"attempt","feature":"obj.t14.tumbled_kerb_with_worn_lettering","aim":"examine","approach":"examine the worn lettering","stat":"PER","tool":null,"possible":null,"quote":"examine the worn lettering"},{"seq":3,"type":"activity","kind":"search","what":"the ruin's doorway-gap for anything of interest","minutes":null,"until":null,"quote":"look over the ruin's doorway-gap for anything of interest"}],[{"seq":1,"type":"go","to":{"new":"the tumbled kerb"},"relation":"reach","quote":"I walk to the tumbled kerb"},{"seq":2,"type":"other","what":"examine the kerb's worn lettering","quote":"examine the worn lettering"},{"seq":3,"type":"activity","kind":"search","what":"the ruin's doorway-gap for anything of interest","minutes":null,"until":null,"quote":"look over the ruin's do…
**Engine lines to narrator:** 1. GOES — to the tumbled kerb, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. DOES — "examine the worn lettering": his own action; tell it as it happens. It books nothing: no HP, MP, STA, stats or Stat Points, Skills, coin or possessions change by it. / 3. SEARCHES the ruin's doorway-gap for anything of interest for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 76) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The kerb lay where it had fallen, half-buried in the turf at the edge of the paving strip. He crouched over it. The carving ran along the top edge, letters once, but the weather had taken its tithe over long years: a ridge of stone with suggestions in it, a stroke that might have been the leg of an A or the spine of an E, another that could have been anything. He traced one with a fingertip. The groove still held a shallow depth where the lichen had not filled it, but the shapes themselves were gone past reading — worn not to illegible, but to almost nothing at all. Whatever it had said, someone had wanted it said at a doorway, in stone, a long time ago.

Nothing about the stone told him who. The work was ordinary masonry, good joints, no mark or crest, and the lichen on its underside was the same dull grey-green as everywhere else in this clearing.

He straightened and crossed the paving strip to the doorway-gap.

The gap itself stood where a door had been, the jambs still square after all the roof was gone. Inside, the ruin opened into a single long room, chest-high grass growing up through the cracked floor, the far wall fallen outward into a green heap. A rafter lay across one corner, black with age, spongy under its bark. Sun fell in through the open roof in a wide slab, and midges hung in it.

He looked. The walls, the floor edges, the shadowed corners where the roof still held a lip of covering — he worked through them the way a man does when he wants a thing to be there: turned stones that might have been turned before, a recess in the jamb that proved to be only a recess, a dark stain on the flags that was water-rot and nothing else.

The room gave him back his own looking. Whatever this place had been, it had been stripped or emptied so long ago that even the mice had nothing to guard.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the ruin's doorway-gap for anything of interest","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":76,"success":false,"claimed":false,"by":"engine","seq":3,"search":false,"at":"loc.alderwatch.ruin_clea…
**World events:** place+ loc.alderwatch.the_tumbled_kerb (site, parent loc.alderwatch) · moved → loc.alderwatch.the_tumbled_kerb · time +15 (travel) · time +15 (activity) · memory.recorded {"memory":{"id":"m.t8.m16.ep","turn":8,"minute":660,"text":"the tumbled kerb: {pc}: \"I walk to the tumbled kerb and examine the worn lettering, then look over the ruin's doorway-gap for anything of interest.\"","who":["… · pulse.outcome {"v":2,"turn":8,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":1395,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.the_tumbled_kerb","atName":"the tumbled kerb","focus":null,"missed":[]}
**State:** loc.alderwatch.ruin_clearing_east_of_alderwatch (ruin clearing east of Alderwatch < Alderwatch) → loc.alderwatch.the_tumbled_kerb (the tumbled kerb < Alderwatch); d0 10:30 → d0 11:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 9 (chat 17/18, reply: narrator)
**Player (via text):** I search the fallen corner of the wall and the grass-filled interior where the roof once was, looking for any stones or objects of interest.
*intent:* Search the rest of the ruin once, then move on

**Plan:** [[{"seq":1,"type":"activity","kind":"search","what":"the fallen corner of the wall and the grass-filled interior for stones or objects of interest","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"quote":"I search the fallen corner of the wall and the grass-filled interior where the roof once was, looking for any stones or objects of interest"}]]
**Engine lines to narrator:** 1. SEARCHES the fallen corner of the wall and the grass-filled interior for stones or objects of interest for a while. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 58) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.

**Narrator:** The fallen corner came down to its footings under the grass, and he worked along them. The heap was what it looked like: wall-stones tumbled outward in the order they had fallen, lowest ones oldest, all of them carrying nothing but weather and moss. He pulled at a couple, shifted one flat slab that looked promising under its green skin, and found beneath it only earth packed hard by its own long weight. A marble-sized snail shell clung to one stone's underside. That was the sum of the corner's secrets.

He went into the grass-filled interior next and gave it the same thoroughness. Wading the chest-high growth in the wide slab of sunlight, working by sections along where the floor must be, he stamped and probed and turned over what there was to turn. The flags under the grass were cracked but bare. A larger rubble patch at the north end proved to be the chimney-base, nothing in it but a spider's funnel web. Where the roof had covered, the ground was darker and richer and the grass grew ranker, and he worked through that too, bending and sweeping with his hands until his sleeves were damp and green to the elbow.

The ruin gave up nothing because it had nothing to give. No cache, no dropped coin, no stone that differed from its fellows. Whatever anyone had left here, time had taken longer to be done with it than his search took to conduct.

He straightened out of the grass. A red-fly-green insect hung in the sun-slab over his head, and somewhere off in the wood beyond the wall, the wood pigeon called again.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the fallen corner of the wall and the grass-filled interior for stones or object","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":58,"success":false,"claimed":false,"by":"engine","seq":1,"search":tru…
**World events:** time +45 (activity) · memory.recorded {"memory":{"id":"m.t9.m18.ep","turn":9,"minute":705,"text":"the tumbled kerb: {pc}: \"I search the fallen corner of the wall and the grass-filled interior where the roof once was, looking for any stones or objects of int… · pulse.outcome {"v":2,"turn":9,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pul… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":2790,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.the_tumbled_kerb","atName":"the tumbled kerb","focus":null,"missed":[]}
**State:** loc.alderwatch.the_tumbled_kerb (the tumbled kerb < Alderwatch) → loc.alderwatch.the_tumbled_kerb (the tumbled kerb < Alderwatch); d0 11:00 → d0 11:45; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 10 (chat 19/20, reply: narrator)
**Player (via text):** The ruin is picked clean. I leave it behind and continue along the track east, into the darker wood beyond the wall, watching the undergrowth as I go.
*intent:* Continue exploring east past the ruin

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch.treeline_east_of_alderwatch","quote":"I leave it behind and continue along the track east, into the darker wood beyond the wall"},{"seq":2,"type":"activity","kind":"search","what":"the undergrowth as he goes","minutes":null,"until":null,"learn":null,"learn_rank":null,"teacher":null,"tags":null,"aspects":null,"material":null,"watch":null,"shelter":null,"quote":"watching the undergrowth as I go"}]]
**Engine lines to narrator:** 1. GOES — to Treeline east of Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop. / 2. SEARCHES the undergrowth as he goes for a while at Treeline east of Alderwatch, once he is there (his way of this message): if the reply does not take him there, he does not search there and finds nothing of it. SEARCH CHECK (PER 5 vs 6): 45.45% (d100 78) → FAILURE — he finds nothing new this way: say so plainly (no false lead, nothing he wrongly believes, no interchangeable hint); what is there stays as it is, and another place, method or tool may still find it.
**Conditionals:** [{"seq":2,"kind":"search","condition":"arrive","at":"loc.alderwatch.treeline_east_of_alderwatch","events":[{"t":"check.recorded","d":{"what":"the undergrowth as he goes","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":78,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.treeline_east_of_alderwatch","focus":["undergrowth","goes"],"found":null,"sig":""}}]}]

**Narrator:** He left the ruin behind him with the grass shaking itself off his sleeves, and the track took him on eastward.

The wood beyond the wall was older and darker than the way he had come. The canopy closed overhead until the light went grey-green, and the air cooled by degrees, the smell turning back to leaf-rot and wet bark. The cart ruts ran on underfoot, fainter here, grown with a stripe of wiregrass, but still plain enough to follow. He watched the undergrowth as he went — bracken, fern, the occasional snag of fallen branch — and for a long while the wood answered with nothing but its own small business: a squirrel scolding somewhere overhead, midges in the shaded stretches, the track stretching on.

Past the third mile the trees began to thin, and light gathered ahead until he came out at the treeline east of Alderwatch. Open country unrolled from the wood's edge: long fields, hedgerows, the faint glint of a stream off to the north, and behind and below, maybe an hour's walk back the way he had come, the walls of Alderwatch with its smoke standing up into the noon sky. The whole eastward country lay quiet under the sun.

He worked along the wood's margin, through the edge-brush where the trees met the fields, watching what the undergrowth held. It held what it had always held here — fern, thorn, a rabbit-run or two worn into the verge, a woodpecker's hammering somewhere back in the timber. Nothing new presented itself, and the longer he looked the plainer that became: if anything kept to this stretch of edge, it gave him no sign of it now.

While he stood there among the brush, sound came up the road behind him. A small procession was making its way toward Alderwatch along the track he had walked: four figures afoot in dark clothing, walking two by two behind a mule-drawn cart that carried a box lashed down and covered with a cloth. Slow-going, quiet, no mourning bells on it. A country funeral, most like, heading into the city for the burying. They had not reached him yet and showed no interest in the man standing in the treeline; the road ran on clear past him if he wanted nothing of them.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** check.recorded {"what":"the undergrowth as he goes","stat":"PER","actor":5,"opposition":6,"chance":45.45,"roll":78,"success":false,"claimed":false,"by":"engine","seq":2,"search":true,"at":"loc.alderwatch.treeline_east_of_alderwatch","f…
**World events:** moved → loc.alderwatch.treeline_east_of_alderwatch · time +15 (travel) · time +45 (activity) · memory.recorded {"memory":{"id":"m.t10.m20.ep","turn":10,"minute":765,"text":"Treeline east of Alderwatch: {pc}: \"The ruin is picked clean. I leave it behind and continue along the track east, into the darker wood beyond the wall, watc… · pulse.outcome {"v":2,"turn":10,"rolled":true,"open":true,"kind":"life","narrated":"none","heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":13039,"repaired":false,"deltas":0,"rejected":0}
**Turn end:** {"at":"loc.alderwatch.treeline_east_of_alderwatch","atName":"Treeline east of Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.the_tumbled_kerb (the tumbled kerb < Alderwatch) → loc.alderwatch.treeline_east_of_alderwatch (Treeline east of Alderwatch < Alderwatch); d0 11:45 → d0 12:45; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 11 (chat 21/22, reply: narrator)
**Player (via text):** I step out to the roadside and give the funeral procession a respectful nod as it passes, then fall in behind at a distance and walk with them toward Alderwatch.
*intent:* Talk first — greet the mourners and accompany them

**Plan:** [[{"seq":1,"type":"go","to":"loc.alderwatch","guide":{"new":"the funeral procession"},"quote":"I step out to the roadside and give the funeral procession a respectful nod as it passes, then fall in behind at a distance and walk with them toward Alderwatch"}]]
**Engine lines to narrator:** 1. GOES — to Alderwatch: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** He stepped down to the roadside and waited, and the nod he gave as the first pair passed was answered by the nearer of them — a grey-bearded man with his hat held to his chest — with a slow dip of the head, nothing more. The older woman beside him did not look up from the road. Behind them walked two younger men, kin by the set of their jaws, and the mule plodded between shafts with the box lashed on its bed, the cloth over it bleached white at the seams.

He fell in behind at ten paces, and nobody turned to object.

The road went on through open country at the pace of a mule and grief. Grasshoppers ticked in the dry verge. After the first half-mile the man with the hat dropped back level with the cart, exchanged two quiet words with the woman, and fell in again; the mule's tail switched at flies; a wheel spoke ticked in its hub on every turn. They stopped once where a stream crossed under the road, letting the beasts drink, and the youngest man looked back at him then — a long, measuring look at his sword and armor — and turned away to the water without deciding anything about him. When the procession moved again, so did he.

At length the road bent with the land and Alderwatch rose ahead, closer with every turn: the wall showing grey limestone between fields, roof-tiles red-brown within it, temple bells ringing the hour as they came on — a slow two-note figure, repeated, then done. Traffic thickened on the road: a haywain, a drover with geese, a woman with panniers of cabbages. The funeral party tightened into itself among the others and passed in through the city gate with the cart, where a gatekeeper in a quilted jack glanced at the box, said a word to the bearded man, and waved them on without stopping to count anything.

Then it was Alaric's turn at the gate. The gatekeeper had the sun in his eyes and a queue of carts behind him. Up close he was broad through the shoulders, sweat-dark at the collar, and he looked Alaric over with the plain arithmetic of a man who has checked a thousand travelers — sword, armor, no pack worth counting, no livery.

"Arms are yours?" he said. "And whose people are you, coming up the east road?"

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** moved → loc.alderwatch · time +15 (travel) · REJECTED person.new:ambient  · memory.recorded {"memory":{"id":"m.t11.m22.ep","turn":11,"minute":780,"text":"Alderwatch: {pc}: \"I step out to the roadside and give the funeral procession a respectful nod as it passes, then fall in behind at a distance and walk with … · pulse.outcome {"v":2,"turn":11,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":3123,"repaired":false,"deltas":1,"rejected":1,"snaps":[{"seq":1,"type":"expected","rule":"presence","why":"the recorded state keeps gatekeeper.east where they …
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch.treeline_east_of_alderwatch (Treeline east of Alderwatch < Alderwatch) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 12:45 → d0 13:00; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 12 (chat 23/24, reply: narrator)
**Player (via text):** "The arms are mine, and I'm nobody's people — a sword travelling on my own, come up the east road from the wood. I mean to pass through and stay the night."
*intent:* Answer the gatekeeper honestly and enter Alderwatch

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The gatekeeper chewed that over while the queue behind him grew a cart longer.

"On your own, then." He ran his eyes along the sword once more, unhurried, filing it under nothing worth trouble. "Wood's quiet enough this month. Mind you keep it so inside — city watch takes a poor view of drawn steel and a poorer one of excuses." He tilted his head at the street beyond. "Inns are down the front way, past the bell-tower, sign of the Mitre and Key among them. That'll be a copper a night and no, I don't set the price."

He stepped back to the queue, called the next man forward, and that was the end of him as far as the gate went. A leather-tally boy slapped the gatepost twice and the traffic moved.

Inside, the noise took him like a wave. The gate street ran straight and deep into the city, and it was full at midday: stall-fronts leaning out under striped awnings, a smith's hammer somewhere left, the green-and-cabbage smell of a market row, geese complaining in a crate on a cart, a woman arguing the price of thread two fingers from his elbow. Voices in several accents, one of them not a human tongue at all — a broad-shouldered figure in scaled green passing with a porter's board on its back, ignored by everyone around it. The bells rang their two-note figure again above the rooftops, closer now.

The street forked ahead where a round bell-tower stood, with the deeper city beyond and lanes running off both ways, and somewhere down the front way, if the gatekeeper's arm had pointed true, the inns. The funeral cart had already been swallowed by the traffic somewhere ahead, white cloth visible one moment between the crowd's shoulders and gone the next.

The afternoon was wide open in front of him, the city humming with it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** entity+ npc.gatekeeper gatekeeper unhurried gate guard at alderwatch, wav… · fact.asserted {"fact":{"id":"f.npc_gatekeeper.occupation.66dbaf1c.t12","s":"npc.gatekeeper","p":"occupation","o":"gatekeeper","since":{"turn":12,"minute":780},"until":null,"visibility":"public","importance":0.5,"hard":false,"source":{… · place+ loc.alderwatch.mitre_and_key (site, parent loc.alderwatch) · place.updated {"id":"loc.alderwatch.mitre_and_key","set":{},"report":{"by":"npc.gatekeeper","how":"told","where":"down the front way, past the bell-tower, one of the inns","turn":12,"minute":780}} · time +15 (narration) · memory.recorded {"memory":{"id":"m.t12.m24.ep","turn":12,"minute":795,"text":"Alderwatch: {pc}: \"\"The arms are mine, and I'm nobody's people — a sword travelling on my own, come up the east road from the wood. I mean to pass through a… · pulse.outcome {"v":2,"turn":12,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":1,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":5750,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 13:00 → d0 13:15; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

## Turn 13 (chat 25/26, reply: narrator)
**Player (via text):** I walk down the front way past the bell-tower toward the inns, watching the market stalls on the way for anything worth a look.
*intent:* Explore Alderwatch front street toward the inns

**Plan:** [[{"seq":1,"type":"go","to":{"new":"the inns"},"relation":"reach","mark":null,"after":null,"guide":null,"alone":null,"quote":"I walk down the front way past the bell-tower toward the inns, watching the market stalls on the way for anything worth a look."}]]
**Engine lines to narrator:** 1. GOES — to the inns, a place not known yet: he arrives there unless the story shows something stop him on the way; where the story has him arrive at a place, that place is it. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The front way ran downhill through the thick of it, and the stalls came at him one after another on both sides. A leatherworker's front with belts and bracers hanging like flayed skins. A knife-grinder's wheel shrieking against a scythe blade while a farmwife waited with her arms folded. A stall of dried herbs and stoppered jars where the smell of mint and something bitter overlapped the crowd. A general store with rope, tallow, tin lamp-hoods and a rack of good boots, a boy out front turning a cask on its head to check the hoops. Ordinary goods at ordinary-looking prices, none of it crying out to be bought; the shoes, if anything, were the honestest bargain in the row.

He was level with a fruit stall — apples heaped in pyramids, the seller a thick woman with red forearms — when the trouble broke out three paces off to his left.

A pie-seller's cart, small and steaming, and a lanky young man holding a meat pie at arm's length from his body as if the seller had just thrust it there. The seller, a squat man with flour to the elbows, was shouting.

"That's twice this week! Twice! Hand it back and hand over the coin or I fetch the watch — I know your face, I know your mother's face—"

"I didn't take it!" The lanky one's voice cracked upward. "You gave it me — you said the other lad paid — there was another lad, ask anyone—"

"There was no other lad!" A knot of onlookers was forming, enjoying it. The pie hung between them like evidence. Somewhere behind, a woman said not to her neighbor, "Pinched it, more like," and the young man heard it, going red.

The seller's hand was out flat, waiting. The crowd waited with it. Down the front way, past the bell-tower's shadow, the sign of the Mitre and Key hung not far ahead now, and the inns with it — the whole thing might go on without him if he let it.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** time +5 (travel) · entity+ npc.ppie_seller pie-seller squat man, flour to the elbows p.pie_se… · scene.entered {"id":"npc.ppie_seller","band":null} · fact.asserted {"fact":{"id":"f.npc_ppie_seller.occupation.d8664fb5.t13","s":"npc.ppie_seller","p":"occupation","o":"pie-seller","since":{"turn":13,"minute":800},"until":null,"visibility":"public","importance":0.5,"hard":false,"source"… · entity+ npc.planky_youth street youth lanky young man holding a meat pie at… · scene.entered {"id":"npc.planky_youth","band":null} · fact.asserted {"fact":{"id":"f.npc_planky_youth.occupation.c387b75e.t13","s":"npc.planky_youth","p":"occupation","o":"street youth","since":{"turn":13,"minute":800},"until":null,"visibility":"public","importance":0.5,"hard":false,"sou… · thread.set {"thread":{"id":"thread.t13.1","text":"a pie-seller accuses a lanky youth of stealing a pie and demands coin back, threatening to fetch the watch; onlookers side against the youth","kind":"sign","status":"open","since":{… · knowledge.gained {"who":"npc.ppie_seller","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":13,"minute":800} · memory.recorded {"memory":{"id":"m.t13.seen.npc.ppie_seller","turn":13,"minute":800,"text":"first saw {pc} at Alderwatch","who":["npc.ppie_seller","pc"],"witnesses":["npc.ppie_seller"],"seen":["npc.ppie_seller"],"location":"loc.alderwat… · knowledge.gained {"who":"npc.planky_youth","about":"f.pc.appearance","stance":"knows","source":"witnessed","turn":13,"minute":800} · m…
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 13:15 → d0 13:20; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["pie-seller[npc.ppie_seller]","street youth[npc.planky_youth]"]
**Player's next observation:** —

## Turn 14 (chat 27/28, reply: narrator)
**Player (via text):** I step in between them. "I saw him holding it when I came up. Was there a witness who saw him take it? If not, maybe he genuinely got told the wrong story." I look at the seller. "How much was the pie? If the lad's honest he'll say."
*intent:* Defuse the pie dispute by talking, offer to pay if the youth is honest

**Plan:** [[]]
**Engine lines to narrator:** NOTHING TO BOOK — Alaric decides nothing the engine resolves in this message; no journey to another place was booked. He ends this reply at WHERE. Narrate conversation, movement within this scene and the world's response.

**Narrator:** The crowd made room for a man in armor without being asked, and the seller's outflat hand dropped an inch.

"Witness." He spat the word sideways. "Half the street saw him sniffing round my cart yesterday. And the pie's two copper—" he caught himself on the coin-words like a man stumbling on a stair, scowled, and started over. "Two gold, that one's worth, meat and good crust, and me with a family."

"I'll say it plain, then." The lanky one turned the pie over in his hand as if he could read the truth off it. "A fellow came up ahead of you this morning. Brown hood. Bought one, paid, walked off towards the tower. Then you called over — you said, *that's his, he paid for the next*, and shoved it at me before I'd my mouth open. Ask the fruit-woman. She was stacking apples."

The apple-seller, three paces off with her red forearms folded, looked up from under her brows. "I saw a hooded lad buy one this morning. Whether I heard any calling-over, that I didn't." A shrug. "Crowd was thick."

"There," the youth said, too loud. "There was a lad."

The seller's jaw worked. He looked from the pie to the armored stranger to the fruit-woman, and the fight went out of him by degrees, the way it does when an audience starts to change sides. He snatched the pie back and set it on the cart's shelf, doughy fingers pressing it down as if it might confess too.

"Brown hood." He said it grudgingly, half to himself. "If that's the one who shorted me a copper yesterday as well—" He wiped his hands on his apron, flour and fury, and pointed a stubby finger at the youth without much left in it. "Next time you ask questions before you hold things. And you, armor — no offense meant. A man's got to guard his cart."

The knot of onlookers was already loosening, disappointed, drifting back to their errands. The youth stood there a moment, red still fading off his neck, and shot Alaric a look — not quite thanks, more the wary once-over of someone deciding what a man in armor who steps into street quarrels is likely to want.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED person.new:ambient  · fact.asserted {"fact":{"id":"f.t14.m28.d2.1","s":"npc.ppie_seller","p":"claims_pie_price","o":"two gold, after first saying two copper","since":{"turn":14,"minute":800},"until":null,"visibility":"public","importance":0.5,"hard":false,… · fact.asserted {"fact":{"id":"f.t14.m28.d3_2.1","s":"npc.planky_youth","p":"account","o":"a brown-hooded buyer paid for the pie this morning; the seller shoved it at him claiming it was paid for next","since":{"turn":14,"minute":800},"… · thread.set {"thread":{"id":"thread.t13.1","text":"a pie-seller accuses a lanky youth of stealing a pie and demands coin back, threatening to fetch the watch; onlookers side against the youth","kind":"sign","status":"resolved","sinc… · thread.set {"thread":{"id":"thread.t14.1","text":"the seller mutters about a brown-hooded lad who shorted him a copper yesterday and walked off toward the tower","kind":"mystery","status":"open","since":{"turn":14,"minute":800},"up… · memory.recorded {"memory":{"id":"m.t14.m28.ep","turn":14,"minute":800,"text":"Alderwatch: {pc}: \"I step in between them. \"I saw him holding it when I came up. Was there a witness who saw him take it? If not, maybe he genuinely got tol… · pulse.outcome {"v":2,"turn":14,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":2,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-a…
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 13:20 → d0 13:20; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["pie-seller[npc.ppie_seller]","street youth[npc.planky_youth]"]
**Player's next observation:** —

## Turn 15 (chat 29/30, reply: narrator)
**Player (via text):** "No harm done. That brown-hooded lad — shorting the same seller twice and slipping off toward the tower — sounds like he's worth a look. Any idea where he was headed, or what he looked like under the hood?" I ask the seller, then glance at the youth. "And I'd take that pie myself, if it's going spare — I'm hungry off the road."
*intent:* Ask about the brown hood and offer to buy the pie

**Plan:** [[{"seq":1,"type":"buy","what":"a meat pie","from":"npc.ppie_seller","qty":1,"max_gold":null,"any_price":false,"price_evidence":null,"quote":"And I'd take that pie myself, if it's going spare — I'm hungry off the road."}]]
**Engine lines to narrator:** 1. WANTS — a meat pie; no price is known.

**Narrator:** The seller hauled the meat pies up the cart's shelf, thinking, flour smearing along the tin.

"Toward the tower, past it. Not running — walking quick, like a man late for something he isn't." He squinted at the middle distance as if it might help. "Under the hood, brown hair, youngish, and a hooded eye I'd not trust with a marked coin. And something at his wrist when he paid — sleeve-hole, pouch through it, clever arrangement for a lad that quick with other men's purses."

"Sleeve-pouch," the youth said, with the flat certainty of someone who knew the trade. "Sew it inside the cuff, drop coin through — hand comes out empty, seller's already turned away." He caught the apple-seller's glance and spread his hands. "I watch people. It's nothing sinister."

"He'd have a light tread and a longer memory than mine, that one." The seller plucked a second pie from the shelf, wrapped it in a twist of waxed cloth, and held it out over the cart's edge. "Two gold, that's my price — same as the other, meat and good crust, and I'll not be shorted twice in one day."

The pie steamed faintly through the cloth. Down the street the bells rang nothing; the crowd's noise closed around the little gap where a quarrel had been.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** offer.created {"offer":{"id":"offer.t30.1","seller":"npc.ppie_seller","at":"loc.alderwatch","status":"open","canon":false,"turn":15,"lines":[{"id":"l1","what":"meat pie, wrapped in waxed cloth","kind":"goods","service":null,"qty":1,"p…
**World events:** fact.asserted {"fact":{"id":"f.t15.m30.d3.1","s":"npc.ppie_seller","p":"saw_fleeing_lad","o":"the brown-hooded lad walked quick toward the tower and past it, not running","since":{"turn":15,"minute":800},"until":null,"visibility":"pub… · fact.asserted {"fact":{"id":"f.t15.m30.d4_2.1","s":"npc.ppie_seller","p":"saw_lad_appearance","o":"brown hair, youngish, hooded eye, and a hidden pouch at his wrist through a sleeve-hole","since":{"turn":15,"minute":800},"until":null,… · fact.asserted {"fact":{"id":"f.t15.m30.d5_3.1","s":"npc.planky_youth","p":"knows_trade","o":"recognizes the sleeve-pouch trick of hiding coin sewn inside a cuff","since":{"turn":15,"minute":800},"until":null,"visibility":"public","imp… · thread.set {"thread":{"id":"thread.t14.1","text":"the brown-hooded lad: youngish, brown-haired, hooded eye, sleeve-pouch in his cuff, walked quick past the bell-tower; shorted the seller yesterday and again today","kind":"mystery",… · memory.recorded {"memory":{"id":"m.t15.m30.ep","turn":15,"minute":800,"text":"Alderwatch: {pc}: \"\"No harm done. That brown-hooded lad — shorting the same seller twice and slipping off toward the tower — sounds like he's worth a look. … · pulse.outcome {"v":2,"turn":15,"rolled":false,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":1,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_p… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","…
**Corrections:** ["NOT BOUGHT — a meat pie: no agreed price or price limit. No purchase was booked; establish a present seller and valid offer within the accepted price/funds, then repeat the purchase."]
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 13:20 → d0 13:20; gold 50 hp 85 xp 0 lvl 1 → gold 50 hp 85 xp 0 lvl 1; present ["pie-seller[npc.ppie_seller]","street youth[npc.planky_youth]"]
**Player's next observation:** —

## Turn 16 (chat 31/32, reply: narrator)
**Player (via text):** "Deal — one meat pie at two gold, as you've priced it." I hand over the two gold and take the wrapped pie.
*intent:* Buy the pie at the seller's stated price of 2 gold

**Plan (repaired):** [[{"seq":1,"type":"offer.accept","offer":"offer.t30.1","lines":["l1"],"qty":1,"agreed_gold":2,"party_words":"pie-seller","price_evidence":{"basis":"total","quote":"two gold"},"quote":"Deal — one meat pie at two gold, as you've priced it."}],[{"seq":1,"type":"offer.accept","offer":"offer.t30.1","lines":["l1"],"qty":1,"agreed_gold":2,"party_words":null,"price_evidence":null,"quote":"Deal — one meat pie at two gold, as you've priced it."}]]
**Engine lines to narrator:** 1. ACCEPTS the offer — meat pie, wrapped in waxed cloth for 2 gold; he pays the pie-seller.

**Narrator:** The two gold crossed the cart shelf with a small double click, and the seller had them off the tin before they'd stopped spinning, biting one out of old habit and pocketing both.

"Much obliged, armor." He slid a third pie up from the warm folds at the bottom, then thought better of it and only rewrapped the one. The waxed cloth came over warm and heavy, grease already darkening one corner, and it smelled of pepper and onion and good crust.

The youth watched the exchange with the frank interest of a man pricing a transaction. "Two gold for a pie," he said, not to anyone in particular, and then, sidelong to Alaric, "You always settle street quarrels and overpay for lunch, or is this a traveling thing?" It was said lightly, no edge to it — more like a man measuring the odds of the next conversation going somewhere. He shifted his weight, thumbs hooked in his belt. "The tower road's that way, if you're after your brown hood. Though if he's any sense he's counted his take by now and gone."

**Extraction:** {"status":"applied","incomplete":false,"emergency":true,"repaired":false,"dropped":0,"error":null,"calls":["extract","extract_emergency"]}
**P events:** transaction.completed {"offer":"offer.t30.1","lines":["l1"],"gold":2,"seller":"npc.ppie_seller"} · coin pc -2 · object.created {"object":{"id":"obj.t31.meat_pie_wrapped_in_waxed_cloth","name":"meat pie, wrapped in waxed cloth","kind":"item","stack":false,"qty":1,"unit":"portion","use":"food","fresh_until":3680,"profile":null,"holder":{"entity":"… · offer.closed {"id":"offer.t30.1","status":"accepted"}
**World events:** place+ loc.the_tower_road (wilderness, parent realm.valedorn_crown) · place.updated {"id":"loc.the_tower_road","set":{},"report":{"by":"npc.planky_youth","how":"told","where":"'The tower road's that way, if you're after your brown hood'","turn":16,"minute":800}} · memory.recorded {"memory":{"id":"m.t16.m32.ep","turn":16,"minute":800,"text":"Alderwatch: {pc}: \"\"Deal — one meat pie at two gold, as you've priced it.\" I hand over the two gold and take the wrapped pie.\"","who":["pc"],"about":["npc… · pulse.outcome {"v":2,"turn":16,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":1,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":116992,"repaired":false,"deltas":3,"rejected":0}
**Turn end:** {"at":"loc.alderwatch","atName":"Alderwatch","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.alderwatch (Alderwatch < Valedorn Crown); d0 13:20 → d0 13:20; gold 50 hp 85 xp 0 lvl 1 → gold 48 hp 85 xp 0 lvl 1; present ["pie-seller[npc.ppie_seller]","street youth[npc.planky_youth]"]
**Player's next observation:** Brown hood walked quick (not running) past the tower; sleeve-pouch pickpocket suspect.

## Turn 17 (chat 33/34, reply: narrator)
**Player (via text):** "Mostly a traveling thing," I say with a grin. "Want half a pie for pointing me the right way down the tower road?" Then I set off past the bell-tower, keeping an eye out for the brown-hooded lad.
*intent:* Talk with the youth briefly, then follow the brown-hooded lad's trail past the tower

**Plan (repaired):** [[{"seq":1,"type":"go","to":"loc.the_tower_road","manner":null,"quote":"Then I set off past the bell-tower, keeping an eye out for the brown-hooded lad."}],[{"seq":1,"type":"go","to":"loc.the_tower_road","quote":"Then I set off past the bell-tower, keeping an eye out for the brown-hooded lad."}]]
**Engine lines to narrator:** 1. GOES — to the tower road: he arrives there unless the story shows something stop him on the way. Carry the way forward in this reply until he arrives, something acts on him, or a real choice of way appears; a sound, a shadow or a track without consequence is passed in a clause, never a stop.

**Narrator:** The lanky youth eyed the offered half like a man being tested. "Aye, all right." He came around the cart, took the pie in both hands, and split it down the seam with a thumb, wrapping his share in its own twist of cloth. "Tower road," he said around his first mouthful, and pointed with his chin up the street. "Past the bell-tower, where the lane forks at the coopers'. Good luck to you."

The seller had already lost interest, counting his shelf.

The way was slow going at first — the crowd held a man in heavy armor to a walker's pace, and the market noise came with him: a porter's grunt, two women arguing over the price of eels, the hot-oil smell of a fritter stall. A dray horse crowded him at a corner, breath hot against his arm, and its carter hauled it off with a nod of apology.

Past the bell-tower the noise thinned behind him like water finding its level. The street narrowed, tilted gently downhill, and the timbered fronts gave way to cooperages and a wheelwright's yard, hoop-hammering ringing somewhere close. The fork the youth had named opened ahead: the tower road keeping straight on between older stone houses, a side lane dropping off left toward the sound of water.

A beggar under the tower's lee watched him pass. A cart loaded with barrel staves blocked half the fork, and a man in a leather apron stood by it arguing with the driver about which of them had the right of the narrow side.

No brown hood anywhere in it that he could see.

**Extraction:** {"status":"applied","incomplete":false,"emergency":false,"repaired":false,"dropped":0,"error":null,"calls":["extract"]}
**P events:** —
**World events:** REJECTED object.move:pc_inventory  · entity.updated {"id":"npc.ppie_seller","set":{"at":"loc.alderwatch"}} · entity.updated {"id":"npc.planky_youth","set":{"at":"loc.alderwatch"}} · moved → loc.the_tower_road · place.updated {"id":"loc.the_tower_road","set":{"known":"visited","visited":{"turn":17,"minute":800}}} · time +60 (travel) · memory.recorded {"memory":{"id":"m.t17.m34.ep","turn":17,"minute":860,"text":"the tower road: {pc}: \"\"Mostly a traveling thing,\" I say with a grin. \"Want half a pie for pointing me the right way down the tower road?\" Then I set off… · pulse.outcome {"v":2,"turn":17,"rolled":true,"open":false,"kind":null,"narrated":null,"heuristic":true,"persisted":{"threads":0,"npc_reentries":0,"persons":0,"creatures":0,"features":0,"objects":0,"places":0,"fight":false,"rejected_pu… · extract.applied {"version":"extract-6.0-exp-arch4","source":"extractor","ms":4689,"repaired":false,"deltas":1,"rejected":1}
**Corrections:** ["What Alaric holds stays his unless he gives, drops, sells or uses it himself; nothing of his changed hands in the last reply."]
**Turn end:** {"at":"loc.the_tower_road","atName":"the tower road","focus":null,"missed":[]}
**State:** loc.alderwatch (Alderwatch < Valedorn Crown) → loc.the_tower_road (the tower road < Valedorn Crown); d0 13:20 → d0 14:20; gold 48 hp 85 xp 0 lvl 1 → gold 48 hp 85 xp 0 lvl 1; present []
**Player's next observation:** —

